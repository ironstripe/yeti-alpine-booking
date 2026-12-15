/**
 * Notfallplan: pure roster projection (no I/O). Takes the rows the office scheduler is already
 * allowed to read and reduces them to the minimal operational fields for a rolling 72h window in
 * Europe/Zurich. Contacts, birth dates, prices and payment state are never part of the output.
 */
export const ROSTER_TIME_ZONE = "Europe/Zurich";
export const ROSTER_HOURS = 72;
export const ROSTER_VERSION = 1;

const RELEASED = new Set(["cancelled", "canceled", "storno", "expired"]);
const PROVISIONAL = new Set(["provisional", "payment_pending", "held"]);

export interface RosterItemRow {
  id: string;
  date: string;
  time_start: string | null;
  time_end: string | null;
  status: string | null;
  item_type: string | null;
  instructor_id: string | null;
  appointment_id: string | null;
  meeting_point: string | null;
  ticket: { status: string | null; ticket_number: string | null; master_booking_id: string | null } | null;
  participant: { first_name: string | null; last_name: string | null; sport: string | null } | null;
}
export interface RosterAppointmentParticipantRow {
  appointment_id: string;
  participant: { first_name: string | null; last_name: string | null; sport: string | null } | null;
}
export interface RosterGroupRow {
  id: string;
  date: string;
  start_time: string;
  end_time: string;
  status: string | null;
  instructor_id: string | null;
  assistant_instructor_id: string | null;
  current_participants: number | null;
  course: { name: string | null; meeting_point: string | null; is_internal: boolean | null } | null;
}
export interface RosterInstructorRow { id: string; first_name: string | null; last_name: string | null }

export interface RosterInput {
  items: RosterItemRow[];
  appointmentParticipants: RosterAppointmentParticipantRow[];
  groups: RosterGroupRow[];
  instructors: RosterInstructorRow[];
}

export interface RosterEntry {
  date: string;          // YYYY-MM-DD (Zurich)
  start: string;         // HH:MM or "" when unknown
  end: string;           // HH:MM or ""
  kind: "private" | "group" | "lesson";
  teacher: string;       // display name or "Noch nicht zugewiesen"
  assistant?: string;
  meetingPoint: string;  // "" when not recorded
  label: string;         // participant names / course name
  sport?: string;
  ticket?: string;
  participants?: number;
  flags: string[];
}
export interface EmergencyRoster {
  v: number;
  generatedAt: string;   // ISO instant
  timeZone: string;
  from: string;          // YYYY-MM-DDTHH:MM Zurich wall time
  to: string;
  hours: number;
  counts: { total: number; private: number; group: number; unassigned: number };
  entries: RosterEntry[];
}

export class RosterIncompleteError extends Error {
  constructor(message: string) { super(message); this.name = "RosterIncompleteError"; }
}

const zurichFormat = new Intl.DateTimeFormat("sv-SE", {
  timeZone: ROSTER_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});
