# Fundus

Ein lokaler Ordner, in dem ein KI-Agent aus deinen Quellen ein verlinktes Wiki
pflegt.

> **Entwurf (Version 0.7):** Fundus und die Anleitungen entstehen mit
> KI-Unterstützung und sind noch nicht breit erprobt — es kann also an Stellen
> haken.

## Was du davon hast

Du legst Artikel, PDFs oder eigene Notizen hinein. Der Agent fasst jede Quelle
zusammen und trägt ihre Inhalte auf Themenseiten zusammen: eine Seite je Thema,
über alle Quellen hinweg, jede Aussage mit Fundstelle. Dort schlägst du nach.
Neue Seiten verknüpft er mit bestehenden und weist auf Widersprüche oder
veraltete Stände hin.

Deine eigenen Gedanken bleiben erkennbar: Eine eigene Notiz übernimmt der Agent
vollständig im Wortlaut, Anmerkungen in fremden Texten markierst du mit
`Backticks`. Beides erscheint wörtlich und farbig abgesetzt. Alles liegt als
normale Markdown-Dateien auf deinem Rechner; zum Lesen nutzt du
[Obsidian](https://obsidian.md) oder die lokale Browser-Ansicht
(`ansicht/uebersicht.html`).

Fundus richtet sich an alle, die viel lesen und sammeln, aber keine Zeit haben,
selbst ein Notizsystem zu pflegen.

## Voraussetzungen & Datenschutz

Du brauchst einen Mac oder Windows-Rechner, [Obsidian](https://obsidian.md)
(kostenlos) und ein Agenten-Programm, das Dateien in einem lokalen Ordner lesen
und schreiben kann. Fundus ist für fünf Programme vorbereitet — **Claude-App**
(empfohlen für den Einstieg ohne Terminal), **Codex**, **Gemini CLI**, **pi**
und **opencode**; andere `AGENTS.md`-fähige Programme funktionieren ebenfalls.
Erprobt ist Fundus bisher vor allem mit Claude-Modellen und pi. Die komplette
Übersicht zu Konten, Kosten und Datenschutz steht im Handbuch unter
[Programm wählen](handbuch/EINRICHTEN.md#programm-wählen).

**Wichtig:** Alles, was der Agent liest, wird an den Anbieter deines Programms
übertragen (außer bei lokalen Modellen). Lege nur Quellen ab, die dorthin
dürfen — keine Fallnotizen, Protokolle oder anderen Unterlagen mit persönlichen
Daten Dritter. Details stehen unter
[Bevor du anfängst](handbuch/EINRICHTEN.md#bevor-du-anfängst-was-wohin-geht).

## So fängst du an

Die vollständige Anleitung (etwa 30 Minuten plus Installation) steht in
[handbuch/EINRICHTEN.md](handbuch/EINRICHTEN.md). Kurzablauf:

1. Repo als ZIP herunterladen („Code“ → „Download ZIP“), entpacken und den
   Ordner an einen festen Ort legen, etwa in „Dokumente“.
2. Den Ordner in Obsidian öffnen (*Ordner als Vault öffnen*).
3. Optional: `EINRICHTUNG.md` ausfüllen (Beispiele liegen in
   `handbuch/steckbriefe/`).
4. Dein Agenten-Programm im Wiki-Ordner starten — Details je Programm unter
   [Schritt 4](handbuch/EINRICHTEN.md#schritt-4--dein-programm-einrichten).
5. Dem Agenten schreiben: „Richte mein Wiki ein.“ Nach deinem Ja richtet er
   `SOUL.md` und die ersten Seiten ein; danach legst du die erste Quelle in
   `quellen/eingang/`.

## Was du sagen kannst

Für den Alltag reichen am Anfang drei Sätze: **„Nimm die neue Quelle auf.“**,
**„Was wissen wir über …?“** und **„Feierabend.“** Alles Weitere schlägt der
Agent vor, wenn es passt. Alle Aufträge im Überblick:

| Du sagst | Befehl | Was passiert |
|---|---|---|
| „Richte mein Wiki ein.“ | `/einrichten` | Themen, Leitfragen und Ton festlegen (auch später zum Ändern). |
| „Wo stehen wir?“ | `/stand` | Überblick: was anliegt und was als Nächstes dran ist. |
| „Nimm die neue Quelle auf.“ | `/aufnehmen` | Aus neuen Dateien in `quellen/eingang/` werden Wiki-Seiten. |
| „Was wissen wir über …?“ | `/fragen` | Antwort aus deinem Wiki, mit Fundstellen. |
| „Übernimm meinen Bestand.“ | `/uebernehmen` | Alte Dateien in `quellen/bestand/` werden verlinkt, ohne sie zu verändern ([Anleitung](handbuch/EINRICHTEN.md#du-hast-schon-notizen)). |
| „Schreib mir ein Rundschreiben zu …“ | `/schreiben` | Entwurf aus deinem Wiki in `ausgaben/`, mit Belegen am Ende. |
| „Prüf das Wiki.“ | `/pruefen` | Bericht zu toten Links, Veraltetem, Widersprüchen und Lücken. |
| „Was hängt zusammen?“ | `/zusammenhaenge` | Verbindungen und Muster über Themen hinweg. |
| „Bau mir eine Übersicht, die zeigt …“ | `/ansicht-bauen` | Eigene lokale Auswertung oder Grafik in `eigen/ansichten/`. |
| „Aktualisiere Fundus mit der ZIP im Ordner.“ | `/aktualisieren` | Neue Fundus-Version übernehmen; deine Dateien bleiben erhalten ([Anleitung](handbuch/EINRICHTEN.md#neue-fundus-version)). |
| „Feierabend.“ | `/feierabend` | Der Agent schreibt die Übergabe für die nächste Sitzung. |

Die Sätze funktionieren in jedem Programm. Die Kurz-Befehle unterscheiden sich
nur im Zeichen davor: `/name` in Claude Code, Gemini CLI und opencode, `$name`
in Codex (Übersicht über `/skills`) und `/skill:name` in pi.

## Welche Dateien gehen

| Datei | Unterstützung |
|---|---|
| Markdown (`.md`), Text (`.txt`), Webseiten über den [Obsidian Web Clipper](https://obsidian.md/clipper) | direkt lesbar |
| PDF | direkt lesbar; lange PDFs (ab ca. 30 Seiten) liest der Agent gezielt in Ausschnitten und dokumentiert sie. Gescannte PDFs unterstützt nicht jedes Programm — dann die Seite als Bild ablegen. |
| Bilder (`.png`, `.jpg`) | direkt lesbar |
| Word (`.docx`) und andere Formate | nicht direkt: in Word über „Speichern unter“ als PDF exportieren |

## Was Fundus bewusst nicht tut

- **Nichts im Hintergrund.** Der Agent verarbeitet erst auf deinen Auftrag hin
  — so behältst du die Kontrolle, bevor Dateien gelesen werden.
- **Keine Websuche als Ersatz für Quellen.** Das Wiki stützt sich auf deine
  Dateien; fehlende Belege nennt der Agent offen als Lücke.
- **Keine Personenakten.** Angaben über andere Menschen landen nur auf deinen
  ausdrücklichen Wunsch im Wiki.
- **Kein eigenmächtiges Löschen.** Quellen bleiben unverändert; Wiki-Seiten
  löscht der Agent nur, wenn du es ausdrücklich willst.
- **Kein Datenbank-Setup.** Außer Obsidian und deinem Agenten-Programm musst du
  nichts installieren. Ist `node` auf deinem Rechner vorhanden, nutzt der Agent
  zusätzlich das mitgelieferte Prüfwerkzeug; denselben Bericht zeigt sonst die
  Browser-Ansicht.

## Was im Ordner liegt

| Ordner / Datei | Zweck |
|---|---|
| `EINRICHTUNG.md` | Freiwilliger Steckbrief für die Einrichtung. |
| `SOUL.md` | Profil deines Wikis (Ziel, Themen, Ton); entsteht beim Einrichten. |
| `quellen/` | Deine Dateien: `eingang/` (neu), `archiv/` (verarbeitet), `bestand/` (alte Sammlungen). |
| `wiki/` | Das eigentliche Wiki — gepflegt vom Agenten, zum Lesen für dich. |
| `ausgaben/` | Entwürfe, die der Agent auf deinen Auftrag hin schreibt (Briefe, Stellungnahmen). |
| `eigen/` | Deine eigenen Anpassungen und das Gedächtnis des Agenten; bleibt bei Updates erhalten. |
| `ansicht/uebersicht.html` | Lokale Browser-Ansicht ohne Internet: Lagebild, Suche, Auswertung und Prüfung ([Anleitung](handbuch/ANSICHT.md)). |
| `handbuch/` | Anleitungen, [Glossar](handbuch/GLOSSAR.md) und [Beispiele](handbuch/beispiele/README.md) fertiger Seiten. |
| `module/` | Optionale Fachmodule (siehe unten). |

Alle übrigen Dateien gehören zum System: `AGENTS.md` und `agent/` enthalten die
Regeln, `.claude/`, `.agents/`, `.gemini/` und `.opencode/` die jeweiligen
Befehlsdateien, `CLAUDE.md` und `GEMINI.md` verweisen auf `AGENTS.md`,
`.obsidian/` speichert die Vault-Einstellungen und `CHANGELOG.md` dokumentiert
Änderungen je Version. Du kannst alles lesen, solltest diese Dateien aber nicht
löschen; bei einem Update werden die in `agent/KERN.txt` gelisteten Dateien
ersetzt (Dateien mit `eigen-` vorn bleiben erhalten). Obsidian blendet `agent/`
in Suche und Graph automatisch aus.

## Module

Fundus bringt kein eigenes Fachwissen mit — es kommt aus deinen Quellen oder
aus optionalen Fachmodulen. Zum Starten brauchst du kein Modul; Details stehen
in [handbuch/MODULE.md](handbuch/MODULE.md).

## Herkunft, Rückmeldungen & Lizenz

Inspiriert von Andrej Karpathys
[llm-wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).

Fehler und Fragen bitte in die
[Issues](https://github.com/4e696b6f/fundus/issues) (kostenloses GitHub-Konto
nötig). Da Issues öffentlich sind, poste dort keine vertraulichen Inhalte aus
deinem Wiki.

Lizenz: [GPL-3.0](LICENSE) · Copyright © 2026 Nikolaj Podlesny.
