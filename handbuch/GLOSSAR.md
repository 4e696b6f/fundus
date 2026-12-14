# Glossar

Die wichtigsten Begriffe in Fundus auf einen Blick.

| Wort | Was es heißt |
|---|---|
| **Agent** | Das KI-Programm, das dein Wiki führt. Es liest Quellen, schreibt Seiten und hält sich an die Regeln in diesem Ordner. Welches Programm du nutzt, wählst du selbst ([Programm wählen](EINRICHTEN.md#programm-wählen)); die Regeln gelten für alle gleich. |
| **Quelle** | Eine Datei, aus der Wissen stammt: Artikel, PDF, eigene Notiz. Neue kommen nach `quellen/eingang/`, verarbeitete liegen in `quellen/archiv/`, ältere Sammlungen in `quellen/bestand/`. |
| **Bereich** | Ein Themenordner in `wiki/`, etwa `wiki/garten/`. Deine Startbereiche stehen in `SOUL.md`. |
| **Themenseite** | Eine Seite zu einem Thema, quer über alle Quellen hinweg — hier schlägst du nach. Die einzelnen Quellenseiten (`quelle-…`) dienen als Beleg. |
| **Leitfrage** | Eine zentrale Frage, die dein Wiki beantworten soll (`wiki/meta/leitfragen.md`). Sie gilt erst als beantwortet, wenn du zustimmst. |
| **Deine Stimme** | Eigene Notizen und Anmerkungen stehen wörtlich in einem farbigen Kasten (`[!ich]`). Der Agent formuliert sie nie um. |
| **Steckbrief** | `EINRICHTUNG.md`: deine freiwilligen Angaben für die Einrichtung. |
| **Übergabe** | Der Stand für die nächste Sitzung (`eigen/gedaechtnis/UEBERGABE.md`). |
| **Rückfrage** | Eine offene Frage des Agenten an dich; bleibt in der Übergabe, bis du antwortest. |
| **Entschieden** | Deine Antwort auf eine Rückfrage, festgehalten mit Wortlaut und Datum in der Übergabe, damit der Agent nicht noch einmal fragt. |
| **Frist** | Ein Termin, der dich betrifft (z. B. ein Anmeldeschluss oder ein errechnetes Datum). Steht in der Übergabe; abgelaufene Fristen meldet der Agent zuerst. |
| **Leitplanke** | Eine feste Grundregel, etwa: Quellen bleiben unverändert, nichts wird erfunden. |
| **Belegprobe** | Vor dem Abschluss einer Themenseite, einer Antwort mit Zahlen oder eines Textes für andere prüft der Agent jede Zahl, jeden Namen und jedes Datum direkt an der Fundstelle. Wochentage und Fristen rechnet er aus. |
| **Prüfwerkzeug** | Das mitgelieferte Skript `agent/werkzeug/pruefen.js`, das automatisch Links, Pflichtfelder, Daten und Fristen prüft. Der Agent startet es selbst; denselben Bericht zeigt die Ansicht unter „Prüfung“ ([Anleitung](ANSICHT.md#prüfung)). |
| **Ausgabe** | Ein Text, den der Agent auf deinen Auftrag für andere entwirft, etwa ein Brief (`ausgaben/`). |
| **Modul** | Ein optionales Wissenspaket zu einem Fachgebiet (`module/`). |

Wie fertige Seiten aussehen, zeigen die [Beispiele](beispiele/README.md). Eigene
Anpassungen gehören nach `eigen/` — dort bleiben sie bei jedem Update erhalten.
