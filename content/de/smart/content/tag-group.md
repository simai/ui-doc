---
title: "Tag-Gruppe"
description: "Bündelt Tags in einer Zeile mit einem Tabstopp, Pfeiltasten, Entfernen, Überlaufanzeige „+N“ und Einzel- oder Mehrfachauswahl."
---

# Tag-Gruppe

:badge[sf-tag-group]{variant=outline scheme=on-surface size=1/2} :badge[1.2.1]{variant=outline scheme=on-surface size=1/2}

Die Gruppe ordnet [Tags](/de/smart/content/tags/) in einer Reihe an, etwa abwählbare Werte, Filter über einer Liste oder Tags in einer Tabellenzelle, Karte oder einem Artikel. Sie übernimmt die Abstände, den Überlauf mit „+N“, die Tastatursteuerung und die Listenrolle für Screenreader. Die Seite gibt nur die Tags aus. Für eine Wahl aus zwei bis fünf Varianten verwenden Sie einen [Segmentschalter](/de/smart/actions/segmented/).

## Beispiel

Entfernen Sie eine Stadt über das Kreuz oder die Taste `Delete`. Die Gruppe meldet die Aktion und die Seite entfernt das Tag. Den Code finden Sie im Reiter JavaScript.

:::example {id="smart-components/tag-group/overview" label="Ausgewählte Städte" log="sf-tag-close" log_console=true log_open=false}
:::

## Markup

Die Gruppe enthält die üblichen `<sf-tag>`-Elemente der Seite. Sie benennt die Reihe und ordnet die Elemente an. Sie rendert die Tags weder neu noch verschiebt sie im DOM.

```html
<sf-tag-group aria-label="Städte">
  <sf-tag kind="default" closable text="Moskau" close-label="Moskau entfernen"></sf-tag>
  <sf-tag kind="default" closable text="Kasan" close-label="Kasan entfernen"></sf-tag>
</sf-tag-group>
```

- `aria-label` benennt die Reihe für Screenreader und erklärt, was die Tags darstellen.
- Die Seite entfernt das Tag. Das Kreuz und `Delete` lösen am Tag `sf-tag-close` aus. Die Seite entfernt daraufhin das Element:

```js
group.addEventListener('sf-tag-close', (event) => event.target.remove());
```

## Varianten

### Anordnung

