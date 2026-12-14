# Ablauf: übernehmen

**Wofür:** Alte Notizen und Ordner aus `quellen/bestand/` ins Wiki einbinden.

Bestandsdateien bleiben unverändert liegen (`L01`); für volle Aufnahme legt die
Person eine Kopie nach `quellen/eingang/`. Zuerst `wiki/meta/bestand.md` lesen,
falls vorhanden (`agent/regeln/SCHEMA.md` → *Bestand*).

## 1 · Inventur (lokaler Vorab-Scan)

Zuerst lokal scannen, **bevor** du Bestandsdateien öffnest:

```bash
node agent/werkzeug/pruefen.js bestand-scan
```

Das Werkzeug liest `.md`, `.txt` und `.docx` lokal (ohne Inhalte an das Modell
zu senden), zählt Bilder und tote `[[Links]]`, markiert riskante Dateinamen
und Personendaten-Muster (`L03`) und erzeugt die Tabellenbasis für
`wiki/meta/bestand.md`. Dateien und Ordner mit `.` vorn gehören nicht dazu.

- **Dritte (`L03`):** Markierte Dateien nicht öffnen (`zurückgestellt:
  Personendaten`, als Thema nur die Dokumentart). Stößt du beim späteren Lesen
  unmarkierter Dateien doch auf mittelbare oder direkte Personendaten
  (Initialen, Gruppe, Vorfall), sofort stoppen und ebenso zurückstellen.
- **Dateinamen schützen:** Trägt ein Dateiname Namen, Initialen, Gruppe, Datum
  oder Vorfall (oder lässt Personendaten erwarten), nennst du ihn nirgends —
  weder in `bestand.md`, im Log noch in der Antwort (nur `Ordner/ · ohne
  Namensteil`).
- **Unlesbares:** Was weder `bestand-scan` noch dein Lese-Werkzeug öffnet,
  wird `nicht lesbar: <Endung>`. Keine Konverter-Umwege, keine Arbeitskopien.
- Bei großem Bestand ordnerweise in `bestand.md` führen; Inventur ohne
  `bestand.md`-Änderung nur ins Log.

## 2 · Melden

- Zurückgestellte Dateien zuerst nennen, mit Art der Angaben (z. B. „Namen und
  Gesundheitsangaben“), ohne Inhalt und ohne Namensteil; ihren Links nicht
  folgen. Auch bei unlesbaren Dateien mit Verdacht im Namen hinweisen.
- Entscheidungen der Person stehen mit Datum beim Status in `bestand.md`
  („liegen lassen“ → `ausgelassen`), **nicht** als Log-`entscheidung` oder
  `Entschieden:` in der Übergabe.
- Auch nach Freigabe gilt `L03` weiter (Modul-Leitplanken haben Vorrang,
  `agent/leitplanken/FORMAT.md` → *Vorrang*). Pfade mit `#`, `|`, `[`, `]` oder
  Personendaten im Namen nie verlinken — um Umbenennung oder Herausnahme
  bitten.

## 3 · Vorschlag

In einer Nachricht, dann auf Antwort warten:

- bis zu fünf Bereiche, geordnet nach `SOUL.md` → *Woran ich gerade arbeite*
  (neue trägt die Person selbst oder per `einrichten` ein)
- Dateien ohne passenden Bereich: `ausgelassen` (einmal nachfragen)
- Unlesbares: „als PDF speichern und daneben legen“, wo sinnvoll

## 4 · Erschließen

Nach Antwort ohne neue Rückfrage starten — in Reihenfolge aus § 3, zuerst
höchstens zehn Dateien als Probe, weiter nach Ja (bei „alles“ durcharbeiten,
Rückfragen sammeln).

Es entstehen **nur Themenseiten (`begriff`)**, eine je Gegenstand (nicht je
Datei; keine `quelle`-/`notiz`-Seiten, **kein `[!ich]`-Block aus dem Bestand**):

1. **Seite:** Bestehende Themenseite fortschreiben oder neue `begriff`-Seite
   nach `agent/regeln/SCHEMA.md` (mit `gegenposition:`) anlegen. Zwei Dateien
   gleichen Inhalts als Dublette melden.
2. **Kernaussagen & `## Im Bestand`:** Kernaussagen in eigenen Worten mit
   Bestandsdatei als Fundstelle und in `quellen:`; unter `## Im Bestand` jede
   Datei des Gegenstands als `[[quellen/bestand/<pfad>|Titel]]` mit einem Satz.
3. **Stimme der Person:** Notizen/Anmerkungen verlinken, nie kopieren; eigene
   Erfahrung als „laut deiner Notiz [[…]]“ neben der Aussage (nicht in
   `widersprueche.md`).
4. **Widersprüche & Abschluss:** Widersprüche wie `aufnehmen.md` § 4;
   Gegenlinks, Belegprobe (`SCHEMA.md`), neue Bereiche in `wiki/index.md`,
   abweichenden Notiznamen in `aliases:`.

```markdown
# Einladung zur Mitgliederversammlung

## Kernaussagen
- Einladung in Textform an alle Mitglieder ([[quellen/bestand/Verein/Satzung|Satzung]], § 8).
- Laut deiner Notiz [[quellen/bestand/Verein/MV-Checkliste|Checkliste]] zuletzt vier Wochen vorher versandt.

## Im Bestand
- [[quellen/bestand/Verein/Satzung|Satzung]]: regelt Form und Frist.
- [[quellen/bestand/Verein/MV-Checkliste|Checkliste]]: deine Schritte vor der letzten Versammlung.

## Verlauf
- 2026-11-23: angelegt aus dem Bestand
```

## 5 · Nach jeder Runde

Status und Zähler in `wiki/meta/bestand.md` aktualisieren, Log-Eintrag
`bestand` mit `Neu:`/`Geändert:` (zum Bestand nur Zähler, nie Dateinamen),
danach `agent/ablaeufe/zusammenhaenge.md` für die Seiten der Runde (endet mit
`pruefen.js`), Stand melden und nach der nächsten Runde fragen. Der Bestand
zählt nicht bei *Quellen seit letzter Prüfung* und gilt nicht als Stau.
