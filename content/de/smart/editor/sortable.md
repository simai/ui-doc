---
title: "Drag-and-drop"
description: "Einträge mit Maus, Touch oder Tastatur umsortieren, zwischen Listen verschieben und aus Bibliotheken kopieren."
---

# Drag-and-drop

:badge[sf-sortable]{variant=outline scheme=on-surface size=1/2} :badge[1.7.6]{variant=outline scheme=on-surface size=1/2}

Mit Maus, Stift, Touch oder Tastatur können Sie Listeneinträge umsortieren, zwischen Listen derselben Gruppe verschieben oder aus einer Bibliothek kopieren. Die Komponente meldet die gewünschte Änderung. Die Anwendung aktualisiert Daten und Darstellung.

## Beispiel

:::example {id="smart-components/sortable/overview" label="Zwei Aufgabenspalten"}
:::

## Markup

Geben Sie der Liste eine Gruppe und einen Namen für Screenreader-Ansagen. Jeder Eintrag braucht eine ID:

```html
<sf-sortable id="todo" group="tasks" label="Offen">
  <div data-sf-sortable-item="brief"><span data-sf-sortable-handle aria-hidden="true">⠿</span>Anforderungen erfassen</div>
  <div data-sf-sortable-item="layout"><span data-sf-sortable-handle aria-hidden="true">⠿</span>Layout entwerfen</div>
</sf-sortable>
```

Jeder Eintrag ist ein untergeordnetes Element mit `data-sf-sortable-item="<id>"`. Die Komponente übermittelt diese ID in ihren Ereignissen. Ein Griff mit `data-sf-sortable-handle` begrenzt den Startbereich und bietet ein Ziel für Touch-Eingaben. Als Griff eignet sich `sf-button-icon` mit dem Symbol `drag_indicator`. Sie können ihn sofort ziehen. Ein Klick ohne Ziehen öffnet das Standardmenü (`sf-menu-context`) zum Verschieben nach oben, nach unten, an den Anfang oder ans Ende. Eine Menüauswahl löst dasselbe Ereignis `sf-sortable-move` und dieselbe Ansage aus wie das Ziehen. Am Listenanfang und -ende bleiben unerreichbare Ziele im Menü sichtbar und sind deaktiviert. Nach dem Verschieben erhält der Griff der verschobenen Zeile den Fokus.

Ohne Griff lässt sich der ganze Eintrag ziehen. Die Maus startet den Vorgang sofort. Auf dem Touchscreen halten Sie den Eintrag eine halbe Sekunde gedrückt, um ihn zu ziehen. Eine normale Wischbewegung scrollt die Seite. Später hinzugefügte Einträge lassen sich automatisch verschieben. Der SIMAI Framework Loader lädt die Komponente bei Bedarf, wenn die Seite `sf-sortable` enthält.

## Varianten

### Vorschau der Einfügeposition

Beim Ziehen mit einem Zeigegerät hebt die Standardeinstellung `preview="silhouette"` den Eintrag aus der Liste. Die Nachbareinträge rücken auseinander. Ein Umriss in der Größe des Eintrags markiert das Ziel. Mit `preview="line"` bleiben die Einträge an ihrem Platz und eine dünne Linie zeigt die Einfügeposition. In einem mehrspaltigen Raster, etwa einer zweispaltigen Feldliste, belegt der Umriss eine Zelle in Leserichtung. Bei Tastaturbedienung und externen Zielen erscheint immer eine Linie.

:::example {id="smart-components/sortable/preview" label="Umriss und Linie"}
:::

### Ausrichtung

Für eine Reihe setzen Sie `orientation="horizontal"`. Die Komponente ermittelt die Einfügeposition dann anhand der horizontalen Zeigerposition. Das Layout legen Sie mit CSS-Klassen fest.

:::example {id="smart-components/sortable/orientation" label="Etiketten in einer Reihe"}
:::

## Verhalten

### Gruppen und Bibliotheken

Der Gruppenname in `group` muss dem Muster `^[a-z][a-z0-9-]{0,31}$` entsprechen. Zwischen Listen derselben Gruppe lassen sich Einträge verschieben. Mit `accepts` akzeptiert eine Liste auch Einträge aus weiteren Gruppen. Trennen Sie deren Namen mit Leerzeichen.

