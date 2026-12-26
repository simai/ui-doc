---
title: "Flex-Elemente verkleinern"
description: "Ermöglicht oder verbietet dem Flex-Element, sich zu komprimieren, wenn im Container nicht genügend Platz vorhanden ist."
---

# Flex-Elemente verkleinern

`shrink` und `shrink-none` setzen `flex-shrink`. Mit `shrink-none` behält ein Flex-Element seine Größe auch dann, wenn der verfügbare Platz knapp wird.

## Beispiel

### shrink und shrink-none

Drei Elemente mit der Breite `w-f0` sind zusammen breiter als der Container. Ab `shrink` werden sie gleichmäßig komprimiert; das Element mit `shrink-none` behält seine Breite, und nur die Nachbarn werden komprimiert.

:::example {id="utilities/flex/flex-shrink" label="shrink und shrink-none"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `shrink` | `flex-shrink: 1` | — |
| `shrink-none` | `flex-shrink: 0` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:shrink`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `shrink` — das Element kann zusammengepresst werden. Dieser Wert ist standardmäßig für Flex-Elemente aktiv; die Klasse ist erforderlich, um die Zusammenpreßung bei einer anderen Bildschirmbreite zu deaktivieren.
- `shrink-none` — das Element wird nicht kleiner als seine Basisgröße.

### Ikonen neben langem Text

```html
<div class="flex gap-1 items-cross-center">
  <img class="shrink-none w-d0 h-d0" src="avatar.png" alt="">
  <span class="min-w-0">Langes Benutzername, der übernommen wird</span>
</div>
```

## Einschränkungen

- Der Flex-Element komprimiert standardmäßig nicht sein eigenes längstes Wort oder Bild. Um es als Inhalt verwenden zu können, fügen Sie `min-w-0` (und in `flex-col` – `min-h-0`) hinzu.
- Die Klasse wirkt ausschließlich auf den direkten Nachfolger des Flex-Container.

## Siehe auch

- [Dehngeschwindigkeit der Bauteile ](/de/utilities/flex/flex-grow/)
- [Flexibles Größenverhalten](/de/utilities/flex/flexibility/)
- [Grundgröße](/de/utilities/flex/flex-basis/)
