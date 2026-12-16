---
title: "Maximale Breite"
description: "Begrenzt die Breite des Elements von oben: in Schritten der Maßskala, der Bildschirmbreite, der Zeilenlänge oder der Elternbreite."
---

# Maximale Breite

Klassen der maximalen Breite bestimmen die Eigenschaft `max-width`: ein Element kann bereits vorhanden sein, ist jedoch nicht breiter als der angegebene Wert. Verwenden Sie sie, um die Breite eines Blocks auf einem breiten Bildschirm, einer Textzeile für ein bequemes Lesen oder einem Bild mit der Breite des Elternelements zu begrenzen.

## Beispiel

### Skala der Größen

Klassen `max-w-a0` bis `max-w-i9` ziehen den Grenzwert der Skala der Größen. Die Bänder streben die gesamte Breite (`w-full`) an und werden am Grenzwert abgebrochen; das Band mit dem breiteren Grenzwert nimmt die gesamte Breite der Spalte ein.

:::example {id="utilities/sizes/max-width" label="Grenze der Skalierung nach Größenordnung"}
:::

### Grenzwerte für die Bildschirmbreiten nach Namen

`max-w-sm` … `max-w-xxl` — Grenzen, benannt nach der Breite des Bildschirms. Der Bereich mit der Grenze breiter als die Spalte nimmt die gesamte Breite der Spalte ein; ändern Sie die Fensterbreite, um den Unterschied zwischen ihnen zu sehen.

:::example {id="utilities/sizes/max-width-container" label="max-w-sm … max-w-xxl"}
:::

### Zeilenlänge

`max-w-prose` begrenzt die Textlänge auf eine für die Lesbarkeit geeignete Länge. `max-w-none` entfernt diese Beschränkung.

:::example {id="utilities/sizes/max-width-prose" label="max-w-prose und max-w-none"}
:::

### Breite des Eltern- und Inhaltselements

Punktuierte Rahmen – Eltern. Der `max-w-full` Element mit definiertem Breitenwert verlässt den Eltern nicht. `max-w-min` schränkt den Block auf die Länge des längsten Wortes ein, `max-w-fit` – auf die Länge des Textes.

:::example {id="utilities/sizes/max-width-content" label="max-w-full, max-w-min und max-w-fit"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird ab der angegebenen Breite und breiter ausgeführt. Ändern Sie die Fensterbreite: auf einem engen Bildschirm erstreckt sich die Leiste vollständig, ab der Breite `md` ist sie begrenzt.

:::example {id="utilities/sizes/max-width-responsive" label="Breite des Bildschirms"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `max-w-full` | `max-width: 100%` | — |
| `max-w-screen` | `max-width: 100vw` | — |
| `max-w-min` | `max-width: -webkit-min-content; max-width: -moz-min-content; max-width: min-content` | — |
| `max-w-max` | `max-width: -webkit-max-content; max-width: -moz-max-content; max-width: max-content` | — |
| `max-w-fit` | `max-width: -webkit-fit-content; max-width: -moz-fit-content; max-width: fit-content` | — |
| `max-w-0` | `max-width: 0` | — |
| `max-w-none` | `max-width: none` | — |
| `max-w-measure-{Wert}` | `max-width: var(--sf-measure-{Wert})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `max-w-sm` | `max-width: var(--sf-g6)` | — |
| `max-w-md` | `max-width: var(--sf-h1)` | — |
| `max-w-lg` | `max-width: var(--sf-h5)` | — |
| `max-w-xl` | `max-width: var(--sf-h8)` | — |
| `max-w-xxl` | `max-width: var(--sf-i0)` | — |
| `max-w-{Wert}` | `max-width: var(--sf-{Wert})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:max-w-full`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-g6` | `32rem` |
| `--sf-h1` | `44rem` |
| `--sf-h5` | `60rem` |
| `--sf-h8` | `72rem` |
| `--sf-i0` | `80rem` |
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
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h9` | `76rem` |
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

- Der Block, der bei breiten Bildschirmen nicht gestreckt werden sollte, ist eine Form, eine Karte oder ein Dialog – `w-full` mit einem Grenzwert der Skalierung der Größen, beispielsweise `max-w-h0`, oder mit einem Grenzwert nach dem Namen der Bildschirmbreite, beispielsweise `max-w-md`.
- Artikeltext — `max-w-prose`.
- Bild und anderer Element mit eigener Breite – `max-w-full`, damit es sich gemeinsam mit dem Eltern-Element verkleinert.
- `max-w-none` entfernt einen Grenzwert, beispielsweise auf einem breiten Bildschirm.

```html
<form class="w-full max-w-g0">…</form>

<article class="max-w-prose">…</article>

<img class="max-w-full" src="photo.jpg" alt="">
```

### Block im Zentrum

Um einen eingeschränkten Block horizontal zentriert anzuordnen, fügen Sie ihm automatische äußere Abstände in der Horizontalrichtung hinzu.

```html
<main class="w-full max-w-lg m-inline-auto">…</main>
```

### Breite des Bildschirms

```html
<div class="max-w-none md:max-w-f6">…</div>
```

## Einschränkungen

- Grenzen `max-w-sm` … `max-w-xxl` – feste Werte in Pixeln aus dem CSS-Ausgabe; thematische Variablen ändern sie nicht.
- `max-w-screen` entspricht der Breite des Ansichtsfensters inklusive der vertikalen Scrollleiste.
- Grenze ist stärker als die Breite: Ein Element ist nicht breiter als `max-w-f6` bei `w-full max-w-f6`. Minimale Breite ist stärker als die Grenze.
- Das Familie besitzt keine Zustandspräfixe und negative Werte.

## Siehe auch

- [Breite](/de/utilities/sizes/width/)
- [Minimale Breite](/de/utilities/sizes/min-width/)
- [Container](/de/utilities/layout/container/)
- [Maximale Containerbreite](/de/utilities/layout/max-container/)
- [Größenskala](/de/guide/size-and-type/scales/#basiseinheit-und-grundwertskala)
