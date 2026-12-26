---
title: "Schriftstärke"
description: "Legt die Schriftstärke auf einer Skala von 100 bis 900 oder relativ zur Schriftstärke des Elternelements fest."
---

# Schriftstärke

Die Klassen legen die Schriftstärke fest. `weight-1` bis `weight-9` verwenden die Skala von 100 bis 900. `regular` und `bold` stehen für normal und fett. `lighter` und `bolder` wählen einen feineren oder kräftigeren Schnitt als beim Elternelement. So können Sie Überschriften, Hervorhebungen und Beschriftungen abstufen.

## Beispiel

### Skala

Über jedem Beispiel steht die verwendete Klasse. Der Schnitt ist sichtbar, wenn die Schrift ihn unterstützt.

:::example {id="utilities/typography/font-weight" label="weight-1 … weight-9"}
:::

### Benannte und relative Schriftstärken

`bolder` und `lighter` verändern die Schriftstärke relativ zum Elternelement.

:::example {id="utilities/typography/font-weight-relative" label="regular, bold, bolder, lighter"}
:::

### Bildschirmbreite und Mauszeiger

Ändern Sie die Breite des Vorschaufensters. Ab `md` erscheint das erste Beispiel fett. Bewegen Sie den Mauszeiger über das zweite Beispiel.

:::example {id="utilities/typography/font-weight-conditions" label="md: und hover:"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `weight-regular` | `font-weight: var(--sf-weight--regular)` | — |
| `weight-medium` | `font-weight: var(--sf-weight--medium)` | — |
| `weight-bold` | `font-weight: var(--sf-weight--bold)` | — |

Die bisherigen Klassennamen und ihre Nachfolger finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Zustandspräfix: `hover:`. Beispiel: `sm:weight-regular`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-weight--regular` | `400` |
| `--sf-weight--medium` | `500` |
| `--sf-weight--bold` | `700` |

## Verwendung

| Klasse | Schriftstärke |
| :--- | :--- |
| `weight-3` | 300, leicht – für große Zahlen und Überschriften |
| `weight-4`, `regular` | 400, normal – für Fließtext |
| `weight-5` | 500, mittel – für Beschriftungen und Schaltflächen |
| `weight-6` | 600, halbfett – für Zwischenüberschriften |
| `weight-7`, `bold` | 700, fett – für Überschriften und Hervorhebungen |

```html
<h2 class="weight-6">Zwischenüberschrift</h2>
<p>Summe: <span class="weight-7">12 400 ₽</span></p>
```

Verwenden Sie für dieselbe Funktion überall im Interface dieselbe Stufe. Schriftstärke und Schriftgröße bilden zusammen die visuelle Hierarchie.

## Einschränkungen

- Der Browser kann nur die Schriftschnitte anzeigen, die die Schrift bereitstellt. Bei fehlenden Zwischenstufen wählt er eine benachbarte Stärke.
- `hover:` ändert die Stärke und damit unter Umständen die Breite des Textes. Dadurch können sich benachbarte Elemente verschieben.

## Siehe auch

- [Typografie](/de/guide/size-and-type/typography/)
- [Schriftgröße](/de/utilities/typography/text-size/)
