import { describe, expect, test } from "bun:test";
import { buildEmergencyRoster, RosterIncompleteError, rosterWindow, UNASSIGNED, type RosterInput } from "../src/lib/emergency/roster";
import { buildVerifiedFile, buildViewerHtml, deriveEmergencyKey, encryptRoster, passphraseProblem, PBKDF2_ITERATIONS, type EncryptedPayload } from "../src/lib/emergency/crypto";
import { VIEWER_JS } from "../src/lib/emergency/viewer";

// Synthetic people only. 2027-01-10 11:00 UTC = 12:00 in Zurich (winter time).
const NOW = new Date("2027-01-10T11:00:00Z");
const ticket = (n: string, status = "confirmed", master: string | null = null) => ({ status, ticket_number: n, master_booking_id: master });
const person = (first: string, last: string, sport = "ski") => ({ first_name: first, last_name: last, sport });
const item = (o: Partial<RosterInput["items"][number]> & { id: string; date: string }) => ({
  time_start: "10:00:00", time_end: "12:00:00", status: "booked", item_type: "private", instructor_id: "t1",
  appointment_id: null, meeting_point: "Sammelplatz Gorfion", ticket: ticket("T1"), participant: person("Anna", "Muster"), ...o,
});
const group = (o: Partial<RosterInput["groups"][number]> & { id: string; date: string }) => ({
  start_time: "14:00:00", end_time: "16:00:00", status: "scheduled", instructor_id: "t2", assistant_instructor_id: null,
  current_participants: 6, course: { name: "Snowboard Anfänger", meeting_point: "Malbipark", is_internal: false }, ...o,
});
const instructors = [{ id: "t1", first_name: "Tina", last_name: "Test" }, { id: "t2", first_name: "Urs", last_name: "Beispiel" }];
const input = (p: Partial<RosterInput>): RosterInput => ({ items: [], appointmentParticipants: [], groups: [], instructors, ...p });

describe("72h coverage in Europe/Zurich", () => {
  test("window is exactly 72 hours of Zurich wall time", () => {
    expect(rosterWindow(NOW)).toEqual({ from: "2027-01-10T12:00", to: "2027-01-13T12:00", fromDate: "2027-01-10", toDate: "2027-01-13" });
  });
  test("window follows real elapsed time across the spring clock change", () => {
    expect(rosterWindow(new Date("2027-03-27T11:00:00Z"))).toMatchObject({ from: "2027-03-27T12:00", to: "2027-03-30T13:00" });
  });
  test("includes running and upcoming lessons, excludes finished and later ones", () => {
    const r = buildEmergencyRoster(input({ items: [
      item({ id: "past", date: "2027-01-10", time_start: "09:00:00", time_end: "11:00:00", ticket: ticket("PAST") }),
      item({ id: "running", date: "2027-01-10", time_start: "11:00:00", time_end: "13:00:00", ticket: ticket("RUN") }),
      item({ id: "lastday", date: "2027-01-13", time_start: "10:00:00", time_end: "12:00:00", ticket: ticket("LAST") }),
      item({ id: "after", date: "2027-01-13", time_start: "12:00:00", time_end: "14:00:00", ticket: ticket("AFTER") }),
      item({ id: "nextday", date: "2027-01-14", ticket: ticket("NEXT") }),
    ] }), NOW);
    expect(r.entries.map((e) => e.ticket)).toEqual(["RUN", "LAST"]);
    expect(r).toMatchObject({ hours: 72, timeZone: "Europe/Zurich", generatedAt: NOW.toISOString(), counts: { total: 2 } });
  });
});

