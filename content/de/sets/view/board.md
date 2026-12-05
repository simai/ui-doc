---
title: "Board"
description: "sf-view-board ordnet Datensätze nach einem Feldwert in Spalten. Verschieben einer Karte ändert diesen Wert. Der Spaltenkopf zeigt Anzahl und Summen."
---

# Board

:badge[sf-view-board]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

Das Board gruppiert Datensätze anhand eines Feldwerts in Spalten, etwa nach Bestellstatus, Auswahl, zuständiger Person oder Ja/Nein. Jede Karte steht für einen Datensatz. Wird sie in eine andere Spalte verschoben, speichert die Anwendung den neuen Feldwert. Der Spaltenkopf zeigt Name, Anzahl der Datensätze und Geldsummen. In der Oberfläche heißt diese Ansicht Kanban. Verwenden Sie sie, wenn Datensätze mehrere Phasen durchlaufen.

**Komponente aus dem Paket `view`, Vorschau.** Sie gehört zu
[SIMAI View](/de/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`)
und steht unter der [Pro-Lizenz](/de/sets/licence/). Die Komponentenversion
steht unter [Paketausgabe](/de/sets/view/#paketausgabe).

## Beispiel

Die Karten zeigen Bestellungen, die Spalten deren Status. Verschieben
Sie eine Karte per Maus, Touch oder Tastatur. Enter nimmt die Karte
auf, die Pfeiltasten verschieben sie. Das Board zeigt die neue Position
sofort. Die Anwendung speichert oder lehnt die Änderung ab. Im Beispiel
kann eine nicht bezahlte Bestellung nicht versendet werden. Die Karte
kehrt in diesem Fall zurück und eine Statuszeile erläutert den Grund.

:::example {id="smart-components/view-board/overview" label="Bestellungen nach Status" preview=sandbox}
:::

## Markup

Eine [Datenansicht](/de/sets/view/view/) mit `layout="board"` fordert
einen Ausschnitt der Spalten an, übergibt die Antwort an das Board und
verarbeitet dessen Ereignisse.

```html
<sf-view layout="board" aria-label="Bestellungen" preferences-key="shop.orders"></sf-view>
```

Das Board lässt sich auch eigenständig verwenden. In diesem Fall
verarbeitet das Seitenskript seine Ereignisse.

## Spaltenausschnitt

Wie bei der Tabelle fragt die Ansicht mit `query.change` ab und
übergibt ein Feld `window`:
`{lanes: "status", per_lane: 20, totals: ["count", {sum: "amount"}]}`.
Die Anwendung liefert in einer Antwort die ersten Karten jeder Spalte,
die Zahl der Datensätze in der Spalte und ihre Summen.

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* Felder des Datensatzes, wie bei der Tabelle */],
    records: [],
    total: 40,
    lanes: [
      {value: 'new', total: 12, records: [/* erste 20 */], cursor: 'new:20',
       totals: {amount: {EUR: '418000.00'}}},
      {value: 'paid', total: 3, records: [/* … */], cursor: null,
       totals: {amount: {EUR: '214500.00'}}},
    ],
    view_config: {layouts: {board: {/* Board-Einstellungen */}}},
  },
}
```

`cursor` gibt an, wo „Mehr anzeigen“ in der Spalte fortsetzt.
`null` bedeutet, dass keine weiteren Karten vorliegen. „Mehr anzeigen“
stellt dieselbe Anfrage mit `lane` und `cursor` im Ausschnitt.

## Board-Einstellungen

Die Anwendung liefert die Einstellungen unter `view_config.layouts.board`:

| Schlüssel | Bedeutung |
|:---|:---|
| `lane_field` | Feld, dessen Werte die Spalten bilden. Namen, Reihenfolge und Farben folgen den Feldoptionen. |
| `lanes` | Spaltenreihenfolge, ausgeblendete und eingeklappte Spalten. |
| `empty_lanes` | Gibt an, ob Spalten ohne Karten sichtbar sind. |
| `card_fields` | Bis zu vier Felder unter dem Kartentitel. Die gemeinsamen Feldrenderer von SIMAI Framework stellen sie dar. |
| `totals` | Anzahl der Datensätze und Geldsummen im Spaltenkopf. |
| `limits` | Weiches Spaltenlimit. Der Spaltenkopf hebt zum Beispiel „5 / 4“ hervor, erlaubt das Verschieben aber weiterhin. |
| `order` | `sort` folgt der Ansichtsreihenfolge. `manual` erlaubt manuelles Sortieren, wenn die Datenquelle ein Sortierfeld hat und keine Sortierung gewählt ist. |
| `per_lane` | Anzahl der Karten je Spalte im ersten Ausschnitt. |

## Eine Karte verschieben

`board.moves` legt die Regeln fest. Eine unzulässige Zielspalte wird
beim Verschieben abgedunkelt und nennt den Grund. Im Kartenmenü
„Verschieben nach“ ist sie nicht verfügbar. Bei eigenständiger Nutzung
meldet das Board die Verschiebung als Ereignis. Übergeben Sie die
Antwort der Anwendung mit `settleMove()`:

```js
board.moves = {sent: {from: ['paid'], reason: '„Versendet“ ist nur nach „Bezahlt“ möglich'}};
board.addEventListener('sf-view-board-move', async (event) => {
  const {id, field, to, revision} = event.detail;
  const answer = await save(id, field, to, revision);
  board.settleMove(id, answer.ok ? {answer: 'applied'} : {answer: 'refused', reason: answer.reason});
});
```

Lehnt die Anwendung ab, kehrt die Karte an ihre Ausgangsposition zurück.
Eine Meldung und die Live-Region nennen den Grund. Die Karte behält
den Fokus.

## Barrierefreiheit

Das Board hat einen Tabstopp. Links und Rechts wechseln die Spalten,
Auf, Ab, Pos1 und Ende bewegen den Fokus innerhalb der Spalte.
Die Leertaste wählt eine Karte aus, Enter nimmt sie zum Verschieben auf,
und die Pfeiltasten bewegen sie. Umschalt+F10 öffnet das Kartenmenü.
Escape hebt die Auswahl auf. Unter 600 px erscheint jeweils eine
Spalte unter einer Spaltenauswahl mit Anzahlen.

## Siehe auch

- [Datenansicht](/de/sets/view/view/) — `layout="board"` und die Datenschnittstelle.
- [Karten](/de/sets/view/cards/) — Kartenraster ohne Spalten nach Feldwert.

## API-Referenz

Dieser Abschnitt stammt aus dem Manifest der Komponente für die Ausgabe
`view-b3726e054f88` des Pakets `view` und Framework `ui-22467e65a6a9`.
Er wird mit der Paketausgabe aktualisiert. Ändern Sie Beschreibungen
im Manifest.

Zu jedem Attribut gehört eine Eigenschaft in camelCase, etwa
`searchPlaceholder` zu `search-placeholder`. Die Eigenschaft zu
`template` heißt `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-board>` |
| Zweck | Board aus `view`: Spalten nach einem Feld, Karten mit bis zu vier Feldern im Kurzbereich. Beim Verschieben ändert sich dieses Feld, sofern der Host zustimmt. `<sf-view layout="board">` rendert den Spaltenausschnitt. |
| Vertrag | `smart.view-board`, Version `1.5.2` |
| Paket | `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Lebenszyklus](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | experimentell, API-Änderungen sind zwischen Ausgaben möglich |
| [Einsatzbereitschaft](/de/guide/smart-components/quality/#verfügbarkeit-des-komponenten) | `host-required` |
| Platzhalter vor dem Laden | Der Server setzt `data-sf-skeleton="block"`. Das Board zeichnet beim Laden keinen eigenen [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |

### Attribute

- `template` — `string`, Standard und einziger Wert `default`. Name der integrierten Rendervorlage.
- `root-class` — `string`, standardmäßig leer. Zusätzliche CSS-Klassen am gerenderten Element.
- `root-style` — `string`, standardmäßig leer. Zusätzliche Stile am gerenderten Element, zum Beispiel `max-width: 20rem`.
- `size` — `string`, Standard `1/2`, Werte `1/2` und `1`. Größe von Spaltenköpfen, Karten und Bedienelementen.
- `title-field` — `string`, Standard `title`. Datensatzschlüssel für den Kartentitel. Als Ersatz dienen `title`, `name` und `id`.
- `order-field` — `string`, standardmäßig leer. Reihenfolgefeld der Quelle (`describe().order_field`). Ohne Angabe folgt die Spalte der Ansichtsreihenfolge.
- `sort-active` — `boolean`, Standard `false`. Bei aktiver Ansichtsreihenfolge ist die manuelle Sortierung innerhalb der Spalte deaktiviert.
- `selectable` — `boolean`, Standard `true`. Karten zeigen ein Auswahlkästchen. Die Leertaste wählt die Karte aus.
- `creatable` — `boolean`, Standard `false`. „+“ im Spaltenkopf und „Neuer Datensatz“ im Spaltenmenü lösen `create` mit dem Spaltenwert aus.
- `movable` — `boolean`, Standard `true`. Verschieben ist verfügbar. `false` lehnt jede Verschiebung mit „Keine Änderungsberechtigung“ ab.
- `sums-pending` — `boolean`, Standard `false`. Die Summenzeilen der Spaltenköpfe bleiben leer, bis die Anwendung `setLaneTotals` aufruft. Nützlich, wenn sie die Summen nach den Karten ermittelt. `sf-view` übergibt Summen mit den Karten.
- `aria-label` — `string`, standardmäßig leer.
- `lanes` — `array`, Standard `[]`. Spaltenausschnitt des Hosts: die ersten `per_lane` Datensätze je Spalte, die Anzahl gefilterter Datensätze und ihre Summen sowie der Cursor für „Mehr anzeigen“.
- `fields` — `array`, Standard `[]`. Feldbeschreibungen (Spalten von `sf-view`). Die Optionen des Spaltenfeldes bestimmen Reihenfolge, Namen und Farben. Kartenfelder nutzen die gemeinsamen Feldrenderer von SIMAI Framework.
- `options` — `object`, Standard `{}`. `layouts.board` in `simai.view-config/1`: `lane_field`, `lanes {order, hidden, collapsed}`, `empty_lanes` `show|hide`, `card_fields` (bis zu vier), `totals` (`count`, `{sum: key}`), `limits {lane: n}` (weich), `order` `sort|manual`, `per_lane` (20), `swimlane_field` (reserviert).
- `moves` — `object`, Standard `{}`. Regeln des Hosts: `{<Ziel>: {from: [...], reason}}`. Eine unzulässige Spalte erscheint beim Verschieben abgeschwächt und nennt den Grund. Sie ist im Menü „Verschieben nach“ nicht verfügbar.
- `actions` — `array`, Standard `[]`. Host-Aktionen für ausgewählte Datensätze, nach „Verschieben nach …“.
- `selected` — `array`, Standard `[]`. Ausgewählte `id`-Werte.

### Methoden

- `settleMove(args: object)` — gibt `object` zurück. Antwort des Hosts auf das Verschieben. `{answer: applied, record?}` übernimmt die Position. `refused` oder `conflict` mit `{reason, message}` stellt die vorige Position wieder her und erklärt den Grund.
- `appendLane(args: object)` — gibt `object` zurück. Fügt weitere Datensätze des Hosts in einer Spalte an (Antwort auf `more`).
- `setLaneTotals(args: object)` — gibt `object` zurück. Aktualisiert die nach den Karten gelieferten Spaltensummen (`[{value, totals}]`, nach Währung). Karten und Cursor bleiben erhalten.

### Ereignisse

Alle Ereignisse entstehen am Element selbst und werden nach oben weitergereicht.
Die Verben erklärt das [Namensverzeichnis](/de/guide/smart-components/names/).
Gemeinsame Ereignisse stehen unter
[Komponentenmodell → Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

- `sf-view-board-move` — `detail`: `{ id: any, field: string, from: string, to: string, before: any, revision: string|null, how: string }`. Die Karte wurde per Ziehen, Tastatur, Kartenmenü oder Aktionsleiste verschoben. Die neue Position erscheint sofort abgeschwächt, bis der Host `settleMove` aufruft. Wird das Ereignis abgebrochen, scheitert das Verschieben sofort.
- `sf-view-board-open` — `detail`: `{ id: any }`. Der Kartentitel oder „Öffnen“ im Kartenmenü wurde gewählt (Verb `open`). Der Host öffnet `sf-view-properties`.
- `sf-view-board-create` — `detail`: `{ field: string, value: string }`. „+“ in einer Spalte wurde gewählt. Der Host öffnet einen neuen Datensatz mit dem Spaltenwert.
- `sf-view-board-more` — `detail`: `{ lane: string, cursor: string|null, offset: number }`. „Mehr anzeigen“ in einer Spalte wurde gewählt. Der Host übergibt die nächsten Datensätze an `appendLane`.
- `sf-view-board-select` — `detail`: `{ ids: array }`. Die Auswahl hat sich geändert (Verb `select`).
- `sf-view-board-save` — `detail`: `{ collapsed: array, hidden: array, order: array }`. Eine Spalte wurde eingeklappt, ausgeklappt oder ausgeblendet. Die Ansicht speichert die Board-Einstellungen unter `layouts.board.lanes`.
- `sf-view-board-apply` — `detail`: `{ action: any, ids: array, scope: string }`. Eine Host-Aktion für die Auswahl wurde in der Aktionsleiste gewählt.

### Barrierefreiheit

- Rolle: Bereich (`region`).
- Barrierefreier Name: intern vergeben.
- Tasten: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`, `Escape`.
- Fokus: Der Bereich heißt wie `aria-label` oder standardmäßig „Kanban“. Er hat einen Tabstopp. Links und Rechts wechseln die Spalte, Auf und Ab bewegen den Fokus zwischen Spaltenkopf, Karten und „Mehr anzeigen“. Eine höfliche Live-Region meldet jede Verschiebung und Ablehnung. Nach einer bestätigten Verschiebung behält die Karte den Fokus.

### Quelle

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-board`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-board/rule.js#name=cl-view-board`
