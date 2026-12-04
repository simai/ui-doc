---
title: "Mindestbreite"
description: "Verhindert, dass ein Element bereits seinen Eltern oder seinem Inhalt als Parent zugewiesen ist, und entfernt den automatischen Minimalwert in einer Flex-Layout-Struktur."
---

# Mindestbreite

Klassen der minimalen Breite bestimmen die Eigenschaft `min-width`: Der Element kann breiter sein, aber nicht schmaler als den festgelegten Wert. Meistens wird `min-w-0` benötigt: Er ermöglicht es, dass ein Flex-Element zusammenzieht, sodass ein langer Text durch ein Ellipsis abgeschnitten wird.

## Beispiel

### Kürzung des Textes in der Flex-Reihe

Der Flex-Element wird standardmäßig nicht bereits sein Inhalt: Der lange Dateiname wird nicht gekürzt und schiebt die Markierung außerhalb der Grenzen. Mit `min-w-0` wird das Element komprimiert, und der Text wird durch ein Ellipsis gekürzt.

:::example {id="utilities/sizes/min-width" label="min-w-0 in einer Flex-Zeile"}
:::

### Breite des Inhalts und des Elternelements

Punktuierte Rahmen – Eltern. Alle Sample haben die Breite `w-0`, und mindestens bestimmen ihre Breite: `min-w-min` – nach dem längsten Wort, `min-w-max` – nach der gesamten Zeile, selbst wenn sie breiter als der Elter ist, `min-w-fit` – nach der Zeile, aber nicht breiter als der Elter, `min-w-full` – nach der Breite des Eltern.

:::example {id="utilities/sizes/min-width-content" label="min-w-min, min-w-max, min-w-fit und min-w-full"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `min-w-min` | `min-width: -webkit-min-content; min-width: -moz-min-content; min-width: min-content` | — |
| `min-w-max` | `min-width: -webkit-max-content; min-width: -moz-max-content; min-width: max-content` | — |
| `min-w-fit` | `min-width: -webkit-fit-content; min-width: -moz-fit-content; min-width: fit-content` | — |
| `min-w-full` | `min-width: 100%` | — |
| `min-w-0` | `min-width: 0` | — |
| `min-w-measure-20` | `min-width: var(--sf-measure-20)` | — |
| `min-w-measure-28` | `min-width: var(--sf-measure-28)` | — |
| `min-w-measure-36` | `min-width: var(--sf-measure-36)` | — |
| `min-w-measure-44` | `min-width: var(--sf-measure-44)` | — |
| `min-w-measure-52` | `min-width: var(--sf-measure-52)` | — |
| `min-w-measure-64` | `min-width: var(--sf-measure-64)` | — |
| `min-w-measure-80` | `min-width: var(--sf-measure-80)` | — |
| `min-w-measure-96` | `min-width: var(--sf-measure-96)` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:min-w-min`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |

## Anwendung

### Den passenden Wert wählen

- Flex- odas Grid-Element mit Text, der gekürzt oder umgebrochen werden soll – `min-w-0`.
- Eine Schaltfläche oder Markierung, deren Text nicht umgebrochen werden soll, ist `min-w-max`.
- Der Element ist nicht bereits ein Elternteil, beispielsweise eine Tabelle in einer scrollbaren Hülle – `min-w-full`.

```html
<div class="flex items-center gap-2">
  <img class="w-c0 h-c0" src="file.svg" alt="">
  <div class="flex-1 min-w-0">
    <p class="truncate">Sehr langes Dateiname.pdf</p>
  </div>
  <span>PDF</span>
</div>

<div class="overflow-x-auto">
  <table class="min-w-full">…</table>
</div>
```

### Mindestbreite des Bildschirms

Ein Präfix der Klassebreite gilt ab der angegebenen Breite und größer.

```html
<div class="min-w-0 md:min-w-max">…</div>
```

## Einschränkungen

- Die Skalenschritte des Familienstücks sind nicht definiert: Die genaue Breite wird durch die Klassen [Breite](/de/utilities/sizes/width/) festgelegt.
- Die minimale Breite ist stärker als die Breite und die maximale Breite.
- `min-w-max` und `min-w-full` können ein Element aus dem Elternknoten hervorbringen; auf engen Bildschirmen ergibt dies eine horizontale Scrolle.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Breite](/de/utilities/sizes/width/)
- [Maximale Breite](/de/utilities/sizes/max-width/)
- [Minimale Höhe](/de/utilities/sizes/min-height/)
- [Text abschneiden](/de/utilities/typography/text-overflow/)
- [Flexibles Größenverhalten](/de/utilities/flex/flexibility/)
