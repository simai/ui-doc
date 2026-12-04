---
title: "Tags"
description: "Stellen Sie Kategorien, ausgewählte Werte, Filter oder Status platzsparend dar."
profile: reference
---

# Tags

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

Ein Tag kennzeichnet platzsparend eine Kategorie, einen ausgewählten Wert, einen Filter oder einen Status. Ein rein beschriftender Tag benötigt keine Schaltfläche. Verwenden Sie eine Schaltfläche für auswählbare Tags und eine separate Entfernen-Schaltfläche für entfernbare Werte. Zahlen oder Status in der Ecke eines anderen Elements zeigt ein [Badge](/de/components/feedback/badges/).

## Beispiel

:::example {id="components/tags/overview" label="Tags für Bereiche"}
:::

## HTML-Struktur

Das Element trägt die Blockklasse `sf-tag` sowie Klassen für Inhalt (`sf-tag--default`) und Größe (`sf-tag--size-1`). Darin steht die Beschriftung `<span class="sf-tag-container">`.

- Verwenden Sie `inline-flex flex-row flex-nowrap items-center` Utilities für das Layout.
- Verwenden Sie `<div>` oder `<span>` für ein statisches Tag, ohne Rolle oder Tab-Stopp.
- Verwenden Sie einen nativen `<button type="button">` mit `sf-tag--interactive` und `aria-pressed` für einen wählbaren Filter.
- Lösbares Wert — statischer Tag mit `sf-tag--removable` und einer Entfernungstaste darin. Auswahl und Entfernen in einem Tag zu kombinieren, ist nicht erlaubt.
- Symbole, Farbmarkierungen, Avatare und Prüfzeichen (`aria-hidden="true"`) ausblenden, wenn das Etikett ihre Bedeutung vermittelt.
- Die Komponente hat kein JavaScript für sich. Die Anwendung übernimmt Auswahl und Entfernung.

## Varianten

### Inhalt