`layout` • Standardwert `row` • [Referenz](#attribute)

| Wert | Verwendung |
|:---|:---|
| `row` | Für Filter, Tabellenzellen und Karten: eine einzige Zeile. Die Tags werden nicht verkleinert. Was nicht hineinpasst, wird durch „+N“ am Zeilenende vertreten. Das erste Tag bleibt sichtbar. |
| `wrap` | Für Formulare: Alle Tags bleiben sichtbar. Die Reihe bricht bei Bedarf um. |

Zwischen den Tags liegen waagerecht und senkrecht jeweils 4 px. „+N“ öffnet ein Popup mit den ausgeblendeten Tags. Deren Kreuz und Kontrollkästchen funktionieren genauso wie in der Zeile.

:::example {id="smart-components/tag-group/layout" label="Eine Zeile und Zeilenumbruch"}
:::

### Filter auswählen

`selection` • Standardwert `none` • [Referenz](#attribute)

Für Filter-Tags (`kind="checkbox"`) verwaltet die Gruppe die Auswahl:

| Wert | Verwendung |
|:---|:---|
| `none` | Jedes Tag arbeitet unabhängig. Die Gruppe verwaltet keine Auswahl. |
| `one` | Ein Filter kann ausgewählt sein. Die Auswahl eines Tags hebt die der anderen auf. Erneutes Drücken hebt auch die aktuelle Auswahl auf. |
| `many` | Beliebig viele Filter lassen sich auswählen. |

Ein Tag wird anhand von `key` erkannt, ohne `key` anhand seines Textes. Die Eigenschaft `selected` enthält den Schlüssel des ausgewählten Tags, bei `many` den ersten. `selectedIds` enthält alle ausgewählten Schlüssel in der Reihenfolge der Tags. Bei einer Benutzerauswahl liefert `sf-tag-group-select` im `detail`-Objekt `{ids, id, selected}` die gesamte Auswahl, das betätigte Tag und dessen neuen Auswahlstatus.

:::example {id="smart-components/tag-group/selection" label="Einzel- und Mehrfachauswahl" log="sf-tag-group-select" log_console=true log_open=false}
:::

## Verhalten

### Tastatur

Die Reihe hat einen einzigen `Tab`-Stopp. In der Tab-Reihenfolge steht das zuletzt fokussierte Tag.

| Taste | Wirkung |
|:---|:---|
| `←`, `→` | Vorheriges und nächstes Tag sowie „+N“. Auf Seiten mit Schreibrichtung von rechts nach links ist die Richtung umgekehrt. |
| `Home`, `End` | Erstes und letztes Tag. |
| `Delete`, `Backspace` | Entfernt das fokussierte Tag, sofern es entfernbar ist. Der Fokus wechselt zum Nachbarn. |
| `Enter`, `Space` | Aktiviert das Tag, wählt also den Filter oder öffnet „+N“. |
| `Escape` | Schließt das Popup und setzt den Fokus auf „+N“ zurück. |

## Barrierefreiheit

- Die Gruppe ist eine Liste (`role="list"`), jedes Tag ist ein Listenelement. `aria-label` benennt die Liste, etwa „Ausgewählte Städte“ oder „Bestellfilter“.
- Das Kreuz heißt standardmäßig „Entfernen“ ohne den Namen des Tags. Geben Sie mit `close-label` einen eindeutigen Namen wie „Moskau entfernen“ an, damit Screenreader die Schaltflächen unterscheiden können.
- `Delete` und `Backspace` entfernen das Tag und verschieben den Fokus zum nächsten benachbarten Tag.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `layout` | Zeichenfolge | `row` | `row`, `wrap` | `row` zeigt eine Zeile, etwa in einem Filter, einer Tabellenzelle oder einer Karte. „+N“ öffnet ein Popup mit Tags, die nicht in die Zeile passen. Bei `wrap` bricht die Reihe um und alle Tags bleiben sichtbar, etwa in einem Formular. |
| `selection` | Zeichenfolge | `none` | `none`, `one`, `many` | Für Filter-Tags (`kind="checkbox"`): Bei `none` arbeitet jedes Tag unabhängig. Bei `one` ist höchstens ein Tag ausgewählt und lässt sich wieder abwählen. Bei `many` sind beliebig viele Tags auswählbar. In `one` und `many` meldet die Gruppe Änderungen mit `sf-tag-group-select`. |
| `selected` | Zeichenfolge | leer | — | Schlüssel des ausgewählten Tags (`key` oder sein Text), bei `selection="many"` des ersten. Das Setzen des Werts wählt dieses Tag und hebt die Auswahl aller übrigen auf. |
| `aria-label` | Zeichenfolge | leer | — | Empfohlener zugänglicher Name der Reihe, den ein Screenreader mit der Liste ansagt, etwa „Städte“ oder „Filter“. Alternativ übernimmt `aria-labelledby` den Namen von einer Überschrift. |
| `selected-ids` | Liste | `[]` | — | Schlüssel der ausgewählten Tags in der Reihenfolge der Reihe. Das Setzen der Liste wählt diese Tags und hebt die übrige Auswahl auf. Bei `selection="one"` wird nur das erste Tag ausgewählt. |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.

### Methoden

Die Komponente hat keine öffentlichen Methoden.

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `sf-tag-group-select` | `{ ids: array, id: any, selected: boolean }` | Ein Filter-Tag wurde ausgewählt oder abgewählt (`selection` ist `one` oder `many`). `ids` enthält die gesamte Auswahl, `id` das betätigte Tag und `selected` seinen neuen Auswahlstatus. |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-tag-group>`, Vertrag `smart.tag-group`, Version `1.2.1` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft. In Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Ohne Ladeplatzhalter. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Die Komponente wird als Liste gelesen. Empfohlen ist eine Beschriftung oder `aria-label`. `Tab` hält einmal in der Reihe. Links- und Rechtspfeil wechseln zwischen Tags und „+N“, `Home` und `End` springen an die Enden. `Delete` oder Rücktaste entfernen das fokussierte Tag, wenn es entfernbar ist. Der Fokus wechselt zum Nachbarn. Eingabe oder Leertaste auf „+N“ öffnet die weiteren Tags. Escape schließt das Popup. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tag-group` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tag-group` |

## Siehe auch

- [Tags](/de/smart/content/tags/) – Einzeltag, Varianten, Größen, Kontrollkästchen und Entfernen.
- [Segmentschalter](/de/smart/actions/segmented/) – Eine von zwei bis fünf Optionen über Schaltflächen auswählen.
- [Popover](/de/smart/overlays/popover/) – „+N“ öffnet weitere Tags in einem Popover.
