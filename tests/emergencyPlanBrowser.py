"""Notfallplan page in the running app as a signed-in office user. Lesson reads are intercepted with
synthetic rows; the file picker is replaced by an in-page stand-in so written bytes can be inspected."""
import asyncio, json, datetime
from pathlib import Path
from urllib.parse import urlparse, parse_qs
from zoneinfo import ZoneInfo
from playwright.async_api import async_playwright, expect
from lovable_playwright_defaults import signed_in_context

OUT = Path(__file__).parent; SHOTS = OUT / "screenshots"; SHOTS.mkdir(parents=True, exist_ok=True)
PASS = "korrekt pferd batterie klammer"
DAY = (datetime.datetime.now(ZoneInfo("Europe/Zurich")) + datetime.timedelta(days=1)).strftime("%Y-%m-%d")
ITEMS = [{"id": "i1", "date": DAY, "time_start": "10:00:00", "time_end": "12:00:00", "status": "booked", "item_type": "private",
          "instructor_id": "t1", "appointment_id": None, "meeting_point": "Sammelplatz Gorfion",
          "ticket": {"status": "confirmed", "ticket_number": "T-SYN-1", "master_booking_id": None},
          "participant": {"first_name": "Anna", "last_name": "Muster", "sport": "ski"}}]
GROUPS = [{"id": "g1", "date": DAY, "start_time": "14:00:00", "end_time": "16:00:00", "status": "scheduled", "instructor_id": "t1",
           "assistant_instructor_id": None, "current_participants": 6,
           "course": {"name": "Snowboard Anfänger", "meeting_point": "Malbipark", "is_internal": False}}]
TEACHERS = [{"id": "t1", "first_name": "Tina", "last_name": "Test", "status": "active"}]
PICKER = """
window.__writes = []; window.__aborts = 0; window.__failWrite = false;
window.showSaveFilePicker = async () => ({ name: 'yeti-notfallplan.html', queryPermission: async () => 'granted',
  createWritable: async () => { let buf = ''; return {
    write: async (d) => { buf += d; },
    close: async () => { if (window.__failWrite) throw new Error('Datenträger voll'); window.__writes.push(buf); },
    abort: async () => { window.__aborts++; } }; } });
"""
DECRYPT = """async ([html, pass]) => {
  const P = JSON.parse(html.match(/id="payload">([^<]+)</)[1]);
  const b = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), e = new TextEncoder();
  const m = await crypto.subtle.importKey('raw', e.encode(pass), 'PBKDF2', false, ['deriveKey']);
  const k = await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:b(P.salt),iterations:P.iter}, m, {name:'AES-GCM',length:256}, false, ['decrypt']);
  const r = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b(P.iv),additionalData:e.encode(P.aad)}, k, b(P.ct))));
  return { iter: P.iter, iv: P.iv, salt: P.salt, roster: r };
}"""
expect.set_options(timeout=20_000)

