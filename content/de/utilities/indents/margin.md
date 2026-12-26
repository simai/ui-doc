---
title: "Außenabstand"
description: "Legt den Abstand um einen Element: von allen Seiten, von einer Seite oder einer Achse, negativ und automatisch."
---

# Außenabstand

Die Klassen `m-*` setzen `margin`, den Außenabstand eines Elements. Er schafft Platz zu benachbarten Elementen oder zum Rand des Containers. Mit `auto` können Sie ein Element an eine Seite schieben, mit einem negativen Wert den Abstand verringern.

## Beispiel

### Abstandsskala

Der dunkle Block befindet sich innerhalb der gestrichenen Rahmen; die helle Striche zwischen ihnen ist der äußere Abstand. Die Beschriftung über dem Beispiel ist die Klasse auf dem dunklen Block.

:::example {id="utilities/indents/margin" label="m-0 … m-4"}
:::

### eine Seite oder Achse

`m-top-*` und `m-bottom-*` bestimmen den Abstand oben und unten, `m-inline-start-*` und `m-inline-end-*` – am Anfang und am Ende der Zeile, `m-inline-*` und `m-block-*` – direkt auf beiden Seiten der Zeilen- oder Blockachse.

:::example {id="utilities/indents/margin-sides" label="Seiten und Achsen"}
:::

### Anfang und Ende der Zeile

Die Seiten `inline-start` und `inline-end` folgen der Richtung des Textes: bei `dir="rtl"` beginnt die Zeile rechts und der Abstand wechselt dorthin ebenfalls.

:::example {id="utilities/indents/margin-direction" label="m-inline-start bei LTR und RTL"}
:::

### Negativer Abstand

Eine Klasse mit Minus vorne zieht den Element nach außen: entweder zu einem benachbarten Block oder über den Rand des Elternblocks.

:::example {id="utilities/indents/margin-negative" label="-m-top-3 und -m-inline-start-3"}
:::

### Automatischer Abstand

`auto` nimmt alle freie Platzfläche an seiner Seite: es zentriert einen Block mit definiertem Breitenwert oder drückt den Flex-Container an die ferne Kante.

:::example {id="utilities/indents/margin-auto" label="m-inline-auto, m-inline-start-auto, m-top-auto"}
:::

### Feste Skala

Klassen des Typs `m-a4`, `m-c4` ziehen ihre Größe aus der Skala `--sf-a0` … `--sf-i9` und ändern sich nicht mit der Bildschirmbreite.

