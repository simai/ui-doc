---
title: "Streifen"
description: "Füllt den Hintergrund des Elements mit dünnen Linien: senkrecht, waagerecht, in Gitter oder diagonal."
---

# Streifen

Mit `stripe-1` bis `stripe-4` wählen Sie ein Streifenmuster. Die [Streifenfarbe](/de/utilities/stripes/stripes-color/) und die [Streifengröße](/de/utilities/stripes/stripes-size/) lassen sich getrennt festlegen.

## Beispiel

### Muster

Jedem Sample ist eine Musterklasse zugeordnet; der Schritt bestimmt `stripe-size-4`, der Farbe ist standardmäßig festgelegt.

:::example {id="utilities/stripes/stripes" label="stripe-1 … stripe-4"}
:::

### Bildschirmbreite

Mit dem Präfix der Klassebreite gilt ab der angegebenen Breite und breiter. Ändern Sie die Fensterbreite: vertikale Striche ab der Breite `md` – Gitter, ab der Breite `xl` – diagonal.

:::example {id="utilities/stripes/stripes-responsive" label="Muster je nach Bildschirmbreite"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `stripe-1` | `background-image: repeating-linear-gradient(90deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |
| `stripe-2` | `background-image: repeating-linear-gradient(0deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:stripe-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-stripe--color` | `var(--sf-surface-state-select)` |
| `--sf-px` | `1px` |
| `--sf-stripe--size` | `var(--sf-space-1\/2)` |

## Anwendung

| Klasse | Linien |
| :--- | :--- |
| `stripe-1` | senkrecht |
| `stripe-2` | horizontale |
| `stripe-3` | Gitter aus vertikalen und horizontalen Linien |
| `stripe-4` | Diagonale unter 135° |

Setzen Sie die Musterklasse gemeinsam mit der Schrittklasse: Ohne sie verschmelzen die Linien zu einer kontinuierlichen Füllung.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0 radius-surface">
  Stelle für den Zeitplan
</div>
```

Ohne Farbklasse nehmen die Linien die Farbe `surface-inverse`: dunkel in hellen Themen und hell in dunklen Themen.

## Einschränkungen

- Der Standardabstand beträgt die Linienstärke (1px), weshalb das Element ohne die Klasse `stripe-size-*` mit einem einheitlichen Farbton ausgefüllt wird.
- Die Klasse definiert `background-image` und ersetzt den Hintergrundbild oder den Gradienten des entsprechenden Elements; der Hintergrundfarbe bleibt zwischen den Linien sichtbar.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Farbe der Striche ](/de/utilities/stripes/stripes-color/)
- [Breite der Spur ](/de/utilities/stripes/stripes-size/)
- [Muster Hintergrund](/de/utilities/background/background-pattern/)
