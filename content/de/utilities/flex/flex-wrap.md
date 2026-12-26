---
title: "Umbruch von Flex-Elementen"
description: "Ermöglicht es flex-Elementen, auf eine neue Zeile zu wechseln, wenn sie nicht im Container Platz finden."
---

# Umbruch von Flex-Elementen

`flex-wrap`, `flex-wrap-reverse` und `flex-nowrap` setzen die CSS-Eigenschaft `flex-wrap`. Sie bestimmen, ob alle Elemente in einer Zeile bleiben oder auf weitere Zeilen umbrechen. `flex-wrap` eignet sich für Beschriftungen, Schaltflächen oder Karten, deren Anzahl variieren kann.

## Beispiel

### Verschieben und eine Zeile

Sieben Elemente mit der gleichen Breite in einem engen Container. Die Bezeichnung über dem Beispiel – Klasse des Containers. Ohne Wordwrap übergehen die Elemente den Container, und dieser kann gestaucht werden.

:::example {id="utilities/flex/flex-wrap" label="flex-nowrap, flex-wrap, flex-wrap-reverse"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird ab der angegebenen Breite und breiter ausgeführt. Ändern Sie die Fensterbreite: Auf einem engen Bildschirm werden die Elemente verschoben, ab der Breite `md` werden sie in einer Zeile angezeigt.

:::example {id="utilities/flex/flex-wrap-responsive" label="flex-wrap md:flex-nowrap"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `flex-wrap` | `flex-wrap: wrap` | — |
| `flex-wrap-reverse` | `flex-wrap: wrap-reverse` | — |
| `flex-nowrap` | `flex-wrap: nowrap` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:flex-wrap`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `flex-nowrap` — eine Zeile; Standardwert für einen Flex-Container. Elemente werden komprimiert, und wenn dies nicht möglich ist, ragen sie außerhalb des Containers hervor.
- `flex-wrap` — neue Zeilen folgen unten.
- `flex-wrap-reverse` — neue Zeilen gehen über die erste hinaus.

### Merkmalssatz

```html
<ul class="flex flex-wrap gap-1">
  <li>Design</li>
  <li>Entwicklung</li>
  <li>Dokumentation</li>
</ul>
```

Die Abstände zwischen den Elementen und den Zeilen bestimmen die Klassen [`gap-*`](/de/utilities/grid-and-flexbox-utilities/gap/), die Ausrichtung der Zeilen innerhalb des Containers — [`content-cross-*`](/de/utilities/grid-and-flexbox-utilities/align-content/).

## Einschränkungen

- Ein Umbruch ist erforderlich, damit Zeilenausrichtungsklassen `content-cross-*` funktionieren: Ein Container ohne Umbruch hat eine Zeile, und man kann diese nicht ausrichten.
- `flex-wrap-reverse` ändert nur den Anzeigeinhalt; der Fokus der Tastatur und der Bildschirmhilfe erfolgt nach der Layoutreihenfolge.

## Siehe auch

- [Anordnungsrichtung](/de/utilities/flex/flex-direction/)
- [Grundgröße](/de/utilities/flex/flex-basis/)
- [Intervalle zwischen den Elementen](/de/utilities/grid-and-flexbox-utilities/gap/)
