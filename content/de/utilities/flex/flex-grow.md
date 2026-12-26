---
title: "Freien Platz auf Flex-Elemente verteilen"
description: "Ermöglicht oder verbietet dem Flex-Element, das freie Platz im Container zu beanspruchen."
---

# Freien Platz auf Flex-Elemente verteilen

`grow` und `grow-none` setzen `flex-grow`. Mit `grow` darf ein Flex-Element freien Platz auf der Hauptachse aufnehmen.

## Beispiel

### grow und grow-none

Unterschrift über dem Muster – dort steht die Klasse.

:::example {id="utilities/flex/flex-grow" label="grow und grow-none"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird die Breite ab der angegebenen Breite und größer definiert. Ändern Sie die Fensterbreite: ab der Breite `md` wird der mittlere Elementstreckung.

:::example {id="utilities/flex/flex-grow-responsive" label="grow-none md:grow"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `grow` | `flex-grow: 1` | — |
| `grow-none` | `flex-grow: 0` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:grow`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `grow` — das Element nimmt den freien Raum auf. Wenn `grow` auf mehreren Elementen steht, wird der Raum zwischen ihnen gleichmäßig aufgeteilt, und jedes Element behält die Breite seines Inhalts.
- `grow-none` — das Element bleibt seiner ursprünglichen Größe. Dies ist der Standardwert; die Klasse dient dazu, `grow`, die auf einer anderen Bildschirmbreite festgelegt wurde, aufzulösen.

### Feld und Knopf in einer Zeile

```html
<div class="flex gap-1">
  <input class="grow" type="search" aria-label="Suche">
  <button type="button">Suchen</button>
</div>
```

Um Elemente auf gleiche Breite zu dehnen, unabhängig vom Inhalt, verwenden Sie [`flex-1`](/de/utilities/flex/flexibility/): er definiert das Wachstum mit einem Null-Basiswert.

## Einschränkungen

- Die Klasse wirkt ausschließlich auf den direkten Nachfolger des Flex-Container.
- `grow` beschränkt nicht die Oberrandbreite: Um sicherzustellen, dass das Element nicht breiter als erforderlich wird, fügen Sie ihm `max-w-*` hinzu.

## Siehe auch

- [Flexibles Größenverhalten](/de/utilities/flex/flexibility/)
- [Kompressibilität](/de/utilities/flex/flex-shrink/)
- [Grundgröße](/de/utilities/flex/flex-basis/)
