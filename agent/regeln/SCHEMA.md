# SCHEMA — Seiten-, Datei- und Protokollformat

Muster-Seiten: `handbuch/beispiele/` (erfunden, keine Wiki-Seiten).

## Seitentypen

- `quelle`: Zusammenfassung einer einzelnen Rohquelle; der Beleg
- `begriff`: **Themenseite** zu einem Gegenstand, Konzept oder Muster über alle
  Quellen hinweg; hier schlägt man nach
- `bruecke`: Verbindung zwischen zwei oder mehr Bereichen (`wiki/bruecken/`)
- `akteur`: öffentlich handelnde Person, Organisation, Institution (`L03`)
- `projekt`: Vorhaben der Person, mit Stand und Fristen
- `notiz`: eigener Gedanke der Person, kurz und für sich lesbar
- `meta`: Prüfberichte, Lücken, Widersprüche, Befunde

Der Typ steht im Frontmatter, nicht im Pfad. Ordner in `wiki/` sind
Themenbereiche (`wiki/lernen/`), benannt wie Dateien; jede Seite liegt in genau
einem Ordner. `wiki/meta/`, `wiki/bruecken/` und `wiki/muster/` sind keine
Themenbereiche und stehen nicht in `SOUL.md`.

## Dateinamen und Links

- Kleinbuchstaben, Bindestriche, keine Umlaute: `spaced-repetition.md`.
- Präfixe: `quelle-<kurztitel>.md` für `quelle`; `JJJJ-MM-TT-<kurztitel>.md`
  für `notiz` (Datum aus der Notiz, sonst Aufnahmetag); `muster-<wert>.md` für
  Musterseiten nach `gleiche_form:` (eine Brücke heißt nie wie ein
  `gleiche_form:`-Wert).
- **Eindeutigkeit:** Jeder Dateiname in `wiki/` kommt im Vault nur einmal vor
  (Groß-/Kleinschreibung egal, Punkt-Ordner ausgenommen). Vor dem Anlegen
  prüfen; bei Konflikt Kurztitel ändern. Feste Meta-Namen (`index`, `log`,
  `wiki/meta/*`) bleiben auch bei Gleichstand mit Bestand oder Modul.
- **Links (`[[dateiname]]`):** In beide Richtungen, je mit Halbsatz zur
  Begründung; mindestens zwei ausgehende Links je Seite (hat der Bereich erst
  zwei Seiten, genügt einer; die erste Seite allein braucht keinen; keine
  Füll-Links).
- **Ausnahmen (ohne Gegenlink):** Meta-Seiten (`wiki/index.md`, `wiki/log.md`,
  `wiki/meta/*`, in beiden Richtungen; nicht aber `wiki/bruecken/` und
  `wiki/muster/`); Ausgaben (`ausgaben/`); Moduldateien als
  `[[module/<modulname>/<datei>|Kurzname]]` (`L01`); Bestandsdateien als
  `[[quellen/bestand/<pfad>|Titel]]` (`.md` ohne Endung, andere mit). Modul-
  und Bestandslinks zählen als ausgehend.

## Frontmatter

```yaml
---
title: 'Spaced Repetition'
type: begriff
tags: [lernen]                       # erster Tag: der Bereich
aliases: ['verteiltes Wiederholen']
created: 2026-09-23
updated: 2026-09-23
quellen: ['quellen/archiv/artikel-wiederholen.pdf']
sicherheit: mittel                   # hoch | mittel | niedrig | strittig
status: aktiv                        # aktiv | veraltet | ersetzt | skizze
stimme: agent                        # ich | agent | gemischt
gegenposition: 'Wer nur verteilt wiederholt, übt Abrufen, nicht Verstehen.'
---
```

**Pflicht- und Linsenfelder** (einzige verbindliche Matrix; leere Werte `''`,
`[]` gelten als nicht gesetzt):

| Feld | Pflicht bei | Wahlweise bei |
|---|---|---|
| `title`, `type`, `tags`, `created`, `updated`, `status`, `stimme` | jeder Seite | — |
| `sicherheit` | jeder Seite außer `notiz` (dort weglassen!) | — |
| `quellen` | `quelle`; `notiz` aus Datei in `quellen/` | übrigen Typen (Pfad in `quellen/archiv/`, `quellen/bestand/` oder `module/`) |
| `gelesen` | `quelle` | — |
| `gegenposition` | `begriff`, `bruecke` | `notiz` mit These |
| `gleiche_form` | `bruecke` | `begriff`, `notiz` |
| `verfaellt` | `meta`-Befund zu einem Stand | — |
| `aliases`, `pruefen_bis` | — | allen Seiten |
| `ursache_*`, `mehrwert` (`agent/regeln/LINSEN.md`) | — | `begriff`, `bruecke`, `notiz` (`mehrwert` beim Prüfen) |

