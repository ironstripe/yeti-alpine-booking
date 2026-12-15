/**
 * Notfallplan: loads the rows for the 72h roster with the signed-in office user's own access
 * (same tables the scheduler reads, no extra rights). Any failed or incomplete read throws, so a
 * partial result can never replace an existing good backup.
 */
import { supabase } from "@/integrations/supabase/client";
import { fetchInstructors } from "@/lib/instructorsApi";
import {
  buildEmergencyRoster, rosterWindow, RosterIncompleteError,
  type EmergencyRoster, type RosterAppointmentParticipantRow, type RosterGroupRow, type RosterItemRow,
} from "./roster";

const PAGE = 500;
const MAX_ROWS = 20_000;
const REST_CACHE = "supabase-rest-cache";
const ROSTER_TABLES = ["ticket_items", "private_appointment_participants", "group_course_instances"];

type Page<T> = PromiseLike<{ data: T[] | null; error: { message: string } | null }>;

/** Reads every matching row; continues by rows actually received until an empty page. */
async function readAll<T>(page: (from: number, to: number) => Page<T>): Promise<T[]> {
  const rows: T[] = [];
  for (;;) {
    const { data, error } = await page(rows.length, rows.length + PAGE - 1);
    if (error) throw new Error(error.message);
    if (!data) throw new RosterIncompleteError("Der Server hat keine Daten geliefert.");
    if (data.length === 0) return rows;
    rows.push(...data);
    if (rows.length > MAX_ROWS) throw new RosterIncompleteError("Unerwartet viele Einträge – Export abgebrochen.");
  }
}

/** The app's offline cache must not keep a readable copy of what this export loaded. */
async function purgeOfflineCopies(): Promise<void> {
  try {
    if (typeof caches === "undefined" || !(await caches.has(REST_CACHE))) return;
    const cache = await caches.open(REST_CACHE);
    for (const req of await cache.keys()) {
      if (ROSTER_TABLES.some((t) => new URL(req.url).pathname.endsWith(`/rest/v1/${t}`))) await cache.delete(req);
    }
  } catch { /* cache API unavailable: nothing was stored through it */ }
}

export async function assertOfficeAccess(expectedUserId: string): Promise<void> {
  const { data: session, error } = await supabase.auth.getSession();
  if (error || !session.session || session.session.user.id !== expectedUserId) throw new EmergencyAccessError("Nicht mehr angemeldet.");
  const { data: roles, error: roleError } = await supabase.from("user_roles").select("role").eq("user_id", expectedUserId);
  if (roleError) throw new Error(roleError.message);
  if (!(roles ?? []).some((r) => r.role === "office" || r.role === "admin")) throw new EmergencyAccessError("Nur für Büro und Admin.");
}
export class EmergencyAccessError extends Error {
  constructor(message: string) { super(message); this.name = "EmergencyAccessError"; }
}

export async function fetchEmergencyRoster(now = new Date()): Promise<EmergencyRoster> {
  const win = rosterWindow(now);
  try {
    const [itemsRaw, groupsRaw, instructors] = await Promise.all([
      readAll<Record<string, unknown>>((from, to) => supabase
        .from("ticket_items")
        .select(`id, date, time_start, time_end, status, item_type, instructor_id, appointment_id, meeting_point,
          ticket:tickets!inner(status, ticket_number, master_booking_id),
          participant:customer_participants(first_name, last_name, sport)`)
        .gte("date", win.fromDate).lte("date", win.toDate)
        .or("instructor_id.not.is.null,appointment_id.not.is.null")
        .order("id").range(from, to) as unknown as Page<Record<string, unknown>>),
      readAll<Record<string, unknown>>((from, to) => supabase
        .from("group_course_instances")
        .select(`id, date, start_time, end_time, status, instructor_id, assistant_instructor_id, current_participants,
          course:group_courses!inner(name, meeting_point, is_internal)`)
        .gte("date", win.fromDate).lte("date", win.toDate)
        .order("id").range(from, to) as unknown as Page<Record<string, unknown>>),
      fetchInstructors(),
    ]);
    const items = itemsRaw as unknown as RosterItemRow[];
    const appointmentIds = [...new Set(items.map((i) => i.appointment_id).filter((v): v is string => !!v))];
    const appointmentParticipants: RosterAppointmentParticipantRow[] = [];
    for (let i = 0; i < appointmentIds.length; i += 80) {
      const chunk = appointmentIds.slice(i, i + 80);
      appointmentParticipants.push(...await readAll<RosterAppointmentParticipantRow>((from, to) => supabase
        .from("private_appointment_participants")
        .select("appointment_id, participant_id, participant:customer_participants(first_name, last_name, sport)")
        .in("appointment_id", chunk)
        .order("appointment_id").order("participant_id").range(from, to) as unknown as Page<RosterAppointmentParticipantRow>));
    }
    return buildEmergencyRoster({
      items, appointmentParticipants, groups: groupsRaw as unknown as RosterGroupRow[],
      instructors: instructors.map((i) => ({ id: i.id, first_name: i.first_name, last_name: i.last_name })),
    }, now);
  } finally {
    await purgeOfflineCopies();
  }
}
