---
title: "Popover"
description: "Eine kleine Fläche für Filter, Einstellungen oder Listen neben einer Schaltfläche öffnen und den Fokus beim Schließen zurückgeben."
---

# Popover

:badge[sf-popover]{variant=outline scheme=on-surface size=1/2} :badge[1.12.0]{variant=outline scheme=on-surface size=1/2}

Ein Popover öffnet sich neben einer Schaltfläche, etwa für einen Filter, Feldeinstellungen oder eine Liste hinzufügbarer Einträge. Escape oder ein Klick außerhalb schließt es und gibt den Fokus an die Schaltfläche zurück. Für Aktionen an einem Objekt eignet sich ein [Kontextmenü](/de/smart/navigation/context-menu/), für einen Formularwert eine [Auswahlliste](/de/smart/navigation/dropdown/) und für Aufgaben, die volle Aufmerksamkeit erfordern, ein [modaler Dialog](/de/smart/overlays/modal/).

## Beispiel

:::example {id="smart-components/popover/overview" label="Ergebnis"}
:::

## Markup

Setzen Sie eine Schaltfläche und den Inhalt in `<sf-popover>`:

```html
<sf-popover label="Nach Status filtern">
  <sf-button slot="trigger" text="Status"></sf-button>
  <div slot="content" class="p-2">…</div>
</sf-popover>
```

Die Schaltfläche erhält `slot="trigger"`, der Inhalt `slot="content"`. Beide bleiben an der vom Template vorgesehenen Stelle. Ein Klick auf die Schaltfläche öffnet oder schließt die Fläche. Klicks innerhalb der Fläche verarbeitet der Inhalt.

Die Fläche liefert Hintergrund, Eckenradius und Schatten. Übersteigt der Inhalt die verfügbare Höhe, lässt er sich scrollen. Der Inhalt bestimmt seinen Innenabstand selbst. Am Rand reserviert die Fläche `--sf-focus-room` (4 px), damit ein Fokusring beim Scrollen sichtbar bleibt.

## Varianten

### Passende Einblendung wählen

Tooltips, Hilfe-Schaltflächen und Popover verwenden dieselbe Positionierung: Sie öffnen sich am Bezugselement, bleiben im sichtbaren Bereich und schließen mit Escape. Welche Variante passt, hängt vom Auslöser und Inhalt ab.

| Aufgabe | Komponente | Öffnen |
|:---|:---|:---|
| Kurze Beschriftung oder Tastenkürzel für eine Symbolschaltfläche oder Zahl | [Tooltip](/de/smart/feedback/tooltip/) | Nach einer halben Sekunde unter dem Zeiger oder bei Fokus, auf dem Smartphone durch Gedrückthalten. |
| Feldbeschriftung oder Einstellung erklären | [Hilfe-Schaltfläche](/de/smart/feedback/help-mark/) | Klick auf das separate Fragezeichen neben der Beschriftung. |
| Filter, Einstellungen, Liste oder ein Formular mit mehreren Feldern anzeigen | `sf-popover` | Klick auf die Schaltfläche. Der Fokus kann in die Fläche wechseln und kehrt beim Schließen zurück. |

Platzieren Sie Links und Schaltflächen in einer Hilfe-Einblendung oder einem Popover. Ein Tooltip ist für kurze Hinweise ohne Bedienelemente vorgesehen.

:::example {id="smart-components/popover/which" label="Tooltip, Hilfe-Schaltfläche und Popover"}
:::

### Position

`placement` bestimmt die Position relativ zur Schaltfläche: `bottom-end` (Standard), `bottom-start`, `top-start`, `top-end`, `inline-start` oder `inline-end`. Logische Positionen spiegeln sich bei Schreibrichtung von rechts nach links.

:::example {id="smart-components/popover/placement" label="Sechs Positionen"}
:::

Die Fläche bleibt im Seitenfluss bei der Schaltfläche. Ein Vorfahre mit `overflow: hidden` schneidet überstehenden Inhalt ab. Lassen Sie unter der Schaltfläche Platz oder wählen Sie eine andere Position.