Mit `mode="copy"` dient die Liste als Bibliothek. Das Original bleibt erhalten und das Ereignis enthält `mode: 'copy'`. Die Bibliothek nimmt selbst keine Einträge an. Damit Einträge auf die Arbeitsfläche eines Editors kopiert werden können, setzen Sie `accepts` am [Editor-Overlay](/de/smart/editor/composition-overlay/).

### Ereignis `sf-sortable-move`

Beim Ablegen sendet die Zielliste `sf-sortable-move`. Die Felder stehen in `event.detail`:

| Feld | Inhalt |
|:---|:---|
| `item` | ID des Eintrags aus `data-sf-sortable-item`. |
| `from` | `id` der Quellliste, ersatzweise deren `group`. |
| `to` | `id` der Zielliste, ersatzweise deren `group`. |
| `index` | Endposition in der Zielliste. |
| `mode` | `move` oder `copy`. |

Nach dem Entfernen des Eintrags aus der Quellliste kann die Anwendung `index` direkt als Zielposition verwenden. Lehnt die Anwendung den Vorgang ab, bleibt die Liste unverändert. Die Komponente selbst ändert die DOM-Reihenfolge nicht.

`sf-sortable-state` meldet den Stand als `{state, item}`. Beim Aufnehmen erhält `state` den Wert `picked`, beim Ablegen `dropped` und beim Abbrechen `cancelled`.

```js
document.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  // Im Anwendungsmodell auf die erwartete Revision anwenden. Bei Ablehnung bleibt das Modell unverändert.
});
```

### Liste in der Anwendung neu zeichnen

Die Komponente meldet die Absicht, die Anwendung zeichnet die Liste. So bleiben Ansagen und Tastaturfokus erhalten:

1. **Vergeben Sie für jede Liste eine eindeutige `id`.** `from` und `to` identifizieren Listen über diese ID. Ohne sie enthält das Ereignis den Gruppennamen, der mehrere Listen bezeichnen kann.
2. **Ersetzen Sie nur die Einträge.** Die Liste enthält auch eine `aria-live`-Region und einen Bedienhinweis, auf den jeder Eintrag über `aria-describedby` verweist. Ersetzen Sie die Elemente mit `data-sf-sortable-item`. Leert die Anwendung die gesamte Liste mit `replaceChildren()`, stellt die Komponente beide Knoten wieder her und behält die ID des Hinweises bei.
3. **Lassen Sie die Komponente den Tastaturfokus wiederherstellen.** Zwei Frames nach dem Ablegen per Tastatur fokussiert sie den Eintrag mit derselben ID in der Zielliste, falls der Fokus auf `body` zurückgefallen ist. Einen von der Anwendung ausdrücklich gesetzten Fokus behält sie bei.

```js
list.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  if (!model.apply({item, from, to, index, mode})) return; // abgelehnt: Modell unverändert lassen
  for (const element of list.querySelectorAll('[data-sf-sortable-item]')) element.remove();
  list.append(...model.items(to).map(renderItem));          // die Live-Region bleibt erhalten
});
```

### Einfügepunkt

Das Attribut `inserter-items` oder die Eigenschaft `inserterItems` aktiviert den Einfügepunkt. Das Pluszeichen steht zwischen den Einträgen, vor dem ersten oder hinter dem letzten. Es öffnet eine durchsuchbare Auswahl der angebotenen Eintragstypen. Optionen haben das Format `{value, label, icon, caption, keywords, disabled}`. Gliedern Sie die Auswahl mit `{type: "heading", label}` und `{type: "separator"}`. Bei Auswahl sendet die Komponente `sf-sortable-insert` mit `index`, `item` und `to`. Die Anwendung erstellt den Eintrag und aktualisiert die Liste. Mit `preventDefault()` lehnt sie das Einfügen ab und lässt die Auswahl offen. Ohne `inserter-items` ist der Einfügepunkt deaktiviert.

