---
title: "Breite"
description: "Legt die Breite des Elements fest: in Schritten der Skalierung, Anteilen oder Prozent des Elternelements, anhand des Inhalts oder der Fensterbreite."
---

# Breite

Die Breiten-Klassen definieren die Eigenschaft `width`. Verwenden Sie sie, wenn dem Element eine bestimmte Breite benötigt wird: eine exakte Wert aus der Skala der Größen, ein Anteil des Eltern-Elements, die Breite des Inhalts oder die Breite des Ansichtsfensters.

## Beispiel

### Skala der Größen

Die Klassen `w-a0` bis `w-i9` werden aus der Skala der Größen abgeleitet: Buchstabe – Gruppe, Ziffer – Schritt innerhalb der Gruppe. Oben auf jeder Band ist die Klasse angegeben, die die Breite des Bandes bestimmt.

:::example {id="utilities/sizes/width" label="Breiten auf der Größenskala"}
:::

### Anteile der Eltern

Bruch – Anteil der Breite des Elternelements: Fünfte, sechste und zwölfte Teile werden zu Spaltenreihen zusammengefasst.

:::example {id="utilities/sizes/width-fractions" label="Bruchteile der Breite des Elternelements"}
:::

### Prozente

`w-1` … `w-99` bestimmen die Breite in Prozent der Elternelemente mit einem Schritt von einem Prozent.

:::example {id="utilities/sizes/width-percent" label="Breite in Prozent"}
:::

### Nach dem Inhalt

Punktuierte Rahmen – Eltern. `w-auto` nimmt die gesamte Breite ein, `w-fit` und `w-max` entsprechen der Länge des Textes, `w-min` dem längsten Wort.

:::example {id="utilities/sizes/width-content" label="w-auto, w-fit, w-min und w-max"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird ab der angegebenen Breite und breiter ausgeführt. Ändern Sie die Fensterbreite: auf einem engen Bildschirm ist der Balken breit, ab der Breite `md` halb so breit, ab der Breite `xl` ein Drittel.

:::example {id="utilities/sizes/width-responsive" label="Breite je nach Bildschirmbreite"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `w-auto` | `width: auto` | — |
| `w-1/2` | `width: 50%` | — |
| `w-1/3` | `width: 33.333333%` | — |
| `w-2/3` | `width: 66.666667%` | — |
| `w-1/4` | `width: 25%` | — |
| `w-3/4` | `width: 75%` | — |
| `w-1/5` | `width: 20%` | — |
| `w-2/5` | `width: 40%` | — |
| `w-3/5` | `width: 60%` | — |
| `w-4/5` | `width: 80%` | — |
| `w-1/6` | `width: 16.666667%` | — |
| `w-5/6` | `width: 83.333333%` | — |
| `w-1/12` | `width: 8.333333%` | — |
| `w-5/12` | `width: 41.666667%` | — |
| `w-7/12` | `width: 58.333333%` | — |
| `w-11/12` | `width: 91.666667%` | — |
| `w-full` | `width: 100%` | — |
| `w-screen` | `width: 100vw` | — |
| `w-screen-{Wert}` | `width: var(--sf-viewport-width-{Wert})` | `small`, `large`, `dynamic` |
| `w-{Wert}` | `width: -webkit-{Wert}-content; width: -moz-{Wert}-content; width: {Wert}-content` | `min`, `max`, `fit` |
| `w-px` | `width: 1px` | — |
| `w-0` | `width: 0` | — |
| `w-measure-{Wert}` | `width: var(--sf-measure-{Wert})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `w-{Wert}` | `width: var(--sf-{Wert})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:w-auto`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-viewport-width-small` | `100vw` |
| `--sf-viewport-width-large` | `100vw` |
| `--sf-viewport-width-dynamic` | `100vw` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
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

## Anwendung

### Den passenden Wert wählen

- Die genaue Breite des Elements – Icon, Avatar, Feld, Spalte mit fester Breite – ist eine Größe der Skalierung, beispielsweise `w-e8`. Die Schritt-Werte – auf der Seite [Skalierung der Größen](/de/guide/size-and-type/scales/#basiseinheit-und-grundwertskala).
- Spalten in einer Reihe – Anteile: `w-1/2`, `w-1/3`, `w-3/12`. `w-1/1` und `w-full` ergeben den gleichen Wert.
- Beliebiger Prozentsatz – `w-1` … `w-99`; für die gesamte Breite – `w-full`.
- Breite nach dem Text – `w-fit`: das Element ist nicht breiter als der Inhalt und nicht breiter als der Elternknoten. `w-max` gibt den Text auf einer Zeile aus und übergeht den Elternknoten, wenn der Text länger ist.
- `w-auto` gibt die Standardbreite zurück, beispielsweise, um einen Wert mit geringerer Bildschirmbreite zu überschreiben.

```html
<div class="flex">
  <aside class="w-3/12">Menü</aside>
  <main class="w-9/12">Inhalt von Pseudoelementen</main>
</div>

<img class="w-d6 h-d6" src="avatar.png" alt="">
```

### Breite des Fensters

`w-screen` entspricht der Breite des Ansichtsfensters. `w-screen-small`, `w-screen-large` und `w-screen-dynamic` verwenden die kleine, große und aktuelle Fenstergrenze (`svw`, `lvw`, `dvw`) aus den Themenvariablen; im Browser ohne Unterstützung dieser Einheiten ist der Wert die Fenstergrenze.

### Breite je nach Bildschirmbreite

Die Basisklasse definiert die Breite für schmale Bildschirme, die mit dem Präfix versehene Klasse ist ab der angegebenen Breite und breiter.

```html
<div class="w-full md:w-1/2 xl:w-1/3">Kartenansicht</div>
```

## Einschränkungen

- Die Breite umfasst interne Abstände und Rahmen: Das Framework legt allen Elementen `box-sizing: border-box` fest.
- Anteile und Prozente werden aus der Breite des Elternelements berechnet. Bei einem Inline-Element ist die Breite nicht wirksam – machen Sie es zu einem Block-Element, beispielsweise mit der Klasse `inline-block`.
- Innerhalb des Fensters mit vertikaler Scrollleiste `w-screen` ist breiter als der Bereich der Seite und ermöglicht eine horizontale Scrollung.
- Das Familie besitzt keine Zustandspräfixe und negative Werte.

## Siehe auch

- [Minimale Breite](/de/utilities/sizes/min-width/)
- [Maximale Breite](/de/utilities/sizes/max-width/)
- [Höhe](/de/utilities/sizes/height/)
- [Größenskala](/de/guide/size-and-type/scales/#basiseinheit-und-grundwertskala)
- [Anzeigetyp eines Elements](/de/utilities/layout/display/)
