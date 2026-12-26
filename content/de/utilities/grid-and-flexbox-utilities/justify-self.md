---
title: "Einzelnes Element in seiner Zelle auf der Hauptachse ausrichten"
description: "Aligniert ein Grid-Element horizontal innerhalb seiner Zelle."
---

# Einzelnes Element in seiner Zelle auf der Hauptachse ausrichten

Die Klassen `self-main-*` setzen `justify-self`. Damit richten Sie ein einzelnes Grid-Element innerhalb seiner Zelle auf der Inline-Achse aus und überschreiben die Vorgabe des Containers ([`items-main-*`](/de/utilities/grid-and-flexbox-utilities/justify-items/)).

## Beispiel

### Werte

Gitter mit einer Spalte, Element mit Breite entsprechend dem Text. Beschriftung über dem Beispiel – Klasse des Elements.

:::example {id="utilities/grid-and-flexbox-utilities/justify-self" label="self-main-auto … self-main-stretch"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `self-main-auto` | `justify-self: auto` | — |
| `self-main-start` | `justify-self: start` | — |
| `self-main-end` | `justify-self: end` | — |
| `self-main-center` | `justify-self: center` | — |
| `self-main-stretch` | `justify-self: stretch` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:self-main-auto`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `self-main-auto` — Element gehört der Klasse des Containern; Standardwert. Die Klasse dient dazu, `self-main-*` auf einer anderen Bildschirmbreite zu deaktivieren.
- `self-main-start`, `self-main-center`, `self-main-end` — Element der eigenen Breite am Anfang, in der Mitte oder am Ende der Zelle.
- `self-main-stretch` — Element, das die volle Breite der Zelle einnimmt.

### Knopf am Ende der Form

```html
<form class="grid gap-2">
  <label>Name <input type="text"></label>
  <button class="self-main-end" type="submit">Senden</button>
</form>
```

## Einschränkungen

- Die Klasse funktioniert nur in einer Gitterstruktur. Im Flex-Container wirkt `justify-self` nicht; um einen Flex-Element an das Ende der Zeile zu verschieben, kann ein Abstand `m-inline-start-auto` verwendet werden.
- Die Zellenbegrenzung erfolgt in Richtung des Schreibens: bei `dir="rtl"` `self-main-start` wird sie rechtsbündig angeordnet.

## Siehe auch

- [Ausrichtung jedes Elements an der Hauptachse innerhalb der Zelle](/de/utilities/grid-and-flexbox-utilities/justify-items/)
- [Ausrichten eines einzelnen Elements an der Querachse](/de/utilities/grid-and-flexbox-utilities/align-self/)
- [Einzelnes Element einfügen](/de/utilities/grid-and-flexbox-utilities/place-self/)