Der Einfügepunkt ist der letzte Tabstopp der Liste. Mit den Pfeiltasten verschieben Sie ihn. Eingabe oder die Leertaste öffnet die Auswahl. Drücken Sie `+` auf einem fokussierten Eintrag, um die Auswahl direkt dahinter zu öffnen.

### Externe Ablageziele

Die Smart-Komponenten einer Seite nutzen eine gemeinsame Drag-and-drop-Sitzung. Registrieren Sie ein externes Ziel mit `SF.Sortable.registerSortableDropTarget({resolve, drop})`. Die Funktion `resolve(x, y, session)` liefert die Stelle unter dem Zeiger oder `null`. `drop(session, descriptor)` meldet die gewünschte Aktion an die Anwendung. Die Registrierung liefert eine Funktion zum Abmelden. Auch das Editor-Overlay nimmt auf diesem Weg am Ziehen teil.

### Tabellenspalten mit `SF.Sortable.attach`

Kopfzellen einer Tabelle lassen sich nicht in `<sf-sortable>` einschließen. Beim Verschieben einer Spalte muss zudem die entsprechende Zelle jeder Zeile mitwandern. `SF.Sortable.attach(container, options)` aktiviert dieselbe Zeigerbedienung für einen beliebigen Container und liefert eine Funktion zum Lösen der Bindung. `SF.Sortable` steht mit dem Skript von `sf-sortable` bereit. Warten Sie darauf mit `await SF.whenDefined('sf-sortable')`.

```js
await SF.whenDefined('sf-sortable');
const detach = SF.Sortable.attach(table.tHead.rows[0], {
  items: 'th[data-key]',
  extent: table,
  cellsOf: (th) => [...table.rows].map((row) => row.cells[th.cellIndex]),
  groupOf: (th) => (th.dataset.pinned ? 'pinned' : 'loose'),
  canStart: (event) => !event.target.closest('.resizer'),
  label: 'Spalten',
  onIntent: ({item, index, group}) => saveColumnOrder(item, index, group),
});
```

| Option | Bedeutung |
|:---|:---|
| `items` | Pflichtangabe. Selektor der verschiebbaren Elemente im Container. |
| `extent` | Element, dessen Höhe die Umrisshöhe bestimmt, beispielsweise eine Tabelle. Standard ist der Container. |
| `cellsOf` | Zellen, die zusammen mit der Spalte abgeblendet werden. Standard ist der Eintrag selbst. |
| `groupOf` | Liefert die Gruppe des Eintrags. Ein Verschieben ist nur innerhalb dieser Gruppe möglich. |
| `canStart` | Gibt an, ob die aktuelle Zeigeraktion das Ziehen starten darf. |
| `preview` | `column` (Standard) zeigt einen Umriss in Spaltenbreite, `line` eine dünne Linie. |
| `label` | Listenname für Ansagen. |
| `onIntent` | Empfängt `{item, from, index, group}`. `index` zählt die anderen Einträge derselben Gruppe ohne den gezogenen Eintrag. |

Beim Ziehen wird die Spalte in jeder Zeile abgeblendet. Ein gestrichelter Umriss zeigt die neue Position. Der Klick beim Loslassen erreicht den Tabellenkopf nicht und löst keine Sortierung aus. Die Anwendung wendet die neue Reihenfolge in `onIntent` an. Für Tastaturbedienung bieten Sie eine gewöhnliche Liste mit `<sf-sortable>` an, etwa eine Spaltenliste in den Tabelleneinstellungen.

## Barrierefreiheit

