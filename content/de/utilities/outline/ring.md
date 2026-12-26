---
title: "Auswahlring"
description: "Zeichnet ein Ring um ein Element im Schatten, ohne die Größe des Elements zu ändern, und legt die Dicke und Farbe des Rings fest."
---

# Auswahlring

Die Klassen `ring-{n}` zeichnen mit `box-shadow` einen geschlossenen Ring um das Element. Mit `ring-{Farbe}` legen Sie dessen Farbe fest.

Das Fokus-Highlight wird für diese Klassen nicht gezeichnet: Das Framework zeichnet es selbst und ist auf allen Elementen gleich (siehe [Fokus](/de/guide/size-and-type/focus/)).

## Beispiel

### Schriftstärke

Jedem Sample ist eine Klasse der Dicke zugeordnet; die Farbe bestimmt `ring-primary`.

:::example {id="utilities/outline/ring" label="ring-0 … ring-4"}
:::

### Farbe

Jedem Sample ist eine Farbklasse zugeordnet; die Dicke wird durch `ring-2` bestimmt.

:::example {id="utilities/outline/ring-color" label="Farben des Rings"}
:::

### Zustände

Ein Ring ohne Präfix markiert das ausgewählte Element; der Präfix `hover:` zeigt den Ring nur unter dem Mauszeiger an. Positionieren Sie den Mauszeiger auf die zweite Karte.

:::example {id="utilities/outline/ring-states" label="Auswahl und Hover:"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `ring-{Wert}` | `--sf-ring-color: var(--sf-{Wert})` | `transparent`, `current`, `outline` |
| `ring-outline-variant` | `--sf-ring-color: var(--sf-outline-variant)` | — |
| `ring-surface-{Wert}` | `--sf-ring-color: var(--sf-surface-{Wert})` | `page`, `area`, `veil`, `inverse` |
| `ring-{Wert}-container` | `--sf-ring-color: var(--sf-{Wert}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-{Wert}-container-strong` | `--sf-ring-color: var(--sf-{Wert}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-on-surface` | `--sf-ring-color: var(--sf-on-surface)` | — |
| `ring-on-surface-variant` | `--sf-ring-color: var(--sf-on-surface-variant)` | — |
| `ring-{Wert}` | `--sf-ring-color: var(--sf-{Wert}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{Wert}` | `--sf-ring-offset-color: var(--sf-{Wert})` | `transparent`, `current`, `outline` |
| `ring-offset-outline-variant` | `--sf-ring-offset-color: var(--sf-outline-variant)` | — |
| `ring-offset-surface-{Wert}` | `--sf-ring-offset-color: var(--sf-surface-{Wert})` | `page`, `area`, `veil`, `inverse` |
| `ring-offset-{Wert}-container` | `--sf-ring-offset-color: var(--sf-{Wert}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{Wert}-container-strong` | `--sf-ring-offset-color: var(--sf-{Wert}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-on-surface` | `--sf-ring-offset-color: var(--sf-on-surface)` | — |
| `ring-offset-on-surface-variant` | `--sf-ring-offset-color: var(--sf-on-surface-variant)` | — |
| `ring-offset-{Wert}` | `--sf-ring-offset-color: var(--sf-{Wert}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-1` | `--sf-ring-offset-width: var(--sf-line--border)` | — |
| `ring-offset-2` | `--sf-ring-offset-width: var(--sf-line--indicator)` | — |
| `ring-offset-3` | `--sf-ring-offset-width: var(--sf-a3)` | — |
| `ring-offset-4` | `--sf-ring-offset-width: var(--sf-a4)` | — |
| `ring-offset-0` | `--sf-ring-offset-width: var(--sf-0)` | — |
| `ring-1` | `--sf-ring-width: var(--sf-line--border); --sf-ring-shadow:
        var(--sf-ring-inset, ) 0 0 0 calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px)) color-mix( in srgb, transparent, var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus))) calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%) ), 0 0 0 var(--sf-ring-offset-width, 0px) var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |
| `ring-2` | `--sf-ring-width: var(--sf-line--indicator); --sf-ring-shadow:
        var(--sf-ring-inset, ) 0 0 0 calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px)) color-mix( in srgb, transparent, var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus))) calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%) ), 0 0 0 var(--sf-ring-offset-width, 0px) var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |
| `ring-0` | `--sf-ring-width: var(--sf-0); --sf-ring-shadow:
        var(--sf-ring-inset, ) 0 0 0 calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px)) color-mix( in srgb, transparent, var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus))) calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%) ), 0 0 0 var(--sf-ring-offset-width, 0px) var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Zustandspräfixe `focus-visible:`, `focus:` und `hover:`. Breakpoint-Präfixe stehen nicht zur Verfügung. Beispiel: `focus-visible:ring-transparent`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-surface-veil` | `light-dark(var(--sf-black--alfa-8), var(--sf-white--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |
| `--sf-ring-inset` | vom Theme festgelegt |
| `--sf-focus--color` | `var(--sf-focus)` |
| `--sf-focus` | `light-dark(var(--sf-primary-50), var(--sf-primary-90))` |
| `--sf-ring--alpha` | vom Theme festgelegt |
| `--sf-ring--alfa` | vom Theme festgelegt |
| `--sf-place-shadow` | vom Theme festgelegt |

## Anwendung

### Wie man ein Ring zusammenbaut

| Aufgabe | Klassen |
| :--- | :--- |
| Schriftstärke | `ring-1` … `ring-4` — von 1 bis 4px; `ring-0` entfernt das Randkringel |
| Farbe | `ring-primary`, `ring-error`, `ring-outline` und andere Rollen |
| Schlauch innerhalb des Elements | [`ring-inset`](/de/utilities/outline/ring-inset/) |
| Transparenz | [`ring-opacity-*`](/de/utilities/outline/ring-opacity/) |

Setzen Sie Dicke und Farbe gemeinsam: Ohne Klasse der Farbe wird das Ring nicht gezeichnet.

```html
<div class="ring-2 ring-primary radius-surface">Ausgewählter Tarif</div>
```

### Wann erscheint das Ring?

| Präfix | Wenn der Alarm auslöst |
| :--- | :--- |
| `hover:` | beim Hinzufügen des Mauszeigers |
| `focus-visible:`, `focus:` | beim Fokus; der Framework zeichnet selbst, stellen Sie das Ring nicht darüber hinaus dar |

### Scheibe und Schatten

Ein Ring ist `box-shadow`. Die Klasse des Rings und die Klasse der [Schatten eines Elements](/de/utilities/shadows/element-shadow/) auf einem Element überschneiden sich: Es bleibt das, was später im CSS festgelegt ist. Für eine Karte mit Schatten und einem Auswahlring umschließen Sie die Karte oder färben den Rand mit [`outline-*`](/de/utilities/outline/outline-color/).

## Einschränkungen

- Ohne Farbklasse wird das Ring zeichnen nicht: die Farbvariable des Rings im Kernel ist leer und der Reserve-Farbe des Textes wird nicht zugewiesen.
- Klassen `ring-offset-{n}` im Ausgabe haben keinen Abstand: Das Ring wird um die Abstandsbreite dicker, und der Farbton `ring-offset-{Farbe}` liegt unter dem Ring und ist nicht sichtbar. `ring-offset-0` entfernt den Ring vollständig. Für einen Ring mit Abstand verwenden Sie den Kontur mit [`outline-offset-*`](/de/utilities/outline/outline-offset/).
- Das Familien-Element verfügt über keinen Präfix für die Bildschirmbreite.

## Siehe auch

- [Inneres Ring ](/de/utilities/outline/ring-inset/)
- [Transparenz des Rings ](/de/utilities/outline/ring-opacity/)
- [Farbe der äußeren Grenze](/de/utilities/outline/outline-color/)
- [Fokus](/de/guide/size-and-type/focus/)
