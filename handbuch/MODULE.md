# Module

Ein Modul ist ein fertiges Wissenspaket für ein bestimmtes Fachgebiet: Regeln,
Abläufe, Vorlagen und Fachwissen, gepflegt von Fachleuten. Du hängst es in dein
Wiki ein, und dein Agent berücksichtigt es automatisch. Zum Anfangen brauchst
du kein Modul.

## Verzeichnis

Bisher ist noch kein Modul veröffentlicht. Als erstes entsteht `kinderschutz`
(zunächst für Hessen): Es unterstützt bei Schutzkonzepten und Risikoanalysen in
Kita, Schule und Ehrenamt und bringt eigene Leitplanken für Agenten im
Kinderschutz mit. Weitere Module folgen hier nach Veröffentlichung.

## Einhängen

Jedes Modul liegt als eigener Unterordner in `module/`, benannt nach dem Wert
hinter `modul:` in seiner `MODUL.md` (beim Kinderschutz-Modul also
`module/kinderschutz/`).

Ohne `git` lädst du das Modul als ZIP herunter, entpackst es und verschiebst
den Ordner nach `module/`. Falls er nach dem Repository benannt ist (etwa
`kinderschutz-skills-main`), benennst du ihn nach `modul:` um. Für ein Update
lädst du das ZIP neu und ersetzt den Ordner.

Mit `git` im Terminal aus deinem Wiki-Ordner heraus:

```
cd module
git clone <adresse-des-moduls> <modulname>
```

Aktualisieren geht dann mit `git pull` im jeweiligen Modulordner.

Der Agent lädt ein Modul, sobald eine Frage, Quelle oder Seite dessen
Fachgebiet berührt, und verändert darin keine Dateien (Leitplanke `L01`). Eigene
Ergänzungen legst du über ihn als normale Wiki-Seite an, die auf das Modul
verlinkt — so geht bei einem Update nichts verloren. Fehler im Modul meldest du
über den Kontakt in dessen `MODUL.md` (`kontakt:`).

Manche Module erlauben lokale Anpassungen deiner Einrichtung, etwa wenn Träger
oder Leitung etwas anders beschlossen haben. Diese stehen in
`module/<modulname>.lokal.md` neben dem Modulordner und bleiben bei jedem Update
erhalten. Die Datei gehört dir; der Agent ändert sie nur auf deinen Auftrag. Was
darin erlaubt ist und wer es entscheidet, steht im Modul unter `lokal:`. Lockern
lassen sich nur fachliche Regeln (`schwere: fachlich`); harte Regeln können nur
verschärft werden.

Meldet die Prüfung ein abgelaufenes Prüfdatum im Modul, schlägt der Agent ein
Update vor (siehe oben). Bis dahin gelten die vorhandenen Regeln weiter.

---

**Ein Modul selbst bauen:** Den Modulvertrag und das Format von `MODUL.md`
findest du im Repository unter
[handbuch/MODULE-BAUEN.md](https://github.com/4e696b6f/fundus/blob/main/handbuch/MODULE-BAUEN.md).
Im ZIP-Download fehlt diese Datei bewusst, weil sie nur für Modul-Autorinnen
und -Autoren gedacht ist.