**Feldregeln:**

- **`created:`** Tag des Anlegens. Das Datum einer älteren Notiz steht im
  Dateinamen, das einer Quelle im ersten Absatz der `quelle`-Seite.
- **`gelesen:`** `'ganz'` oder Ausschnitt samt Suchweg, z. B.
  `'S. 28–35 von 492; gesucht: einladung, frist'`. Fehlt es auf einer Seite von
  vor 0.6, ist das *Zur Kenntnis*.
- **`sicherheit:`** Urteil über die Belege der Kernaussagen (einzelne
  Werbequelle → `niedrig`; schwache Quelle im Text benennen).
  - **Widerspruch:** `strittig` geht jedem Wert vor und gilt auf der
    Themenseite, auf der beide Aussagen stehen; die `quelle`-Seiten behalten
    ihren Wert. Eintrag in `wiki/meta/widersprueche.md` (Format unten); bei
    einer Moduldatei kann die Person über `kontakt:` in `MODUL.md` melden.
  - **Geklärt:** Löst eine neue Quelle einen offenen Widerspruch, am Zeilenende
    `offen` → `geklärt JJJJ-MM-TT: wie · Fundstelle` setzen und melden. Bis zum
    Ja der Person bleibt die Seite `strittig` und die Zeile unter *Offen*,
    danach nach *Entschieden*.
- **`stimme:`** `ich` (Hauptteil wörtlich Person, `notiz`), `agent`
  (Zusammenfassung), `gemischt` (beides, Person in `> [!ich]`). Kommt ein
  `[!ich]`-Block in eine `agent`-Seite, sofort auf `gemischt` umstellen. Eine
  `notiz` bleibt `ich`; Agenten-Ergänzungen stehen unter `*Ergänzt vom Agenten:*`
  direkt nach dem Wortlaut.
- **`pruefen_bis:`** Nur setzen, wenn eine Kernaussage an Preis, Frist,
  Rechtsstand, Zuständigkeit oder laufender Lage hängt (frühestes
  Ungültigkeits-/Prüfdatum aus der Quelle; fehlt es, Person fragen statt
  errechnen). Studien/Satzungen/Bücher: Stand im ersten Absatz, kein
  `pruefen_bis:`. Schon abgelaufen → im Text als veraltet markieren („galt bis
  …“) + Lücke in `wiki/meta/luecken.md`. Datierte Nebenangabe (Anmeldeschluss)
  → kein `pruefen_bis:`, sondern `Frist` in der Übergabe.
- **Moduldateien als Beleg:** Pfad `'module/<modulname>/<datei>'` in `quellen:`
  und deren `pruefen_bis:` (sonst das der `MODUL.md`) übernehmen; ein früheres
  eigenes Datum bleibt.
- **`tags:`** Erster Tag = Ordnername (`meta` bei `meta`; bei `bruecke`:
  `[bruecke, bereich-a, bereich-b]`). Thementag erst ab der zweiten Seite
  (dann auf beiden). Kleinbuchstaben, keine Umlaute, kein `#`/Punkt, nicht nur
  Ziffern (`jahr-2026`).
- **Anführungszeichen:** `title`, `aliases` und freie Textfelder in `'...'`,
  sobald `:`, `#` oder `[[` vorkommt (Obsidian muss ohne roten Block parsen).

## Die Stimme der Person

```markdown
> [!ich]
> Wörtlich, was die Person gesagt oder notiert hat. Nicht geglättet.
```

Alles im Block ist die Person, alles außerhalb Quelle oder Zusammenfassung.

- **Kopieren (immer exakt):** Jeden `[!ich]`-Block direkt aus der Rohdatei in
  `quellen/` holen — bevorzugt mit
  `node agent/werkzeug/pruefen.js insert-ich <quelldatei> [--lines A-B | --match "..."]`
  (und mit `verify-ich <wikiseite>` prüfen), nie aus dem Gedächtnis oder von
  einer anderen Wiki-Seite, nie aus `quellen/bestand/`. Steht der Block nicht
  auf der Quell-/Notizseite selbst, diese dort verlinken.
- **Arten:** **Art B** (eigene Notiz): ganzer Wortlaut in *einem* `[!ich]`-Block
  samt Datumszeile, Leerzeilen und Listen; Backticks bleiben Betonung.
  **Art C** (fremde Quelle mit Anmerkungen in Backticks): jede Backtick-Stelle
  wird eigener `[!ich]`-Block neben ihrer Aussage, ohne umschließende Backticks.
