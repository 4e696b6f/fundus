# Einrichten

Diese Anleitung führt dich ohne Programmierkenntnisse bis zur ersten
verarbeiteten Quelle. Rechne mit etwa einer halben Stunde plus
Installationszeit: Du richtest zwei Programme ein und sprichst danach mit dem
Agenten wie in einem Chat. Ob du dafür ein Terminal brauchst, hängt vom
gewählten Programm ab.

## Was du brauchst

- Einen Mac oder Windows-Rechner mit Internet.
- [Obsidian](https://obsidian.md) (kostenlos, ohne Anmeldung) zum Lesen und
  Durchsuchen des Wikis.
- Ein Agenten-Programm, das Dateien in deinem Ordner lesen und schreiben kann
  (ein normales Chatfenster im Browser reicht nicht). Welches passt, siehst du
  im nächsten Abschnitt.
- Optional: den [Obsidian Web Clipper](https://obsidian.md/clipper), um
  Webseiten mit einem Klick als Quelle abzulegen.

## Programm wählen

Fundus ist an kein bestimmtes Programm gebunden. Alle Regeln stehen in
`AGENTS.md`, und die passenden Befehle liegen für die folgenden fünf Programme
bereit. Nimm das, für das du ohnehin schon ein Konto hast — oder die
**Claude-App**, wenn du ohne Terminal starten möchtest.

| Programm | Für wen | Konto und Kosten (Art) | Wohin deine Texte gehen | Start |
|---|---|---|---|---|
| **Claude-App** mit Claude Code | Einstieg ohne Terminal, empfohlen | bezahltes Claude-Konto ([Pläne](https://claude.com/pricing)) | an Anthropic ([Datennutzung](https://code.claude.com/docs/de/data-usage)) | in der App **Code**, dann Ordner öffnen |
| **Codex** | ChatGPT-Konto vorhanden; Terminal oder Desktop-App | bezahltes ChatGPT-Konto oder API-Schlüssel ([Preise](https://learn.chatgpt.com/docs/pricing)) | an OpenAI ([Datenregeln](https://learn.chatgpt.com/docs/auth)) | `codex` im Ordner |
| **Gemini CLI** | Terminal; API-Schlüssel oder Organisations-Lizenz | API-Schlüssel oder Organisations-Lizenz; private Google-Konten seit Juni 2026 nicht mehr ([Hinweis](https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals)) | an Google ([Datenschutz](https://geminicli.com/docs/resources/tos-privacy/)) | `gemini` im Ordner |
| **pi** | Terminal; eigenes oder lokales Modell | Abo, API-Schlüssel oder lokales Modell ([Quickstart](https://docs.pi.dev/latest/quickstart)) | an den gewählten Anbieter; lokal bleibt auf deinem Rechner | `pi` im Ordner |
| **opencode** | Terminal oder Desktop-App; eigenes oder lokales Modell | Konto, API-Schlüssel oder lokales Modell ([Anbieter](https://opencode.ai/docs/providers)) | an den gewählten Anbieter; lokal bleibt auf deinem Rechner | `opencode` im Ordner |

Aktuelle Preise stehen auf den verlinkten Herstellerseiten. Fundus ist bisher
mit Claude-Modellen und pi getestet; Codex, Gemini CLI und opencode sind
vorbereitet, aber noch nicht im Test gelaufen — falls dort etwas hakt, melde es
gern in den [Issues](https://github.com/4e696b6f/fundus/issues).

Auch andere Programme funktionieren, solange sie `AGENTS.md` lesen und lokale
Dateien bearbeiten können; die normalen deutschen Aufträge wirken auch ohne
Kurzbefehle.

## Bevor du anfängst: Was wohin geht

> **Datenschutz-Regel für alle Schritte:** Alles, was der Agent öffnet — auch
> Steckbriefe, Notizen und Bestandsdateien —, wird an den Anbieter deines
> Programms übertragen (siehe Tabelle oben). Lege nur Dateien ab, die dorthin
> dürfen, und kläre Dienstliches vorher mit deiner Organisation.

Wie lange dein Anbieter Inhalte speichert oder ob er sie zum Training nutzt,
hängt von deinem Konto und deinen Datenschutzeinstellungen ab (siehe die
verlinkten Datenschutzseiten oben). Mit einem lokalen Modell (z. B. über pi
oder opencode) verlassen deine Daten den Rechner nicht — lokale Modelle halten
sich allerdings nach bisherigen Tests deutlich schlechter an die Abläufe.

## Schritt 1 · Den Ordner holen

Auf [github.com/4e696b6f/fundus](https://github.com/4e696b6f/fundus) über der
Dateiliste auf „Code“ → „Download ZIP“ klicken. Die Datei landet in
„Downloads“.

- **Mac:** Doppelklick auf die ZIP-Datei (Safari entpackt sie oft automatisch).
- **Windows:** Rechtsklick auf die ZIP-Datei → „Alle extrahieren“.

Verschiebe den entpackten Ordner (etwa `fundus-main`) an einen festen Platz,
zum Beispiel in „Dokumente“, und benenne ihn um, etwa in `mein-wiki` (ohne
Leerzeichen). Das ist ab jetzt dein Wiki-Ordner.

Versteckte Dateien mit Punkt am Anfang (`.gitkeep`, `.gitignore`) kannst du
einfach liegen lassen; sie sorgen unter anderem dafür, dass leere Ordner
erhalten bleiben.

## Schritt 2 · In Obsidian öffnen

Obsidian installieren und starten, im Startfenster „Ordner als Vault öffnen“
(Open folder as vault) wählen und deinen Wiki-Ordner aussuchen. Links siehst du
die Dateien, rechts die geöffnete Seite.

Die wichtigsten Einstellungen sind bereits vorkonfiguriert: Bilder und PDFs,
die du in eine Seite ziehst, landen automatisch in `quellen/anhaenge/`, und
`agent/` ist in Suche und Graph ausgeblendet. Wenn du den Web Clipper nutzt,
trage in seinen Einstellungen als Ablageort (*Note location*) `quellen/eingang`
ein — dort sucht der Agent nach neuen Dateien.

## Schritt 3 · Den Steckbrief ausfüllen (freiwillig)

Öffne in Obsidian links `EINRICHTUNG.md`. Unter jeder Frage steht ein kurzes
Beispiel in Kursivschrift; schreib deine Antwort einfach darunter (Stichworte
reichen, etwa zehn Minuten Aufwand).

Besonders hilfreich für den Agenten sind zwei Angaben:

- **Bei jedem Thema:** welche Synonyme du verwendest und ob sich das Thema
  langsam, mittel oder schnell ändert. So findet er später relevante Stellen und
  erkennt, wann eine Quelle veraltet.
- **Bei Vorhaben:** ein konkreter Termin, falls vorhanden. Daraus entsteht eine
  Frist in der Übergabe.

Als Vorlage liegen vier erfundene Steckbriefe in `handbuch/steckbriefe/` — du
kannst den passendsten nach `EINRICHTUNG.md` kopieren und anpassen:

| Beispiel | Für wen |
|---|---|
| [lehrerin.md](steckbriefe/lehrerin.md) | Beruf: Unterricht vorbereiten, Fachwissen sammeln |
| [verein.md](steckbriefe/verein.md) | Ehrenamt: Vorstand eines Vereins |
| [buch.md](steckbriefe/buch.md) | Lesen: ein Buch oder eine Reihe begleiten |
| [garten.md](steckbriefe/garten.md) | Privat: ein Hobby über Jahre |

Du kannst diesen Schritt auch überspringen; dann fragt der Agent in Schritt 5
alles im Gespräch ab. Verwende hier Rollen statt Klarnamen (siehe *Bevor du
anfängst*); ins Wiki übernimmt der Agent ohnehin nur die Rolle.

## Schritt 4 · Dein Programm einrichten

Lies nur den Abschnitt für dein gewähltes Programm. Ziel ist überall dasselbe:
Das Programm läuft in deinem Wiki-Ordner, und du kannst dem Agenten schreiben.

Jeden Auftrag kannst du als normalen Satz oder als Kurzbefehl geben (Übersicht
und Präfix je Programm stehen in der
[README](../README.md#was-du-sagen-kannst)). Kann dein Programm etwas nicht —
etwa PDFs lesen oder lokale Befehle ausführen —, sagt der Agent es dir und
nutzt den passenden Ausweichweg (`agent/regeln/PROGRAMME.md`).

### Claude-App

Lade die App über die
[Seite zur Claude-App](https://code.claude.com/docs/de/desktop-quickstart)
herunter, installiere sie und melde dich mit deinem Claude-Konto an.

Klicke oben in der Seitenleiste auf **Code** und stelle unter dem Eingabefeld
folgende Schalter ein:

1. **Umgebung:** obersten Eintrag unter „Lokal“ (Local) wählen.
2. **Ordner:** „Ordner öffnen …“ (Open folder …) und deinen Wiki-Ordner wählen.
3. **Modus:** „Änderungen akzeptieren“ (Accept edits). So kann der Agent Seiten
   anlegen, ohne bei jeder einzelnen nachzufragen (eine Quelle berührt oft zehn
   oder mehr Seiten); alles andere fragt er weiterhin ab.
4. **Worktree:** falls sichtbar, ausgeschaltet lassen — sonst schreibt der
   Agent in eine Kopie statt in dein Wiki.

Fragt die App, ob du den Dateien im Ordner vertraust, wähle „Ja“ (darin liegen
die Regeln für den Agenten).

**Lieber im Terminal?** Claude Code nach der
[Terminal-Anleitung](https://code.claude.com/docs/de/terminal-guide)
installieren und im Wiki-Ordner `claude` starten. Alles Weitere gilt genauso;
zum Unterbrechen drückst du dort Esc.

### Codex

Codex nach der [Anleitung von OpenAI](https://learn.chatgpt.com/docs/codex/cli)
installieren, im Terminal in den Wiki-Ordner wechseln und `codex` starten. Beim
ersten Start meldest du dich mit deinem ChatGPT-Konto („Sign in with ChatGPT“)
oder einem API-Schlüssel an.

Wichtig: Da dein Wiki-Ordner anfangs kein Git-Repository ist, startet Codex oft
nur lesend. Stelle mit `/permissions` auf „Auto“, damit der Agent im
Wiki-Ordner schreiben darf und bei allem außerhalb nachfragt
([Rechte in Codex](https://learn.chatgpt.com/docs/agent-approvals-security)).

Ohne Terminal: die
[ChatGPT-Desktop-App](https://learn.chatgpt.com/docs/app) installieren,
anmelden, deinen Wiki-Ordner öffnen, „Codex“ wählen und einen neuen Chat
starten.

### Gemini CLI

Gemini CLI nach der
[Anleitung](https://geminicli.com/docs/get-started/installation/) installieren
(benötigt Node.js), im Terminal in den Wiki-Ordner wechseln und `gemini`
starten. Für die Anmeldung brauchst du einen API-Schlüssel oder eine
Organisations-Lizenz
([Anmeldung](https://geminicli.com/docs/get-started/authentication/)). Gemini
CLI liest die Regeln automatisch über `GEMINI.md`.

Die Anmeldung mit privaten Google-Konten hat Google im Juni 2026 eingestellt
und verweist dafür auf Antigravity
([Hinweis von Google](https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals)).
Laut Dokumentation liest Antigravity `AGENTS.md` und `.agents/skills/` direkt
([Regeln](https://antigravity.google/docs/rules),
[Umstieg](https://antigravity.google/docs/cli/gcli-migration)); mit Fundus ist
Antigravity noch nicht getestet.

### pi

pi nach dem [Quickstart](https://docs.pi.dev/latest/quickstart) installieren,
im Terminal in den Wiki-Ordner wechseln und `pi` starten. Mit `/login` verbindest
du einen Anbieter, mit `/model` wählst du das Modell; für lokale Modelle siehe
[lokale Modelle](https://docs.pi.dev/latest/models). Unter Windows benötigt pi
[Git für Windows](https://docs.pi.dev/latest/windows).

Da pi nicht vor jedem Schritt nachfragt
([Sicherheit](https://docs.pi.dev/latest/security)), richte das Git-Sicherheitsnetz
in Schritt 5 ein oder sichere deinen Ordner vorher als Kopie.

### opencode

opencode nach der [Anleitung](https://opencode.ai/docs/) installieren (auch als
Desktop-App für Mac und Windows verfügbar), im Terminal in den Wiki-Ordner
wechseln und `opencode` starten. Mit `/connect` verbindest du einen Anbieter,
mit `/models` wählst du das Modell
([Anbieter](https://opencode.ai/docs/providers)). Ein lokal laufendes Ollama
erkennt opencode automatisch.

opencode fragt bei neuen Aktionen um Erlaubnis
([Rechte](https://opencode.ai/docs/permissions)). Wähle beim Schreiben im
Wiki-Ordner „Allow always“, damit du nicht bei jeder Seite einzeln bestätigen
musst.

### Ein anderes Programm

Starte es im Wiki-Ordner und frage zuerst: „Welche Regeln hast du gelesen?“
Nennt der Agent `AGENTS.md`, kann es losgehen — sonst schreibe: „Lies AGENTS.md
und halte dich daran.“

## Schritt 5 · Die erste Sitzung: einrichten

Schreib dem Agenten als Erstes:

> Richte mein Wiki ein.

(oder den passenden Kurzbefehl). Der Agent liest seine Regeln und deinen
Steckbrief, klärt fehlende Punkte in höchstens drei kurzen Runden und zeigt dir
dann seinen Entwurf für `SOUL.md`, Themenbereiche, Leitfragen und erste Seiten.
Erst nach deinem Ja schreibt er. Danach bietet er an, ein Sicherheitsnetz mit
`git` anzulegen, sofern `git` installiert ist.

In `SOUL.md` ersetzt der Agent nur die Platzhalter in eckigen Klammern und
zeigt dir vorher je Feld den alten und neuen Text. Deine eigenen Formulierungen
übernimmt er wörtlich; du kannst die Datei später jederzeit selbst anpassen.
Für jedes Vorhaben entsteht eine eigene Projektseite (mit Frist in der Übergabe,
wenn du einen Termin nennst).

Geht es um Dienstliches oder um Daten anderer Menschen, schlägt der Agent eine
strengere Regel vor und nennt ein konkretes Beispiel dafür, was danach gesperrt
ist. Überlege kurz, ob du sie aktivieren willst — danach hält er sie strikt ein,
bis du sie selbst wieder änderst.

Größere Änderungen kündigt der Agent kurz vorher an. Stell die Fenster am besten
nebeneinander — links dein Agenten-Programm, rechts Obsidian —, dann siehst du
live, was entsteht.

## Schritt 6 · Die erste Quelle

Lege eine erste Datei in `quellen/eingang/` ab: ein PDF, einen Artikel über den
Web Clipper oder eine eigene Notiz (in Obsidian: Rechtsklick links auf `eingang`
→ „Neue Notiz“). Ziehe Quellen nicht direkt ins Chat-Eingabefeld deines
Programms — dann landen sie nicht im Eingang und lassen sich nicht archivieren.

Text in `Backticks` (auch innerhalb fremder Quellen) übernimmt der Agent
wörtlich als deine Stimme in einen farbigen `[!ich]`-Block. Eine Aufgabe mit
`` `#später` `` landet am Sitzungsende in der Übergabe. Danach schreibst du:

> Nimm die neue Quelle auf.

Der Agent erstellt eine Quellenseite als Beleg, trägt die Inhalte auf passenden
Themenseiten zusammen und verschiebt die Originaldatei nach `quellen/archiv/`.
Fragt er nach einem neuen Bereich, bestätige mit Ja. Nach wenigen Minuten
erscheinen die neuen Seiten in Obsidian unter `wiki/` (Beispiele unter
[handbuch/beispiele](beispiele/README.md)).

Gut zu wissen:

- **Mehrere Dateien** verarbeitet er nacheinander mit kurzem Fortschritt
  („2 von 8: … aufgenommen“).
- **Lange PDFs** (ab ca. 30 Seiten) liest er gezielt passend zu deinen
  Leitfragen und vermerkt im Feld `gelesen:`, welche Abschnitte er gelesen hat.
  Suchst du etwas anderes darin, sag es einfach.
- **Rückfragen** zu einer Datei blockieren die übrigen nicht. Deine Antwort
  merkt er sich samt Wortlaut und fragt nicht noch einmal.
- **Dateien ablehnen:** Soll eine Datei nicht ins Wiki, sag es ihm. Sie bleibt
  im Eingang, bis du sie selbst löschst — der Agent löscht keine Quellen.

## Du hast schon Notizen?

Wenn du schon Ordner mit PDFs, Textdateien oder einen alten Obsidian-Vault
hast, musst du nichts abtippen.

0. **Erst aussortieren:** Entferne vor dem Kopieren alle Dateien und Ordner mit
   persönlichen Angaben über andere Menschen (Namen, Initialen mit Gruppe und
   Vorfall, Protokolle, Fallnotizen) — siehe *Bevor du anfängst*. Das gilt auch
   für Word-Dateien und verräterische Dateinamen.
1. **Kopieren (nicht verschieben):** Kopiere die übrigen Dateien samt
   Unterordnern nach `quellen/bestand/`, damit deine Originale erhalten bleiben.
   Ein alter Obsidian-Vault darf komplett samt `.obsidian` hinein. Aus einem
   älteren Fundus-Wiki kopierst du nur den Ordner `wiki/`.
2. **Starten:** Schreib dem Agenten:

> Ich habe meine alten Notizen nach quellen/bestand gelegt. Übernimm sie bitte.

**Wie der Agent vorgeht:** Er inventarisiert die Dateien in
`wiki/meta/bestand.md`, schlägt Themenbereiche vor und verlinkt zunächst
höchstens zehn Dateien zur Probe. Danach entscheidest du, ob er rundenweise
oder komplett weitermacht. Stößt er dabei doch auf eine Datei mit persönlichen
Angaben, bricht er die Verarbeitung dieser Datei ab, meldet sie dir ohne die
Angaben zu wiederholen und wartet auf deine Entscheidung (gelesen und an den
Anbieter übertragen wurde sie zum Erkennen allerdings schon). Im Wiki entstehen
Themenseiten, die auf deine alten Dateien verweisen; bei Fragen durchsucht der
Agent nur das Wiki, noch nicht den unerschlossenen Rest.

**Was unverändert bleibt:** Der Agent ändert, verschiebt und löscht keine Datei
in `quellen/bestand/`, kopiert keine eigenen Anmerkungen daraus ins Wiki und
repariert keine toten Links alter Vaults (er zählt sie nur). Soll eine alte
Datei vollständig ins Wiki aufgenommen werden, lege eine Kopie nach
`quellen/eingang/`.

**Word-Dateien (`.docx`)** und andere nicht lesbare Formate zählt der Agent
nur. Speichere wichtige `.docx`-Dateien in Word über „Datei“ → „Speichern
unter“ als PDF und lege das PDF daneben.

## So geht es weiter

Für die nächste Sitzung startest du dein Programm wieder im Wiki-Ordner (in der
Claude-App: **Code**, neue Sitzung, Wiki-Ordner prüfen) und beginnst mit
„Wo stehen wir?“ (oder `/stand`).

Am Anfang genügen drei Sätze: **„Nimm die neue Quelle auf.“**, **„Was wissen
wir über …?“** und **„Feierabend.“** Alles Weitere schlägt der Agent bei Bedarf
vor — etwa eine Prüfung nach zehn Quellen, die Bestandsübernahme oder einen
Textentwurf. Ob eine Leitfrage als beantwortet gilt, entscheidest immer du. Die
vollständige Befehlsliste steht in der
[README](../README.md#was-du-sagen-kannst), die Begriffe im
[Glossar](GLOSSAR.md).

Alles Nachzählbare (tote Links, fehlende Felder, Zukunftsdaten, Fristen) prüft
das mitgelieferte Prüfwerkzeug. Ist `node` installiert, startet der Agent es
nach Änderungen selbst; ohne `node` prüft er von Hand und weist dich darauf hin
(denselben Bericht zeigt die [Ansicht](ANSICHT.md#prüfung) jederzeit unter
„Prüfung“).

Macht der Agent einen Fehler, sag es ihm. Er notiert Korrekturen und berichtet
zum Feierabend darüber; taucht ein Problem zweimal auf, schlägt er eine feste
Regel vor. Alle eigenen Regeln und Anpassungen landen in `eigen/` und bleiben
bei jedem Update erhalten.

## Neue Fundus-Version

Lade auf [github.com/4e696b6f/fundus](https://github.com/4e696b6f/fundus) die
aktuelle ZIP („Code“ → „Download ZIP“) herunter und lege sie — ohne sie zu
entpacken — direkt in deinen Wiki-Ordner. Dann schreibst du dem Agenten:

> Aktualisiere Fundus mit der ZIP im Ordner.

(oder `/aktualisieren`). Er zeigt dir, was neu ist, legt vorher eine Sicherung
an (per `git` oder bittet dich um eine Kopie), tauscht nur die Fundus-Dateien
aus und lässt deine Dateien unberührt (`SOUL.md`, `EINRICHTUNG.md`, `eigen/`,
`quellen/`, `wiki/`, `ausgaben/`). Danach kannst du die ZIP-Datei löschen.

Nach dem Tausch führt der Agent nötige Umstellungen durch (z. B. neues
Übergabeformat beim Schritt auf 0.6 oder neue Programmbefehle bei 0.7), ändert
an deiner `SOUL.md` aber nichts ohne dein Ja. Eigene Befehle bleiben erhalten
und werden auf Wunsch für dein aktuelles Programm mitangelegt.

Kommst du noch von Version 0.4, kennt dein Agent den Befehl noch nicht. Schreib
dann:

> Aktualisiere Fundus mit der ZIP im Ordner. Der Ablauf steht in der ZIP
> unter agent/ablaeufe/aktualisieren.md.

## Sicherheitsnetz

Kopiere den Wiki-Ordner regelmäßig (z. B. wöchentlich) auf einen USB-Stick oder
an einen zweiten Ort. Mit `git` lässt sich zusätzlich jede Änderung des Agenten
nachvollziehen und rückgängig machen; beim Einrichten bietet der Agent an, es
für dich einzurichten. Falls du Fundus per `git clone` geholt hast, lade dein
Wiki niemals in das öffentliche Fundus-Repository hoch.

## Wenn es hakt

In jedem Programm:

| Was du siehst | Was du tust |
|---|---|
| Der Agent weiß nichts von deinem Wiki. | Falscher Ordner: Programm im Wiki-Ordner neu starten (Claude-App: neue Sitzung, Wiki-Ordner unter dem Eingabefeld wählen). |
| Der Agent kennt seine Regeln nicht. | Frag: „Welche Regeln hast du gelesen?“ Fehlt `AGENTS.md`, schreib: „Lies AGENTS.md und halte dich daran.“ |
| Obsidian zeigt die neuen Seiten nicht. | Unten links auf den Vault-Namen → „Vaults verwalten“ (Manage vaults) → Wiki-Ordner öffnen. |
| Der Agent sagt, er habe „von Hand geprüft“. | Auf deinem Rechner fehlt `node`. Du musst nichts installieren; den gerechneten Bericht zeigt die [Ansicht](ANSICHT.md#prüfung). |
| Die Ansicht warnt vor einem Datum in der Zukunft. | Meist hat der Agent ein Datum geraten. Sag ihm „prüfen“ und nenne das heutige Datum. |
| Der Agent kann ein eingescanntes PDF nicht lesen. | Nicht jedes Programm liest Scans. Seite als Bild (`.png`, `.jpg`) ablegen oder Text abtippen. |
| Der Agent tut etwas, das du nicht willst. | Unterbrechen (Claude-App: Stopp-Knopf, Terminal: Esc) und korrigieren. |
| Die Befehle fehlen. | Neue Sitzung im Wiki-Ordner starten und das Präfix prüfen ([README](../README.md#was-du-sagen-kannst)). Die Sätze wirken immer. |

Je Programm:

| Programm | Was du siehst | Was du tust |
|---|---|---|
| Claude-App | **Code** fehlt, oder die App verlangt ein Upgrade. | Prüfen, ob ein bezahltes Claude-Konto aktiv ist; nach der Anmeldung App neu starten. |
| Claude-App | Windows: Die App verlangt Git. | App aktualisieren; ältere Versionen fragten unnötig danach. |
| Claude-App | Seiten wurden laut Agent angelegt, erscheinen aber nicht in Obsidian. | Unter dem Eingabefeld ist **Worktree** aktiv: neue Sitzung starten, Worktree ausschalten, Auftrag wiederholen. |
| Claude Code (Terminal) | „command not found“ bei `claude`. | Terminal schließen, neu öffnen, nochmal testen; sonst „Fehlerbehebung“ in der [Terminal-Anleitung](https://code.claude.com/docs/de/terminal-guide). |
| Codex | Der Agent liest, schreibt aber nichts. | Codex läuft nur lesend: mit `/permissions` auf „Auto“ stellen ([Rechte](https://learn.chatgpt.com/docs/agent-approvals-security)). |
| Gemini CLI | Anmeldung mit Google-Konto scheitert. | Für private Konten eingestellt (siehe Schritt 4): API-Schlüssel nutzen oder anderes Programm wählen. |
| pi | Kein Modell wählbar. | Mit `/login` bei einem Anbieter anmelden, dann `/model` ([Anbieter](https://docs.pi.dev/latest/providers)). |
| pi | Windows: Befehle des Agenten scheitern. | [Git für Windows](https://docs.pi.dev/latest/windows) installieren. |
| opencode | Kein Modell wählbar. | Mit `/connect` einen Anbieter verbinden, dann `/models` ([Anbieter](https://opencode.ai/docs/providers)). |
