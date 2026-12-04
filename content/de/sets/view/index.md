---
title: "Datenansichten"
description: "Datensätze als Tabelle, Datensatzkarte, Board, Kartenraster und Kalender über eine gemeinsame Datenschnittstelle."
---

# Datenansichten

Das Paket `view` zeigt Anwendungsdatensätze wie Bestellungen, Produkte, Aufgaben
oder Benutzer. Die Anwendung verwaltet Datensätze und Berechtigungen und
speichert Änderungen. Die Komponenten fragen die Schnittstelle
`simai.dataview-port` ab und zeigen deren Antwort. Das Attribut `layout` von
`<sf-view>` bestimmt, ob dieselbe Liste als Tabelle, Board, Kartenraster oder
Kalender erscheint.

| Aufgabe | Geeignete Komponente |
|:---|:---|
| Viele Datensätze auf dem Server, mit Suche, Filtern, Sortierung und Seiten | [`<sf-view>`](/de/sets/view/view/) mit einer [Tabelle](/de/sets/view/table/) |
| Datensätze nach Statusspalten, Verschieben ändert einen Feldwert | [Board](/de/sets/view/board/), `layout="board"` |
| Bebilderte Datensätze in einem Raster | [Karten](/de/sets/view/cards/), `layout="cards"` |
| Datensätze nach Datum | [Kalender](/de/sets/view/calendar/), `layout="calendar"` |
| Einen Datensatz mit seinen Feldern anzeigen und bearbeiten | [Datensatzkarte](/de/sets/view/properties/) |

Für einfache Listen und Tabellen ohne Datenschnittstelle bietet das kostenlose
SIMAI Framework [Listen](/de/smart/content/list/) und
[Tabellen mit Hilfsklassen](/de/utilities/tables/).

## Einbinden

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

Die interaktiven Beispiele in diesem Abschnitt nutzen die unten genannte
Paketausgabe mit den aufgeführten Komponentenversionen.

## Seiten

- [Ansicht](/de/sets/view/view/) — `<sf-view>` zeigt Datensätze über eine Datenschnittstelle, mit Suche, Filtern, Sortierung, Seiten und Darstellungswahl.
- [Tabelle](/de/sets/view/table/) — `<sf-view-table>` in `<sf-view>`, mit Spalten, Zeilen, Aktionen, Auswahl, Spalteneinstellungen und Seiten.
- [Datensatzkarte](/de/sets/view/properties/) — `<sf-view-properties>` gliedert einen Datensatz in Abschnitte und speichert Änderungen einer Gruppe in einer Revision.
- [Board](/de/sets/view/board/) — `<sf-view-board>` ordnet Datensätze nach einem Feldwert. Verschieben einer Karte ändert diesen Wert.
- [Karten](/de/sets/view/cards/) — `<sf-view-cards>` zeigt ein Kartenraster mit Titelbild, Namen und bis zu vier Feldern je Karte.
- [Kalender](/de/sets/view/calendar/) — `<sf-view-calendar>` zeigt Datensätze am jeweiligen Tag in der Monats-, Wochen-, Tages- oder Listenansicht.

## Paketausgabe

Die Angaben stammen aus dem Ausgabeverzeichnis `@simai-studio/sets` und den Paketmetadaten.

- Version: **1.20.1**, Ausgabe `view-576ff3348e33` vom 28.11.2026, erstellt mit SIMAI Framework `ui-4f5678e8c0ed` (Kern `>=1.69.0`)
- Komponenten: `sf-view` 1.41.1, `sf-view-table` 1.40.1, `sf-view-properties` 1.33.1, `sf-view-flow` 1.3.2 (Vorschau), `sf-view-board` 1.5.2 (Vorschau), `sf-view-cards` 1.5.4 (Vorschau), `sf-view-calendar` 1.3.3 (Vorschau)
- npm-Paket: `@simai-studio/view`, auf der Seite — `data-sf-sets="view"`
- Lizenz: Pro — kostenlos für Kleinunternehmen und nichtkommerzielle Nutzung, sonst kommerzielle SIMAI-Lizenz