async def main():
    mode = {"v": "data"}
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True)
        context = await signed_in_context(browser, viewport={"width": 1280, "height": 1800}, accept_downloads=True)
        async def data(route):
            url = urlparse(route.request.url); offset = int(parse_qs(url.query).get("offset", ["0"])[0])
            if mode["v"] == "error": return await route.fulfill(status=500, content_type="application/json", body=json.dumps({"message": "Synthetischer Serverfehler"}))
            rows = [] if mode["v"] == "empty" or offset > 0 else (ITEMS if url.path.endswith("ticket_items") else GROUPS)
            await route.fulfill(content_type="application/json", body=json.dumps(rows))
        await context.route("**/rest/v1/ticket_items?*", data)
        await context.route("**/rest/v1/group_course_instances?*", data)
        await context.route("**/rest/v1/rpc/instructors_ops_list*", lambda r: r.fulfill(content_type="application/json", body=json.dumps(TEACHERS)))
        page = await context.new_page()
        await page.add_init_script(PICKER)
        page.on("pageerror", lambda e: print("PAGEERROR:", e))
        try:
            await page.goto("http://localhost:8080/settings/emergency-plan", wait_until="domcontentloaded")
            await expect(page.get_by_role("heading", name="Notfallplan", exact=True)).to_be_visible()
            await expect(page.get_by_role("link", name="Notfallplan")).to_be_visible()
            await page.get_by_role("button", name="Überspringen").click()  # first-visit tour of a new test user
            await expect(page.get_by_role("dialog")).to_have_count(0)
            start = page.get_by_role("button", name="Zieldatei wählen und starten")
            dl = page.get_by_role("button", name="Verschlüsselt herunterladen")
            await expect(start).to_be_disabled(); await expect(dl).to_be_disabled()
            print("check 1 ok: page opens for office user, nothing enabled without passphrase")

            await page.get_by_label("Passphrase", exact=True).fill("zukurz")
            await expect(page.get_by_text("Mindestens 16 Zeichen, zum Beispiel vier zufällige Wörter.")).to_have_class("text-sm text-destructive")
            await page.get_by_label("Passphrase", exact=True).fill(PASS)
            await page.get_by_label("Passphrase wiederholen").fill(PASS + "x")
            await expect(page.get_by_text("Die Eingaben stimmen nicht überein.")).to_be_visible()
            await page.get_by_label("Passphrase wiederholen").fill(PASS)
            await expect(start).to_be_disabled()  # separate opt-in still missing
            await expect(dl).to_be_enabled()
            await page.get_by_label("Dies ist ein vertrauenswürdiger Bürocomputer").check()
            await start.click()
            status = page.get_by_test_id("emergency-status")
            await expect(status.get_by_text("Letzter erfolgreicher Stand")).to_be_visible()
            await expect(status.get_by_text("2 Lektionen")).to_be_visible()
            await expect(status.get_by_text("Zieldatei «yeti-notfallplan.html»")).to_be_visible()
            await expect(page.get_by_label("Passphrase", exact=True)).to_have_value("")
            writes = await page.evaluate("window.__writes")
            assert len(writes) == 1 and all(x not in writes[0] for x in ["Tina", "Anna", "Gorfion", "Malbipark", "T-SYN"])
            first = await page.evaluate(DECRYPT, [writes[0], PASS])
            assert first["iter"] >= 600000
            e = first["roster"]["entries"]
            assert [(x["kind"], x["start"], x["teacher"], x["meetingPoint"], x["label"]) for x in e] == [
                ("private", "10:00", "Tina Test", "Sammelplatz Gorfion", "Anna Muster"), ("group", "14:00", "Tina Test", "Malbipark", "Snowboard Anfänger")], e
            await page.screenshot(path=str(SHOTS / "1_active.png"))
            print("check 2 ok: opt-in + passphrase writes one encrypted file that decrypts to both lessons; passphrase fields cleared")

            refresh = page.get_by_role("button", name="Jetzt aktualisieren")
            mode["v"] = "error"; await refresh.click()
            await expect(status.get_by_text("Die bestehende Datei wurde nicht überschrieben.")).to_be_visible()
            await expect(status.get_by_text("Letzter erfolgreicher Stand")).to_be_visible()
            assert len(await page.evaluate("window.__writes")) == 1
            print("check 3 ok: server error leaves the file untouched and is shown")

            mode["v"] = "empty"; await refresh.click()
            await expect(status.get_by_text("Keine Lektionen gefunden")).to_be_visible()
            assert len(await page.evaluate("window.__writes")) == 1
            print("check 4 ok: empty result leaves the file untouched")

            mode["v"] = "data"; await page.evaluate("window.__failWrite = true"); await refresh.click()
            await expect(status.get_by_text("Datenträger voll")).to_be_visible()
            assert len(await page.evaluate("window.__writes")) == 1 and await page.evaluate("window.__aborts") == 1
            print("check 5 ok: failed write is aborted, file untouched")

            await page.evaluate("window.__failWrite = false"); await refresh.click()
            await expect(status.get_by_text("Datenträger voll")).to_have_count(0)
            await expect(status.get_by_text("Keine Lektionen gefunden")).to_have_count(0)
            writes = await page.evaluate("window.__writes")
            second = await page.evaluate(DECRYPT, [writes[1], PASS])
            assert len(writes) == 2 and second["iv"] != first["iv"] and second["salt"] == first["salt"]
            print("check 6 ok: next good refresh replaces the file with a fresh nonce")

            stored = await page.evaluate("""async () => JSON.stringify([Object.entries(localStorage), Object.entries(sessionStorage),
                (await indexedDB.databases()).map(d => d.name), document.cookie])""")
            assert all(x not in stored for x in [PASS, "Anna Muster", "Tina Test"]), "secret or roster text in browser storage"
            print("check 7 ok: no passphrase or roster text in browser storage; databases:", json.loads(stored)[2])

            await page.get_by_label("Passphrase", exact=True).fill(PASS)
            await page.get_by_label("Passphrase wiederholen").fill(PASS)
            async with page.expect_download() as info:
                await dl.click()
            d = await info.value; target = OUT / "download.html"; await d.save_as(str(target)); text = target.read_text()
            assert d.suggested_filename.startswith("yeti-notfallplan-") and "Tina" not in text and 'id="payload"' in text
            assert len((await page.evaluate(DECRYPT, [text, PASS]))["roster"]["entries"]) == 2
            print("check 8 ok: manual download", d.suggested_filename, "is encrypted and decrypts")

            await page.get_by_role("button", name="Beenden und Schlüssel verwerfen").click()
            await expect(page.get_by_test_id("emergency-status")).to_have_count(0)
            await expect(page.get_by_text("Der Schlüssel wurde verworfen.")).to_be_visible()
            await page.screenshot(path=str(SHOTS / "2_stopped.png"))
            print("check 9 ok: stopping removes the active export")

            await context.set_viewport_size({"width": 390, "height": 900}) if hasattr(context, "set_viewport_size") else await page.set_viewport_size({"width": 390, "height": 900})
            await expect(dl).to_be_visible()
            await dl.screenshot(path=str(SHOTS / "3_mobile_button.png"))
            await page.screenshot(path=str(SHOTS / "3_mobile.png"))
            print("check 10 ok: usable at phone width")
        except Exception:
            print("FAILED at", page.url); print(await page.locator("body").aria_snapshot())
            await page.screenshot(path=str(SHOTS / "failure.png")); raise
        await browser.close()

asyncio.run(main())
