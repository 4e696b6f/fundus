# Ein Modul bauen

Diese Anleitung richtet sich an alle, die ein eigenes Fachmodul für Fundus
schreiben möchten. Wie man ein Modul einhängt, steht in [MODULE.md](MODULE.md).
Diese Datei liegt nur im Repository, nicht im ZIP-Download (`.gitattributes`).

## Der Modulvertrag

Damit Module sauber nebeneinander laufen und auch ohne Fundus nutzbar bleiben,
hält sich jedes Modul an folgende Regeln:

1. **Läuft auch allein.** Eine eigene Einstiegsdatei führt Menschen, die kein
   Fundus-Wiki nutzen.
2. **`MODUL.md` im Wurzelordner** mit dem YAML-Frontmatter unten. Daraus liest
   der Agent, was er wann lädt.
3. **Leitplanken im Fundus-Format** (`agent/leitplanken/FORMAT.md`) mit eigenem
   Präfix wie `KS-L01`, damit keine IDs kollidieren.
4. **Verfall sichtbar machen.** Zeitkritische Inhalte tragen `pruefen_bis:`, in
   `MODUL.md` steht das früheste Datum des gesamten Moduls. Daten nur im
   Fließtext erkennt die Prüfung nicht.
5. **Version und Änderungsprotokoll.** `CHANGELOG.md` nennt je Version, ob ein
   Update sofort, vor der nächsten Nutzung oder optional nötig ist.
6. **Lizenz geklärt** in `MODUL.md` und `LICENSE`, Fremdtexte gekennzeichnet
   oder weggelassen. Eine andere Lizenz als bei Fundus ist möglich, etwa
   [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de).
7. **Einstieg für den Agenten** über `einstieg:`. Richtet sich die Datei auch an
   Menschen, markiert sie klar, welcher Teil als Anweisung gilt. Regeln dort
   zählen wie Modul-Leitplanken (`agent/leitplanken/FORMAT.md` → *Vorrang*).
8. **Lokale Anpassungen regeln** über `lokal:`. Für die Nutzung ohne Fundus
   nennt das Modul das passende Gegenstück (etwa ein Feld in einer
   Projektanweisung).
9. **Nur Modulinhalt ausliefern**, ohne Arbeitsstände und eigenes `.obsidian/`
   (bei `git` per `export-ignore`). Was dennoch mitkommt, steht in `MODUL.md`
   unter *Nicht laden*.

## `MODUL.md`

```yaml
---
modul: kinderschutz                 # zugleich Ordnername unter module/
titel: 'Kinderschutz in Einrichtungen'
version: 0.3.0
fundus: '0.7'                       # erprobt mit dieser Fundus-Version
sprache: de
lizenz: CC-BY-SA-4.0
einstieg: START.md
leitplanken:
  ordner: leitplanken/
  praefix: KS
laden_minimal:                      # Mindestlast für schwächere Modelle
  - START.md
  - leitplanken/
achsen:                             # Filterfelder
  einrichtung: [kita, schule, ehrenamt]
  land: [bund, he]
stand: 2026-09-22
pruefen_bis: 2027-03-22             # frühestes Prüfdatum im Modul
kontakt: 'Issues im Repository des Moduls'
lokal: 'Abweichungen von KS-L03 und KS-L09 mit Begründung, entscheiden Träger oder Leitung'
ergebnisse: wiki                    # wiki | ausgaben | nur-bericht, ohne Angabe: wiki
---

# Kinderschutz in Einrichtungen

Kurzbeschreibung (2–5 Sätze): wofür das Modul gedacht ist, für wen es gilt und
wo seine Grenzen liegen.
```

Unter dem Frontmatter steht, was das Modul abdeckt und was nicht. `lokal:`
legt in einem Satz fest, was in `<modulname>.lokal.md` stehen darf und wer
darüber entscheidet; fehlt das Feld, darf die Datei Regeln nur verschärfen.
`ergebnisse:` bestimmt, wohin der Agent Ergebnisse aus Modulabläufen schreibt:
ins Wiki (`wiki`), in `ausgaben/` (`ausgaben`) oder nur direkt in die Antwort
(`nur-bericht`, ohne Datei in `ausgaben/`). Vorlagen für Berichte oder Briefe
liegen in `vorlagen/` im Modul. Wie der Agent beide Felder anwendet, steht in
`agent/leitplanken/FORMAT.md` → *Module*.

## Wo anfangen

Wähle ein Fachgebiet, in dem du dich gut auskennst und in dem ein Agent ohne
Führung typische Fehler machen würde. Beginne mit den Leitplanken (was absolut
tabu ist und was der Agent stattdessen anbietet), ergänze danach die konkreten
Abläufe aus der Praxis und erst zum Schluss das Fachwissen — immer mit
Fundstelle.
