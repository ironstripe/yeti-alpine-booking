/**
 * Notfallplan: encryption and the self-contained offline HTML file.
 * AES-256-GCM, fresh 96-bit nonce per file, PBKDF2-SHA256 with a random salt. The passphrase is
 * turned into a non-extractable key and is not kept.
 */
import type { EmergencyRoster } from "./roster";
import { VIEWER_CSS, VIEWER_JS } from "./viewer";

export const PBKDF2_ITERATIONS = 600_000;
export const MIN_PASSPHRASE_LENGTH = 16;

export interface EmergencyKey { key: CryptoKey; salt: Uint8Array; iterations: number }
export interface EncryptedPayload {
  v: 1; kdf: "PBKDF2-SHA256"; cipher: "AES-256-GCM";
  iter: number; salt: string; iv: string; aad: string; ct: string; createdAt: string;
}

const subtle = () => globalThis.crypto.subtle;
const toB64 = (bytes: Uint8Array) => { let s = ""; for (const b of bytes) s += String.fromCharCode(b); return btoa(s); };
const fromB64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

/** German reason why the passphrase is too weak, or null when acceptable. */
export function passphraseProblem(passphrase: string): string | null {
  const p = passphrase.normalize("NFKC");
  if (p.length < MIN_PASSPHRASE_LENGTH) return `Mindestens ${MIN_PASSPHRASE_LENGTH} Zeichen, zum Beispiel vier zufällige Wörter.`;
  if (new Set(p.toLowerCase()).size < 8) return "Die Passphrase enthält zu wenige verschiedene Zeichen.";
  if (p.trim() !== p) return "Die Passphrase darf nicht mit Leerzeichen beginnen oder enden.";
  return null;
}

export async function deriveEmergencyKey(passphrase: string, salt?: Uint8Array, iterations = PBKDF2_ITERATIONS): Promise<EmergencyKey> {
  if (iterations < PBKDF2_ITERATIONS) throw new Error("PBKDF2 iterations below minimum");
  const useSalt = salt ?? globalThis.crypto.getRandomValues(new Uint8Array(16));
  const material = await subtle().importKey("raw", new TextEncoder().encode(passphrase.normalize("NFKC")), "PBKDF2", false, ["deriveKey"]);
  const key = await subtle().deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt: useSalt as BufferSource, iterations },
    material, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  return { key, salt: useSalt, iterations };
}

export async function encryptRoster(roster: EmergencyRoster, k: EmergencyKey): Promise<EncryptedPayload> {
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const aad = `yeti-notfallplan|v1|${roster.generatedAt}|${k.iterations}`;
  const ct = await subtle().encrypt(
    { name: "AES-GCM", iv, additionalData: new TextEncoder().encode(aad) },
    k.key, new TextEncoder().encode(JSON.stringify(roster)));
  return {
    v: 1, kdf: "PBKDF2-SHA256", cipher: "AES-256-GCM", iter: k.iterations,
    salt: toB64(k.salt), iv: toB64(iv), aad, ct: toB64(new Uint8Array(ct)), createdAt: roster.generatedAt,
  };
}

export async function decryptPayload(payload: EncryptedPayload, key: CryptoKey): Promise<EmergencyRoster> {
  const plain = await subtle().decrypt(
    { name: "AES-GCM", iv: fromB64(payload.iv), additionalData: new TextEncoder().encode(payload.aad) },
    key, fromB64(payload.ct));
  return JSON.parse(new TextDecoder().decode(plain)) as EmergencyRoster;
}

const sha256B64 = async (text: string) => toB64(new Uint8Array(await subtle().digest("SHA-256", new TextEncoder().encode(text))));

/** One offline HTML file: ciphertext + viewer. The CSP forbids every network load. */
export async function buildViewerHtml(payload: EncryptedPayload): Promise<string> {
  const csp = `default-src 'none'; script-src 'sha256-${await sha256B64(VIEWER_JS)}'; style-src 'sha256-${await sha256B64(VIEWER_CSS)}'; base-uri 'none'; form-action 'none'`;
  return `<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>YETI Notfallplan (verschlüsselt)</title>
<style>${VIEWER_CSS}</style></head>
<body><main>
<h1>YETI Notfallplan</h1>
<p class="meta" id="stand"></p>
<p class="meta">Verschlüsselte Offline-Kopie des Einsatzplans. Diese Datei lädt nichts aus dem Internet.</p>
<div class="card noprint" id="lock"><form id="form" autocomplete="off">
<label for="pw">Passphrase</label>
<input id="pw" type="password" autocomplete="off" spellcheck="false" autofocus>
<div><button id="go" type="submit">Entschlüsseln</button></div>
<p class="err" id="err" role="alert"></p>
</form></div>
<div id="out"></div>
</main>
<script type="application/json" id="payload">${JSON.stringify(payload)}</script>
<script>${VIEWER_JS}</script>
</body></html>
`;
}

/** Encrypts, builds the file and proves it decrypts back to the same roster before it is used. */
export async function buildVerifiedFile(roster: EmergencyRoster, k: EmergencyKey): Promise<string> {
  const payload = await encryptRoster(roster, k);
  const html = await buildViewerHtml(payload);
  const embedded = html.match(/<script type="application\/json" id="payload">([^<]+)<\/script>/);
  if (!embedded) throw new Error("Notfallplan-Datei konnte nicht aufgebaut werden.");
  const back = await decryptPayload(JSON.parse(embedded[1]) as EncryptedPayload, k.key);
  if (JSON.stringify(back) !== JSON.stringify(roster)) throw new Error("Selbsttest der verschlüsselten Datei fehlgeschlagen.");
  return html;
}
