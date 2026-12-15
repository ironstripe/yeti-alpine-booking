// Writes a synthetic encrypted Notfallplan file for tests/emergencyViewerBrowser.py.
import { buildEmergencyRoster } from "../src/lib/emergency/roster";
import { buildVerifiedFile, deriveEmergencyKey } from "../src/lib/emergency/crypto";

const [out, passphrase] = process.argv.slice(2);
const now = new Date();
const day = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Zurich" }).format(new Date(now.getTime() + 24 * 3600_000));
const roster = buildEmergencyRoster({
  instructors: [{ id: "t1", first_name: "Tina", last_name: "Test" }],
  appointmentParticipants: [],
  items: [{
    id: "p", date: day, time_start: "10:00:00", time_end: "12:00:00", status: "booked", item_type: "private", instructor_id: "t1",
    appointment_id: null, meeting_point: "Sammelplatz Gorfion", ticket: { status: "confirmed", ticket_number: "T-SYN-1", master_booking_id: null },
    participant: { first_name: "<img src=x onerror=window.__xss=1>", last_name: "Muster", sport: "ski" },
  }],
  groups: [{
    id: "g", date: day, start_time: "14:00:00", end_time: "16:00:00", status: "scheduled", instructor_id: null, assistant_instructor_id: null,
    current_participants: 6, course: { name: "Snowboard Anfänger", meeting_point: "Malbipark", is_internal: false },
  }],
}, now);
await Bun.write(out, await buildVerifiedFile(roster, await deriveEmergencyKey(passphrase)));
console.log(JSON.stringify({ from: roster.from, to: roster.to, total: roster.counts.total }));
