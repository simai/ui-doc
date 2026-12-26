---
title: "Anzeigereihenfolge"
description: "Ändert die Anzeigereihenfolge eines Elements in einem Flex- odas Grid-Container ohne die Layoutreihenfolge zu ändern."
---

# Anzeigereihenfolge

Die Klassen `order-*` setzen `order`. Damit ändern Sie die sichtbare Reihenfolge von Flex- oder Grid-Elementen. Ihre Position im HTML bleibt erhalten.

## Beispiel

### Verfahrensablauf

Die Elemente sind in der Reihenfolge der Markierung nummeriert; neben der Nummer steht die Klasse. Ein Element ohne Klasse hat die Reihenfolge `0`.

:::example {id="utilities/grid-and-flexbox-utilities/order" label="order-1 … order-last und order-none"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wirkt die Breite ab der angegebenen Breite und größer. Ändern Sie die Fensterbreite: auf einem engen Bildschirm steht Element 1 an letzter Stelle, ab der Breite `md` an erster Stelle.

:::example {id="utilities/grid-and-flexbox-utilities/order-responsive" label="order-last md:order-first"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `order-1` | `order: 1` | — |
| `order-2` | `order: 2` | — |
| `order-3` | `order: 3` | — |
| `order-4` | `order: 4` | — |
| `order-5` | `order: 5` | — |
| `order-6` | `order: 6` | — |
| `order-7` | `order: 7` | — |
| `order-8` | `order: 8` | — |
| `order-9` | `order: 9` | — |
| `order-10` | `order: 10` | — |
| `order-11` | `order: 11` | — |
| `order-12` | `order: 12` | — |
| `order-first` | `order: -9999` | — |
| `order-last` | `order: 9999` | — |
| `order-none` | `order: 0` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:order-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `order-1` … `order-12` — Position unter den Nachbarn; Elemente mit dem gleichen Wert folgen in der Reihenfolge der Markierung.
- `order-first` — zuerst, `order-last` — zuletzt.
- `order-none` — Standardordnung (`0`); die Klasse dient dazu, `order-*` auf einer anderen Bildschirmbreite zu deaktivieren.

### Bild unter dem Text auf dem Smartphone

```html
<div class="flex flex-col md:flex-row gap-2">
  <img class="order-last md:order-first" src="photo.jpg" alt="Foto">
  <p>Der Text, der zuerst auf dem Telefon angezeigt wird</p>
</div>
```

## Einschränkungen

- Klassen ändern nur das Erscheinungsbild. Der Fokus der Tastatur und der Bildschirmleser folgt der Layoutreihenfolge, daher müssen Links und Formularfelder in der Layoutreihenfolge angepasst werden.
- Die Klasse wirkt ausschließlich auf direkte Kinder eines Flex-Containers oder einer Gitterlayout.

## Siehe auch

- [Anordnungsrichtung](/de/utilities/flex/flex-direction/)
- [Automatisches Netzgenerierung](/de/utilities/grid/grid-auto-flow/)
