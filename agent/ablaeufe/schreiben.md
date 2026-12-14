# Ablauf: schreiben

**Wofür:** Brief, Rundschreiben oder anderen Text aus dem Wiki entwerfen.

## 1 · Zielperson und Zweck

Wer liest, was danach geschehen soll, Anrede, Umfang: Offenes vor dem Entwurf
in einer Nachricht klären oder im ersten Satz als Annahme mit Grund nennen.

## 2 · Im Wiki suchen

Je Thema wie `agent/ablaeufe/fragen.md` § 1–§ 2. Der Text nennt nur Belegtes.
Hat das Wiki nichts Tragendes, vor dem Entwurf sagen und fragen, ob ein Gerüst
mit offenen Stellen gewünscht ist.

## 3 · Entwurf

- Fließtext ohne Belegzeichen; am Ende `## Belege (vor dem Versand löschen)`
  mit `Stichwort → [[seite]]` (Moduldatei als Pfad, Auftragsvorgaben als
  `Angabe im Auftrag, JJJJ-MM-TT`).
- Fehlt ein Beleg, Stelle offen lassen (nie aus Allgemeinwissen füllen): im
  Chat nennen und in `wiki/meta/luecken.md` eintragen (§ 4 geht vor).
- Nicht als geltend übernehmen: Aussagen mit `sicherheit: strittig`, `status:
  veraltet`/`ersetzt`, abgelaufenem `pruefen_bis:` oder „galt bis“; im Chat
  melden. Spannen/Zahlen nicht zusammenziehen.
- Kurztitel, `zielperson:` und Log nennen eine Rolle, nie einen Namen (`L03`);
  Namen aus dem Auftrag exakt wie vorgegeben übernehmen, ohne Ergänzungen aus
  anderen Dateien.
- Vor dem Speichern die Belegprobe (`agent/regeln/SCHEMA.md` → *Belegprobe*);
  errechnete Termine sofort als `Frist` in die Übergabe (`feierabend.md` § 1).

## 4 · Datei

`ausgaben/JJJJ-MM-TT-kurztitel.md` (`SCHEMA.md` → *Ausgaben*). Bei Modul mit
`ergebnisse: nur-bericht`: Text nur im Chat, kein `luecken.md`- oder
Log-Eintrag (`agent/leitplanken/FORMAT.md` → *Module*).

Überarbeiten nur auf Auftrag in derselben Datei (vorher neu lesen; Änderungen
der Person erhalten, unbelegte Tatsachen darin im Chat melden). Neue Datei nur
für neuen Auftrag.

## 5 · Abschließen

- Log-Eintrag `ausgabe` (bei Überarbeitung derselben Sitzung ergänzen oder neu)
  mit `Datei:` (Pfad in Backticks), `Benutzt:` (Seiten) und `Belegprobe:`.
- `node agent/werkzeug/pruefen.js` ausführen (prüft u. a. Wochentage in
  `ausgaben/`). Für den Versand ohne Frontmatter und `## Belege`:
  `node agent/werkzeug/pruefen.js export <datei>` anbieten.
- An die Person: Datei (bzw. Chat-Text), offene Stellen, Annahmen; neue
  Einsicht ggf. als Wiki-Seite anbieten (`fragen.md` § 4, nie mit der Ausgabe
  belegt). Sonst ändert sich im Wiki nichts.
