import { beforeEach, describe, expect, jest, mock, test } from "bun:test";
import type { EmergencyRoster } from "../src/lib/emergency/roster";

// Synthetic stand-ins for the signed-in session and the data read.
let authCallback: (event: string, session: { user: { id: string } } | null) => void = () => {};
let unsubscribed = 0;
let nextRoster: () => Promise<EmergencyRoster> = async () => roster(2);
let access: () => Promise<void> = async () => {};
class EmergencyAccessError extends Error {}
mock.module("../src/integrations/supabase/client", () => ({
  supabase: { auth: { onAuthStateChange: (cb: typeof authCallback) => { authCallback = cb; return { data: { subscription: { unsubscribe: () => { unsubscribed++; } } } }; } } },
}));
mock.module("../src/lib/emergency/fetchRoster", () => ({
  EmergencyAccessError, assertOfficeAccess: () => access(), fetchEmergencyRoster: () => nextRoster(),
}));
const { emergencyExport, REFRESH_MINUTES } = await import("../src/lib/emergency/controller");
const { deriveEmergencyKey } = await import("../src/lib/emergency/crypto");

const roster = (n: number): EmergencyRoster => ({
  v: 1, generatedAt: new Date().toISOString(), timeZone: "Europe/Zurich", from: "2027-01-10T12:00", to: "2027-01-13T12:00", hours: 72,
  counts: { total: n, private: n, group: 0, unassigned: 0 },
  entries: Array.from({ length: n }, (_, i) => ({ date: "2027-01-11", start: "10:00", end: "12:00", kind: "private" as const,
    teacher: "Tina Test", meetingPoint: "Sammelplatz Gorfion", label: `Person ${i}`, flags: [] })),
});
const fakeFile = () => {
  const f = { name: "yeti-notfallplan.html", content: "ALT-GUT", aborts: 0, failClose: false, permission: "granted",
    queryPermission: async () => f.permission,
    createWritable: async () => { let buf = ""; return {
      write: async (d: string) => { buf += d; },
      close: async () => { if (f.failClose) throw new Error("Datenträger voll"); f.content = buf; },
      abort: async () => { f.aborts++; } }; } };
  return f;
};
const key = await deriveEmergencyKey("korrekt pferd batterie klammer");
const flush = async () => { for (let i = 0; i < 20; i++) await new Promise((r) => setImmediate(r)); };

beforeEach(() => { emergencyExport.stop(null); nextRoster = async () => roster(2); access = async () => {}; });

describe("existing backup is never replaced by a bad run", () => {
  test("first run writes an encrypted file", async () => {
    const file = fakeFile();
    await emergencyExport.start({ key, handle: file, userId: "u1" });
    expect(emergencyExport.getState()).toMatchObject({ active: true, lastError: null, lastSuccess: { total: 2 } });
    expect(file.content).toContain('id="payload"');
    expect(file.content).not.toContain("Tina");
  });
  test("failed read, incomplete data, empty result, failed write and missing permission keep the old file", async () => {
    const file = fakeFile();
    await emergencyExport.start({ key, handle: file, userId: "u1" });
    const good = file.content;

    nextRoster = async () => { throw new Error("Netzwerkfehler"); };
    await emergencyExport.runNow();
    expect(file.content).toBe(good);
    expect(emergencyExport.getState()).toMatchObject({ active: true, lastError: "Netzwerkfehler", lastSuccess: { total: 2 } });

    nextRoster = async () => roster(0);
    await emergencyExport.runNow();
    expect(file.content).toBe(good);
    expect(emergencyExport.getState()).toMatchObject({ emptyHeld: true, lastError: null });

    nextRoster = async () => roster(3);
    file.failClose = true;
    await emergencyExport.runNow();
    expect(file.content).toBe(good);
    expect(file.aborts).toBe(1);
    expect(emergencyExport.getState().lastError).toBe("Datenträger voll");

    file.failClose = false; file.permission = "prompt";
    await emergencyExport.runNow();
    expect(file.content).toBe(good);

    file.permission = "granted";
    await emergencyExport.runNow();
    expect(file.content).not.toBe(good);
    expect(emergencyExport.getState()).toMatchObject({ lastError: null, emptyHeld: false, lastSuccess: { total: 3 } });
  });
  test("an empty plan is written only on explicit request", async () => {
    const file = fakeFile();
    nextRoster = async () => roster(0);
    await emergencyExport.start({ key, handle: file, userId: "u1" });
    expect(file.content).toBe("ALT-GUT");
    await emergencyExport.runNow({ allowEmpty: true });
    expect(file.content).toContain('id="payload"');
  });
});

describe("lifetime", () => {
  test("refreshes every 30 minutes while active", async () => {
    jest.useFakeTimers();
    try {
      const file = fakeFile();
      let reads = 0;
      nextRoster = async () => { reads++; return roster(2); };
      await emergencyExport.start({ key, handle: file, userId: "u1" });
      expect(reads).toBe(1);
      jest.advanceTimersByTime((REFRESH_MINUTES - 1) * 60_000);
      expect(reads).toBe(1);
      jest.advanceTimersByTime(2 * 60_000);
      for (let i = 0; i < 10; i++) await Promise.resolve();
      expect(reads).toBe(2);
      emergencyExport.stop(null);
      jest.advanceTimersByTime(3 * REFRESH_MINUTES * 60_000);
      expect(reads).toBe(2);
    } finally { jest.useRealTimers(); }
  });
  test("logout stops the export and drops the key; later runs do nothing", async () => {
    const file = fakeFile();
    await emergencyExport.start({ key, handle: file, userId: "u1" });
    const good = file.content, before = unsubscribed;
    authCallback("SIGNED_OUT", null);
    expect(emergencyExport.getState()).toMatchObject({ active: false, running: false });
    expect(unsubscribed).toBe(before + 1);
    await emergencyExport.runNow();
    expect(file.content).toBe(good);
  });
  test("a different signed-in user or a lost office role stops it", async () => {
    const file = fakeFile();
    await emergencyExport.start({ key, handle: file, userId: "u1" });
    authCallback("TOKEN_REFRESHED", { user: { id: "u1" } });
    expect(emergencyExport.getState().active).toBe(true);
    authCallback("SIGNED_IN", { user: { id: "u2" } });
    expect(emergencyExport.getState().active).toBe(false);

    await emergencyExport.start({ key, handle: file, userId: "u1" });
    const good = file.content;
    access = async () => { throw new EmergencyAccessError("Nur für Büro und Admin."); };
    await emergencyExport.runNow();
    expect(emergencyExport.getState().active).toBe(false);
    expect(file.content).toBe(good);
    await flush();
  });
});
