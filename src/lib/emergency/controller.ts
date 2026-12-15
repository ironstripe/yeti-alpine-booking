/**
 * Notfallplan: in-memory controller for the automatic encrypted export. Lives for the open page
 * only: the key, the chosen file and the timer are never stored and are dropped on logout,
 * user change or reload.
 */
import { supabase } from "@/integrations/supabase/client";
import { buildVerifiedFile, type EmergencyKey } from "./crypto";
import { assertOfficeAccess, EmergencyAccessError, fetchEmergencyRoster } from "./fetchRoster";
import type { EmergencyRoster } from "./roster";

export const REFRESH_MINUTES = 30;
const TICK_MS = 60_000;

/** Minimal shape of a File System Access file handle (not in every TS lib). */
export interface WritableFileHandle {
  name: string;
  queryPermission?: (o: { mode: "readwrite" }) => Promise<string>;
  createWritable: () => Promise<{ write: (data: string) => Promise<void>; close: () => Promise<void>; abort?: () => Promise<void> }>;
}

export interface EmergencyExportState {
  active: boolean;
  running: boolean;
  fileName: string | null;
  lastSuccess: { at: string; from: string; to: string; total: number } | null;
  lastAttemptAt: string | null;
  lastError: string | null;
  /** The newest read found no lessons; the file was left as it was. */
  emptyHeld: boolean;
  stoppedReason: string | null;
}

const initial: EmergencyExportState = {
  active: false, running: false, fileName: null, lastSuccess: null,
  lastAttemptAt: null, lastError: null, emptyHeld: false, stoppedReason: null,
};

let state: EmergencyExportState = initial;
let key: EmergencyKey | null = null;
let handle: WritableFileHandle | null = null;
let userId: string | null = null;
let timer: ReturnType<typeof setInterval> | null = null;
let lastAttemptMs = 0;
let unsubscribeAuth: (() => void) | null = null;
const listeners = new Set<() => void>();
const set = (patch: Partial<EmergencyExportState>) => { state = { ...state, ...patch }; listeners.forEach((l) => l()); };

export const emergencyExport = {
  subscribe(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener); }; },
  getState: () => state,

  /** Starts the automatic export. Runs the first export at once and reports its outcome. */
  async start(opts: { key: EmergencyKey; handle: WritableFileHandle; userId: string }): Promise<void> {
    this.stop(null);
    key = opts.key; handle = opts.handle; userId = opts.userId;
    set({ ...initial, active: true, fileName: opts.handle.name });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" || !session || session.user.id !== userId) this.stop("Abgemeldet – automatischer Export beendet.");
    });
    unsubscribeAuth = () => data.subscription.unsubscribe();
    timer = setInterval(() => {
      if (Date.now() - lastAttemptMs >= REFRESH_MINUTES * 60_000) void this.runNow();
    }, TICK_MS);
    await this.runNow();
  },

  /** Forgets key, file and timer. The file already on disk stays as it is. */
  stop(reason: string | null = null) {
    if (timer) clearInterval(timer);
    unsubscribeAuth?.();
    timer = null; unsubscribeAuth = null; key = null; handle = null; userId = null; lastAttemptMs = 0;
    if (state.active || reason) set({ ...state, active: false, running: false, stoppedReason: reason });
  },

  /** One export attempt. The existing file is only replaced after a complete, verified build. */
  async runNow(opts: { allowEmpty?: boolean } = {}): Promise<void> {
    if (!state.active || state.running || !key || !handle || !userId) return;
    const k = key, h = handle, uid = userId;
    lastAttemptMs = Date.now();
    set({ running: true, lastAttemptAt: new Date().toISOString() });
    try {
      await assertOfficeAccess(uid);
      const roster = await fetchEmergencyRoster();
      if (key !== k) return; // stopped meanwhile
      if (roster.counts.total === 0 && !opts.allowEmpty) {
        set({ running: false, emptyHeld: true, lastError: null });
        return;
      }
      await writeFile(h, await buildVerifiedFile(roster, k));
      set({
        running: false, emptyHeld: false, lastError: null,
        lastSuccess: { at: roster.generatedAt, from: roster.from, to: roster.to, total: roster.counts.total },
      });
    } catch (e) {
      if (e instanceof EmergencyAccessError) { this.stop(`${e.message} Automatischer Export beendet.`); return; }
      if (key !== k) return;
      set({ running: false, lastError: e instanceof Error ? e.message : "Unbekannter Fehler" });
    }
  },
};

/** Writes through the browser's swap file: the target changes only when close() succeeds. */
async function writeFile(h: WritableFileHandle, html: string): Promise<void> {
  if (h.queryPermission && (await h.queryPermission({ mode: "readwrite" })) !== "granted") {
    throw new Error("Die Schreibberechtigung für die Zieldatei fehlt. Bitte den automatischen Export neu einrichten.");
  }
  const writable = await h.createWritable();
  try {
    await writable.write(html);
    await writable.close();
  } catch (e) {
    try { await writable.abort?.(); } catch { /* already closed */ }
    throw e;
  }
}

/** Manual fallback: an encrypted file through the normal browser download. */
export function downloadEncryptedFile(html: string, roster: EmergencyRoster): string {
  const name = `yeti-notfallplan-${roster.from.replace(/[:T]/g, "-")}.html`;
  const url = URL.createObjectURL(new Blob([html], { type: "text/html" }));
  const a = document.createElement("a");
  a.href = url; a.download = name; a.rel = "noopener";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
  return name;
}