:::example {id="utilities/indents/margin-ext" label="m-a4 … m-d0"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird die Breite ab der angegebenen Breite und größer definiert. Ändern Sie die Fensterbreite: ab der Breite `md` wächst der Rand um den Block.

:::example {id="utilities/indents/margin-responsive" label="m-1 md:m-5"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `m-{Wert}` | `margin: var(--sf-space-{Wert})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-top-{Wert}` | `margin-top: var(--sf-space-{Wert})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-end-{Wert}` | `margin-inline-end: var(--sf-space-{Wert})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-bottom-{Wert}` | `margin-bottom: var(--sf-space-{Wert})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-start-{Wert}` | `margin-inline-start: var(--sf-space-{Wert})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-{Wert}` | `margin-left: var(--sf-space-{Wert}); margin-right: var(--sf-space-{Wert}); margin-inline: var(--sf-space-{Wert})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-block-{Wert}` | `margin-top: var(--sf-space-{Wert}); margin-bottom: var(--sf-space-{Wert}); margin-block: var(--sf-space-{Wert})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-0` | `margin: calc(0rem - var(--sf-space-0))` | — |
| `-m-top-0` | `margin-top: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-end-0` | `margin-inline-end: calc(0rem - var(--sf-space-0))` | — |
| `-m-bottom-0` | `margin-bottom: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-start-0` | `margin-inline-start: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-0` | `margin-left: calc(0rem - var(--sf-space-0)); margin-right: calc(0rem - var(--sf-space-0)); margin-inline: calc(0rem - var(--sf-space-0))` | — |
| `-m-block-0` | `margin-top: calc(0rem - var(--sf-space-0)); margin-bottom: calc(0rem - var(--sf-space-0)); margin-block: calc(0rem - var(--sf-space-0))` | — |
| `-m-{Wert}` | `margin: calc(0rem - var(--sf-space-{Wert}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-top-{Wert}` | `margin-top: calc(0rem - var(--sf-space-{Wert}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-end-{Wert}` | `margin-inline-end: calc(0rem - var(--sf-space-{Wert}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-bottom-{Wert}` | `margin-bottom: calc(0rem - var(--sf-space-{Wert}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-start-{Wert}` | `margin-inline-start: calc(0rem - var(--sf-space-{Wert}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-{Wert}` | `margin-left: calc(0rem - var(--sf-space-{Wert})); margin-right: calc(0rem - var(--sf-space-{Wert})); margin-inline: calc(0rem - var(--sf-space-{Wert}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-block-{Wert}` | `margin-top: calc(0rem - var(--sf-space-{Wert})); margin-bottom: calc(0rem - var(--sf-space-{Wert})); margin-block: calc(0rem - var(--sf-space-{Wert}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:m-auto`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-space-auto` | `auto` |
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

### Welche Skala wählen?

Die Hauptskala `m-0` … `m-8` liest die Tokens `--sf-space-*`. Sie ist mit `p-*`, `gap-*` und `space-*` abgestimmt und wächst von der Breite `lg`, weshalb der Interface auf breiten Bildschirmen mehr Platz erhält, ohne Präfixe. Auf schmalen Bildschirmen stimmen die Skalenschritte teilweise überein: `1/3` und `1/2`, `2` und `3`, `5` und `6` weisen denselben Abstand auf.

Eine feste Skala (`m-a0` … `m-i9`) ist erforderlich, wenn der Abstand mit der Größe derselben Skala – Breite, Höhe oder Radius – übereinstimmen muss und unabhängig von der Bildschirmbreite bleibt. Sie verfügt über alle Seiten und negative Varianten, aber über keine achsbezogenen Klassen `m-inline-*` und `m-block-*`.

### Seiten

Für einen Link- und Rechtsabstand verwenden Sie `inline-start` und `inline-end`, nicht die physikalischen Seiten: Damit funktioniert die Ausrichtung ohne Korrekturen in Schriftsystemen mit rechts auf links.

```html
<div class="m-bottom-3">Absatz mit Abstand unten</div>
<span class="m-inline-start-1">Ikonen nach Text</span>
<section class="m-block-4">Abschnitt mit Abstand oben und unten</section>
```

### Zentrieren und Anheben an der Kante

```html
<div class="w-f4 m-inline-auto">Block im Zentrum</div>

<div class="flex gap-1">
  <a href="#">Abschnitt</a>
  <a href="#">Abschnitt</a>
  <button type="button" class="m-inline-start-auto">Anmelden</button>
</div>
```

### Negativer Abstand

Ein negativer Ausrichtungsabstand zieht das Element hinter den inneren Abstand des Eltern-Elements hervor – beispielsweise ein Bild in einer Karte auf die volle Breite – oder legt Elemente gegenseitig übereinander. Der Breitenpräfix wird vor den Minuszeichen gesetzt: `md:-m-top-2`.

```html
<div class="p-3">
  <img class="-m-inline-3 -m-top-3" src="cover.jpg" alt="">
  <p>Karteninhalt</p>
</div>
```

## Einschränkungen

- Klassen `-m-auto`, `-m-top-auto`, `-m-inline-auto` und andere negative `auto` sind im CSS vorhanden, aber deren Werte sind ungültig und werden vom Browser ignoriert: Der Abstand ergibt sich auf null. Verwenden Sie sie nicht.
- Vertikale Abstände benachbarter Blocks in der normalen Fließrichtung werden zusammengezogen: Zwischen ihnen bleibt der größere der beiden Abstände, nicht ihre Summe. In Flex- und Grid-Containern werden Abstände nicht zusammengezogen.
- Das Familien-Element besitzt keine Zustandspräfixe: `hover:m-1` und ähnliche Klassen existieren nicht.

## Siehe auch

- [Innenabstand](/de/utilities/indents/padding/)
- [Intervalle](/de/utilities/indents/space/)
- [Anzeigetyp eines Elements](/de/utilities/layout/display/)