- **Einzig erlaubte Abweichungen:** `> ` vor jede Zeile (`>` vor Leerzeilen),
  lange Zeile innerhalb eines Absatzes umbrechen; Art C ohne umschließende
  Backticks; Dritten-Name als `[Rolle]` mit genau der Zeile
  `*Name durch Rolle ersetzt (L03).*` darunter; freies `#Wort` → `\#Wort`;
  toter `[[Link]]` → `Link`; `# Überschrift` → `**Überschrift**`. Sonst nichts
  ändern und unter dem Block nie umdeuten.
- **Ohne Rohdatei:** Gesprächszitat mit `*im Gespräch am JJJJ-MM-TT*` darunter;
  Steckbrief-Text aus `EINRICHTUNG.md` mit `*aus dem Steckbrief am JJJJ-MM-TT*`.
  Erste Wiki-Seite gilt als Rohfassung; weitere Kopien samt Zeile von dort.
- **Aufgaben der Person (`#später`):** Bleiben im `[!ich]`-Block, nie ungefragt
  erledigen, weder offene Frage noch Lücke; Übergabe führt sie als
  `Von dir vorgemerkt:`.

## Aufbau einer Seite

```markdown
# Titel

Ein bis drei Sätze: worum es geht und warum es hier steht.

## Kernaussagen
- Aussage mit Zahl, Befund, Mechanismus oder Empfehlung + Fundstelle.

## Verbindungen
- [[andere-seite]]: warum sie dazugehört

## Offene Fragen
- was die Quelle nicht beantwortet

## Verlauf
- 2026-09-23: angelegt aus [[quelle-x]]
```

- **Pflichtabschnitte** (Meta-Seiten ausgenommen): `## Verlauf` (neue Zeilen
  ans Ende, `updated:` setzen), `## Kernaussagen` außer bei `notiz`,
  `## Verbindungen` sobald der Bereich ≥ 2 Seiten hat. `## Offene Fragen`
  weglassen, wenn leer.
- **Fundstellen & Verdichtung:** Jede Kernaussage nachprüfbar belegen
  (gedruckte Seitenzahl, sonst `PDF-S. n`; Abschnitt; Minute); wörtliche
  Übernahmen in Anführungszeichen oder als `>`-Zitat. Verdichten ohne
  Verschiebung: Zahlen mit exakter Einheit/Bezugsgröße („je Person“), Vorbehalt
  und Ausnahme nur bei ihrer Aussage, eigene Folgerungen ausdrücklich als
  solche kennzeichnen.