### Breite

Ohne `width` richtet sich die Fläche nach der längsten Zeile. Bei einer Liste unterschiedlich langer Einträge können Sie die Breite festlegen, zum Beispiel mit `width="20rem"`.

:::example {id="smart-components/popover/width" label="Breite"}
:::

## Verhalten

### Öffnen und schließen

Lesen oder setzen Sie `open`, um die Sichtbarkeit zu ermitteln oder zu ändern. Per Code stehen `show()`, `close()` und `toggle(force)` bereit. `returnFocus()` bringt den Fokus zur Schaltfläche. Vor dem Öffnen sendet das Popover das abbrechbare Ereignis `sf-popover-open`, vor dem Schließen `sf-popover-close` mit `{reason, unsaved}`. Danach folgen `sf-popover-opened` bzw. `sf-popover-closed`. Letzteres enthält `{reason}` mit `escape`, `outside`, `close` (erneute Betätigung der Schaltfläche) oder `api`.

Standardmäßig schließen Escape und ein Klick außerhalb die Fläche. Mit `dismissible="false"` sind beide Möglichkeiten ausgeschaltet. Dann ruft die Seite selbst `close()` auf, etwa nach einem Schritt in einem Assistenten.

```js
const popover = document.querySelector('sf-popover');

popover.addEventListener('sf-popover-opened', () => {
  popover.querySelector('[slot="content"] input')?.focus();
});
popover.addEventListener('sf-popover-closed', () => {
  applyFilter();
});
```

Im Beispiel erhält das Suchfeld beim Öffnen den Fokus. Beim Schließen wird die Liste gefiltert.

:::example {id="smart-components/popover/focus-field" label="Suchfeld beim Öffnen fokussieren" preview=sandbox log="sf-popover-opened sf-popover-closed" log_open=false}
:::

## Barrierefreiheit

- Benennen Sie die Fläche mit `label` auf `<sf-popover>`. Daraus entsteht ihr `aria-label`. Mit `surface-role` wählen Sie `dialog` (Standard), `menu`, `listbox` oder `group`. Wird `role` direkt am Host gesetzt, verschiebt die Komponente es auf die Fläche und protokolliert eine Warnung.
- Geben Sie auch der Schaltfläche einen zugänglichen Namen. `aria-expanded` und `aria-haspopup` setzt die Komponente anhand von Zustand und Rolle der Fläche.
- Beim Öffnen bleibt der Fokus auf der Schaltfläche. Soll der Inhalt per Tastatur bedient werden, fokussieren Sie das erste Feld. Beim Schließen kehrt der Fokus zur Schaltfläche zurück.
- Escape schließt zuerst die innerste geöffnete Ebene, etwa einen Kalender oder eine Liste im Popover. Bei `dismissible="false"` braucht die Fläche eine eigene Schließen-Schaltfläche.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `placement` | Zeichenfolge | `bottom-end` | `bottom-start`, `bottom-end`, `top-start`, `top-end`, `inline-start`, `inline-end`, `bottom`, `top`, `start`, `start-start`, `start-end`, `end`, `end-start`, `end-end` | Position relativ zur Schaltfläche. top, bottom, start und end zentrieren die Fläche an dieser Seite. Die Endungen -start und -end richten die entsprechenden Kanten aus. inline-start und inline-end entsprechen start-start und end-start. Start und Ende folgen der Schreibrichtung. Am Fensterrand weicht die Fläche entlang der Schaltfläche aus oder wechselt die Seite. |
| `label` | Zeichenfolge | leer | — | Zugänglicher Name der Fläche. Ohne Beschriftung meldet ein Screenreader eine Fläche mit Rolle als unbenannt. |
| `width` | Zeichenfolge | leer | — | Breite der Fläche. Ohne Wert richtet sie sich nach der längsten Zeile. Bei Namenslisten kann sie dadurch zu breit werden. |
| `offset` | Zeichenfolge | leer | — | Abstand als Token (var(--sf-space-1\/3)) oder CSS-Länge. Ohne Wert liegt die Fläche direkt an der Schaltfläche oder lässt Platz für den Pfeil. |
| `arrow` | boolesch | nein | — | Zeigt einen Pfeil zur Schaltfläche. Standardmäßig aus. Ein gemeinsamer Filter zeichnet den Schatten von Fläche und Pfeil. Mit Pfeil scrollt die Fläche selbst nicht. Ohne expliziten offset entspricht der Abstand der Pfeiltiefe (Abstandsstufe 1/2). |
| `dismissible` | boolesch | ja | — | Escape und Klicks außerhalb schließen die Fläche. Wer das Schließen selbst steuert, deaktiviert die Option und ruft close() auf. |
| `surface-role` | Zeichenfolge | `dialog` | `dialog`, `menu`, `listbox`, `group` | Rolle der Fläche für Hilfstechnologien. Setzen Sie das Attribut an sf-popover. Die Fläche erhält role, der Auslöser aria-haspopup. |
| `unsaved` | boolesch | nein | — | — |
| `open` | boolesch | nein | — | Sichtbarkeit der Fläche. Das gespiegelte Attribut lässt sich lesen und setzen. |
| `anchor` | Objekt | `null` | — | Nur als Eigenschaft. Verankert die Fläche an einem anderen Bedienelement, etwa einem Chip, einer Spaltenüberschrift oder einer Zelle. Beim Schließen geht der Fokus dorthin. Ein Klick auf den Anker bei geöffnetem Popover schließt es (reason close). Ohne Anker öffnet sich die Fläche am Host und Auslöser. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` verwendet die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Zusätzliche CSS-Klassen am gerenderten Element. |
| `root-style` | Zeichenfolge | leer | — | Zusätzliche Stile am gerenderten Element, etwa `max-width: 20rem`. |

Den Attributen entsprechen Eigenschaften in camelCase, etwa `iconStart` für `icon-start`. Die Eigenschaft für `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `toggle(args?: object\|boolean)` | boolesch | Schaltet die Fläche um. Ein boolescher Wert erzwingt den gewünschten Zustand. |
| `show()` | boolesch | Öffnet die Fläche. |
| `close(args?: object)` | boolesch | Schließt die Fläche. |
| `returnFocus()` | leer | Bringt den Fokus zum Auslöser zurück. |

