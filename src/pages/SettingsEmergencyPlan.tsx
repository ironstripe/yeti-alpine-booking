import { useState, useSyncExternalStore } from "react";
import { AlertTriangle, CheckCircle2, Download, FolderLock, Loader2, RefreshCw, ShieldCheck, Square } from "lucide-react";
import { toast } from "sonner";
import { SettingsLayout } from "@/components/settings/SettingsLayout";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { useUserRole } from "@/hooks/useUserRole";
import { buildVerifiedFile, deriveEmergencyKey, MIN_PASSPHRASE_LENGTH, passphraseProblem, PBKDF2_ITERATIONS } from "@/lib/emergency/crypto";
import { downloadEncryptedFile, emergencyExport, REFRESH_MINUTES, type WritableFileHandle } from "@/lib/emergency/controller";
import { assertOfficeAccess, fetchEmergencyRoster } from "@/lib/emergency/fetchRoster";
import { ROSTER_HOURS } from "@/lib/emergency/roster";

type SavePicker = (options: unknown) => Promise<WritableFileHandle>;
const savePicker = (): SavePicker | null =>
  typeof window !== "undefined" && "showSaveFilePicker" in window
    ? ((window as unknown as { showSaveFilePicker: SavePicker }).showSaveFilePicker).bind(window)
    : null;

const wall = (w: string) => `${w.slice(8, 10)}.${w.slice(5, 7)}.${w.slice(0, 4)} ${w.slice(11)}`;
const clock = (iso: string) =>
  new Intl.DateTimeFormat("de-CH", { timeZone: "Europe/Zurich", dateStyle: "short", timeStyle: "short" }).format(new Date(iso));

