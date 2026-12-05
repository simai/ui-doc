---
title: "Ansicht"
description: "sf-view verbindet Anwendungsdatensätze über eine Datenschnittstelle mit Suche, Filtern, Sortierung und Seitennavigation und zeigt sie als Tabelle, Board, Kartenraster oder Kalender."
---

# Ansicht

Die Datenansicht verbindet eine Liste von Datensätzen mit der Anwendung. Wenn jemand sucht, filtert, sortiert, die Seite wechselt oder eine Aktion auslöst, meldet die Datenansicht die Anfrage. Die Anwendung verwaltet die Datensätze und übernimmt Netzwerkzugriffe. Die Datenansicht reicht die Antwort an Tabelle, Board, Kartenraster oder Kalender und an die Seitennavigation weiter. Verwenden Sie die Datenansicht als Rahmen für jede dieser Darstellungen.

**Komponente aus dem Paket `view`.** Sie gehört zu
[SIMAI View](/de/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`).
Das Paket hat ein eigenes Versionsschema und steht unter der
[Pro-Lizenz](/de/sets/licence/). Das Beispiel auf dieser Seite zeigt eine
Tabelle. Siehe auch [Board](/de/sets/view/board/), [Karten](/de/sets/view/cards/)
und [Kalender](/de/sets/view/calendar/). Die Komponentenversionen stehen unter
[Paketausgabe](/de/sets/view/#paketausgabe).

## Beispiel

Ein kurzes JavaScript mit einer Projektliste übernimmt die Rolle der
Anwendung. Mit den Schaltflächen oberhalb der Tabelle wechseln Sie ihre
Antwort zwischen Daten, fehlendem Zugriff und Serverfehler.

:::example {id="smart-components/table/application" label="Datenansicht mit Anwendungsanbindung"}
:::

## Markup

```html
<sf-view aria-label="Bestellungen" preferences-key="shop.orders">
  <sf-view-table slot="content" aria-label="Bestellungen" layout="auto"></sf-view-table>
  <sf-pagination slot="pagination" page-sizes="10,20,50,100"></sf-pagination>
</sf-view>
```

Die Slots `toolbar`, `content` und `pagination` sind optional und haben
jeweils einen eingebauten Standard.

## Darstellung

Das Attribut `layout` bestimmt, wie die Ansicht Datensätze darstellt:

| `layout` | Darstellung | Dokumentation |
|:---|:---|:---|
| `auto`, `table`, `list` | Tabelle `<sf-view-table>`. `auto` zeigt bei ausreichender Breite eine Tabelle und auf schmalen Bildschirmen eine Liste. | [Tabelle](/de/sets/view/table/) |
| `board` | Board `<sf-view-board>` mit Spalten nach dem Wert eines Feldes | [Board](/de/sets/view/board/) |
| `cards` | Kartenraster `<sf-view-cards>` | [Karten](/de/sets/view/cards/) |
| `calendar` | Kalender `<sf-view-calendar>` | [Kalender](/de/sets/view/calendar/) |

Standard ist `layout="auto"`. Bei einer unbekannten Darstellung warnt die
Komponente einmal in der Konsole und zeigt eine Tabelle. Die Methode
`switchLayout(kind)` wechselt die Darstellung ohne Neuladen. Die Auswahl
und eine daneben geöffnete Datensatzkarte bleiben erhalten.

Für jede Darstellung fragt die Ansicht einen passenden Ausschnitt mit
`query.change` ab: eine Tabellenseite, die Boardspalten, einen Satz Karten
oder die sichtbaren Kalendertage. Die Anwendung liefert die Einstellungen
unter `view_config.layouts.<Darstellung>`.

## Datenschnittstelle

Sobald das Element definiert ist, verbindet die Anwendung ihren Adapter:

```js
const view = document.querySelector('sf-view');
await customElements.whenDefined('sf-view');
view.setHostPort({
  version: '1.1.0',
  capabilities: ['saved-views', 'row-actions'],
  raise(intent, payload, {signal}) {
    return appDataViewPort.raise(intent, payload, {signal});
  },
});
```

`raise` antwortet direkt oder über ein Promise mit `applied`, `conflict`,
`refused` oder `unavailable`. Vor dem Speichern prüft die Anwendung
Berechtigungen, zulässige Felder, Aktionen und Revisionen. Die Sichtbarkeit
einer Schaltfläche und die vom Browser gemeldete Datensatzanzahl reichen
dafür nicht aus.

Bei `query.change` übermittelt die Komponente `sequence` und die aktuelle
Abfrage. Die Antwort `applied` enthält `records`, `columns`, `total` und
`echo`. Jeder Datensatz enthält `id`, `revision` und `actions`. Nur die
Antwort zur neuesten `sequence` verändert die Anzeige.
Bei einer ungefähren Datensatzanzahl ergänzt die Anwendung
`total_exact: false`. Die Ansicht zeigt dann „~N“ an und fragt vor einer
Aktion auf die gefilterte Auswahl die genaue Anzahl mit `query.count` ab.

Die Zustände `loading`, `populated`, `empty` und `error` stehen in
`data-state` und werden in einem Ereignis `sf-view-state` gemeldet.
Bei einem Fehler bleiben die bisherigen Zeilen sichtbar.
`sf-view-answer` erläutert Ablehnungen und Konflikte. Die
[Tabellenreferenz](/de/sets/view/table/#host-port) beschreibt
Anfragen, Antworten, Ansichten und persönliche Einstellungen.

## Barrierefreiheit

`aria-label` benennt die Ansicht. Der Standardname lautet „Datenansicht“.
In der Tabelle gibt `aria-rowcount` die Zahl der Datensätze und
`aria-rowindex` ab der zweiten Seite die Position der Zeile in der Liste
an. Wenn die daneben geöffnete Datensatzkarte geschlossen wird, erhält
die Zeile dieses Datensatzes wieder den Fokus. Die Tastaturbelegung von
Board, Karten und Kalender steht in den jeweiligen Referenzen.

## Siehe auch

- [Tabelle](/de/sets/view/table/) — Spalten, Zeilen, Aktionen und API-Referenz für `<sf-view>` und `<sf-view-table>`.
- [Datensatzkarte](/de/sets/view/properties/) — einen einzelnen Datensatz anzeigen und bearbeiten.
- [Ein Komponentenpaket einbinden](/de/sets/connect/) — `data-sf-sets="view"`.
