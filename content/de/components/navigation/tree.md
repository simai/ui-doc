---
title: "Baumansicht"
description: "Stellen Sie Bereiche, Ordner oder Kategorien hierarchisch mit aufklappbaren Zweigen dar."
profile: reference
---

# Baumansicht

:badge[sf-tree]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

Ein Baum zeigt eine verschachtelte Hierarchie von Ordnern, Bereichen oder Kategorien. Seine Zweige lassen sich auf- und zuklappen. Für die Seitennavigation mit Untermenüs eignet sich ein [Menü](/de/components/navigation/menu/). Bei nur zwei Ebenen genügt meist eine [Liste](/de/smart/content/list-item/).

## Beispiel

:::example {id="components/tree/overview" label="Dateibaum"}
:::

## HTML-Struktur

`sf-tree` enthält die Knoten `sf-tree-item`. In jedem Knoten stehen die Zeile `sf-tree-item-container` und die Gruppe der untergeordneten Knoten `sf-tree-group`.

- Das Wurzelelement `sf-tree` erhält `aria-label`. Wurzel und Knoten sind vertikal angeordnet. Zwischen benachbarten Zeilen sowie zwischen Zweig und zugehöriger Gruppe liegen jeweils 4 px. Die Rolle `tree` setzt das Skript.
- Jedes `sf-tree-item` ist ein direktes Kind der Wurzel oder einer Gruppe. Seine `sf-tree-item-container` Reihe verwendet `flex items-cross-center` und enthält einen Toggle, ein `sf-tree-node-icon` Typ-Symbol und ein `sf-tree-item-name` Label.
- Untergeordnete Knoten liegen innerhalb des übergeordneten Knotens in `sf-tree-group`. Diese Gruppe sorgt für die Einrückung der jeweiligen Ebene und erhält `role="group"`. Liegen die Knoten unmittelbar im übergeordneten Element, fasst das Skript sie automatisch zu einer Gruppe zusammen.
- Beginnen Sie jede Zweigreihe mit einem `sf-icon-button` oder einem `sf-tree-chevron` mit `chevron_right` oder `keyboard_arrow_down`. Verwenden Sie `sf-tree-toggle-spacer` in dieser Position für ein Blatt.
- Ein Label kann ein `<a href>` Link sein. Drücken der Eingabe auf den Knoten folgt dann dem Link.

### Baumknoten

Ein `sf-tree-item`-Node hat eine Zeile, die einen Zweig umschaltet, ein Symbol und ein Etikett enthält. In einem Zweig folgt sofort ein `sf-tree-group` von Kindern der Zeile. Verwenden Sie Knoten innerhalb eines `sf-tree` Roots, das Erweiterung, Rollen und Tastaturunterstützung bietet.

Knotenattribute umfassen `open` für einen erweiterten Zweig, `data-value` für seinen Ereigniswert, `data-open-icon` und `data-closed-icon` für die erweiterten und eingestürzten Typsymbole (Standards `folder_open` und `folder`) und `aria-disabled="true"` für einen deaktivierten Knoten.

:::example {id="components/tree-item/overview" label="Zweig und Blatt"}
:::

#### Knotensymbol

