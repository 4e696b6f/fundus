# Ablauf: aufnehmen

**Wofür:** Neue Dateien aus `quellen/eingang/` ins Wiki holen.

**Quelle für Quelle.** Jede Datei geht vollständig durch § 1 bis § 6, bevor die
nächste geöffnet wird (vorab nur Dateinamen/Größe für Reihenfolge und § 7
prüfen). Eine Quelle darf 10–15 Seiten berühren.

## 1 · Lesen und einordnen

Quelle ganz lesen (`gelesen: 'ganz'` nur, wenn jede Seite gelesen wurde). Über
~30 Seiten gezielt nach Leitfragen und Vorhaben lesen (sonst Person fragen);
Ausschnitt und Suchweg in `gelesen:` festhalten (`agent/regeln/SCHEMA.md`).
„X steht nicht drin“ nur mit Suchweg und höchstens `sicherheit: mittel`.

Einordnung (`[!ich]`- und Backtick-Regeln: `SCHEMA.md` → *Die Stimme der Person*):

| Art | Woran erkennbar | Was daraus wird |
|---|---|---|
| **A · fremde Quelle** | Artikel, Studie, Buchauszug, Transkript, Webseite | `quelle`-Seite (§ 3) + Themenseiten (§ 4) |
| **B · eigene Notiz** | von der Person geschrieben | `notiz` (`stimme: ich`), ganzer Wortlaut in einem `[!ich]`-Block |
| **C · gemischt** | fremde Quelle mit Anmerkungen in Backticks | wie A, jede Anmerkung als eigener `[!ich]`-Block, `stimme: gemischt` |

## 2 · Bereich wählen

Bestehenden Bereich oder einen aus `SOUL.md` → *Themenbereiche* wählen. Passt
keiner, am Auftragsende nach einem neuen Bereich fragen (§ 7); genehmigte
Bereiche nicht selbst in `SOUL.md` eintragen. Ist das Wiki noch nicht
eingerichtet (`AGENTS.md` → *Sitzungsbeginn*) und hat keinen Bereich, vor dem
ersten Lesen fragen: erst `einrichten` oder Bereich vorschlagen?

Berührt die Quelle das Fachgebiet eines Moduls, gelten dessen Leitplanken für
jede Seite dieses Auftrags.

## 3 · Hauptseite schreiben

Nach `agent/regeln/SCHEMA.md` (Dateiname eindeutig im Vault):

- `quellen:` auf den künftigen Archivpfad `quellen/archiv/<dateiname>` (bei
  jeder Art).
- `[!ich]`-Blöcke aus Textquellen mit
  `node agent/werkzeug/pruefen.js insert-ich <quelldatei> [--lines A-B | --match "..."]`
  exakt übernehmen (`SCHEMA.md` → *Die Stimme der Person*).
- `## Kernaussagen`: nur Aussagen der Quelle in eigenen Worten mit Fundstelle;
  Wörtliches als Zitat.
- `pruefen_bis:` nach `SCHEMA.md`. Datierte Nebenangaben und vorgemerkte
  Aufgaben (`#später`) als `Offen: Frist JJJJ-MM-TT: … · [[seite]]` bzw.
  `Offen: Von dir vorgemerkt: … · [[seite]]` für den Log (§ 6.4) merken.

## 4 · Themenseiten

Pflicht. Je tragendem Gegenstand (berührt Leitfrage/Vorhaben oder steht in ≥ 2
Quellen) die bestehende `begriff`-Seite suchen (`fragen.md` § 1) und
fortschreiben oder neu anlegen — höchstens drei neue je Quelle (aus Art B
allein keine; Weiteres unter `## Offene Fragen` der `quelle`-Seite).
`akteur`-Seiten nur für öffentlich Handelnde (`L03`).

Auf berührten Seiten: Aussagen mit Fundstelle, Link auf die `quelle`-Seite und
Rohdatei in `quellen:` ergänzen; Gegenlinks setzen. Eigene abweichende
Erfahrung der Person steht als `[!ich]`-Block (per `insert-ich` aus der
Rohdatei, `stimme: gemischt`), nicht in `widersprueche.md`.

**Widerspruch** zu einer Seite, Quelle oder Moduldatei:
1. Nicht entscheiden: beide Aussagen mit Fundstelle nebeneinander auf die
   Themenseite (fehlt sie, legt der Widerspruch sie an); `quelle`-Seiten
   bleiben bei ihrer Quelle.
2. `sicherheit: strittig` auf der Themenseite + Zeile in
   `wiki/meta/widersprueche.md` (`SCHEMA.md`).
3. Klärt die Quelle einen offenen Widerspruch → nach `SCHEMA.md` → `sicherheit:`
   als geklärt markieren.

## 5 · Linsen

Pflicht- und Wahlfelder nach `agent/regeln/SCHEMA.md` → *Frontmatter* und
`agent/regeln/LINSEN.md` (`gegenposition:` bei neuen `begriff`-/`bruecke`-Seiten).

## 6 · Abschließen

1. `[!ich]`-Blöcke mit `node agent/werkzeug/pruefen.js verify-ich <wikiseite>`
   prüfen (bei PDF von Hand), danach je Themenseite die Belegprobe
   (`SCHEMA.md` → *Belegprobe*).
2. Rohdatei unverändert und ohne Unterordner von `quellen/eingang/` nach
   `quellen/archiv/` verschieben und Ergebnis prüfen. Existiert der Name dort
   schon → `Rückfrage:` (§ 7), nie umbenennen (`L01`).
3. Neuen Bereich in `wiki/index.md` eintragen; beantwortete Leitfrage nach
   `SCHEMA.md` → *Leitfragen* vorschlagen.
4. Log-Eintrag `aufnehmen` in `wiki/log.md` (einer je Quelle, inkl. `Offen:`
   aus § 3).
5. Einzeiler an die Person („2 von 8: … aufgenommen“) mit Themenseiten,
   Widerspruch, Lücke. Erst dann die nächste Datei öffnen.

Sind alle aufnehmbaren Dateien durch, offene Rückfragen nennen und einmal ohne
Nachfrage `agent/ablaeufe/zusammenhaenge.md` ausführen.

## 7 · Rückfrage und Entscheidung

Sofort in `eigen/gedaechtnis/UEBERGABE.md` unter *Offen* (`feierabend.md` § 1):

```markdown
- Rückfrage: Frage · zu <datei oder [[seite]]> · seit JJJJ-MM-TT
- Entschieden: „wörtlicher Satz der Person“ · zu <datei oder [[seite]]> · am JJJJ-MM-TT · nicht erneut fragen
```

Nach dem Auftrag hat jede verbleibende Datei im Eingang genau eine der beiden
Zeilen. Eine Rückfrage hält übrige Quellen nicht auf: offene Datei bleibt im
Eingang, Rest wird vollständig aufgenommen und verknüpft; nach Antwort
nachholen, Zeile streichen, `zusammenhaenge.md` für ihre Seiten erneut laufen
lassen.

**Entscheidung ohne Seitenänderung** (Datei bleibt liegen, kein neuer Bereich,
keine Brücke): Log-Eintrag `entscheidung` mit wörtlichem Satz der Person;
`Entschieden:` ersetzt `Rückfrage:`. Abgelehnte Eingangsdateien bleiben im
Eingang (`L01`, nie ins Archiv schieben; löschen kann nur die Person).
