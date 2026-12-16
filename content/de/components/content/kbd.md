---
title: "Tasten"
description: "Stellen Sie Tasten und Tastenkombinationen in Anleitungen und Hinweisen dar."
profile: reference
---

# Tasten

:badge[sf-kbd]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Stellen Sie Tasten oder Tastenkombinationen wie eine Tastenbeschriftung dar, etwa „Drücken Sie `Ctrl` + `S`“. Verwenden Sie die Darstellung in Anleitungen, Tooltips und Übersichten zu Tastenkürzeln.

## Beispiel

:::example {id="components/kbd/overview" label="Taste im Fließtext"}
:::

## HTML-Struktur

Verwenden Sie das semantische Element `<kbd>` mit dem Namen der Taste. `<kbd>` erhält die Gestaltung automatisch, bei anderen Elementen erreicht die Klasse `sf-kbd` dasselbe Aussehen.

- Legen Sie jeden Schlüssel in eine Kombination in einem eigenen `<kbd>`.
- Für plattformabhängige Verknüpfungen verwenden Sie einen Eintrag in `data-sf-shortcut` (`mod+k`). Die Komponente zeigt        . auf Mac und Strg an anderer Stelle. Schreiben Sie einzelne Schlüsselnamen, wie sie auf der Tastatur erscheinen, z.B. `Esc` und `Enter`.
- Der Loader erkennt `<kbd>` auf der Seite und lädt die Stile und das Skript automatisch.

## Varianten

### Tastenkombination

