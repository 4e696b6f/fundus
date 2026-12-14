# Beispiele: so sieht „fertig“ aus

Fünf Beispieldateien aus einem erfundenen Garten-Wiki, passend zum Steckbrief
[garten.md](../steckbriefe/garten.md). Sie zeigen dir und deinem Agenten, wie
fertige Fundus-Seiten aussehen.

Die Dateien liegen nur im Handbuch: Ansicht und Prüfung zählen sie nicht mit,
und dein Agent verändert sie nicht. Die Hinweiszeile ganz oben in jeder Datei
markiert sie als Beispiel und gehört nicht zum eigentlichen Seitenformat.

| Datei | Was sie ist | Ort in einem echten Wiki |
|---|---|---|
| [schnecken-fernhalten.md](schnecken-fernhalten.md) | Themenseite (Typ `begriff`) | `wiki/schaedlinge/` |
| [quelle-merkblatt-schnecken.md](quelle-merkblatt-schnecken.md) | Quellenseite (Typ `quelle`) | `wiki/schaedlinge/` |
| [2026-06-14-schnecken-hochbeet.md](2026-06-14-schnecken-hochbeet.md) | Eigene Notiz (Typ `notiz`) | `wiki/schaedlinge/` |
| [beetplan-fruehjahr-2027.md](beetplan-fruehjahr-2027.md) | Vorhaben (Typ `projekt`) | `wiki/gemuese/` |
| [UEBERGABE.md](UEBERGABE.md) | Übergabe für die nächste Sitzung | `eigen/gedaechtnis/UEBERGABE.md` |

## Worauf du achten kannst

**Themenseite.** Hier schlägst du nach. Sie fasst zusammen, was alle Quellen zu
einem Thema sagen — jede Aussage mit Fundstelle und Link zur Quellenseite.
Einschränkungen aus einer Quelle („nicht gesichert“) bleiben direkt an der
Aussage stehen. Eigene Erfahrungen stehen wörtlich im farbigen Kasten daneben
mit Hinweis auf die Ursprungsnotiz. Im Kopf steht eine Gegenposition als
stärkster Einwand gegen die Seite.

**Quellenseite.** Sie gibt ausschließlich wieder, was in der Quelle steht, und
dient als Beleg. `gelesen:` dokumentiert, ob der Agent die Datei komplett oder
in Ausschnitten gelesen hat. Der erste Absatz nennt Urheber, Stand und
Schwächen der Quelle; Punkte ohne eigene Themenseite landen unter *Offene
Fragen*.

**Notiz.** Dein Text steht komplett und unverändert im Kasten, samt Datum und
Liste. Aus `#später` am Zeilenanfang wird `\#später`, damit Obsidian es anzeigt,
aber kein Schlagwort daraus macht. Der Agent ergänzt nur unterhalb von
*Ergänzt vom Agenten* (hier die Verbindungen).

**Vorhaben.** Dein Satz aus dem Steckbrief bleibt wörtlich erhalten. Ein
errechneter Termin steht mit Rechenweg als Folgerung auf der Seite und taucht
zusätzlich als Frist in der Übergabe auf.

**Übergabe.** Unter *Offen* steht je Datei im Eingang genau eine Zeile:
entweder eine `Rückfrage:` (der Agent wartet auf dich) oder ein `Entschieden:`
mit deiner Antwort und dem Datum. Die ersten vier Zeilen unter *Nicht vergessen*
sind fest; danach folgen Fristen und deine vorgemerkten Aufgaben.

## Für den Agenten

Maßgeblich sind `agent/regeln/SCHEMA.md` → *Aufbau einer Seite* und für
die Übergabe `agent/ablaeufe/feierabend.md` § 1. Weicht ein Beispiel davon ab,
gelten immer die Regeln. Inhalte aus diesen Beispielen übernimmst du nie in ein
echtes Wiki — sie sind frei erfunden.

## In Obsidian ausblenden

Da die Beispiele im Wiki-Ordner liegen, erscheinen sie in Suche und Graph von
Obsidian. Wenn das stört: Einstellungen → „Dateien und Links“ → „Ausgeschlossene
Dateien“ (Excluded files) und dort `handbuch/beispiele/` eintragen.