`sf-tag--default`, `sf-tag--checkbox`, `sf-tag--icon` • [Bezug](#css-klassen)

Ein Inhaltsmodifikator bestimmt, was vor dem Label erscheint. Verwenden Sie `sf-tag--default` nur für Text. Verwenden Sie `sf-tag--checkbox` für einen wählbaren Filter: keine Markierung bei unselektierter Auswahl, und eine `sf-tag-check` Prüfmarke, wenn ausgewählt. Verwenden Sie `sf-tag--icon` für ein `sf-icon` Symbol, `sf-tag--color` für einen `sf-tag-color-icon` Farbmarker (Set die Farbe mit einem Hintergrundprogramm), und `sf-tag--avatar` für eine Größe `1/4` Avatar.

:::example {id="components/tags/types" label="Inhalt eines Tags"}
:::

### Status

`sf-tag--info`, `sf-tag--success`, `sf-tag--warning`, `sf-tag--error` • [Referenz](#css-klassen)

Verwenden Sie `sf-tag--info`, `sf-tag--success`, `sf-tag--warning` oder `sf-tag--error` für eine Statusfarbe. Der [`sf-dot`](/de/components/feedback/dot/) Punkt vor dem Label wiederholt diese Farbe. Verwenden Sie `sf-tag--default` für neutralen Status. Nennen Sie den Status im Label, damit Benutzer ihn ohne Farbe identifizieren können.

Tag – das, was der Benutzer auswählt, hinzufügt oder entfernt. Der Status, der nur mitteilt und durch Klicken nicht geändert wird – ist kein Tag, sondern eine [Tonlage](/de/components/feedback/badges/).

:::example {id="components/tags/statuses" label="Tag-Zustände"}
:::

### Darstellung

`sf-tag--appearance-outline`, `sf-tag--appearance-ghost` • [Bezug](#css-klassen)

Die Darstellung lässt sich unabhängig vom Typ wählen. Ohne Darstellungsklasse hat das Tag einen neutralen Hintergrund. `sf-tag--appearance-outline` verwendet eine dezente Füllung und eine um eine Stufe kräftigere Kontur aus der [neutralen Farbskala](/de/guide/colour/palettes/), etwa auf farbigen Flächen oder Bildern. `sf-tag--appearance-ghost` ist transparent. Bei auswählbaren Tags erscheint der Hintergrund, wenn der Zeiger darübersteht. Diese Varianten gelten für die neutralen Typen `default`, `icon`, `color`, `avatar` und `checkbox`. Status-Tags behalten ihre Statusfarbe. Die Kontur von `outline` entsteht durch einen Innenschatten. Dadurch bleiben die Tags gleich hoch.

:::example {id="components/tags/appearance" label="Tag-Varianten"}
:::

### Größe

Die Größen `1/3`, `1/2`, `1`, `2` und `3` stimmen Text und Innenabstände auf die Schriftstufen ab. Alle verwenden den Eckenradius `--sf-radius--ui`. Außerhalb eines Felds hat ein Tag dieselbe Höhe wie eine Schaltfläche gleicher Größe (28, 32, 40, 48 oder 56 px). Wählen Sie neben einer Schaltfläche die passende Stufe. Innerhalb eines Felds richtet sich das Tag nach der Zeilenhöhe des Felds. Zwischen Tags einer Gruppe sowie zwischen den Zeilen beträgt der Abstand jeweils 4 px (`gap-1/4`).

:::example {id="components/tags/sizes" label="Tag-Größen"}
:::

### Höhe

`sf-tag--height-low`, `sf-tag--height-high`, `sf-tag--height-highest` • [Bezug](#css-klassen)

Die Höhe ändert nur die obere und untere Polsterung, wie auf den Tasten. Verwenden Sie `sf-tag--height-low` für ein kürzeres Tag, keine Klasse für die Standardhöhe, und `sf-tag--height-high` oder `sf-tag--height-highest` für ein höheres Tag. Text und Radius folgen der Größe.

:::example {id="components/tags/spacing" label="Höhe des Tags"}
:::

### Link und Farbpunkt

`sf-tag--link`, `sf-tag-color-icon--hue` • [Bezug](#css-klassen)

Für ein Tag, das zu einer Seite führt, verwenden Sie einen Link `<a>` mit `sf-tag--link`. Er hat weder Häkchen noch Schließsymbol. Beim Überfahren wird die Beschriftung unterstrichen. Eine Farbe aus den Daten erscheint als Punkt vor der Beschriftung, das Tag selbst bleibt neutral. So übernimmt `<span class="sf-tag-color-icon sf-tag-color-icon--hue sf-hue-teal">` in beiden Farbschemata einen gesättigten Palettenton. Der Punkt misst 6 px bei Größe 1/3, 8 px bei 1/2, 12 px bei 1 und 2 sowie 16 px bei 3.

:::example {id="components/tags/link-and-dot" label="Tags als Links und Tags mit Farbpunkt"}
:::

### Zähler und Entfernen

`sf-tag--removable` • [Bezug](#css-klassen)

Verwenden Sie `sf-tag-count` nach dem Label für eine sekundäre Zahl, wie z.B. eine Aufgabenanzahl. Verwenden Sie `sf-tag--removable` für ein abnehmbares Tag. Fügen Sie darin einen [close-Button](/de/components/actions/close/) in der Größe `1/3` mit einem zugänglichen Namen hinzu, der den zu entfernenden Wert identifiziert.

:::example {id="components/tags/actions" label="Tag mit Zähler und entfernbarer Tag"}
:::

### In einer Zeile

`sf-tag--inline`, `sf-tag--line-1/2` • [Bezug](#css-klassen)

Mit `sf-tag--inline` passt sich das Tag der Zeile im umgebenden Text, in einer Tabellenzelle oder im Dropdown-Feld an. Die vertikalen Innenabstände entfallen und die Schaltfläche zum Entfernen erhält Zeilenhöhe. Im Fließtext ist das Tag üblicherweise eine Stufe kleiner als der umgebende Text. Für die Zeilenhöhe stehen `sf-tag--line-1/2`, `--line-1` und `--line-2` sowie die Variable `--sf-tag--line` am Element zur Verfügung. Mit `sf-tag--height-low` wird das Inline-Tag zu einem kompakten Chip seiner Größe. So kennzeichnet das Dropdown-Feld die ausgewählten Werte.

:::example {id="components/tags/inline" label="Tags im Fließtext"}
:::

### Langer Text

Die Breite der Markierung ist auf 20rem und den verfügbaren Platz begrenzt. Ein langes Etikett endet in einer Ellipse, ohne horizontales Scrolling hinzuzufügen. Ein Tag schrumpft nicht, um seine Nachbarn unterzubringen.

:::example {id="components/tags/wrapping" label="Langer Text"}
:::

## Zustände

Wählbare Tags handhaben Schwebe- und gedrückte Zustände automatisch.

### Ausgewählt

Verwenden Sie `active` zusammen mit `aria-pressed="true"` für einen ausgewählten Filter. Vor dem Label erscheint ein `sf-icon sf-tag-icon sf-tag-check`-Prüfzeichen. Ein nicht ausgewählter Filter zeigt keine Prüfmarke und behält keinen Platz dafür. `aria-pressed` setzt den Zustand der Hilfstechnologie aus.

:::example {id="components/tags/state-active" label="Ausgewählt"}
:::

### Deaktiviert

Die Klasse `disabled` verleiht dem Element eine graue Füllung und dämpft den Text. Der Filter-Knopf erhält zusätzlich den native `disabled`: Er entfernt Fokus und Klick.

:::example {id="components/tags/state-disabled" label="Deaktivierte Tags"}
:::

### Fokus

Wenn Benutzer auf ein auswählbares Tag tabieren oder die Schaltfläche entfernen, erhält es einen `:focus-visible`-Fokusring, der im kontrastreichen Modus sichtbar bleibt. Das Beispiel verwendet `focus-visible`, den das CSS wie `:focus-visible` behandelt.

:::example {id="components/tags/state-focus" label="Tags mit Tastaturfokus"}
:::

## Barrierefreiheit

- Ein statisches Tag hat keine Rolle oder Tab-Stopp.
- Ausgewählter Filter – `<button>` mit `aria-pressed`; Gruppe von Filtern einhüllen in einen Element mit `role="group"` und allgemeinem Zugriffsnamen.
- Die Entfernungsknopf besitzt den Text: „Tag „Wichtig“ entfernen“. Nach der Entfernung fokussiere sich der Cursor auf den benachbarten Tag oder auf das Eingabefeld.
- Geben Sie den Status im Etikett neben der Statusfarbe an.
- Marker vor dem Label und der Entfernen-Taste verwenden logische Positionierung und Spiegel in rechts-nach-links-Layouts.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-tag` |
| Bestandteile | `sf-tag-action`, `sf-tag-check`, `sf-tag-color-icon`, `sf-tag-color-icon--hue`, `sf-tag-container`, `sf-tag-count` |
| Modifikatoren | `sf-tag--appearance-ghost`, `sf-tag--appearance-outline`, `sf-tag--appearance-surface`, `sf-tag--avatar`, `sf-tag--checkbox`, `sf-tag--color`, `sf-tag--default`, `sf-tag--error`, `sf-tag--icon`, `sf-tag--info`, `sf-tag--inline`, `sf-tag--interactive`, `sf-tag--line-1`, `sf-tag--line-1/2`, `sf-tag--line-2`, `sf-tag--link`, `sf-tag--removable`, `sf-tag--success`, `sf-tag--warning` |
| Größen | `sf-tag--size-1`, `sf-tag--size-1/2`, `sf-tag--size-1/3`, `sf-tag--size-2`, `sf-tag--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-tag`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-tag-background-color` | Resting Tag fill. Hover, gedrückt, ausgewählt, und deaktivierte Zustände haben ihre eigenen Füllungen. | `var(--sf-surface-container)` (abhängig von Darstellung und Status) |
| `--sf-tag-color` | Resting Label und Farbe zählen. Behinderte Tags haben ihre eigene Farbe. | `var(--sf-on-surface)` (abhängig von Status) |
| `--sf-tag-radius` | Eckenradius. | `var(--sf-radius--ui)` |
| `--sf-tag-padding-inline` | Padding vor und nach dem Inhalt. Inline-Tags behalten ihre host-padding. | `var(--sf-ui-1--space-x)` (abhängig von Größe) |
| `--sf-tag-padding-block` | Padding über und unter dem Inhalt. Inline-Tags behalten ihre host-Padding. | `var(--sf-ui-1--space-y-tightness-default)` (abhängig von Größe und Abstand) |
| `--sf-tag-gap` | Gap zwischen den Tag-Teilen. Jede Größe setzt diese auf 0, weil das Etikett seinen eigenen Abstand liefert. | `0` (abhängig von Größe) |

```css
.sf-tag {
  --sf-tag-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-tag`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-tag--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-tag-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-tag--block` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-block, var(--sf-ui-1/3--space-y-tightness-default))` | `padding-top`, `padding-bottom`, `--sf-tag--picture-pad` |
| `--sf-tag--box-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--appearance-outline, .sf-tag--appearance-surface):is(.sf-tag--color, .sf-tag--icon, .sf-tag--default, .sf-tag--avatar, .sf-tag--checkbox)`: `inset 0 0 0 var(--sf-px) var(--sf-surface-state-select)` | `box-shadow` |
| `--sf-tag--close-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--size-1/3`: `var(--sf-micro--cross-1/3)` | `--sf-close-icon--height`, `--sf-close-icon--width` |
| `--sf-tag--dot` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--size-1/3`: `var(--sf-micro--point-1/3)` | `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-tag--edge` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--size-1/3`: `var(--sf-a8)` | `--sf-tag--inline-start`, `--sf-tag--inline-end` |
| `--sf-tag--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--size-1/3`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tag--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-gap, 0)` | `gap` |
| `--sf-tag--inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-end` |
| `--sf-tag--inline-line` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--inline.sf-tag--inline`: `var(--sf-tag--line)` | `line-height` |
| `--sf-tag--inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-start` |
| `--sf-tag--label-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--inline.sf-tag--inline`: `0` | `padding-inline-end` |
| `--sf-tag--label-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--inline.sf-tag--inline`: `0` | `padding-inline-start` |
| `--sf-tag--line` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--line-1/2`: `var(--sf-text-height-1/2)` | `--sf-tag--picture`, `line-height`, `--sf-tag--inline-line`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--size-1/3`: `var(--sf-text-height-1/3)` | `--sf-tag--picture`, `line-height`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-tag--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`: `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`: `var(--sf-ui-1--space-x)` | `padding-inline-start`, `--sf-tag-container--padding-inline-start` |
| `--sf-tag--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `--sf-tag--picture-pad` |
| `--sf-tag--picture` | `calc(var(--sf-tag--line-height) + 2 * var(--sf-tag--picture-pad) - 2 * var(--sf-space-1/4))` | `--sf-tag--picture`, `--sf-tag--picture-pull`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag--picture-pad` | `var(--sf-tag--block, var(--sf-tag-padding-block, var(--sf-tag--padding-top)))` | `--sf-tag--picture`, `--sf-tag--picture-pull` |
| `--sf-tag--picture-pull` | `calc(var(--sf-space-1/4) - var(--sf-tag--picture-pad))` | `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag-color-icon--border-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--color .sf-tag-color-icon`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-tag-color-icon--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`: `var(--sf-text-height-1)` | `height` |
| `--sf-tag-color-icon--opacity` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--color.disabled .sf-tag-color-icon`: `var(--sf-opacity-30)` | `opacity` |
| `--sf-tag-color-icon--width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`: `var(--sf-text-height-1)` | `width`, `margin-inline-start` |
| `--sf-tag-container--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag .sf-tag-container`: `transparent` | `background-color` |
| `--sf-tag-container--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--color .sf-tag-container`: `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-container--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-tag-container--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-container--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-container--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-container--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag-container--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-ui-1--space-x)` | `padding-inline-start` |
| `--sf-tag-count--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--default .sf-tag-count`: `transparent` | `background-color` |
| `--sf-tag-count--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag.sf-tag--default .sf-tag-count`: `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-count--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text--family)` | `font-family` |
| `--sf-tag-count--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-count--font-weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-count--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-count--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-count`: `var(--sf-space-1/3)` | `padding-inline-end` |

## Siehe auch

- [Bades](/de/components/feedback/badges/)
- [Avatare](/de/components/content/avatars/)
- [Stichworte für intelligente Komponente](/de/smart/content/tags/)