describe("roster content", () => {
  test("private and group lessons with time, meeting point and teacher", () => {
    const r = buildEmergencyRoster(input({
      items: [item({ id: "p", date: "2027-01-11" })],
      groups: [group({ id: "g", date: "2027-01-11", assistant_instructor_id: "t1" })],
    }), NOW);
    expect(r.entries).toEqual([
      { date: "2027-01-11", start: "10:00", end: "12:00", kind: "private", teacher: "Tina Test", meetingPoint: "Sammelplatz Gorfion",
        label: "Anna Muster", sport: "Ski", ticket: "T1", participants: 1, flags: [] },
      { date: "2027-01-11", start: "14:00", end: "16:00", kind: "group", teacher: "Urs Beispiel", assistant: "Tina Test",
        meetingPoint: "Malbipark", label: "Snowboard Anfänger", participants: 6, flags: [] },
    ]);
    expect(r.counts).toEqual({ total: 2, private: 1, group: 1, unassigned: 0 });
  });
  test("one block per canonical appointment with all its participants", () => {
    const r = buildEmergencyRoster(input({
      items: [item({ id: "a", date: "2027-01-11", appointment_id: "ap1" }), item({ id: "b", date: "2027-01-11", appointment_id: "ap1" })],
      appointmentParticipants: [
        { appointment_id: "ap1", participant: person("Anna", "Muster") }, { appointment_id: "ap1", participant: person("Ben", "Muster") }],
    }), NOW);
    expect(r.entries).toHaveLength(1);
    expect(r.entries[0]).toMatchObject({ label: "Anna Muster, Ben Muster", participants: 2 });
  });
  test("lesson without teacher stays visible as unassigned", () => {
    const r = buildEmergencyRoster(input({
      items: [item({ id: "a", date: "2027-01-11", appointment_id: "ap1", instructor_id: null })],
      appointmentParticipants: [{ appointment_id: "ap1", participant: person("Anna", "Muster") }],
      groups: [group({ id: "g", date: "2027-01-11", instructor_id: null })],
    }), NOW);
    expect(r.entries.map((e) => e.teacher)).toEqual([UNASSIGNED, UNASSIGNED]);
    expect(r.counts.unassigned).toBe(2);
  });
  test("cancelled, expired, internal and non-lesson lines are left out; provisional is flagged", () => {
    const r = buildEmergencyRoster(input({
      items: [
        item({ id: "c1", date: "2027-01-11", ticket: ticket("C1", "cancelled") }),
        item({ id: "c2", date: "2027-01-11", status: "storno", ticket: ticket("C2") }),
        item({ id: "c3", date: "2027-01-11", ticket: ticket("C3", "expired") }),
        item({ id: "lunch", date: "2027-01-11", instructor_id: null, item_type: "group", ticket: ticket("LUNCH") }),
        item({ id: "prov", date: "2027-01-11", ticket: ticket("PROV", "provisional") }),
      ],
      groups: [
        group({ id: "gc", date: "2027-01-11", status: "cancelled" }),
        group({ id: "gi", date: "2027-01-11", course: { name: "Bürodienst", meeting_point: null, is_internal: true } }),
      ],
    }), NOW);
    expect(r.entries.map((e) => [e.ticket, e.flags])).toEqual([["PROV", ["Provisorisch"]]]);
  });
  test("output carries only the allowed fields", () => {
    const rich = { ...item({ id: "p", date: "2027-01-11" }), unit_price: 190, line_total: 190, internal_notes: "geheim",
      participant: { ...person("Anna", "Muster"), birth_date: "2015-05-05", phone: "+41 79 000 00 00", email: "anna@example.com" },
      ticket: { ...ticket("T1"), paid_amount: 190, total_amount: 190, customer: { email: "kunde@example.com", phone: "+41 79 111 11 11" } } };
    const json = JSON.stringify(buildEmergencyRoster(input({ items: [rich as never] }), NOW));
    for (const forbidden of ["2015-05-05", "+41", "example.com", "190", "geheim", "paid", "price"]) expect(json).not.toContain(forbidden);
    const allowed = ["date", "start", "end", "kind", "teacher", "assistant", "meetingPoint", "label", "sport", "ticket", "participants", "flags"];
    for (const e of JSON.parse(json).entries) for (const k of Object.keys(e)) expect(allowed).toContain(k);
  });
  test("incomplete data aborts instead of producing a thinner roster", () => {
    expect(() => buildEmergencyRoster(input({ items: [item({ id: "a", date: "2027-01-11", appointment_id: "ap-missing" })] }), NOW))
      .toThrow(RosterIncompleteError);
    expect(() => buildEmergencyRoster(input({ items: [item({ id: "a", date: "2027-01-11", ticket: null })] }), NOW)).toThrow(RosterIncompleteError);
    expect(() => buildEmergencyRoster(input({ groups: [group({ id: "g", date: "2027-01-11", course: null })] }), NOW)).toThrow(RosterIncompleteError);
  });
});