### Ereignisse

Die Ereignisse steigen vom Element im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse beschreibt die [Basisschnittstelle](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-popover-open` | Leeres Objekt | Vor dem Öffnen mit show(), toggle() oder Auslöser. preventDefault() hält die Fläche geschlossen. Der Aufruf liefert dann refused. Bei Erfolg folgt sf-popover-opened. |
| `sf-popover-opened` | Leeres Objekt | Die Fläche ist geöffnet, nachdem show() oder die Seite open auf true gesetzt hat. |
| `sf-popover-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Vor dem Schließen mit close(), toggle(), Auslöser, Escape oder einem Klick außerhalb. preventDefault() hält die Fläche offen. detail.reason enthält den Grund. Bei Erfolg folgt sf-popover-closed. |
| `sf-popover-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Nach dem Wechsel von open zu false. detail.reason nennt den Grund, bei direktem Setzen der Eigenschaft durch die Seite api. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-popover>`, Vertrag `smart.popover`, Version `1.12.0` |
| Auslieferung | Framework-Ausgabe `ui-22467e65a6a9` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Für das eigene Szenario dokumentiert und geprüft, wurde in Produkten noch nicht geprüft und kann sich in folgenden Ausgaben ändern. |
| Vor dem Laden | Kein Ladeplatzhalter. Siehe [Platzbedarf vor dem Laden des Codes](/de/guide/smart-components/first-paint/#platzbedarf-vor-dem-laden-des-codes). |
| Quelle | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/popover` |
| Klassenregel | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-popover` |

## Siehe auch

- [Kontextmenü](/de/smart/navigation/context-menu/) für Aktionen an einem Objekt.
- [Schublade](/de/smart/overlays/drawer/) als Seitenfläche im Arbeitsbereich.
- Rezept: [Benachrichtigungsliste](/de/recipes/notify/notifications/).
