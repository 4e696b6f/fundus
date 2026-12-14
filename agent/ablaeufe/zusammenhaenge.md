# Ablauf: Zusammenhänge

**Wofür:** Verbindungen zwischen Themen suchen und Brücken vorschlagen.

Jeder Lauf geht durch § 1 bis § 5 mit eigenem Log-Eintrag `verknuepfen`.

## 1 · Umfang

- Nach `aufnehmen` (ohne Nachfrage): neu angelegte oder geänderte Seiten.
- Nach einem Nachzügler (`agent/ablaeufe/aufnehmen.md` § 7): nur dessen Seiten.
- Auf Zuruf: heute neue/geänderte Seiten (oder Angabe der Person).

Nie das ganze Wiki auf einmal.

## 2 · Je Seite

- **Gegenlinks & Nachbarn:** fehlende Gegenlinks setzen; bei Bedarf mit zwei
  bis drei tragenden Begriffen nach Nachbarn suchen und mit Begründung
  verlinken.
- **Projekte & Vorhaben:** Berührt eine Seite ein laufendes `projekt` oder ein
  Vorhaben aus `SOUL.md` → *Woran ich gerade arbeite*, sofort in einem Satz
  melden (leerer/Klammer-Abschnitt: nicht nachfragen). Errechnete Termine als
  `Frist` in die Übergabe (`agent/ablaeufe/feierabend.md` § 1).
- **Linsen:** fehlende `gegenposition:` nachtragen, `gleiche_form:` prüfen; ab
  drittem Vorkommen `muster-<wert>.md` anlegen (`agent/regeln/LINSEN.md`).

## 3 · Muster über Bereiche hinweg

Gesucht: zwei Seiten aus verschiedenen Bereichen mit derselben Struktur (nicht
nur demselben Stichwort); bei nur einem Bereich entfällt die Suche.

1. **Nur nach ausdrücklichem Ja anlegen.** Du schlägst vor; bei unklarer
   Antwort einmal nachfragen oder lassen.
2. **Struktur:** Erst `gleiche_form:` abgleichen, dann bereichsübergreifend
   suchen.
3. **Stimme der Person:** Verbindet ein `[!ich]`-Block zwei Bereiche (etwa eine
   Methode aus Bereich A für Bereich B), ist das auch ohne gleiche Struktur ein
   Brückenkandidat.
4. **Protokollieren:** Jeder Vorschlag wird `Offen: Brückenidee …` im
   Log-Eintrag (§ 5).
5. **Zustimmung / Ablehnung:** Bei Ja Seite nach `agent/regeln/SCHEMA.md`
   anlegen (`[!ich]` per `insert-ich` aus Rohdatei, Belegprobe, neuen Ordner
   `wiki/bruecken/` oder `wiki/muster/` in `wiki/index.md`). Bei Nein nach
   `agent/ablaeufe/aufnehmen.md` § 7 festhalten.

## 4 · Widersprüche

Widerspricht eine neue Seite einer alten oder einer Moduldatei: vorgehen wie
`agent/ablaeufe/aufnehmen.md` § 4.

## 5 · Bericht und Abschluss

Kurz an die Person: gesetzte Links, vorgeschlagene Brücken, neue Widersprüche,
betroffene Projekte/Vorhaben.

Log-Eintrag `verknuepfen` in `wiki/log.md` — **wichtig:** `Gesucht:` ist
**optional** und steht nur, wenn tatsächlich eigene Suchaufrufe liefen (nie
Suchbegriffe erfinden). Zum Schluss `node agent/werkzeug/pruefen.js`
(`agent/ablaeufe/pruefen.md` § 0).

```markdown
## [2026-09-23] verknuepfen | Auftrag Artikel Wiederholen, Notiz Lernplan
Geändert: spaced-repetition.md ↔ lernkurven.md (gleicher Mechanismus)
Brücken: [!ich] in 2026-09-23-lernplan verbindet keine zwei Bereiche
Widersprüche: keine neuen · Projekte, Vorhaben: keins betroffen
Offen: Brückenidee lernkurven × sport (verzögerte Rückmeldung), vorgeschlagen
```
