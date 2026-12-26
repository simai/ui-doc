---
title: "Einzelnes Element auf beiden Achsen ausrichten"
description: "Ein Klass schaltet einen Netzpunkt in seiner Zelle sofort horizontal und vertikal aus."
---

# Einzelnes Element auf beiden Achsen ausrichten

Die Klassen `self-*` setzen `place-self`, die Kurzschreibweise für `align-self` und `justify-self`. Sie ändern die Ausrichtung eines einzelnen Grid-Elements auf beiden Achsen, unabhängig von der Vorgabe des Containers ([`items-*`](/de/utilities/grid-and-flexbox-utilities/place-items/)).

## Beispiel

### Werte

Gitter aus einer Zelle der angegebenen Höhe. Beschriftung über dem Muster – Klasse des Elements.

:::example {id="utilities/grid-and-flexbox-utilities/place-self" label="self-auto … self-stretch"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `self-auto` | `align-self: auto; justify-self: auto; place-self: auto` | — |
| `self-start` | `align-self: start; justify-self: start; place-self: start` | — |
| `self-end` | `align-self: end; justify-self: end; place-self: end` | — |
| `self-center` | `align-self: center; justify-self: center; place-self: center` | — |
| `self-stretch` | `align-self: stretch; justify-self: stretch; place-self: stretch` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:self-auto`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `self-auto` — Element gehört der Klasse des Containern; Standardwert. Die Klasse dient dazu, `self-*` auf einer anderen Bildschirmbreite zu deaktivieren.
- `self-start`, `self-center`, `self-end` — Element seines Größen in Anfang, Mitte oder Ende der Zelle entlang beider Achsen.
- `self-stretch` — Element, das die ganze Zelle ausfüllt.

### Marke in der Ecke der Karte

```html
<div class="grid">
  <img class="row-start-1 col-start-1" src="photo.jpg" alt="Foto">
  <span class="row-start-1 col-start-1 self-start">Neu</span>
</div>
```

## Einschränkungen

- Im flexiblen Container wirkt nur ein Teil `align-self`: die Klasse aligniert das Element entlang der Querrichtung, wie [`self-cross-*`](/de/utilities/grid-and-flexbox-utilities/align-self/).
- Die Klasse wird auf das Element, und nicht auf den Container, angelegt.

## Siehe auch

- [Anordnung von Elementen entlang beider Achsen](/de/utilities/grid-and-flexbox-utilities/place-items/)
- [Ausrichten eines einzelnen Elements an der Querachse](/de/utilities/grid-and-flexbox-utilities/align-self/)
- [Ausrichten eines einzelnen Elements in einer Zelle an der Hauptachse ](/de/utilities/grid-and-flexbox-utilities/justify-self/)
