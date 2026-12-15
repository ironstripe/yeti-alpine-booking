# Notfallplan – encrypted 72h emergency roster

Office/admin only. Page: Einstellungen → Notfallplan (`/settings/emergency-plan`). Browser-only; no backend, schema or
Edge Function change.

## What it does
- Reads the lessons of the next 72 hours (Europe/Zurich wall time, real elapsed time across clock changes) with the
  signed-in user's own access: `ticket_items` (lines with a teacher or a canonical appointment), their
  `private_appointment_participants`, `group_course_instances` (non-internal) and the staff instructor directory.
- Output fields only: date, start/end, kind (Privat / Lektion / Gruppenkurs), teacher (or «Noch nicht zugewiesen»),
  assistant, meeting point, participant names or course name, sport, ticket number, participant count, flags
  (Provisorisch, Zeit nicht erfasst). No contacts, birth dates, prices, payment state or notes.
- Cancelled/storno/expired lines and cancelled or internal course sessions are left out. One block per canonical
  appointment / shared lesson / same teacher+slot.
- File: one self-contained HTML viewer holding only ciphertext. AES-256-GCM, fresh 96-bit nonce per file, random
  16-byte salt per activation, PBKDF2-SHA256 with 600 000 iterations; header bound as additional data. CSP
  `default-src 'none'` with hashed inline script/style; decrypted text is rendered through `textContent` only.
- Automatic mode (separate opt-in checkbox): File System Access picker → the same file is rewritten every 30 minutes
  while a YETI tab stays open and signed in. Key (non-extractable), file handle and timer live in memory only and are
  dropped on logout, user change, lost office/admin role, manual stop or reload. The passphrase itself is not kept.
- Manual fallback: one encrypted file through the normal browser download.

## Protection of an existing good file
A run replaces the file only after: role re-check → every read succeeded and paginated to an empty page → roster
built without missing relations → file built and decrypted back to the identical roster → swap-file write closed.
Any failure, a missing write permission or a result with zero lessons leaves the file untouched and is shown on the
page; an empty plan is written only via «Leeren Plan trotzdem schreiben».

## Limitations
- Automatic mode needs Chrome or Edge on a computer and YETI in its own tab; it does not work in Firefox, Safari,
  phones or an embedded preview frame. After a reload, browser restart or logout it must be set up again.
- Refreshes happen only while a YETI tab is open; a sleeping computer or closed tab leaves the file at its last
  state. The viewer shows the timestamp and warns when it is older than two hours or the coverage has passed.
- Status and failures are visible on the Notfallplan page only; there is no alert on other pages.
- The passphrase cannot be recovered. A new activation with another passphrase replaces the file for the old one.
- Group courses show course name and participant count, not participant names. Legacy lines without a stored
  meeting point show «nicht erfasst». The 981 imported legacy lines carry no meeting point in the data.
- A drastically reduced but non-empty result cannot be distinguished from real cancellations and is written.
- The file is as strong as its passphrase (minimum 16 characters, 8 distinct). Anyone with file and passphrase can
  read it; there is no revocation. Once opened, the decrypted roster can be printed or saved by that person.
- The app's existing offline cache (service worker, up to 1 hour, on the published site) stores recently loaded
  scheduler responses unencrypted. This export deletes its own lesson reads from that cache after each run, but the
  cache itself predates this feature and was not changed; the normal scheduler still uses it.
- Not checked: real File System Access picker and a real disk (headless tests use an in-page stand-in), Firefox/Safari
  viewers, real production data volume, the published build.

## Tests (synthetic data only)
- `bun test tests/emergencyRoster.test.ts` – 72h window incl. clock change, coverage boundaries, private/group/
  unassigned, exclusions, allowed fields only, incomplete data aborts, encryption parameters, offline decryption with
  passphrase alone, wrong passphrase, tampering, nonce/salt freshness.
- `bun test tests/emergencyController.test.ts` – no overwrite on failed read, empty result, failed write, missing
  permission; 30-minute refresh; stop on logout, user change, lost role.
- `tests/emergencyViewerBrowser.py` – exported file opened from disk with the network off: wrong/correct passphrase,
  timestamp, coverage, text-only rendering, zero network requests.
- `tests/emergencyPlanBrowser.py` – the page in the running app as a signed-in office test user with intercepted
  lesson reads and a stand-in file picker.
