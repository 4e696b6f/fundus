# Ansicht

`ansicht/uebersicht.html` zeigt dein Wiki offline im Browser — als
Übersicht über offene Aufgaben, Fristen und Inhalte. Hier liest und suchst du;
bearbeitet wird in Obsidian oder über deinen Agenten.

## Was du siehst

Die Seitenleiste links führt durch alle Bereiche. Die Zahlen hinter den
Einträgen zeigen den Umfang: Rot bedeutet Handlungsbedarf, Gelb heißt bald
fällig oder offene Entscheidung, Grau ist eine reine Zählung.

**Lage**

- **Lagebild** ist die Startseite mit fünf Kennzahlen (überfällig, bald fällig,
  Eingang, Prüfbefunde, offene Rückfragen), dem nächsten Schritt aus der
  Übergabe, Fristen, Rückfragen und Entscheidungen. Rechts siehst du deine
  Themenbereiche (mit Balken zur Beleglage), den Stand deiner Leitfragen und
  die zuletzt geänderten Seiten.
- **Heute zu tun** bündelt alles Aktuelle in einer Liste: überfällige
  Prüfdaten und Fristen, Rückfragen, vorgemerkte Punkte, neue Dateien im
  Eingang und Prüffehler. Abhaken geht hier nicht — erledigt ist ein Punkt,
  sobald er in deinen Dateien erledigt ist (nach „Neu lesen“ verschwindet er).
- **Eingang** zeigt unverarbeitete Dateien in `quellen/eingang/` samt
  eventueller Rückfragen des Agenten.

**Wissen**

- **Wiki** listet alle Seiten und darunter deine einzelnen Themenbereiche. Über
  der Tabelle kannst du im Volltext suchen und nach Typ, Status, Stimme und
  Sicherheit filtern.
- **Leitfragen**, **Lücken** und **Widersprüche** zeigen die jeweiligen
  Meta-Dateien aus `wiki/meta/`, offene Einträge zuerst.
- **Quellen** und **Ausgaben** listen deine Originaldateien und die vom Agenten
  entworfenen Texte. PDFs und Bilder öffnen sich per Klick im neuen Tab.

**Qualität**

- **Prüfung** listet automatisch prüfbare Fehler und Hinweise (Details unter
  [Prüfung](#prüfung)).
- **Auswertung** zeigt Fortschritt bei Leitfragen, Beleglage je Bereich,
  zentrale Quellen, Verlauf, Fristen der nächsten zwölf Monate und Anteil
  deiner eigenen Stimme. Jede Kennzahl ist klickbar und zählt rein sachlich,
  ohne zu bewerten.

**System** fasst Leitplanken (von Fundus und deine eigenen), eingehängte Module
und übrige Dateien zusammen.

Ein Klick auf einen Titel öffnet die **Seitenansicht**: in der Mitte der Text,
rechts Metadaten, Quellen, ein- und ausgehende Links sowie Prüfbefunde direkt
für diese Datei. Rot gepunktete Links führen ins Leere.

**Suchen:** Mit `/` (oder Strg+K / ⌘+K) springst du in die Schnellsuche nach
Dateinamen und Titeln. Im Volltext suchst du über das Suchfeld oberhalb der
jeweiligen Tabelle.

Auf schmalen Bildschirmen klappt die Seitenleiste hinter das Menüsymbol ☰ oben
links; ganz unten wechselst du zwischen hellem und dunklem Farbschema.

## Öffnen

1. Im Wiki-Ordner `ansicht/uebersicht.html` doppelklicken — die Datei öffnet
   sich im Browser.
2. Auf „Ordner wählen“ klicken.
3. Den gesamten Wiki-Ordner auswählen (den Ordner, in dem `AGENTS.md` liegt,
   nicht nur `wiki/`).

Auch wenn der Browser im Auswahldialog „Hochladen“ anzeigt, bleiben alle
Dateien lokal auf deinem Rechner. Eine Internetverbindung ist nicht nötig.

## Grenzen

Die Ansicht ist rein lesend und zeigt immer den Stand zum Zeitpunkt des
Einlesens. Nach Änderungen durch den Agenten wählst du den Ordner über die
Seitenleiste neu aus (Chrome und Edge merken sich den Ordner und bieten nach
einmaliger Freigabe den Knopf „Neu lesen“). „In Obsidian öffnen“ funktioniert,
solange dein Vault in Obsidian denselben Namen trägt wie der Ordner. Versteckte
Ordner (`.obsidian/`, `.git/`) und `agent/vorlagen/` werden ignoriert. Fehler
in der Ansicht kannst du in den
[Issues](https://github.com/4e696b6f/fundus/issues) melden.

## Prüfung

Die Seite *Prüfung* überprüft alles, was sich automatisch prüfen lässt: tote
Links, fehlende Pflichtfelder im Kopf, Zukunftsdaten, Protokoll-Reihenfolge,
Übergabe-Abgleich und ob `[!ich]`-Zitate wortgleich zur Rohdatei sind. Die
Befunde sind in drei Stufen gegliedert:

- **Muss behoben werden:** echte Fehler wie tote Links oder ein Datum in der
  Zukunft.
- **Sollte behoben werden:** Regelabweichungen, bei denen das Wiki weiter
  funktioniert (z. B. ein fehlender Abschnitt oder eine lange liegende
  Eingangsdatei).
- **Zur Kenntnis:** reine Hinweise, etwa ein Prüfdatum in den nächsten zwei
  Wochen.

Ein Klick auf einen Prüfpunkt springt direkt zu den betroffenen Dateien. Selbst
reparieren musst du nichts: Sag deinem Agenten einfach „prüfen“ — er erhält
genau diese Liste, behebt Eindeutiges direkt und fragt beim Rest nach.

Warnt das Lagebild vor einem Datum in der Zukunft, hat der Agent meist ein
Datum geraten (selten stimmt die Systemuhr nicht).

Zwei Grenzen bleiben: Inhaltliche Richtigkeit und Belegqualität kann die
automatische Prüfung nicht beurteilen — das macht dein Agent beim Lesen. Und
der Wortlaut-Abgleich für `[!ich]`-Blöcke funktioniert nur bei Textdateien
(`.md`, `.txt`), nicht bei PDFs.

Ganz unten auf der Seite stehen die fertigen Zeilen für die Übergabe sowie der
komplette Bericht als Text — exakt derselbe Bericht, den das mitgelieferte
Skript `agent/werkzeug/pruefen.js` liefert, wenn `node` installiert ist.

## Eigene Ansichten

Brauchst du eine eigene Auswertung oder Übersicht, beschreib sie dem Agenten:

> Bau mir eine Übersicht, die zeigt, welche Methoden ich schon im Unterricht
> ausprobiert habe und wie gut sie belegt sind.

(oder `/ansicht-bauen`). Er wählt das einfachste passende Mittel — von einem
Hinweis auf die Auswertung über ein Diagramm bis zu einer eigenen HTML-Ansicht
in `eigen/ansichten/`, die du genauso per Doppelklick öffnest.

Jede gebaute Ansicht bleibt komplett lokal: Sie lädt nichts aus dem Netz,
sendet nichts und schreibt keine Dateien (Leitplanke `L05`). Das Lagebild prüft
das bei jedem Einlesen unter *Eigene Ansichten*; erscheint dort ein ✗, öffne
die Datei nicht und sag dem Agenten „prüfen“. Soll ein Ergebnis aus einer
Ansicht ins Wiki, bietet sie eine Notiz zum Herunterladen für `quellen/eingang/`
an. Eigene Ansichten bleiben bei jedem Fundus-Update erhalten.
