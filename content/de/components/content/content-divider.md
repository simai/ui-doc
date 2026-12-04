---
title: "Trennelement"
description: "Trennen Sie benachbarte Inhalte mit einer Linie, bei Bedarf mit Beschriftung oder Schaltflächen."
profile: reference
---

# Trennelement

:badge[sf-divider]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

Ein Trennelement grenzt benachbarte Inhalte oder Aktionen mit einer Linie voneinander ab. Für eine einfache Abschnittsgrenze genügt `<hr>`. Verwenden Sie die Komponente, wenn die Linie eine Beschriftung wie „oder“ oder einen Abschnittsnamen, eine Schaltfläche oder eine vertikale Ausrichtung erhalten soll.

## Beispiel

:::example {id="components/content-divider/overview" label="Horizontales Trennelement"}
:::

## HTML-Struktur

Für das horizontale Trennelement genügt `<hr class="sf-divider sf-divider-horizontal">`.

- `sf-divider` setzt die Linienfarbe und -breite. Die Ausrichtungsklasse (`sf-divider-horizontal` oder `sf-divider-vertical`) gibt ihre Richtung an.
- Leerer horizontaler Trennstrich – gestrichene Linie. Wenn innerhalb einer Beschriftung oder einer Schaltfläche ist, wird die Linie links und rechts davon gezeichnet.
- Die Komponente hat kein JavaScript für sich.

## Varianten

### Ausrichtung

`sf-divider-horizontal` trennt zwei Blöcke mit einer Linie über die volle Breite. `sf-divider-vertical` trennt Elemente derselben Zeile und füllt deren Höhe aus. Geben Sie der vertikalen Trennlinie `role="separator"` und `aria-orientation="vertical"`.

:::example {id="components/content-divider/orientation" label="Ausrichtung"}
:::

### Beschriftung

`sf-divider-content--bold`, `sf-divider-content--small` • [Bezug](#css-klassen)

Verwenden Sie `sf-divider-content`, um kleine, gedämpfte Text auf der Linie zu zentrieren, ohne Grenze. Text verwendet 14/20 Typografie, oder 12/16 auf Telefonen und in kompakten Regionen. Verwenden Sie `sf-divider-content--bold` für einen fetten Abschnitt Namen. Legacy-Namen `sf-divider-content--small` und `sf-divider-content-border` zeichnen das gleiche einfache Etikett, die nicht mehr eine Grenze. Sie arbeiten bis 2027-01-01 und werden in `SF.deprecations` aufgezeichnet.

:::example {id="components/content-divider/content" label="Beschriftungen auf der Linie"}
:::

### Schaltflächen auf einer Linie

`sf-divider-buttons` • [Bezug](#css-klassen)

`sf-divider-buttons` platziert normale [Tasten](/de/components/actions/buttons/) (`sf-button`) und [Icon-Tasten](/de/components/actions/icon-buttons/) (`sf-icon-button`) auf der Linie. Verwenden Sie Größe 1/2 mit `outline`. Die Lücke ist 8 px oder 4 px in einem kompakten Bereich. Legacy `sf-divider-button` Tasten (mit `--left`, `--right` und `--solo`) arbeiten bis 2027-01-01 und werden in `SF.deprecations` aufgezeichnet. Verwenden Sie `sf-button` für neue Markup. Editoren verwenden diese Schaltflächen, um Blöcke einzufügen oder neu zu bestellen.

:::example {id="components/content-divider/buttons" label="Schaltflächen auf einer Linie"}
:::

### Rahmen des Blocks

`sf-divider sf-divider-borders` zeichnet Linien entlang der oberen und unteren Kanten über den Inhalt, um einen Streifen zu markieren, ohne seine Abmessungen zu beeinflussen.

:::example {id="components/content-divider/borders" label="Block mit oberer und unterer Trennlinie"}
:::

## Zustände

### Fokus

Wenn Benutzer auf eine Schaltfläche auf der Linie tab, erscheint sein `:focus-visible` Fokusring über dem benachbarten Button. Das Beispiel verwendet `focus-visible`, den das CSS wie `:focus-visible` behandelt.

:::example {id="components/content-divider/state-focus" label="Schaltfläche auf der Linie mit Tastaturfokus"}
:::

## Barrierefreiheit

- `<hr>` kommuniziert einen thematischen Bruch durch seine native Semantik. Geben Sie ein anderes Trennelement `role="separator"` wenn die Grenze sinnvoll ist. Dekorative Linien brauchen keine Rolle.
- Beschriftung an der Linie, die das offensichtliche („oder“) wiederholt, kann entfernt werden (`aria-hidden="true"`) und dem Trennzeichen über `aria-label` übergeben werden.
- Geben Sie einen Icon-Only-Divider-Button `aria-label`. Setzen Sie ein Paar Knöpfe in eine benannte Gruppe.
- Im kontrastreichen Modus verwenden Linien und Ränder die Systemtextfarbe und der Fokusring die Highlightfarbe.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-divider` |
| Bestandteile | `sf-divider-borders`, `sf-divider-button--left`, `sf-divider-button--right`, `sf-divider-button--solo`, `sf-divider-button-square--left`, `sf-divider-button-square--right`, `sf-divider-buttons`, `sf-divider-content`, `sf-divider-content--bold`, `sf-divider-horizontal`, `sf-divider-vertical` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

Die Modifikatoren setzen die Variablen, aus denen die Komponente ihr Erscheinungsbild ableitet. Diese Variablen sind interne Details und können sich ändern. Passen Sie das Projekt über die gemeinsamen Design-Tokens an. Die Darstellung einer Smart-Komponente können Sie darüber hinaus über ihre Vorlage anpassen (siehe [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen)). Die Standardwerte stammen aus der Grundregel für `.sf-divider`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-divider--background-color` | `var(--sf-outline-variant)` | `background-color` |
| `--sf-divider--border-color` | `var(
      --sf-divider-borders--border-color,
      var(--sf-outline-variant)
    )` | `border-top-color`, `border-bottom-color`, `border-block-color` |
| `--sf-divider--gap` | `var(--sf-space-1/2)` | `gap` |
| `--sf-divider--length` | `var(--sf-text-height-1)` | `min-height`, `min-block-size` |
| `--sf-divider--thickness` | `var(--sf-px)` | `height`, `block-size`, `width`, `inline-size`, `border-top-width`, `border-bottom-width`, `border-block-width`, `border-width`, `border-inline-end-width` |
| `--sf-divider-buttons--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-divider-buttons`: `var(--sf-gap--actions)` | `gap` |
| `--sf-divider-content--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-divider-content--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-divider-content--font-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-divider-content--line-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-divider-content--padding` | `var(--sf-0)` | `padding` |

## Siehe auch

- [Zustimmung](/de/components/content/accordion/)