- **Diagramme:** Mermaid (```` ```mermaid ````) erlaubt, wenn es belegten Text
  abbildet (Ablauf, Zeitachse, Gliederung). Nur belegte Knoten, `L03` beachten,
  kein `click`; bei `notiz` unter *Ergänzt vom Agenten*.

## Belegprobe

Pflicht nach jeder Brücke, Themenseite, Ausgabe und Antwort mit Zahl/Datum:

1. Jede Zahl, jeden Namen, jedes Datum, jede Richtung oder Bedingung einzeln an
   der Fundstelle nachsehen (öffnen, nicht erinnern).
2. Unbelegtes entfernen oder als „Nicht aus dem Wiki:“ / allgemeines Wissen
   kennzeichnen (`sicherheit: niedrig`). Namen nie ergänzen (kein Vorname zu
   „Frau X“).
3. Wochentage, Fristen und Abstände per
   `node agent/werkzeug/pruefen.js tag JJJJ-MM-TT [+n|-n]` rechnen (sonst
   Rechenbefehl, nie im Kopf; geht keiner, keinen Wochentag schreiben).
4. Log-Zeile `Belegprobe: n Angaben, m geändert` (ohne Log im Chat nennen).

## Befunde mit Verfallsdatum & Ausgaben

- **Befunde:** Eine standbezogene Analyse (Vergleich, Prüfbericht,
  Modul-Befund) ist eine `meta`-Seite mit `verfaellt:` und wird nicht
  fortgeschrieben; Dauerhaftes wandert auf eine Themenseite.
- **Ausgaben (`ausgaben/`):** Keine Wiki-Seite (kein Typ, kein Gegenlink, nie
  in `quellen:`, Links zählen bei Prüfungen nicht). Dateiname nach
  *Dateinamen und Links*. Frontmatter: `title`, `created`, `zielperson`,
  `zweck`, `stimme: agent`. HTML-Berichte (`ansicht-bauen.md` § 2.5): `<title>`,
  `<meta name="created|zielperson|zweck">`, Abschnitt *Belege*, `L05`-Zeile,
  Log `ansicht`. Soll eine Ausgabe Quelle werden, darauf hinweisen, dass sie
  Wiki-Inhalt wiederholt; nur neue Ergänzungen der Person als `notiz` aufnehmen.

## Meta- und Protokolldateien

### Index: `wiki/index.md`

Unter *Bereiche* je Themenbereich ein Satz, Einstieg (`begriff`-Seite mit den
meisten eingehenden Links, sonst erste Seite, sonst „noch keine Seite“),
`Tempo:` (`langsam`, `mittel`, `schnell`) und `Auch:` (Synonyme):

```markdown
- **lernen** · Wie Lernen gelingt und hält. Einstieg: [[spaced-repetition]]
  Tempo: langsam · Auch: pauken, wiederholen, merken
```

Danach `wiki/bruecken/` (Einstieg: meistverlinkte Brücke) und `wiki/muster/`.

### Protokoll: `wiki/log.md`

**Nur anhängen** (`cat >> wiki/log.md <<'EOF'`, nie mitten in der Datei
ersetzen, auch nicht bei rückdatiertem Eintrag). Ältere Einträge unverändert
lassen; eigenen Eintrag derselben Sitzung darfst du berichtigen. Bei großen
Logs nur den Teil nach dem letzten `sitzung`- bzw. `pruefen`-Eintrag lesen
(`tail`). Kopfzeile Pflicht: `## [JJJJ-MM-TT] vorgang | Titel`.

```markdown
## [2026-09-23] aufnehmen | Artikel über verteiltes Wiederholen
Neu: quelle-artikel-wiederholen.md, spaced-repetition.md
Geändert: lernkurven.md, gedaechtnis.md
Offen: Frist 2026-10-15: Anmeldeschluss Lernkurs · [[quelle-artikel-wiederholen]]
Belegprobe: 6 Angaben, 1 geändert
```

Zulässige Vorgänge (oder Name des Ablaufs): `aufnehmen`, `frage`/`fragen`,
`pruefen`, `verknuepfen`/`zusammenhaenge`, `sitzung`, `entscheidung`, `ausgabe`,
`bestand`/`uebernehmen`, `einrichtung`/`einrichten`, `ansicht`,
`aktualisierung`/`aktualisieren`.
`Offen:` nur für Frist, vorgemerkte Aufgabe oder Brückenidee (nicht für Lücken);
`feierabend.md` übernimmt sie in die Übergabe.

### Lücken, Widersprüche, Bestand, Leitfragen

- **`wiki/meta/luecken.md`** (unter `## Offen` / `## Geschlossen`):
  `- Frage? · aufgefallen an [[seite]] · braucht: Art der Quelle · seit JJJJ-MM-TT`
- **`wiki/meta/widersprueche.md`** (unter `## Offen` / `## Entschieden`):
  `- [[seite-a]] ↔ [[seite-b]]: worin · beide Aussagen auf [[seite-c]] · seit JJJJ-MM-TT · offen`
  (bei Moduldatei: `module/<modulname>/<datei>` statt `[[seite-b]]`).
- **`wiki/meta/bestand.md`** (`meta` ohne `verfaellt:`, fortgeschrieben):
  Zählerzeile + `Tote Links im Bestand: n` + Tabelle `| Datei | Art | Thema | Status | Seite |`
  (Pfad ab `quellen/bestand/` in Backticks; bei Personendaten-Dateinamen nur
  `Ordner/ · ohne Namensteil`). Status: `offen`, `erschlossen`, `ausgelassen`,
  `zurückgestellt: Personendaten`, `nicht lesbar: <Endung>` (+ Entscheidung mit
  Datum).
- **`wiki/meta/leitfragen.md`** (Ziele der Person, Wortlaut unverändert):
  Unter `## Offen`: `- Frage? · Bereich: <x> · aus dem Steckbrief · seit JJJJ-MM-TT`
  (+ ` · dazu: [[seite]]`, sobald eine `quelle`/`begriff`/`bruecke` mit
  `sicherheit: mittel|hoch` sie beantwortet → im Chat + `Rückfrage:` in
  Übergabe vorschlagen; erst nach Ja nach `## Beantwortet` mit
  `beantwortet JJJJ-MM-TT → [[seite]]`). Fällt die tragende Seite auf
  `strittig`/`veraltet`/`ersetzt`, zurück nach `## Offen` mit
  `wieder offen JJJJ-MM-TT`.
- **Übergabe & Korrekturen:** `eigen/gedaechtnis/UEBERGABE.md`
  (`feierabend.md` § 1) und `eigen/gedaechtnis/KORREKTUREN.md`
  (`- [Datum] schluessel · was passiert ist · was richtig gewesen wäre`).