Legen Sie das `sf-icon sf-tree-node-icon`-Typ-Symbol zwischen dem Umschalten und Etikett. Verwenden Sie einen Ordner für einen Zweig und eine Seite, Datei oder Bild-Symbol für ein Blatt, wenn angemessen. Das Symbol verwendet eine gedämpfte Farbe und erbt die Label-Farbe auf Hover oder in einer ausgewählten Zeile. Um seine Farbe zu ändern, setzen Sie `--sf-tree-item-icon-color` (siehe [Variablen](#css-variablen)). In einem Baum ohne Typ-Symbole, nur der Chevron geht dem Label voraus.

:::example {id="components/tree-item/icon" label="Knoten mit Symbolen"}
:::

#### Beschriftung als Link

Wenn ein Knoten zu einer Seite führt, verwenden Sie `<a class="sf-tree-item-name">` für das Label. Geben Sie auf den Knoten folgt dem Link. Setzen Sie `tabindex="-1"` auf den Link, um ihn aus der `Tab` Reihenfolge herauszuhalten, weil der Knoten selbst Fokus empfängt.

:::example {id="components/tree-item/link" label="Beschriftungen als Links"}
:::

## Varianten

### Zweig ein- und ausklappen

Das Skript platziert einen `keyboard_arrow_down` Chevron für einen offenen Zweig oder einen `chevron_right` Chevron für einen geschlossenen Zweig in einem `sf-icon-button` oder `sf-tree-chevron`. Durch Anklicken wird der Zweig entweder erweitert oder zusammengeklappt. Durch Anklicken an anderer Stelle in der Zeile konzentriert sich der Zweig. In einem Baum ohne Auswahl erweitert sich der Zweig oder öffnet das Blatt. Das Skript schaltet das Zweigsymbol zwischen `folder_open` und `folder`. Verwenden Sie die [tree smart component](/de/smart/navigation/tree/) zur Auswahl des Kontrollkästchens.

:::example {id="components/tree/toggle" label="Schaltfläche und Pfeil"}
:::

### Größe

`sf-tree--size-1/2`, `sf-tree--size-2` • [Referenz](#css-klassen)

Eine Baumzeile folgt der Steuergrößenskala. Zeilenhöhe, Chevron- und Symbolspalten und Etikettentext verwenden alle die gleiche Größe. Größe 1 ist die Standardgröße (40 px Reihe, 36 px auf Telefonen). Verwenden Sie `sf-tree--size-1/2` für ein schmales Panel oder `sf-tree--size-2` für eine größere Zeile. Jede Ebene Einrückungen durch eine Chevron-Spalte plus die Lücke, indem Sie das Kind-Symbol unter dem übergeordneten Label.

:::example {id="components/tree/sizes" label="Größen 1/2, 1 und 2"}
:::

### Statischer Baum

`sf-tree--static` • [Referenz](#css-klassen)

Verwenden Sie `sf-tree--static`, um eine Struktur in Text zu beschreiben, wie z.B. Projektdateien oder Dokumentationsabschnitte. Es verwendet eine `ul`/`li` Liste von `sf-tree-group` Gruppen ohne Chevrons, Klickaktionen, Tab-Stops oder Hervorhebungen. Zeilen verwenden normale Textlinienhöhen und monospaced Etiketten. Ein `sf-tree-item-note` nach dem Label wickelt sich darunter in engen Zeilen. Das Skript überspringt statische Bäume.

:::example {id="components/tree/static" label="Projektstruktur"}
:::

### Blattknoten ausrichten

Auf einem Blatt behält `sf-tree-toggle-spacer` den Platz vor und richtet die Blattetiketten mit Astetiketten aus. Wenn kein Knoten sich ausdehnt, setzen Sie `data-sf-tree-flat="true"` auf der Wurzel, um diese Einrückungen zu entfernen.

:::example {id="components/tree/alignment" label="Blattknoten ausrichten"}
:::

## Zustände

Die Mauszeigerhervorhebung betont nur die Zeile unter dem Cursor mit dem Farbwert `--sf-surface-container-hover`, der übergeordnete Container wird dabei nicht hervorgehoben; das Zustandsverhalten des Komponenten wird selbst dargestellt.

### Aufgeklappt

Die Klasse oder das Attribut `open` am Knoten macht seine Gruppe sichtbar. Das Skript hält Klasse und Attribut synchron, setzt am Zweig `aria-expanded` und aktualisiert das Symbol der Umschaltfläche. Bei einem Blatt entfernt es `open`.

:::example {id="components/tree/states" label="Ein- und ausgeklappter Zweig"}
:::

### Ausgewählt

Setzen Sie `data-selection` auf der Wurzel, um die Auswahl zu aktivieren. Verwenden Sie `single` für einen Knoten oder `multiple` für mehrere. Im Mehrmodus empfängt die Wurzel `aria-multiselectable`. Drücken Sie Leertaste oder klicken Sie auf eine Zeile, um ihn auszuwählen. Ein ausgewählter Knoten erhält `aria-selected="true"`, die Klasse `active` und eine weiche Primärfüllung (`--sf-primary-container`). Hover verdunkelt die ausgewählte Farbe um einen Schritt. Ohne `data-selection` aktiviert Space den Knoten, genauso wie Enter ein Blatt aktiviert.

:::example {id="components/tree/state-selected" label="Ausgewählter Knoten"}
:::

### Aktuelle Seite

Markieren Sie für die Seitennavigation die aktuelle Seite mit `aria-current="page"`. Ihre Zeile erhält einen primären und halbkalten Text. Chevron und Symbol verwenden die Labelfarbe. Ein eingestürzter Vorfahren der aktuellen Seite hat ein halbkaltes Etikett ohne Füllung, wodurch der aktuelle Standort auch innerhalb eines geschlossenen Zweigs sichtbar bleibt.

:::example {id="components/tree/current" label="Aktuelle Seite und eingeklappter Zweig mit dieser Seite"}
:::

### Deaktiviert

`aria-disabled="true"` dimmt einen Knoten und unterdrückt die Hover-Hervorhebung. Enter aktiviert kein deaktiviertes Blatt.

:::example {id="components/tree/state-disabled" label="Deaktivierter Knoten"}
:::

### Fokus

Der fokussierte Knoten erhält ein Ring-Element innerhalb der Zeile über `:focus-visible`. Im Beispiel wird der Fokus durch die Klasse `focus-visible` dargestellt, die vom CSS-Component gleichwertig mit dem Pseudoklasse gelesen wird.

:::example {id="components/tree/state-focus" label="Knoten mit Tastaturfokus"}
:::

## Barrierefreiheit

Das Skript setzt `role="tree"` auf der Wurzel, `role="treeitem"` auf Knoten, `role="group"` auf Gruppen und `aria-expanded` auf Zweigen. Ein Knoten bleibt in der Tab-Reihenfolge. Geben Sie einen `aria-label` oder `aria-labelledby` auf der Wurzel an.

Nach oben und unten bewegen Sie sich zum benachbarten sichtbaren Knoten. Nach Hause und Ende bewegen Sie sich zum ersten und letzten. Rechts erweitert einen Zweig oder bewegt sich zu seinem ersten Kind, wenn er geöffnet wird. Links kollabiert einen Zweig oder bewegt sich zu seinem Elternteil. Enter erweitert einen Zweig oder aktiviert ein Blatt. Raum wählt einen Knoten.

Der Knebel bietet einen Zeiger, der den Pfeiltasten entspricht. Der Klinker `aria-expanded` kommuniziert bereits seinen Zustand. Geben Sie den Klinker `tabindex="-1"` und `aria-hidden="true"`, um zusätzliche Tab-Stopps zu vermeiden und doppelte Etiketten im zugänglichen Namen des Klinkers.

## JavaScript

Das Skript initialisiert alle `.sf-tree` automatisch, auch später hinzugefügte. Wurzelelemente innerhalb der Smart-Komponente `<sf-tree>` überspringt es.

| Funktion | Funktion |
|:---|:---|
| `SF.Tree.init(target)` | Initialisiert Bäume in `target`. |
| `SF.Tree.sync(root)` | Aktualisiert Rollen, Gruppen und Symbole nach Markup-Änderungen. |
| `SF.Tree.open(item)`, `SF.Tree.close(item)`, `SF.Tree.toggle(item)` | Erweitern, kollabieren oder umschalten eines Asts. Jeder gibt `false` für ein Blatt zurück. |

Ereignisse blasen und haben die gleichen Namen wie die der intelligenten `<sf-tree>`-Komponente:

| Ereignis | Wo und wann | `event.detail` |
|:---|:---|:---|
| `sf-tree-toggle` | Knoten: ein Zweig expandiert oder bricht zusammen. | `id`, `open`, `value` |
| `sf-tree-open` | Knoten: Geben Sie auf einem Blatt, dessen Etikett kein Link ist. | `id`, `value` |
| `sf-tree-select` | Root: Auswahl ändert sich. | `ids`, `id`, `selected` |

`id` und `value` stammen aus dem Attribut nodes `data-value`. `detail` enthält nur Daten. Verwenden Sie `event.target` für den Knoten. Für `sf-tree-select` ist das Ziel die Wurzel, so finden Sie den Knoten durch `id`. Aktivieren Sie die Auswahl mit `data-selection` auf `single` oder `multiple` gesetzt.

Die Komponente registriert die Klasse `Tree`. `SF.Loader` steht bereit, sobald `sf-loader-init` auf `window` ausgelöst wird. `SF.Loader.ready('Tree', callback)` ruft `callback` auf, wenn das Skript geladen ist.

In dem Beispiel einer Schaltfläche werden die Knoten aus dem Code ausgeklappt und eingerollt, Enter auf der Datei sendet `sf-tree-open`, und die Seite benennt die geöffnete Datei.

:::example {id="components/tree/open" label="Baum per Code erzeugen" preview=sandbox log="sf-tree-toggle sf-tree-open" log_open=true}
:::

## CSS-Klassen

**`sf-tree`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-tree` |
| Bestandteile | `sf-tree-check`, `sf-tree-chevron`, `sf-tree-group`, `sf-tree-node-icon`, `sf-tree-toggle-spacer` |
| Modifikatoren | `sf-tree--static` |
| Größen | `sf-tree--size-1/2`, `sf-tree--size-2` |

**`sf-tree-item`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-tree-item` |
| Bestandteile | `sf-tree-item-container`, `sf-tree-item-name`, `sf-tree-item-note`, `sf-tree-item-retry`, `sf-tree-item-spinner` |
| Modifikatoren | `sf-tree-item--error`, `sf-tree-item--hidden`, `sf-tree-item--holds-current`, `sf-tree-item--loading`, `sf-tree-item--mark`, `sf-tree-item--more` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese Variablen sind die Oberfläche der Komponente. Ihre Namen sind stabil: Sie können diese Variablen nur über eine Änderungsliste benennen oder entfernen, mit einer Warnung als Attribut. Framework wird sie nicht festlegen, so dass die Wert auf die Komponente selbst (`sf-tree-item, .sf-tree-item`) oder auf jeden Vorfahren eingestellt werden kann. Die Variablen wirken auf einen ruhigen Aussehen; Anweisung, Fokus, Druck, Unzugänglichkeit und Fehler werden auf dem Oberflächen getragen, so dass die Zustände sichtbar bleiben.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-tree-item-gap` | Gap zwischen Chevron, Kontrollkästchen, Symbol und Namen. Der Schritt der Einrückung der sf-Baum folgt dieser Lücke. | `var(--sf-space-1\/2)` |
| `--sf-tree-item-name-color` | Namensfarbe außerhalb eines Baumes. Innerhalb eines Baumes erbt der Name seine Reihenfarbe. | `var(--sf-primary)` |
| `--sf-tree-item-icon-color` | Farbe des Schrönchens und Abzeichen. | `var(--sf-on-surface-variant)` |
| `--sf-tree-item-drop-background-color` | Hintergrund eines Knotens, der von einem Tropfen anvisiert wird. | `var(--sf-primary-container)` |
| `--sf-tree-item-drop-outline-color` | Gestrichener Ring auf einem Knoten, der von einem Tropfen abgeschirmt wird. | `var(--sf-primary)` |

```css
sf-tree-item, .sf-tree-item {
  --sf-tree-item-gap: var(--sf-space-1\/2);
}
```

Diese Variablen sind die Oberfläche der Komponente. Ihre Namen sind stabil: Sie können diese Variablen nur über eine Änderungsliste benennen oder entfernen, mit einer Warnung als Attribut. Framework wird sie nicht festlegen, so dass die Wert auf die Komponente selbst (`sf-tree, .sf-tree`) oder auf jeden Vorfahren eingestellt werden kann. Die Variablen wirken auf einen ruhigen Aussehen; Anweisung, Fokus, Druck, Unzugänglichkeit und Fehler werden auf dem Oberflächen getragen, so dass die Zustände sichtbar bleiben.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-tree-gap` | Gap zwischen den Zeilen (4 px, wie in einer Menüspalte). | `var(--sf-space-1\/4)` |
| `--sf-tree-padding-inline` | Inline Polsterung auf beiden Seiten der Reihen. | `var(--sf-space-1)` |
| `--sf-tree-indent` | Wie weit jeder Level vom vorherigen abweicht. Standardmäßig – die erste Spalte und der Abstand in der Zeile, also steht die erste Spalte des Kindes unter der zweiten Spalte des Elterns. | `calc(var(--sf-icon-size-3) + var(--sf-tree-item-gap))` |
| `--sf-tree-radius` | Reiheneckradius. | `var(--sf-radius--ui)` |
| `--sf-tree-color` | Farbe des Textes der Zeile | `var(--sf-on-surface)` |
| `--sf-tree-selected-background-color` | Ausgewählte oder aktuelle Zeile füllen. | `var(--sf-primary-container)` |

```css
sf-tree, .sf-tree {
  --sf-tree-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-tree`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-tree--code-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-tree--column` | `var(--sf-icon-size-3)` | `--sf-tree--indent`, `padding-top`, `padding-bottom`, `padding-block`, `flex`, `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `font-size`, `--sf-loader-svg-width`, `--sf-loader-svg-height` |
| `--sf-tree--indent` | `var(--sf-tree-indent, var(--sf-tree-item--nested-padding-inline-start, calc(var(--sf-tree--column) + var(--sf-tree--part-gap))))` | `margin-inline-start`, `padding-inline-start` |
| `--sf-tree--inset` | `var(--sf-space-1)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-tree--part-gap` | `var(--sf-tree-item-gap, var(--sf-space-1/2))` | `--sf-tree--indent`, `-moz-column-gap`, `column-gap` |
| `--sf-tree--row` | `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-tree--text-height` | `var(--sf-text-height-1)` | `line-height`, `min-height`, `min-block-size`, `--sf-icon--height` |
| `--sf-tree--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-tree-item-icon--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tree:not(.sf-tree--static) .sf-tree-item:not([aria-disabled=true]):not([aria-current=page]):not(.active):not([aria-selected=true]) > .sf-tree-item-container:hover`: `currentColor` | — |

## Siehe auch

- [Menü](/de/components/navigation/menu/)
- [Baum intelligente Komponente](/de/smart/navigation/tree/)
