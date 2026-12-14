# Ablauf: Feierabend

**Wofür:** Stand für das nächste Mal festhalten. Den Zwischenstand nach jedem
Auftrag regelt § 5.

## 0 · Vorher

In dieser Reihenfolge:
1. Systemdatum abfragen (`date +%F`).
2. Lernschleife (§ 3).
3. `node agent/werkzeug/pruefen.js` und `node agent/werkzeug/pruefen.js stand`
   ausführen (liefert alle Zähler und Fälligkeiten für § 1 deterministisch).

## 1 · Übergabe schreiben

`eigen/gedaechtnis/UEBERGABE.md` **komplett neu schreiben** (höchstens eine
Seite, festes Format für `pruefen.js`; Erledigtes bleibt im Log). Vorher lesen:

- bisherige `UEBERGABE.md` (weiter gültige Zeilen unter *Offen* / *Nicht
  vergessen* übernehmen),
- nur den **Tail von `wiki/log.md`** seit dem letzten Eintrag `sitzung` (alle
  `entscheidung`-Einträge und `Offen:`-Zeilen),
- offene Einträge in `wiki/meta/widersprueche.md` (Link auf die Seite hinter
  „beide Aussagen auf“) sowie unbeantwortete Rückfragen (auch wenn zugleich
  Lücke).

```markdown
# Übergabe · JJJJ-MM-TT

## Nächster Schritt
Ein Satz: womit die nächste Sitzung anfängt.

## Offen
- Rückfrage: Frage · zu <datei oder [[seite]]> · seit JJJJ-MM-TT
- Entschieden: „wörtlicher Satz der Person“ · zu <datei oder [[seite]]> · am JJJJ-MM-TT · nicht erneut fragen
- Widerspruch: worin · [[seite]] · seit JJJJ-MM-TT
- angefangene Arbeit, mit Datei (bei Modul mit `ergebnisse: nur-bericht` nur Ablauf und Schritt)

## Nicht vergessen
- Quellen seit letzter Prüfung: n
- Fällig: [[seite]] · pruefen_bis JJJJ-MM-TT (oder: nichts fällig)
- Bald fällig: [[seite]] · pruefen_bis JJJJ-MM-TT (oder: nichts bald fällig)
- Nächstes Prüfdatum: JJJJ-MM-TT · [[seite]] (oder: keins)
- Frist JJJJ-MM-TT: was · [[seite]]
- Von dir vorgemerkt: Aufgabe · [[seite]]
- Bestand: n Dateien (mit `wiki/meta/bestand.md`: deren Zählerzeile)
```

**Regeln:**
- Überschrift mit heutigem Datum; *Nächster Schritt* nennt nichts ohne Beleg
  (`L02`). Ist nichts offen: `- nichts`. Die ersten vier Zeilen unter *Nicht
  vergessen* stehen immer, übrige nur bei Bedarf.
- **Zahlen:** direkt aus `pruefen.js` / `pruefen.js stand` übernehmen (falls
  Node fehlt: `aufnehmen`-Einträge nach letztem `pruefen` zählen, alle
  `pruefen_bis:`/`verfaellt:` inkl. Leitplanken und `MODUL.md` prüfen).
- **Zeilen:** `Entschieden:` braucht wörtlichen Satz in Anführungszeichen +
  Datum (ersetzt zugehörige `Rückfrage:`, bleibt solange sie gilt). Nach
  `aufnehmen` hat jede verbleibende Eingangsdatei genau eine `Rückfrage:` oder
  `Entschieden:`. `Frist:` nur mit genauem Tag (errechnete Termine sofort
  eintragen, Rechenweg auf `projekt`-Seite; abgelaufene einmal nennen, dann
  streichen). `Von dir vorgemerkt:` wörtlich wie im `[!ich]`-Block (z. B.
  `\#später`), bis erledigt/gestrichen. Zeilen älter als 4 Wochen einmal
  nachfragen. Lücken bleiben in `wiki/meta/luecken.md` (außer als Rückfrage).

## 2 · Protokoll

Einen Eintrag `sitzung` an `wiki/log.md` anhängen: drei bis fünf Zeilen, was
entstanden ist.

## 3 · Lernschleife

Gespräch durchgehen: Wo gab es Korrekturen der Person oder eigene Fehlgriffe
(auch durch `pruefen.js`)? Fehlende Zeilen in
`eigen/gedaechtnis/KORREKTUREN.md` nachtragen (`SCHEMA.md`). Zahl dieser
Sitzung in § 4 nennen (auch 0).

Taucht derselbe Schlüssel zum zweiten Mal auf, Regel in `eigen/EIGEN.md` →
*Aus Korrekturen gelernt* (oder eigene Leitplanke in `eigen/leitplanken/`)
vorschlagen — nie in `AGENTS.md` oder `agent/`. Nach Zustimmung in
`KORREKTUREN.md` unter *Zur Regel geworden* umhängen; betrifft es Fundus
selbst, Issue vorschlagen. Frühere Fehler nur mit Beleg (Datei, Zeile)
eintragen; damals regelkonformes Handeln ist kein Fehler.

## 4 · Letzte Zeile & Sichern

Ein Satz: womit die nächste Sitzung beginnt + Korrekturzahl (§ 3) + offene
*Muss*-Befunde aus `pruefen.js`.

Prüfen mit `git rev-parse --show-toplevel`: Zeigt es auf den Wiki-Ordner und
gibt es uncommittete Änderungen, in einem zweiten Satz lokalen Commit anbieten
(kein Push; „gesichert“ erst nach Commit). Zeigt es auf einen übergeordneten
Ordner: kein Commit, nur Hinweis.

## 5 · Zwischenstand nach jedem Auftrag

Nach jedem Auftrag mit Dateiänderung (inkl. neuer Lücke) `UEBERGABE.md`
kompakt nachziehen (ohne Log-Eintrag): `pruefen.js` + `pruefen.js stand`
ausführen, *Muss*-Befunde zum Auftrag beheben, Datum + *Nächster Schritt*,
*Offen*-Zeilen, die vier Zählerzeilen unter *Nicht vergessen* sowie neue
Fristen/vorgemerkte Aufgaben aktualisieren. Entscheidungen und errechnete
Fristen sofort eintragen.