describe("encryption", () => {
  const PASS = "korrekt pferd batterie klammer";
  const roster = buildEmergencyRoster(input({ items: [item({ id: "p", date: "2027-01-11" })], groups: [group({ id: "g", date: "2027-01-11" })] }), NOW);
  const payloadOf = (html: string) => JSON.parse(html.match(/id="payload">([^<]+)</)![1]) as EncryptedPayload;
  const b = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  // Independent decryption with the passphrase only, as the offline viewer does it.
  const open = async (p: EncryptedPayload, pass: string) => {
    const m = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveKey"]);
    const k = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: b(p.salt), iterations: p.iter }, m, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b(p.iv), additionalData: new TextEncoder().encode(p.aad) }, k, b(p.ct))));
  };

  test("passphrase rules", () => {
    expect(passphraseProblem("kurz")).not.toBeNull();
    expect(passphraseProblem("aaaaaaaaaaaaaaaaaaaa")).not.toBeNull();
    expect(passphraseProblem(PASS)).toBeNull();
  });
  test("file holds no plaintext and decrypts offline with the passphrase alone", async () => {
    const key = await deriveEmergencyKey(PASS);
    const html = await buildVerifiedFile(roster, key);
    for (const plain of ["Anna", "Muster", "Tina", "Beispiel", "Gorfion", "Malbipark", "Snowboard Anfänger", "T1\""]) expect(html).not.toContain(plain);
    expect(html).not.toMatch(/https?:\/\//);
    expect(html).not.toMatch(/<(link|img|iframe)\b|\bsrc=|\bfetch\(|XMLHttpRequest|import\(/);
    expect(html).toContain("default-src 'none'");
    const p = payloadOf(html);
    expect(p).toMatchObject({ kdf: "PBKDF2-SHA256", cipher: "AES-256-GCM", iter: PBKDF2_ITERATIONS, createdAt: NOW.toISOString() });
    expect(p.iter).toBeGreaterThanOrEqual(600_000);
    expect(b(p.salt)).toHaveLength(16);
    expect(b(p.iv)).toHaveLength(12);
    expect(await open(p, PASS)).toEqual(roster);
  });
  test("wrong passphrase and tampering fail", async () => {
    const p = await encryptRoster(roster, await deriveEmergencyKey(PASS));
    await expect(open(p, "korrekt pferd batterie klammeR")).rejects.toThrow();
    const ct = b(p.ct); ct[5] ^= 1;
    await expect(open({ ...p, ct: btoa(String.fromCharCode(...ct)) }, PASS)).rejects.toThrow();
    await expect(open({ ...p, aad: p.aad.replace("600000", "1") }, PASS)).rejects.toThrow();
  });
  test("fresh nonce per file, fresh salt per key, weak iteration counts refused", async () => {
    const key = await deriveEmergencyKey(PASS);
    const [a, c] = [await encryptRoster(roster, key), await encryptRoster(roster, key)];
    expect(a.iv).not.toBe(c.iv);
    expect(a.ct).not.toBe(c.ct);
    expect((await encryptRoster(roster, await deriveEmergencyKey(PASS))).salt).not.toBe(a.salt);
    await expect(deriveEmergencyKey(PASS, undefined, 100_000)).rejects.toThrow();
  });
  test("viewer never writes decrypted text as HTML", async () => {
    expect(VIEWER_JS).not.toMatch(/innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\(|new Function/);
    expect(await buildViewerHtml(await encryptRoster(roster, await deriveEmergencyKey(PASS)))).toContain("script-src 'sha256-");
  });
});
