# Ablauf: prüfen

**Wofür:** Wiki durchsehen: Fehler, Veraltetes, Widersprüche, Lücken.

Du prüfst und berichtest. Eindeutige kleine Fehler (fehlender Gegenlink, rotes
Frontmatter, abweichender `[!ich]`-Block, fehlender Bereich im Index) behebst
du direkt — mit neuem `updated:` und Zeile unter `## Verlauf` (`L04`). Alles
andere schlägst du vor.

## 0 · Prüfwerkzeug (zuerst)

- **Vollprüfung:** `node agent/werkzeug/pruefen.js` im Wiki-Ordner (bei
  abweichendem Datum `--heute JJJJ-MM-TT`; abweichendes Datum vor dem Bericht
  nennen). Es prüft deterministisch den gesamten Aufbau, Links, Frontmatter,
  Stimme, Dateinamen, Tags, Quellenpfade, Wochentage, Protokoll, Index,
  Leitfragen, Übergabe, Eingangs-Stau, `[!ich]`-Wortlaut für Textquellen,
  `L05`-Ansichten und alle `pruefen_bis:`/`verfaellt:`-Daten (inkl. Leitplanken
  und Module) und liefert am Ende `Zahlen:`. Übernimm alle Befunde ungekürzt.
- **Läuft Node nicht** (`agent/regeln/PROGRAMME.md`): denselben Bericht zeigt
  `ansicht/uebersicht.html` → *Prüfung*; sonst prüfst du die Regeln aus
  `agent/regeln/SCHEMA.md` von Hand und vermerkst das unter *Wie geprüft*. Kein
  eigenes Skript im Wiki-Ordner ablegen.
- **Kurzlauf nach jeder Seitenänderung und vor „Feierabend“:** nur
  `pruefen.js` ohne Bericht und Log-Eintrag; *Muss behoben werden* und Befunde
  zum aktuellen Auftrag direkt beheben, wenn eindeutig und klein, sonst in
  einer Zeile nennen.

## 1 · Urteilspunkte zu Aufbau & Verfall

Ergänzend zum Prüfwerkzeug (nur was Urteil oder Handlungsregeln braucht):

- **Frontmatter-Urteil:** `quellen:` bei `notiz` aus Datei vorhanden?
  `verfaellt:` bei standbezogener `meta`-Seite gesetzt?
- **Alte Quelle, schnelles Thema:** `status: aktiv`, jüngste Quelle älter als
  Bereichs-`Tempo:` im Index (`schnell`: 1 Jahr, `mittel`: 3 Jahre, `langsam`:
  keine; fehlt `Tempo:`, Grenze setzen und nennen).
- **Feld gegen Text:** Nennt der Text ein künftiges Gültigkeitsende, das nicht
  zu `pruefen_bis:`/`verfaellt:` passt → Person fragen statt ändern.
- **Umgang mit Werkzeug-Befunden:**
  - Abgelaufene Seite → „neu prüfen“ (`status: veraltet` erst mit neuer Quelle,
    `L04`); abgelaufene `meta`-Seite mit `verfaellt:` → *Zur Kenntnis*.
  - Abgelaufene Leitplanke (auch Modul) → *Muss* (gilt bis Update weiter);
    abgelaufene `MODUL.md` → Update vorschlagen, in `module/` nichts ändern
    (`L01`).
  - `L05`-Verstoß in agentengebauter Ansicht (`<meta name="fundus-kern">` oder
    Log `ansicht`) → *Muss*; in einer Ansicht der Person → *Zur Kenntnis*.
  - Doppelte Dateinamen → Umbenennen nur vorschlagen (`L04`).

## 2 · Denken

- **Widersprüche:** Hat eine neue Quelle einen offenen Eintrag in
  `wiki/meta/widersprueche.md` geklärt (`agent/regeln/SCHEMA.md` → `sicherheit:`)?
- **Themenseiten:** Bereiche mit vielen Quellen, aber ohne `begriff`-Seite?
- **Dubletten:** Kaum verlinkte Seiten gleichen Inhalts → beide nennen,
  `mehrwert: niedrig` setzen (`agent/regeln/LINSEN.md`), Zusammenlegen nur
  vorschlagen (`L04`).
- **Leitfragen:** Trägt eine Seite eine offene Leitfrage → „beantwortet“
  vorschlagen (`SCHEMA.md` → *Leitfragen*); Zurückholen nach *Offen* → *Selbst
  behoben*.
- **Einstieg im Index:** je Bereich neu bestimmen (`SCHEMA.md` → *Index*);
  Änderung → *Selbst behoben*.
- **Lücken:** Wiederkehrende Fragen unter `## Offene Fragen` und oft verlinkte
  Themen ohne Seite nach `wiki/meta/luecken.md` eintragen.

## 3 · Wortlaut und Belege

Umfang: seit letzter Prüfung neue oder geänderte Seiten (Tail von
`wiki/log.md` seit letztem `pruefen`), vom Rest eine Stichprobe (unter *Wie
geprüft* nennen).

- **`[!ich]`-Blöcke:** Für Textquellen deckt `pruefen.js` (bzw.
  `node agent/werkzeug/pruefen.js verify-ich <wikiseite>`) den Wortlaut ab. Für
  Nicht-Text-Rohdateien (PDF) oder ohne Node Zeile für Zeile gegen die Rohdatei
  prüfen (`SCHEMA.md` → *Die Stimme der Person*); Abweichung neu kopieren und
  `stimme: gemischt` korrigieren → *Selbst behoben*. Blöcke ohne Rohdatei
  (`*im Gespräch …*`, `*aus dem Steckbrief …*`) nicht abgleichen.
- **Fundstellen:** Jede Aussage unter `## Kernaussagen` nennt ihre Fundstelle.
- **Stichprobe:** Drei Kernaussagen von `begriff`- oder `bruecke`-Seiten (sonst
  alle), möglichst mit Zahlen aus verschiedenen Bereichen, gegen Quellseite und
  Rohdatei prüfen. Verdichtungsfehler (falsche Zahl/Bezugsgröße, umgekehrte
  Richtung, fehlende Bedingung, verschobener Zeitraum) → *Muss behoben werden*,
  mit Satz der Seite und Quelle nebeneinander.
- **Keine Ausrede:** Was beim Aufnehmen lesbar war (auch PDF), ist prüfbar;
  echte Hindernisse mit Grund unter *Wie geprüft* nennen.

## 4 · Bericht und Abschluss

```markdown
## Prüfung [Datum]

### Muss behoben werden
### Sollte behoben werden
### Zur Kenntnis
### Selbst behoben
### Wie geprüft
```

Leere Abschnitte mit „nichts“ stehen lassen. Unter *Wie geprüft*: ob
`pruefen.js` lief, Anzahl abgeglichener/nicht geprüfter `[!ich]`-Blöcke,
Stichprobe und Prüfgrenzen. Als `wiki/meta/pruefung-<datum>.md` (mit
`verfaellt:` +1 Monat) nur auf Wunsch speichern.

Danach:
- **Log:** Eintrag `pruefen` in `wiki/log.md` (fehlende Linkziele in Backticks,
  nie als `[[ziel]]`).
- **Übergabe:** die ersten vier Zeilen unter *Nicht vergessen* neu (`Quellen
  seit letzter Prüfung: 0` aus `pruefen.js stand`/`Zahlen:`) und neue
  `Rückfrage:`-Zeilen aus § 2 (`agent/ablaeufe/feierabend.md` § 1).
