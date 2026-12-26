---
title: "Hintergrundverlauf"
description: "Legt die Farben der Gradientenpunkte für die Klassen gr1-, gr2- und gr3- aus den Farbrollen der Thematik fest."
---

# Hintergrundverlauf

Die Klassen `gr1-*`, `gr2-*` und `gr3-*` legen die Farben für den ersten, zweiten und dritten Farbstopp fest. Der Verlauf selbst entsteht durch `gr-line-*`, `gr-radial-*`, `gr-conic-*` oder `bg-gradient-to-*`. Verwenden Sie die Klassen zusammen, wenn der Verlauf die Farbrollen des Themes übernehmen soll.

## Beispiel

### Zwei Punkte

Linearer Farbgradient `gr-line-2` mit verschiedenen Farbpaaren. Als Beispiel dienen die Farbklassen.

:::example {id="utilities/background/background-gradient-background" label="gr1- und gr2- mit gr-line-2"}
:::

### Drei Punkte

Die gleichen drei Farben in einem linearen, radialen und konischen Gradienten.

:::example {id="utilities/background/background-gradient-background-three" label="gr1-, gr2- und gr3- mit drei Farbstopps"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Anwendung

### So funktioniert das

Die Farbklasse speichert den Wert in eine Variable, die Artklasse liest sie:

| Farbklasse | Variable | Position des Farbstopps |
| :--- | :--- | :--- |
| `gr1-*` | `--sf-gradient--color-1` | erste |
| `gr2-*` | `--sf-gradient--color-2` | zweite |
| `gr3-*` | `--sf-gradient--color-3` | dritte |

Klassen `from-*`, `via-*` und `to-*` schreiben in dieselben Variablen; wählen Sie eine Aufzeichnung aus und halten Sie sie auf der Seite.

```html
<div class="gr-line-2 gr1-primary gr2-tertiary h-e0"></div>
<div class="gr-radial-3 gr1-primary gr2-warning gr3-success h-e0"></div>
```

### Welche Farben gibt es?

`transparent`, `current`, `inherit`, Oberflächen `surface-0` … `surface-2`, `on-surface`, Akzente `primary`, `secondary`, `tertiary` sowie deren Container, Statusseiten `success` und `warning`.

## Einschränkungen

- Ohne Klasse des Typs Farbe wird nichts gezeichnet.
- Die Gradientvariablen werden vererbt: Ein geschachtelter Element mit einer Klasse ohne eigene Farben übernimmt die Farben des Elternelements.
- Diese Klassen unterstützen keine Präfixe für Breakpoints oder Zustände.

## Siehe auch

- [Gradientansicht](/de/utilities/background/background-gradient-type/)
- [Gradientenpunkte](/de/utilities/background/background-gradient-stops/)
- [Hintergrundabtastung](/de/utilities/background/background-clip/)
