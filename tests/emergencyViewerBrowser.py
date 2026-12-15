"""Notfallplan: the exported file opened from disk with the network switched off (synthetic data).
Checks wrong passphrase, correct passphrase, coverage text, text-only rendering and zero network use."""
import asyncio, json, subprocess, sys
from pathlib import Path
from playwright.async_api import async_playwright, expect

ROOT = Path("/dev-server")
OUT = Path("/tmp/browser/emergency-viewer"); SHOTS = OUT / "screenshots"; SHOTS.mkdir(parents=True, exist_ok=True)
FILE = OUT / "yeti-notfallplan.html"
PASS = "korrekt pferd batterie klammer"
expect.set_options(timeout=15_000)

async def main():
    meta = json.loads(subprocess.run(["bun", "tests/emergencyViewerFixture.ts", str(FILE), PASS], cwd=ROOT, check=True, capture_output=True, text=True).stdout)
    raw = FILE.read_text()
    assert "Tina" not in raw and "Gorfion" not in raw and "Muster" not in raw, "plaintext in file"
    print("check 1 ok: file on disk holds no readable roster text,", len(raw), "bytes")
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True)
        context = await browser.new_context(viewport={"width": 1280, "height": 1800})
        await context.set_offline(True)
        page = await context.new_page()
        problems, requests = [], []
        page.on("pageerror", lambda e: problems.append(f"pageerror {e}"))
        page.on("console", lambda m: m.type == "error" and problems.append(f"console {m.text}"))
        page.on("request", lambda r: requests.append(r.url))
        try:
            await page.goto(FILE.as_uri(), wait_until="domcontentloaded")
            await expect(page.get_by_role("heading", name="YETI Notfallplan")).to_be_visible()
            await expect(page.get_by_text("Stand: ")).to_be_visible()
            await expect(page.get_by_text("Tina Test")).to_have_count(0)
            print("check 2 ok: locked file shows the timestamp and no lessons")

            await page.get_by_label("Passphrase").fill("falsche passphrase 12345")
            await page.get_by_role("button", name="Entschlüsseln").click()
            await expect(page.get_by_role("alert")).to_have_text("Entschlüsselung fehlgeschlagen: falsche Passphrase oder beschädigte Datei.")
            await expect(page.get_by_role("table")).to_have_count(0)
            await page.screenshot(path=str(SHOTS / "1_wrong.png"))
            print("check 3 ok: wrong passphrase is rejected, nothing shown")

            await page.get_by_label("Passphrase").fill(PASS)
            await page.get_by_role("button", name="Entschlüsseln").click()
            await expect(page.get_by_role("cell", name="Tina Test")).to_be_visible()
            w = lambda s: f"{s[8:10]}.{s[5:7]}.{s[0:4]} {s[11:]}"
            await expect(page.get_by_text(f"Abdeckung: {w(meta['from'])} bis {w(meta['to'])} (72 Stunden)")).to_be_visible()
            await expect(page.get_by_text("2 Lektionen – 1 Privat, 1 Gruppenkurse, 1 ohne zugewiesene Lehrperson")).to_be_visible()
            await expect(page.get_by_text("Stand: ").first).to_be_visible()
            await expect(page.get_by_role("cell", name="Sammelplatz Gorfion")).to_be_visible()
            await expect(page.get_by_role("cell", name="Malbipark")).to_be_visible()
            await expect(page.get_by_role("cell", name="10:00–12:00")).to_be_visible()
            await expect(page.get_by_role("cell", name="14:00–16:00")).to_be_visible()
            await expect(page.get_by_role("cell", name="Noch nicht zugewiesen")).to_be_visible()
            await expect(page.get_by_text("Snowboard Anfänger")).to_be_visible()
            await expect(page.get_by_label("Passphrase")).to_be_hidden()
            print("check 4 ok: correct passphrase shows timestamp, coverage, both lessons")

            await expect(page.get_by_text("<img src=x onerror=window.__xss=1> Muster")).to_be_visible()
            assert await page.evaluate("window.__xss") is None and await page.locator("#out img").count() == 0
            print("check 5 ok: markup in a name is shown as text, not executed")
            await page.screenshot(path=str(SHOTS / "2_open.png"))

            remote = [u for u in requests if not u.startswith("file:")]
            assert not remote, remote
            assert not problems, problems
            print("check 6 ok: no network request, no script or policy errors; requests:", len(requests))
        except Exception:
            print("FAILED at", page.url); print(await page.locator("body").aria_snapshot())
            await page.screenshot(path=str(SHOTS / "failure.png")); raise
        await browser.close()

asyncio.run(main())
