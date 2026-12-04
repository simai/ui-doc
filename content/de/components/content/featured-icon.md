---
title: "Hervorgehobenes Symbol"
description: "Kennzeichnen Sie das Thema einer Karte, einen Status oder einen leeren Zustand mit einem Symbol auf farbiger Fläche."
profile: reference
---

# Hervorgehobenes Symbol

:badge[sf-featured-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Ein [Symbol](/de/components/content/icons/) auf farbiger Fläche hebt das Thema einer Karte, eines Abschnitts, eines Status oder eines leeren Zustands hervor. Verwenden Sie es als Einstieg in einen Inhaltsblock. Symbole im Text oder in einer Schaltfläche benötigen diese Fläche nicht.

## Beispiel

:::example {id="components/featured-icon/overview" label="Hervorgehobenes Symbol"}
:::

## HTML-Struktur

Platzieren Sie das Symbol `<i class="sf-icon">` in `<span class="sf-featured-icon">`.

- Ohne Modifikatoren ist der Hintergrund ein grauer `--sf-surface-container` Kreis mit einem gedämpften `--sf-on-surface-variant` Symbol bei der Größe `1`. Primäre und andere Farben sind optional. Jeder Modifikator steuert einen Aspekt des Aussehens.
- Die Lücke zwischen dem Icon und angrenzendem Text ist 12 px (`gap-1/2`), oder 8 px auf Telefonen und in kompakten Regionen.
- Der Hintergrund bestimmt Größe und Farbe des Symbols. Zusätzliche Größenklassen an `sf-icon` sind überflüssig.

## Varianten

### Darstellung

`sf-featured-icon--soft`, `sf-featured-icon--solid` • [Bezug](#css-klassen)

Wählen Sie `sf-featured-icon--soft`, den Standard-Weichton, für die meisten Karten. Verwenden Sie `sf-featured-icon--solid`, eine solide Füllung in der Rollenfarbe, für einen einzigen primären Akzent. Legacy `--medium`, `--light`, `--mid`, `--modern`, und `--elevated` verwenden den weichen Ton, und `--dark` verwendet die feste Füllung. Sie arbeiten bis 2027-01-01 und werden in `SF.deprecations` aufgezeichnet.

:::example {id="components/featured-icon/tones" label="Dezente und kräftige Füllfarbe"}
:::

### Farbe

Farbe definiert die Rolle: `primary` – die Produktthematik, `neutral` – der neutrale Abschnitt, `info`, `success`, `warning` und `error` – Statusarten.

:::example {id="components/featured-icon/colors" label="Farben des hervorgehobenen Symbols"}
:::

### Form

`sf-featured-icon--circle`, `sf-featured-icon--square` • [Bezug](#css-klassen)

`sf-featured-icon--circle` ist die Standard-Kreisform. `sf-featured-icon--square` rundet die Ecken mit einem Radius, der der Größe entspricht, und arbeitet gut auf rechteckigen Karten.

:::example {id="components/featured-icon/shapes" label="Runder und quadratischer Hintergrund"}
:::

### Größe

Größen `1/3`, `1/2`, `1`, `2` und `3` passen den Abstand der Hintergrund, die Ikone und den quadratischen Rand an. Wählen Sie die Überschriftsstufe, bei der die Ikone steht.

:::example {id="components/featured-icon/sizes" label="Größen des hervorgehobenen Symbols"}
:::

## Barrierefreiheit

- Wenn benachbarter Text die Bedeutung vermittelt, verstecken Sie das gesamte Hintergrundelement mit `aria-hidden="true"`.
- Eine selbstständige, signifikante Ikone erhält `role="img"` und einen kurzen Namen über `aria-label`; die `sf-icon` selbst bleibt unsichtbar.
- Statusfarben mit einem Label oder einem angrenzenden Text verknüpfen.
- Im kontrastreichen Modus verwendet der Hintergrund die System-Hintergrundfarbe mit einem Rand in der Textfarbe.

:::example {id="components/featured-icon/accessibility" label="Dekoratives und bedeutungstragendes Symbol"}
:::

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-featured-icon` |
| Modifikatoren | `sf-featured-icon--circle`, `sf-featured-icon--error`, `sf-featured-icon--info`, `sf-featured-icon--neutral`, `sf-featured-icon--primary`, `sf-featured-icon--soft`, `sf-featured-icon--solid`, `sf-featured-icon--square`, `sf-featured-icon--success`, `sf-featured-icon--warning` |
| Größen | `sf-featured-icon--size-1`, `sf-featured-icon--size-1/2`, `sf-featured-icon--size-1/3`, `sf-featured-icon--size-2`, `sf-featured-icon--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

Die Modifikatoren setzen die Variablen, aus denen die Komponente ihr Erscheinungsbild ableitet. Diese Variablen sind interne Details und können sich ändern. Passen Sie das Projekt über die gemeinsamen Design-Tokens an. Die Darstellung einer Smart-Komponente können Sie darüber hinaus über ihre Vorlage anpassen (siehe [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen)). Die Standardwerte stammen aus der Grundregel für `.sf-featured-icon`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-featured-icon--background-color` | `var(--sf-featured-icon--container)` | `background-color` |
| `--sf-featured-icon--box-shadow` | `none` | `box-shadow` |
| `--sf-featured-icon--container` | `var(--sf-surface-container)` | `--sf-featured-icon--background-color`, `border-color` |
| `--sf-featured-icon--foreground-color` | `var(--sf-featured-icon--on-container)` | `--sf-icon--color` |
| `--sf-featured-icon--icon-size` | `var(--sf-text-height-1)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-featured-icon--padding` |
| `--sf-featured-icon--on-container` | `var(--sf-on-surface-variant)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--on-tone` | `var(--sf-on-surface-inverse)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--padding` | `var(--sf-ui-1--space-y-tightness-default)` | `padding` |
| `--sf-featured-icon--radius` | `var(--sf-radius-circle)` | `border-radius` |
| `--sf-featured-icon--square-radius` | `var(--sf-radius-1)` | `--sf-featured-icon--radius` |
| `--sf-featured-icon--tone` | `var(--sf-on-surface)` | `--sf-featured-icon--background-color` |

## Siehe auch

- [Ikonen](/de/components/content/icons/)
