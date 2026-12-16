---
title: "Einzelnes Element auf der Querachse ausrichten"
description: "Aligniert einen Element eines Flex- odas Grid-Containers entlang der Querachse anders als die anderen."
---

# Einzelnes Element auf der Querachse ausrichten

Mit `self-cross-*` setzen Sie `align-self` für ein einzelnes Element. So kann dessen Ausrichtung auf der Querachse von der Vorgabe des Containers ([`items-cross-*`](/de/utilities/grid-and-flexbox-utilities/align-items/)) abweichen.

## Beispiel

### Werte

Container mit `items-cross-stretch`: Die äußeren Elemente werden auf die gesamte Höhe gestreckt, das mittlere Element wird durch seine Klasse ausgerichtet.

:::example {id="utilities/grid-and-flexbox-utilities/align-self" label="self-cross-auto … self-cross-baseline"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `self-cross-auto` | `align-self: auto` | — |
| `self-cross-start` | `align-self: start` | — |
| `self-cross-end` | `align-self: end` | — |
| `self-cross-center` | `align-self: center` | — |
| `self-cross-stretch` | `align-self: stretch` | — |
| `self-cross-baseline` | `align-self: baseline` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:self-cross-auto`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `self-cross-auto` — Element gehört der Klasse des Containern; Standardwert. Die Klasse dient dazu, `self-cross-*` auf einer anderen Bildschirmbreite zu deaktivieren.
- `self-cross-start`, `self-cross-center`, `self-cross-end` — Element der Höhe am Anfang, im Zentrum oder am Ende.
- `self-cross-stretch` — Element, das die gesamte Höhe der Zeile einnimmt.
- `self-cross-baseline` — Text der Elemente auf der Basislinie der Nachbarn, ausgerichtet entsprechend.

### Knopf, der nicht dehnt

```html
<div class="flex gap-2">
  <p>Langer Text zur Beschreibung in mehreren Zeilen.</p>
  <button class="self-cross-start" type="button">Weitere Informationen</button>
</div>
```

## Einschränkungen

- Die Klasse wirkt auf den direkten Nachfolger eines flexiblen Containern oder einer Gitterlayout.
- Bei [`flex-col`](/de/utilities/flex/flex-direction/) verläuft die Querachse horizontal. Die Klasse richtet das Element daher in der Breite aus.

## Siehe auch

- [Ausrichtung jedes Elements in den Zellen an der Querachse ](/de/utilities/grid-and-flexbox-utilities/align-items/)
- [Ausrichten eines einzelnen Elements in einer Zelle an der Hauptachse ](/de/utilities/grid-and-flexbox-utilities/justify-self/)
- [Einzelnes Element einfügen](/de/utilities/grid-and-flexbox-utilities/place-self/)
