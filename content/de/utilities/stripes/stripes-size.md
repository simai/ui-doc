---
title: "Streifengröße"
description: "Gibt den Abstand zwischen den Linien des gestreiften Hintergrunds an – zwischen 2 und 5 Pixeln."
---

# Streifengröße

Die Klassen `stripe-size-{n}` ändern die Größe des [Streifenmusters](/de/utilities/stripes/stripes/).

## Beispiel

### Skala

Jedem Sample ist eine Schritt-Klasse zugeordnet; Muster und Farbe bestimmen `stripe-1 stripe-primary`.

:::example {id="utilities/stripes/stripes-size" label="stripe-size-1 … stripe-size-4"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird die Breite ab der angegebenen Breite und größer definiert. Ändern Sie die Fensterbreite: ab der Breite `md` wird das Gitterschrittgröße größer.

:::example {id="utilities/stripes/stripes-size-responsive" label="Streifenabstand je nach Bildschirmbreite"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `stripe-size-1` | `--sf-stripe--size: var(--sf-space-1/4)` | — |
| `stripe-size-2` | `--sf-stripe--size: var(--sf-space-1/3)` | — |
| `stripe-size-3` | `--sf-stripe--size: var(--sf-space-1/2)` | — |
| `stripe-size-4` | `--sf-stripe--size: var(--sf-space-1)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:stripe-size-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-space-1/4` | `0.25rem; ab lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; ab lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; ab lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); ab lg: var(--sf-b6)` |

In CSS wird der Schrägstrich im Namen mit einem Backslash maskiert: `var(--sf-space-1\/4)`.

## Anwendung

| Klasse | Schritt bei `1rem = 16px` |
| :--- | :--- |
| `stripe-size-1` | 2px |
| `stripe-size-2` | 3px |
| `stripe-size-3` | 4px |
| `stripe-size-4` | 5px |

Der Schritt ist auf `rem` festgelegt und wächst mit dem Kegel. Die Klasse ändert die Variable `--sf-stripe--size`.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0"></div>
```

## Einschränkungen

- Ohne Klasse beträgt der Schritt die Dicke der Linie (1px), und die Striche verschmelzen zu einer einheitlichen Ausfüllung.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Bänder](/de/utilities/stripes/stripes/)
- [Farbe der Striche ](/de/utilities/stripes/stripes-color/)
