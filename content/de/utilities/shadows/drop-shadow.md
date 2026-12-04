---
title: "Schlagschatten"
description: "Würde die Schatten eines Elements entlang des Konturs der sichtbaren Teilfläche erzeugen – nach der Form des Symbols, der transparenten Bildschicht oder des Textes."
---

# Schlagschatten

Die Klassen `drop-shadow-{Ort}` verwenden den CSS-Filter `drop-shadow()`. Der Schatten folgt den sichtbaren Konturen, etwa den deckenden Bereichen eines transparenten Bilds. Für einen rechteckigen Elementrahmen verwenden Sie den [Elementschatten](/de/utilities/shadows/element-shadow/).

## Beispiel

### Vier Orte

Jedem Sample ist eine Schattenklasse zugeordnet.

:::example {id="utilities/shadows/drop-shadow" label="drop-shadow-flat … drop-shadow-modal"}
:::

### Fallende Schatten und Elementschatten

`shadow-overlay` zeichnet den Schatten eines Rechtecks, `drop-shadow-overlay` — den Schatten einer Form.

:::example {id="utilities/shadows/drop-shadow-compare" label="shadow-overlay und drop-shadow-overlay"}
:::

### Ausrichtung

Mit dem Präfix `hover:` ändert sich die Schatten beim Hinzufügen des Mauszeigers. Positionieren Sie den Mauszeiger auf den Stern.

:::example {id="utilities/shadows/drop-shadow-hover" label="hover:drop-shadow-overlay"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `drop-shadow-flat` | `box-shadow: none; filter: none` | — |
| `drop-shadow-raised` | `box-shadow: none; filter: drop-shadow(0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-overlay` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-modal` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color))` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite — nein; Zustände — `hover:`. Beispielsweise: `hover:drop-shadow-flat`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## Anwendung

Die Positionen sind identisch mit denen von [der Schatten des Elements](/de/utilities/shadows/element-shadow/): `drop-shadow-flat` entfernt den Schatten, `drop-shadow-raised`, `drop-shadow-overlay` und `drop-shadow-modal` zeichnen den Schatten des aufgeklappten, pop-up-Elements und des Fensters. Jeder Schattenschicht ist ein separater `drop-shadow()` aus zwei Farben der Thematik, `--sf-shadow-key-color` und `--sf-shadow-ambient-color`.

```html
<img class="drop-shadow-raised" src="/images/product.png" alt="Kopfhörer">
<svg class="drop-shadow-overlay color-primary" aria-hidden="true">…</svg>
```

## Einschränkungen

- Klasse entfernt von dem Element `box-shadow`: die fallende Schatten und der Schatten des Elements auf einem Element sind nicht kompatibel.
- Der Filter legt die Eigenschaft `filter` fest und überschreibt andere Filter derselben Elementgruppe.
- Das Familien-Element verfügt über keinen Präfix für die Bildschirmbreite.

## Siehe auch

- [Schein des Elements](/de/utilities/shadows/element-shadow/)
- [Oberfläche und Schatten](/de/guide/colour/elevation/)