`sf-kbd--group` • [Bezug](#css-klassen)

Für Tastenkombinationen gibt es drei Schreibweisen. Am einfachsten setzen Sie zwischen einzelne `<kbd>`-Elemente jeweils ein „+“. Nach HTML-Semantik können Sie die Einzeltasten auch in ein äußeres `<kbd>` einschließen. Dieses erhält keinen Rahmen und ordnet die Tasten mit etwas Abstand in einer Reihe an. Für ein Element ohne verschachtelte `<kbd>` erreicht `sf-kbd--group` dieselbe Darstellung.

:::example {id="components/kbd/group" label="Schreibweisen für Tastenkombinationen"}
:::

### Tastenkombination im Text

`data-sf-shortcut`

Im Fließtext, etwa in der Hilfe oder in „Drücken Sie … für die Suche“, setzen Sie `data-sf-shortcut` an ein leeres `<kbd>`. Verwenden Sie dieselbe Schreibweise wie bei `shortcut` für Schaltflächen und Felder. Die Komponente trägt die Tasten selbst ein. `mod` steht auf dem Mac für ⌘, auf anderen Systemen für Strg. Die Tasten erscheinen einzeln ohne Pluszeichen. Screenreader erhalten versteckte Tastennamen in der Seitensprache, etwa „Befehl K“ oder „Eingabetaste“. Die sichtbaren Tastenbeschriftungen werden vor ihnen verborgen, ein zusätzliches `aria-label` ist daher überflüssig. Das Skript lädt nur auf Seiten mit einem solchen `<kbd>`. Das Element bleibt unsichtbar, bis es gefüllt ist.

:::example {id="components/kbd/shortcut" label="Tastenkombinationen im Text"}
:::

### Quadratische Taste

`sf-kbd--square` • [Bezug](#css-klassen)

Ein einzelner Zeichenschlüssel, ob ein Buchstabe, eine Ziffer oder ein Symbol wie `⌘`, ist so breit wie groß. Schlüssel mit Wörtern (`Esc`, `Enter`) passen zu dem Wort. Geben Sie einem nur Symbol-Schlüssel einen Textnamen mit `aria-label`.

:::example {id="components/kbd/square" label="Tasten mit einem Zeichen oder einem Wort"}
:::

### Größe an den verfügbaren Platz anpassen

Die Taste-Größe wird aus dem Platz abgeleitet: im Text um einen Schritt kleiner als ihre Größe, in der Schaltfläche oder im Feld um einen Schritt kleiner als ihre Größe. Es gibt keinen separaten Klassen für die Größe.

| Position | Schild / Buchstaben |
|:---|:---|
| Text 16/24 | 20 / 14 |
| Text 14/20 | 16 / 12 |
| Größe 1/3 und 1/2 Tasten und Felder | 16 / 12 |
| Knopf und Feld 1 | 20 / 14 |
| Knopf und Feld 2 | 24 / 16 |
| Knopf und Feld 3 | 28 / 20 |

Auf dem Telefon und in kompakter Dichte gilt die gleiche Regel für ihre Ebenen. Die Taste in der Textzeile verschiebt die Zeile nicht und steht in der Mitte der Zeile.

:::example {id="components/kbd/sizes" label="Tasten im Text in drei Größen"}
:::

### In Schaltflächen und Menüs

`sf-kbd-join` • [Bezug](#css-klassen)

Das Aussehen hängt vom Kontext ab.

| Position | Darstellung | Wie sieht es aus |
|:---|:---|:---|
| Text der Seite | `key` | Schlüsselkappe mit einem dünnen Rand und einer definierten unteren Kante |
| Knopf und Feld | `cap` | Weiche, randlose Tastatur mit der Taste getönten Textfarbe, auch auf einem gefüllten Knopf lesbar |
| Menü, Auswahlliste oder Tooltip | `plain` | Unboxed Symbole in einer gedämpften Farbe an der Zeilenbeschriftung |

Falls der Platz nicht passt, wird der Typ explizit über den Attributwert `appearance="key"`, `"cap"` oder `"plain"` auf der Taste oder der Gruppe festgelegt; der explizite Typ ist vorrangig.

Legen Sie in einer Schaltfläche die Verknüpfung nach dem Etikett im `sf-button-shortcut` Teil mit `aria-hidden="true"`. Die Schaltfläche setzt die Verknüpfung über `aria-keyshortcuts` aus. Tasten zeigen Tastenkappen. Menüs, Auswahllisten und Tooltips verwenden ungekämmte Symbole. Das        .+ . Zeichen gehört zu `sf-kbd-join`: es ist in Menüs sichtbar und zwischen den Tastenkappen versteckt.

:::example {id="components/kbd/places" label="Tastenkombination auf einer Schaltfläche und im Menü"}
:::

## Barrierefreiheit

- `<kbd>` identifiziert Tastatureingaben auf assistive Technologie. Die Anwendung von `sf-kbd` auf ein anderes Element liefert nur das Aussehen.
- Der Symbol einer Tastenkombination ohne Text (`⌘`, `⇧`) kann vom Bildschirmleser ungenau ausgelesen werden: Fügen Sie im Handlungsleitfaden den Namen als Text hinzu, beispielsweise `aria-label="Command"` auf dem Tastenfeld.
- Überprüfen Sie, ob eine dokumentierte Verknüpfung auf der Plattform funktioniert, die Anweisungen abdecken.
- Im kontrastreichen Modus verwendet der Schlüsselrand die Systemtextfarbe.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-kbd` |
| Bestandteile | `sf-kbd-join`, `sf-kbd-spoken` |
| Modifikatoren | `sf-kbd--group`, `sf-kbd--square` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese Variablen sind die Oberfläche der Komponente. Ihre Namen sind stabil: Sie können diese Variablen nur über eine Änderungsliste benennen oder entfernen, mit einer Warnung als Attribut. Framework wird sie nicht festlegen, so dass die Wert auf die Komponente selbst (`kbd`) oder auf jeden Vorfahren eingestellt werden kann. Die Variablen wirken auf einen ruhigen Aussehen; Anweisung, Fokus, Druck, Unzugänglichkeit und Fehler werden auf dem Oberflächen getragen, so dass die Zustände sichtbar bleiben.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-kbd-size` | Höhe und minimale Breite der Taste: Höhe der Zeile um einen Schritt kleiner als der Platz. Entnommen vom Platz: Größe der Taste oder Feld, Textklasse, sonst Standardtext. | `var(--sf-text-height-1\/2)` |
| `--sf-kbd-padding-inline` | Horizontale Polsterung um den Schriftzug in einem Chip oder Schlüsselkappe. | `var(--sf-space-1\/4)` |
| `--sf-kbd-gap` | Gap zwischen Tasten in einer Kombination als Chips oder Keycaps. | `var(--sf-space-1\/4)` |
| `--sf-kbd-font-size` | Tastenbuchstaben: Schriftgröße um einen Schritt kleiner als der Platz. Entnommen vom Platz: Schaltflächen- oder Feldgröße, Textklasse, andernfalls Standardtext. | `var(--sf-text-size-1\/2)` |
| `--sf-kbd-font-family` | Schrift für Chips und Keycaps. | `var(--sf-text--family)` |
| `--sf-kbd-radius` | Eckradius für Chips und Schlüsselkappen. | `var(--sf-radius--ui)` |
| `--sf-kbd-background-color` | Chip füllen innerhalb eines Buttons oder Feldes, gemischt mit der umgebenden Textfarbe. | `color-mix(in srgb, currentColor 8%, transparent)` |
| `--sf-kbd-color` | Farbe des Textes auf der Taste oder im Feld – überall mindestens 4,5:1 gegenüber der Hintergrundfarbe des Tastenfelds bei jedem `sf-button`. | `currentColor` |
| `--sf-kbd-border-color` | Keycap Rand und untere Kante im Text. | `var(--sf-outline-variant)` |
| `--sf-kbd-plain-color` | Farbe der nicht eingepackten Symbole in einem Menü oder Auswahlliste. | `var(--sf-on-surface-variant)` |

```css
kbd {
  --sf-kbd-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-kbd`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-kbd--inline-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where(kbd.sf-kbd--square, .sf-kbd.sf-kbd--square)`: `var(--sf-kbd--size)` | `width`, `inline-size` |
| `--sf-kbd--padding-inline` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))`: `var(--sf-kbd-padding-inline, var(--sf-space-1/4))` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-kbd--size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))`: `var(--sf-kbd-size, var(--sf-kbd--step-size, var(--sf-text-height-1/2)))` | `margin`, `min-width`, `min-inline-size`, `height`, `block-size`, `--sf-kbd--inline-size` |
| `--sf-kbd--step-font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where(button, [role=button], [role=combobox], [role=searchbox])`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-kbd--step-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where(button, [role=button], [role=combobox], [role=searchbox])`: `var(--sf-text-height-1/2)` | `--sf-kbd--size`, `line-height` |

## Siehe auch

- [Tooltips](/de/components/overlays-media/tooltip/)
