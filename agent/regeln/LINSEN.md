# LINSEN — Denkwerkzeuge für das Wiki

Wann welche Linse Pflicht oder wahlweise ist, steht verbindlich in
`agent/regeln/SCHEMA.md` → *Frontmatter*. Für Menschen heißen die Linsen
„Denkwerkzeuge“ (`handbuch/GLOSSAR.md`).

## Pflicht: Gegenposition

```yaml
gegenposition: 'Die stärkste Einwendung in einem Satz.'
```

Der stärkste Einwand einer kundigen Person. Findest du keinen, ist die Aussage
banal oder das Thema nicht verstanden — beides gehört in die Seite. Stützt er
sich auf eine Wiki-Seite, verlinkst du sie. Keine Fundstelle nötig, für Zahlen
darin schon (`L02`).

## Wahlweise, wo sie etwas zeigen

- **Vier Ursachen:**
  ```yaml
  ursache_stoff: 'woraus es besteht'
  ursache_form: 'welche Struktur es hat'
  ursache_wirkung: 'was es in Gang setzt'
  ursache_zweck: 'wozu es da ist'
  ```
- **Gleiche Form:** Teilen zwei Seiten aus verschiedenen Bereichen dieselbe
  Struktur (nicht nur dasselbe Stichwort), bekommen beide:
  ```yaml
  gleiche_form: ['rueckkopplung-verzoegert']
  ```
  Ab dem dritten Vorkommen entsteht eine `begriff`-Seite `muster-<wert>.md` in
  `wiki/muster/` (Ordner dabei anlegen; Namensregeln: `agent/regeln/SCHEMA.md`
  → *Dateinamen und Links*).
- **Mehrwert im Verbund** (beim Prüfen, `agent/ablaeufe/pruefen.md` § 2):
  ```yaml
  mehrwert: niedrig    # hoch | mittel | niedrig
  ```
  `niedrig` kennzeichnet eine Seite, die allein genauso nützlich wäre wie
  vernetzt — Kandidat zum Zusammenlegen (`L04`, Person entscheidet).

## Ausbauen

Eigene Denkwerkzeuge ergänzt die Person in `eigen/EIGEN.md` → *Eigene
Denkwerkzeuge* (Frage, Feld, Geltungsregel); diese Datei ersetzt jedes Update.