export default function SettingsEmergencyPlan() {
  const { user } = useAuth();
  const { isAdminOrOffice, loading: roleLoading } = useUserRole();
  const state = useSyncExternalStore(emergencyExport.subscribe, emergencyExport.getState);
  const [passphrase, setPassphrase] = useState("");
  const [repeat, setRepeat] = useState("");
  const [trusted, setTrusted] = useState(false);
  const [busy, setBusy] = useState<"auto" | "download" | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const picker = savePicker();
  const problem = passphrase ? passphraseProblem(passphrase) : null;
  const mismatch = repeat.length > 0 && repeat !== passphrase;
  const passphraseReady = passphrase.length > 0 && !problem && repeat === passphrase;

  const clearForm = () => { setPassphrase(""); setRepeat(""); };

  const activate = async () => {
    if (!picker || !user || !passphraseReady || !trusted) return;
    setFormError(null); setBusy("auto");
    try {
      // The file dialog must open directly from the click.
      let handle: WritableFileHandle;
      try {
        handle = await picker({
          suggestedName: "yeti-notfallplan.html",
          types: [{ description: "Verschlüsselter Notfallplan", accept: { "text/html": [".html"] } }],
        });
      } catch (e) {
        if ((e as Error)?.name === "AbortError") return;
        throw new Error("Die Zieldatei konnte hier nicht gewählt werden. Bitte YETI in einem eigenen Browser-Tab öffnen oder den manuellen Download verwenden.");
      }
      const key = await deriveEmergencyKey(passphrase);
      clearForm();
      await emergencyExport.start({ key, handle, userId: user.id });
      const s = emergencyExport.getState();
      if (s.lastSuccess) toast.success("Notfallplan geschrieben. Er wird automatisch aktualisiert, solange YETI geöffnet ist.");
      else if (s.emptyHeld) toast.warning("Keine Lektionen im Zeitraum gefunden – die Datei wurde nicht verändert.");
      else if (s.lastError) toast.error("Der erste Export ist fehlgeschlagen. Die Datei wurde nicht verändert.");
    } catch (e) {
      setFormError(e instanceof Error ? e.message : "Unbekannter Fehler");
    } finally {
      setBusy(null);
    }
  };

  const download = async () => {
    if (!user || !passphraseReady) return;
    setFormError(null); setBusy("download");
    try {
      await assertOfficeAccess(user.id);
      const roster = await fetchEmergencyRoster();
      const key = await deriveEmergencyKey(passphrase);
      const name = downloadEncryptedFile(await buildVerifiedFile(roster, key), roster);
      clearForm();
      toast.success(`${name} heruntergeladen (${roster.counts.total} Lektionen).`);
    } catch (e) {
      setFormError(`Es wurde keine Datei erstellt: ${e instanceof Error ? e.message : "Unbekannter Fehler"}`);
    } finally {
      setBusy(null);
    }
  };

  if (!roleLoading && !isAdminOrOffice) {
    return (
      <SettingsLayout title="Notfallplan" description="Verschlüsselte Offline-Kopie des Einsatzplans">
        <Alert><AlertTriangle className="h-4 w-4" /><AlertTitle>Kein Zugriff</AlertTitle>
          <AlertDescription>Der Notfallplan steht nur Büro und Admin zur Verfügung.</AlertDescription></Alert>
      </SettingsLayout>
    );
  }

  return (
    <SettingsLayout
      title="Notfallplan"
      description={`Verschlüsselte Offline-Kopie der Lektionen der nächsten ${ROSTER_HOURS} Stunden – für den Fall, dass YETI nicht erreichbar ist.`}
    >
      <div className="space-y-6 max-w-3xl">
        <Alert>
          <ShieldCheck className="h-4 w-4" />
          <AlertTitle>Was die Datei enthält</AlertTitle>
          <AlertDescription className="space-y-1">
            <p>Private und Gruppenlektionen mit Zeit, Treffpunkt, Lehrperson, Namen der Teilnehmenden bzw. Kursname und Ticketnummer. Keine Kontaktdaten, Geburtsdaten oder Zahlungsangaben.</p>
            <p>Die Datei ist eine einzelne HTML-Seite, die sich ohne Internet im Browser öffnen lässt. Ohne Passphrase ist der Inhalt nicht lesbar. Die Passphrase wird nirgends gespeichert und kann nicht wiederhergestellt werden.</p>
          </AlertDescription>
        </Alert>

        {state.active && (
          <Card data-testid="emergency-status">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <FolderLock className="h-4 w-4" /> Automatischer Export aktiv
              </CardTitle>
              <CardDescription>
                Zieldatei «{state.fileName}» · Aktualisierung alle {REFRESH_MINUTES} Minuten, solange YETI in diesem Tab geöffnet und angemeldet ist.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {state.lastSuccess ? (
                <div className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 text-success shrink-0" />
                  <div>
                    <p className="font-medium">Letzter erfolgreicher Stand: {clock(state.lastSuccess.at)}</p>
                    <p className="text-muted-foreground">
                      Abdeckung {wall(state.lastSuccess.from)} bis {wall(state.lastSuccess.to)} · {state.lastSuccess.total} Lektionen
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Noch kein erfolgreicher Export in dieser Sitzung.</p>
              )}
              {state.lastError && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Letzter Versuch fehlgeschlagen ({state.lastAttemptAt ? clock(state.lastAttemptAt) : "–"})</AlertTitle>
                  <AlertDescription>{state.lastError} Die bestehende Datei wurde nicht überschrieben.</AlertDescription>
                </Alert>
              )}
              {state.emptyHeld && (
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Keine Lektionen gefunden</AlertTitle>
                  <AlertDescription>
                    Der letzte Abruf enthielt keine Lektionen. Zur Sicherheit wurde die bestehende Datei nicht überschrieben.
                    <div className="mt-2">
                      <Button variant="outline" size="sm" disabled={state.running} onClick={() => emergencyExport.runNow({ allowEmpty: true })}>
                        Leeren Plan trotzdem schreiben
                      </Button>
                    </div>
                  </AlertDescription>
                </Alert>
              )}
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" disabled={state.running} onClick={() => emergencyExport.runNow()}>
                  {state.running ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
                  Jetzt aktualisieren
                </Button>
                <Button variant="outline" onClick={() => emergencyExport.stop("Automatischer Export beendet. Der Schlüssel wurde verworfen.")}>
                  <Square className="h-4 w-4" /> Beenden und Schlüssel verwerfen
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {!state.active && state.stoppedReason && (
          <Alert><AlertTriangle className="h-4 w-4" /><AlertDescription>{state.stoppedReason} Die zuletzt geschriebene Datei bleibt erhalten.</AlertDescription></Alert>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-base">{state.active ? "Neu einrichten oder einmalig herunterladen" : "Export einrichten"}</CardTitle>
            <CardDescription>
              Die Passphrase wird im Notfall zum Öffnen der Datei gebraucht. Bitte getrennt von der Datei aufbewahren.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="emergency-pass">Passphrase</Label>
                <Input id="emergency-pass" type="password" autoComplete="off" value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)} aria-describedby="emergency-pass-help" />
                <p id="emergency-pass-help" className={problem ? "text-sm text-destructive" : "text-sm text-muted-foreground"}>
                  {problem ?? `Mindestens ${MIN_PASSPHRASE_LENGTH} Zeichen, zum Beispiel vier zufällige Wörter.`}
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergency-pass-repeat">Passphrase wiederholen</Label>
                <Input id="emergency-pass-repeat" type="password" autoComplete="off" value={repeat}
                  onChange={(e) => setRepeat(e.target.value)} />
                {mismatch && <p className="text-sm text-destructive">Die Eingaben stimmen nicht überein.</p>}
              </div>
            </div>

            <div className="rounded-md border border-border p-4 space-y-3">
              <p className="text-sm font-medium">Automatisch auf diesem Computer aktualisieren</p>
              {picker ? (
                <>
                  <div className="flex items-start gap-2">
                    <Checkbox id="emergency-trusted" checked={trusted} onCheckedChange={(v) => setTrusted(v === true)} className="mt-0.5" />
                    <Label htmlFor="emergency-trusted" className="font-normal leading-snug">
                      Dies ist ein vertrauenswürdiger Bürocomputer. YETI darf die gewählte Datei alle {REFRESH_MINUTES} Minuten überschreiben, solange ich angemeldet bin.
                    </Label>
                  </div>
                  <Button disabled={!passphraseReady || !trusted || busy !== null} onClick={activate}>
                    {busy === "auto" ? <Loader2 className="h-4 w-4 animate-spin" /> : <FolderLock className="h-4 w-4" />}
                    Zieldatei wählen und starten
                  </Button>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Dieser Browser kann keine lokale Zieldatei automatisch aktualisieren (möglich in Chrome und Edge am Computer). Bitte den manuellen Download verwenden.
                </p>
              )}
            </div>

            <div className="rounded-md border border-border p-4 space-y-3">
              <p className="text-sm font-medium">Einmalig herunterladen</p>
              <p className="text-sm text-muted-foreground">Erstellt jetzt eine verschlüsselte Datei im Download-Ordner. Sie wird nicht automatisch aktualisiert.</p>
              <Button variant="outline" disabled={!passphraseReady || busy !== null} onClick={download}>
                {busy === "download" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                Verschlüsselt herunterladen
              </Button>
            </div>

            {formError && (
              <Alert variant="destructive"><AlertTriangle className="h-4 w-4" /><AlertDescription>{formError}</AlertDescription></Alert>
            )}
            <p className="text-xs text-muted-foreground">
              Verschlüsselung: AES-256-GCM, Schlüssel aus der Passphrase mit PBKDF2-SHA256 ({PBKDF2_ITERATIONS.toLocaleString("de-CH")} Durchläufe).
              Nach dem Neuladen der Seite oder dem Abmelden muss der automatische Export neu eingerichtet werden.
            </p>
          </CardContent>
        </Card>
      </div>
    </SettingsLayout>
  );
}
