---
title: "Innenabstand des Scrollbereichs"
description: "Verschiebt den Punkt, an den die Bereichsansicht sich ausrichtet, hin zum Rand des Bereichs – entweder unter die festgehaltene Überschrift oder in das Feld am Rand der Leiste."
---

# Innenabstand des Scrollbereichs

Die Klassen `scroll-p*` setzen `scroll-padding` am scrollbaren Container. Dieser innere Abstand wird bei der Ausrichtung von Scrollzielen berücksichtigt, etwa beim Aufruf von `scrollIntoView`.

## Beispiel

Scrollen Sie beide Stränge seitlich. Ohne Klasse werden die Karten eng an die Kante der Stränge angebunden; mit `scroll-p-inline-start-4` auf der Strang wird ein Feld am Anfang der Zeile eingelegt.

:::example {id="utilities/overscroll/scroll-padding" label="Feld der Bindung an der Kante der Leiste"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `scroll-p-{Wert}` | `scroll-padding: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-top-{Wert}` | `scroll-padding-top: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-inline-end-{Wert}` | `scroll-padding-inline-end: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-bottom-{Wert}` | `scroll-padding-bottom: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-inline-start-{Wert}` | `scroll-padding-inline-start: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-x-{Wert}` | `scroll-padding-inline-end: var(--sf-space-{Wert}); scroll-padding-inline-start: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-y-{Wert}` | `scroll-padding-top: var(--sf-space-{Wert}); scroll-padding-bottom: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): keine Breakpoint- oder Zustandsvarianten.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; ab lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; ab lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; ab lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); ab lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); ab lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); ab lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); ab lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); ab lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); ab lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); ab lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); ab lg: var(--sf-e0)` |
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

In CSS wird der Schrägstrich im Namen mit einem Backslash maskiert: `var(--sf-space-1\/4)`.

## Anwendung

### Abstand vom Container oder vom Element

`scroll-padding` werden auf die Scrollbereichs-Elemente gesetzt und gelten für alle ihre Elemente. [Außenabstand der Scrollung](/de/utilities/overscroll/scroll-margin/) werden auf ein einzelnes Element gesetzt. Für eine Seite mit festgehalter Überschrift ist es einfacher, einen einzigen Klassennamen auf dem Wurzelelement anzuwenden:

```html
<html class="scroll-p-top-8">
```

### Seiten und Skala

| Vorlage | Seite |
| :--- | :--- |
| `scroll-p-{Wert}` | alle Seiten |
| `scroll-p-top-{Wert}`, `scroll-p-bottom-{Wert}` | von oben, von unten |
| `scroll-p-y-{Wert}` | oben und unten |
| `scroll-p-inline-start-{Wert}`, `scroll-p-inline-end-{Wert}` | am Anfang und am Ende der Zeile |
| `scroll-p-x-{Wert}` | am Anfang und am Ende der Zeile |

Die Namen werden wie übliche Abstände `p-*` konstruiert. Kurze `scroll-pt-*`, `scroll-pb-*`, `scroll-py-*`, `scroll-pl-*`, `scroll-pr-*` und `scroll-px-*` sind alte Namen der Hauptskala; sie gelten bis 2027-01-01.

Die Hauptskala – Abstandssteppen `0`, `1/4`, `1/3`, `1/2`, `1` … `8` (Tokens `--sf-space-*`, sie wachsen auf breiten Bildschirmen). Die erweiterte Skala – dimensionale Tokens `a0` … `i9` mit exakten Werten, einschließlich negativer Klassen `-scroll-p-*`; die Seiten der Zeile werden bezeichnet als `scroll-p-inline-start-*` und `scroll-p-inline-end-*`, Klassen `scroll-py-*` und `scroll-px-*` sind hier nicht vorhanden.

```html
<div class="overflow-auto snap-x snap-mandatory scroll-p-inline-start-c6">…</div>
```

## Einschränkungen

- `scroll-p-inline-start-*` und `scroll-p-inline-end-*` definieren logische Seiten (`scroll-padding-inline-start` und `-end`), nicht die linke und die rechte: bei der Schrift von rechts nach links werden sie vertauscht.
- Das Feld wirkt nur bei der Scrollung zu dem Element; es beeinflusst die Auslegung des Inhalts nicht. Für Felder innerhalb eines Blocks verwenden Sie die [inneren Abstände](/de/utilities/indents/padding/).
- Diese Klassen unterstützen weder Breakpoint- noch Zustandspräfixe.

## Siehe auch

- [Ausrichtung der Scrollleiste](/de/utilities/overscroll/scroll-margin/)
- [Typ der Scrollungsbindung](/de/utilities/overscroll/scroll-snap-type/)