/** Zurich wall time of an instant as sortable "YYYY-MM-DDTHH:MM". */
export function zurichWallTime(instant: Date): string {
  const p = Object.fromEntries(zurichFormat.formatToParts(instant).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
export function rosterWindow(now: Date): { from: string; to: string; fromDate: string; toDate: string } {
  const from = zurichWallTime(now);
  const to = zurichWallTime(new Date(now.getTime() + ROSTER_HOURS * 3600_000));
  return { from, to, fromDate: from.slice(0, 10), toDate: to.slice(0, 10) };
}

const hhmm = (t: string | null) => (t && /^\d{2}:\d{2}/.test(t) ? t.slice(0, 5) : "");
const personName = (p: { first_name: string | null; last_name: string | null } | null) =>
  p ? `${p.first_name ?? ""} ${p.last_name ?? ""}`.trim() : "";
const sportLabel = (s: string | null | undefined) =>
  s === "ski" ? "Ski" : s === "snowboard" ? "Snowboard" : undefined;

export const UNASSIGNED = "Noch nicht zugewiesen";

export function buildEmergencyRoster(input: RosterInput, now: Date): EmergencyRoster {
  const win = rosterWindow(now);
  const teacherName = new Map(input.instructors.map((i) => [i.id, personName(i) || "Lehrperson ohne Namen"]));
  const teacher = (id: string | null) => (id ? teacherName.get(id) ?? "Lehrperson unbekannt" : UNASSIGNED);
  const inWindow = (date: string, start: string, end: string) => {
    if (date < win.fromDate || date > win.toDate) return false;
    if (!start || !end) return true; // unknown time on a covered day stays visible
    return `${date}T${end}` > win.from && `${date}T${start}` < win.to;
  };

  const namesByAppointment = new Map<string, { names: string[]; sport: string | null }>();
  for (const link of input.appointmentParticipants) {
    const name = personName(link.participant);
    if (!name) throw new RosterIncompleteError("Teilnehmerdaten einer Privatlektion fehlen.");
    const cur = namesByAppointment.get(link.appointment_id) ?? { names: [], sport: link.participant?.sport ?? null };
    if (!cur.names.includes(name)) cur.names.push(name);
    namesByAppointment.set(link.appointment_id, cur);
  }

  const merged = new Map<string, RosterEntry>();
  for (const row of input.items) {
    if (!row.instructor_id && !row.appointment_id) continue; // not a scheduled lesson line
    if (!row.ticket) throw new RosterIncompleteError("Buchungsdaten einer Lektion fehlen.");
    if (RELEASED.has(row.ticket.status ?? "") || RELEASED.has(row.status ?? "")) continue;
    const start = hhmm(row.time_start), end = hhmm(row.time_end);
    if (!inWindow(row.date, start, end)) continue;

    let names: string[]; let sport: string | null;
    if (row.appointment_id) {
      const linked = namesByAppointment.get(row.appointment_id);
      if (!linked) throw new RosterIncompleteError("Teilnehmer einer Privatlektion konnten nicht geladen werden.");
      names = linked.names; sport = linked.sport;
    } else {
      const name = personName(row.participant);
      names = name ? [name] : []; sport = row.participant?.sport ?? null;
    }
    // One block per real lesson: canonical appointment, shared lesson, or same teacher/time slot.
    const key = row.appointment_id
      ? `a:${row.appointment_id}`
      : row.ticket.master_booking_id
        ? `m:${row.ticket.master_booking_id}:${row.date}:${start}`
        : `s:${row.instructor_id}:${row.date}:${start}:${end}`;
    const flags: string[] = [];
    if (PROVISIONAL.has(row.ticket.status ?? "")) flags.push("Provisorisch");
    if (!start || !end) flags.push("Zeit nicht erfasst");
    const existing = merged.get(key);
    if (existing) {
      const all = existing.label ? existing.label.split(", ") : [];
      for (const n of names) if (!all.includes(n)) all.push(n);
      existing.label = all.join(", ");
      existing.participants = all.length || existing.participants;
      if (row.ticket.ticket_number && !(existing.ticket ?? "").split(", ").includes(row.ticket.ticket_number)) {
        existing.ticket = [existing.ticket, row.ticket.ticket_number].filter(Boolean).join(", ");
      }
      for (const f of flags) if (!existing.flags.includes(f)) existing.flags.push(f);
      continue;
    }
    merged.set(key, {
      date: row.date, start, end,
      kind: row.appointment_id || row.item_type === "private" ? "private" : "lesson",
      teacher: teacher(row.instructor_id),
      meetingPoint: (row.meeting_point ?? "").trim(),
      label: names.join(", "),
      sport: sportLabel(sport),
      ticket: row.ticket.ticket_number ?? undefined,
      participants: names.length || undefined,
      flags,
    });
  }

  const entries: RosterEntry[] = [...merged.values()];
  for (const g of input.groups) {
    if (RELEASED.has(g.status ?? "")) continue;
    if (!g.course) throw new RosterIncompleteError("Kursdaten eines Gruppenkurses fehlen.");
    if (g.course.is_internal) continue; // office shifts are not lessons
    const start = hhmm(g.start_time), end = hhmm(g.end_time);
    if (!inWindow(g.date, start, end)) continue;
    entries.push({
      date: g.date, start, end, kind: "group",
      teacher: teacher(g.instructor_id),
      assistant: g.assistant_instructor_id ? teacher(g.assistant_instructor_id) : undefined,
      meetingPoint: (g.course.meeting_point ?? "").trim(),
      label: (g.course.name ?? "").trim() || "Gruppenkurs",
      participants: g.current_participants ?? undefined,
      flags: !start || !end ? ["Zeit nicht erfasst"] : [],
    });
  }

  entries.sort((a, b) =>
    a.date.localeCompare(b.date) || a.start.localeCompare(b.start) ||
    a.teacher.localeCompare(b.teacher, "de") || a.label.localeCompare(b.label, "de"));

  return {
    v: ROSTER_VERSION,
    generatedAt: now.toISOString(),
    timeZone: ROSTER_TIME_ZONE,
    from: win.from, to: win.to, hours: ROSTER_HOURS,
    counts: {
      total: entries.length,
      private: entries.filter((e) => e.kind !== "group").length,
      group: entries.filter((e) => e.kind === "group").length,
      unassigned: entries.filter((e) => e.teacher === UNASSIGNED).length,
    },
    entries,
  };
}
