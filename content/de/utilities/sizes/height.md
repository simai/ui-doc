---
title: "Höhe"
description: "Legt die Höhe des Elements fest: in Schritten der Skalierung, Anteilen des Elternelements, anhand des Inhalts oder an Anteilen der Fensteroberfläche."
---

# Höhe

Die Höhe-Klassen bestimmen die Eigenschaft `height`. Wählen Sie sie aus, wenn dem Element eine bestimmte Höhe zugeordnet werden soll: genau aus der Skala der Größen, ein Bruchteil des Elternelements mit der angegebenen Höhe, die Höhe des Inhalts oder die Höhe des Fensters.

## Beispiel

### Skala der Größen

Die Klassen `h-a0` bis `h-i9` werden aus der Skala der Größen abgeleitet: Buchstabe – Gruppe, Ziffer – Schritt innerhalb der Gruppe. Unter jeder Spalte befindet sich eine Klasse, die ihre Höhe bestimmt.

:::example {id="utilities/sizes/height" label="Höhe nach der Skala der Größe"}
:::

### Anteile der Eltern

Bruch – Anteil der Höhe des Elternelements. Der Anteil wirkt nur dann, wenn der Elternpunkt eine Höhe besitzt: hier bei der gestrichelten Rahmen – `h-f0`.

:::example {id="utilities/sizes/height-fractions" label="Anteile der Elterhöhe"}
:::

### Nach dem Inhalt

Im Flex-Row wird das Element mit `h-auto` der Höhe der Reihe angepasst. `h-fit`, `h-min` und `h-max` bestimmen die Höhe nach Inhalt und lassen das Element nicht dehnen.

:::example {id="utilities/sizes/height-content" label="h-auto, h-fit, h-min und h-max"}
:::

### Anteile des Fensters

`h-screen-1/4` … `h-screen-3/4` — Anteile der Höhe des Ansichtsfensters. Ändern Sie die Höhe des Fensters: die Balken ändern sich entsprechend.

:::example {id="utilities/sizes/height-screen" label="Höhenanteile des Fensters"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird ab der angegebenen Breite und breiter ausgeführt. Ändern Sie die Fensterbreite: ab der Breite `md` steigt die Strichlinie, ab der Breite `xl` noch weiter.

:::example {id="utilities/sizes/height-responsive" label="Höhe pro Breite des Displays"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `h-auto` | `height: auto` | — |
| `h-1/2` | `height: 50%` | — |
| `h-1/3` | `height: 33.333333%` | — |
| `h-2/3` | `height: 66.666667%` | — |
| `h-1/4` | `height: 25%` | — |
| `h-3/4` | `height: 75%` | — |
| `h-1/5` | `height: 20%` | — |
| `h-2/5` | `height: 40%` | — |
| `h-3/5` | `height: 60%` | — |
| `h-4/5` | `height: 80%` | — |
| `h-1/6` | `height: 16.666667%` | — |
| `h-5/6` | `height: 83.333333%` | — |
| `h-full` | `height: 100%` | — |
| `h-screen` | `height: 100vh` | — |
| `h-screen-{Wert}` | `height: var(--sf-viewport-height-{Wert})` | `small`, `large`, `dynamic` |
| `h-screen-1/2` | `height: 50vh` | — |
| `h-screen-1/3` | `height: 33.333333vh` | — |
| `h-screen-2/3` | `height: 66.666667vh` | — |
| `h-screen-1/4` | `height: 25vh` | — |
| `h-screen-3/4` | `height: 75vh` | — |
| `h-{Wert}` | `height: -webkit-{Wert}-content; height: -moz-{Wert}-content; height: {Wert}-content` | `min`, `max`, `fit` |
| `h-px` | `height: 1px` | — |
| `h-0` | `height: 0` | — |
| `h-{Wert}` | `height: var(--sf-{Wert})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:h-auto`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-viewport-height-small` | `100vh` |
| `--sf-viewport-height-large` | `100vh` |
| `--sf-viewport-height-dynamic` | `100vh` |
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

- Für Leisten, Symbole und Vorschaubilder können Sie mit einer Klasse der Größenskala eine feste Höhe wählen, beispielsweise `h-d6`. Die Schrittgrößen sind auf der Seite [Größenskala](/de/guide/size-and-type/scales/#basiseinheit-und-grundwertskala).
- Die Höhe innerhalb des Blocks mit der angegebenen Höhe – Anteile `h-1/2` … `h-5/6` oder `h-full`.
- Die Höhe nach Inhalt – `h-auto`, Standardwert. `h-fit`, `h-min` und `h-max` sind nötig dort, wo die Höhe sonst gestreckt wird: in Flex- und Grid-Layouts.
- `h-min` und `h-max` sind die Hauptnamen; `h-content-min` und `h-content-max` weisen dieselben Werte auf.

```html
<div class="h-f0">
  <div class="h-1/2">Die Hälfte der Höhe des Elternknots</div>
</div>
```

### Höhe des Fensters

`h-screen` entspricht der Höhe des Ansichtsfensters (`100vh`), `h-screen-1/2` und andere Teile sind Teile dieser Höhe. Bei mobilen Browsern ändert sich die Fensterhöhe, wenn die Adressleiste angezeigt oder ausgeblendet wird. `h-screen-small`, `h-screen-large` und `h-screen-dynamic` verwenden die geringe, große und aktuelle Fensterhöhe (`svh`, `lvh`, `dvh`) aus den Themenvariablen; bei Browsern, die diese Einheiten nicht unterstützen, entspricht der Wert der Fensterhöhe.

```html
<section class="h-screen-dynamic">Erster Bildschirm</section>
```

Ist der Inhalt möglicherweise höher als das Fenster, verwenden Sie eine Mindesthöhe ([`min-h-screen`](/de/utilities/sizes/min-height/)), damit der Container mit seinem Inhalt wachsen kann.

### Höhe pro Breite des Displays

```html
<div class="h-d6 md:h-e6">Banner</div>
```

## Einschränkungen

- Der Anteil des Elternelements (`h-1/2`, `h-full`) ist nicht aktiv, wenn die Höhe des Elternelements nicht festgelegt ist; dann erhält das Element die Höhe aus dem Inhalt.
- Die Höhe umfasst interne Abstände und die Rahmenlinie: Das Framework legt allen Elementen `box-sizing: border-box` fest.
- Inhalt oberhalb der angegebenen Höhe übergeht den Element. Fügen Sie die Klasse [overflow](/de/utilities/layout/overflow/) hinzu, um die Scrolle oder das Abbrechen zu ermöglichen.
- Das Familie besitzt keine Zustandspräfixe und negative Werte.

## Siehe auch

- [Minimale Höhe](/de/utilities/sizes/min-height/)
- [Maximale Höhe](/de/utilities/sizes/max-height/)
- [Breite](/de/utilities/sizes/width/)
- [Größenskala](/de/guide/size-and-type/scales/#basiseinheit-und-grundwertskala)
- [Überschreitung des Elements](/de/utilities/layout/overflow/)