- Geben Sie der Liste mit `label` einen Namen für Ansagen, etwa „Offen“. Ersatzweise verwendet sie `aria-label` oder den Gruppennamen.
- Einträge sind fokussierbar und erhalten einen Bedienhinweis. Der Name stammt aus `aria-label` oder dem sichtbaren Text ohne Teile mit `aria-hidden="true"`. Kennzeichnen Sie das Griffsymbol mit `aria-hidden`.
- Ohne ausdrückliche Rolle erhält ein Eintrag die Rolle einer Schaltfläche. Enthält er einen Griff oder andere Bedienelemente, erhält er die Rolle einer Gruppe. Eine lokalisierte Rollenbeschreibung kennzeichnet ihn als verschiebbar. Der Griff hat `aria-haspopup="menu"` und öffnet das Verschiebemenü.
- Mit der Leertaste oder Eingabe nehmen Sie einen Eintrag auf. Pfeil nach oben oder unten ändert die Position, Pfeil nach links oder rechts wechselt zur Nachbarliste oder einem externen Ziel. Leertaste oder Eingabe legt den Eintrag ab, Escape oder Tab bricht ab.
- Eine Live-Region meldet jeden Schritt in der Seitensprache.
- Beim Ziehen in die Nähe des Randes eines scrollbaren Bereichs scrollt dieser automatisch.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `group` | Zeichenfolge | leer | Muster `^[a-z][a-z0-9-]{0,31}$` | Gruppenname. Pflichtangabe für Listen mit verschiebbaren Einträgen. Zwischen Listen derselben Gruppe lassen sich Einträge verschieben. |
| `accepts` | Zeichenfolge | leer | — | Zusätzliche Gruppen, aus denen die Liste Einträge annimmt. Trennen Sie die Namen mit Leerzeichen. |
| `mode` | Zeichenfolge | `move` | `move`, `copy` | Im Kopiermodus bleiben die Originaleinträge in der Bibliothek erhalten. |
| `orientation` | Zeichenfolge | `vertical` | `vertical`, `horizontal` | — |
| `label` | Zeichenfolge | leer | — | Listenname für Ansagen. |
| `preview` | Zeichenfolge | `silhouette` | `silhouette`, `line` | Der Umriss öffnet eine Lücke in Eintragsgröße. Die Linie markiert nur die Einfügeposition. |
| `inserter-items` | Zeichenfolge | leer | — | Angebot am Einfügepunkt als JSON oder Eigenschaft `inserterItems`: `[{value, label?, icon?, caption?, keywords?, disabled?}]`. Zur Gliederung dienen `{type: "heading", label}` und `{type: "separator"}`. `sf-sortable-insert` liefert den gewählten Wert in `detail.item`. Ohne Wert bleiben die Einfügepunkte deaktiviert. |
| `aria-label` | Zeichenfolge | leer | — | — |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

Die Komponente hat keine öffentlichen Methoden.

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-sortable-move` | `{ item: string, from: string, to: string, index: number, mode: "move" \| "copy" }` | Fordert genau einen Verschiebe- oder Kopiervorgang an. `item`, `to` und `index` entsprechen `{id, parent, position}`. Die Anwendung führt die Änderung aus. |
| `sf-sortable-state` | `{ state: "picked" \| "dropped" \| "cancelled", item: string }` | Meldet, wenn ein Eintrag aufgenommen oder abgelegt oder der Vorgang abgebrochen wird. |
| `sf-sortable-insert` | `{ index: integer, item: string, to: string }` | Abbrechbare Anforderung der Einfügeauswahl, an der angegebenen Position einen neuen Eintrag aus der Palette einzufügen. |
| `sf-sortable-check` | `{ item: string, from: string, to: string, reason: string }` | Vor dem Verschieben über das Griffmenü, per Ziehen oder per Tastatur kann die Anwendung das Ziel prüfen. Mit `preventDefault()` lehnt sie es ab. In `detail.reason` kann sie erklären, warum der Menüeintrag deaktiviert ist. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-sortable>`, Vertrag `smart.sortable` Version `1.7.6` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Funktioniert in Studio, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Kein Ladeplatzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Barrierefreiheit | Die Liste hat keine vordefinierte Screenreader-Rolle. Vergeben Sie einen Namen mit `label` oder `aria-label`. Tastatur: `Space`, `Enter`, `↑`, `↓`, `←`, `→`, `Esc`, `Tab`, `+`, `Home` und `Ende`. |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/sortable` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-sortable` |

## Siehe auch

- Das [Editor-Overlay](/de/smart/editor/composition-overlay/) nimmt Einträge aus einer Bibliothek auf der Arbeitsfläche entgegen.
- [Blöcke und Bereiche verschieben](/de/guide/layouts/editor/moving-blocks/) zeigt, wie der Seiteneditor einen Verschiebevorgang anwendet.
