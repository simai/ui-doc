---
title: "Positionierung von Elementen"
description: "Legt die Positionierungsart, logische Positionsangaben und den Versatz als Bruchteil der Breite fest."
---

# Positionierung von Elementen

Die Positionsklassen legen `position` (`static`, `relative`, `absolute`, `fixed`, `sticky`) sowie Abstände von oben, unten, dem Zeilenanfang und dem Zeilenende fest. Damit positionieren Sie beispielsweise ein Abzeichen auf einer Karte, eine Ebene über Inhalten oder einen fixierten Kopfbereich. Mit `offset-*` verschieben Sie einen Block um einen Bruchteil der Breite.

## Beispiel

### Positionierungsart

Alle Beispiele verwenden dieselben Positionsangaben `top-b6 inline-start-b6`. Bei `static` haben sie keine Wirkung. `relative` verschiebt das Element, lässt seinen Platz im Fluss aber frei. `absolute` nimmt das Element aus dem Fluss und positioniert es relativ zum nächsten positionierten Vorfahren. Scrollen Sie im letzten Beispiel. Die Überschrift mit `sticky top-0` bleibt am oberen Rand.

:::example {id="utilities/layout/element-position-type" label="static, relative, absolute und sticky"}
:::

### Seiten und Ecken

Jeder Rahmen trägt die Klasse `relative` und enthält ein Element mit `absolute`. Über dem Rahmen stehen die Positionsangaben des inneren Elements.

:::example {id="utilities/layout/element-position" label="inset-0, inset-x-0, inset-y-0, Ecken und inset-center"}
:::

### Bruchteile und Größenskala

Links liegen die Marken jeweils bei einem Bruchteil der Breite und Höhe des Rahmens. Rechts ragt der Zähler durch negative Werte aus der Größenskala über die Ecke der Schaltfläche hinaus.

:::example {id="utilities/layout/element-position-scale" label="inline-start-1/4 bis 3/4 und -top-b2 -inline-end-b2"}
:::

### Versatz mit offset je nach Bildschirmbreite

`offset-*` fügt am Zeilenanfang einen Außenabstand hinzu, der einem Bruchteil der Breite des Elternelements entspricht. Ändern Sie die Breite des Vorschaufensters. Das letzte Beispiel verschiebt sich erst ab `md`.

:::example {id="utilities/layout/element-position-offset" label="offset-2/12, offset-6/12 und md:offset-3/12"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `top-0` | `top: 0` | — |
| `inline-end-0` | `inset-inline-end: 0` | — |
| `bottom-0` | `bottom: 0` | — |
| `inline-start-0` | `inset-inline-start: 0` | — |
| `top-auto` | `top: auto` | — |
| `inline-end-auto` | `inset-inline-end: auto` | — |
| `bottom-auto` | `bottom: auto` | — |
| `inline-start-auto` | `inset-inline-start: auto` | — |
| `top-1/2` | `top: 50%` | — |
| `inline-end-1/2` | `inset-inline-end: 50%` | — |
| `bottom-1/2` | `bottom: 50%` | — |
| `inline-start-1/2` | `inset-inline-start: 50%` | — |
| `top-1/3` | `top: 33.333333%` | — |
| `inline-end-1/3` | `inset-inline-end: 33.333333%` | — |
| `bottom-1/3` | `bottom: 33.333333%` | — |
| `inline-start-1/3` | `inset-inline-start: 33.333333%` | — |
| `top-2/3` | `top: 66.666667%` | — |
| `inline-end-2/3` | `inset-inline-end: 66.666667%` | — |
| `bottom-2/3` | `bottom: 66.666667%` | — |
| `inline-start-2/3` | `inset-inline-start: 66.666667%` | — |
| `top-1/4` | `top: 25%` | — |
| `inline-end-1/4` | `inset-inline-end: 25%` | — |
| `bottom-1/4` | `bottom: 25%` | — |
| `inline-start-1/4` | `inset-inline-start: 25%` | — |
| `top-3/4` | `top: 75%` | — |
| `inline-end-3/4` | `inset-inline-end: 75%` | — |
| `bottom-3/4` | `bottom: 75%` | — |
| `inline-start-3/4` | `inset-inline-start: 75%` | — |
| `top-1/5` | `top: 20%` | — |
| `inline-end-1/5` | `inset-inline-end: 20%` | — |
| `bottom-1/5` | `bottom: 20%` | — |
| `inline-start-1/5` | `inset-inline-start: 20%` | — |
| `top-2/5` | `top: 40%` | — |
| `inline-end-2/5` | `inset-inline-end: 40%` | — |
| `bottom-2/5` | `bottom: 40%` | — |
| `inline-start-2/5` | `inset-inline-start: 40%` | — |
| `top-3/5` | `top: 60%` | — |
| `inline-end-3/5` | `inset-inline-end: 60%` | — |
| `bottom-3/5` | `bottom: 60%` | — |
| `inline-start-3/5` | `inset-inline-start: 60%` | — |
| `top-4/5` | `top: 80%` | — |
| `inline-end-4/5` | `inset-inline-end: 80%` | — |
| `bottom-4/5` | `bottom: 80%` | — |
| `inline-start-4/5` | `inset-inline-start: 80%` | — |
| `top-1/6` | `top: 16.666667%` | — |
| `inline-end-1/6` | `inset-inline-end: 16.666667%` | — |
| `bottom-1/6` | `bottom: 16.666667%` | — |
| `inline-start-1/6` | `inset-inline-start: 16.666667%` | — |
| `top-5/6` | `top: 83.333333%` | — |
| `inline-end-5/6` | `inset-inline-end: 83.333333%` | — |
| `bottom-5/6` | `bottom: 83.333333%` | — |
| `inline-start-5/6` | `inset-inline-start: 83.333333%` | — |
| `top-1/12` | `top: 8.333333%` | — |
| `inline-end-1/12` | `inset-inline-end: 8.333333%` | — |
| `bottom-1/12` | `bottom: 8.333333%` | — |
| `inline-start-1/12` | `inset-inline-start: 8.333333%` | — |
| `top-5/12` | `top: 41.666667%` | — |
| `inline-end-5/12` | `inset-inline-end: 41.666667%` | — |
| `bottom-5/12` | `bottom: 41.666667%` | — |
| `inline-start-5/12` | `inset-inline-start: 41.666667%` | — |
| `top-7/12` | `top: 58.333333%` | — |
| `inline-end-7/12` | `inset-inline-end: 58.333333%` | — |
| `bottom-7/12` | `bottom: 58.333333%` | — |
| `inline-start-7/12` | `inset-inline-start: 58.333333%` | — |
| `top-11/12` | `top: 91.666667%` | — |
| `inline-end-11/12` | `inset-inline-end: 91.666667%` | — |
| `bottom-11/12` | `bottom: 91.666667%` | — |
| `inline-start-11/12` | `inset-inline-start: 91.666667%` | — |
| `top-full` | `top: 100%` | — |
| `inline-end-full` | `inset-inline-end: 100%` | — |
| `bottom-full` | `bottom: 100%` | — |
| `inline-start-full` | `inset-inline-start: 100%` | — |
| `inset-0` | `top: 0; inset-inline-end: 0; bottom: 0; inset-inline-start: 0` | — |
| `inset-x-0` | `inset-inline-end: 0; inset-inline-start: 0` | — |
| `inset-y-0` | `top: 0; bottom: 0` | — |
| `inset-center` | `inset-inline-start: 50%; top: 50%` | — |
| `top-{Wert}` | `top: var(--sf-{Wert})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-top-{Wert}` | `top: calc(0rem - var(--sf-{Wert}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `inline-end-{Wert}` | `inset-inline-end: var(--sf-{Wert})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-inline-end-{Wert}` | `inset-inline-end: calc(0rem - var(--sf-{Wert}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `bottom-{Wert}` | `bottom: var(--sf-{Wert})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-bottom-{Wert}` | `bottom: calc(0rem - var(--sf-{Wert}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `inline-start-{Wert}` | `inset-inline-start: var(--sf-{Wert})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-inline-start-{Wert}` | `inset-inline-start: calc(0rem - var(--sf-{Wert}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `block-start-{Wert}` | `top: var(--sf-{Wert}); inset-block-start: var(--sf-{Wert})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-block-start-{Wert}` | `top: calc(0rem - var(--sf-{Wert})); inset-block-start: calc(0rem - var(--sf-{Wert}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `block-end-{Wert}` | `bottom: var(--sf-{Wert}); inset-block-end: var(--sf-{Wert})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-block-end-{Wert}` | `bottom: calc(0rem - var(--sf-{Wert})); inset-block-end: calc(0rem - var(--sf-{Wert}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `offset-1/12` | `margin-inline-start: 8.333333%` | — |
| `offset-2/12` | `margin-inline-start: 16.666667%` | — |
| `offset-3/12` | `margin-inline-start: 25%` | — |
| `offset-4/12` | `margin-inline-start: 33.333333%` | — |
| `offset-5/12` | `margin-inline-start: 41.666667%` | — |
| `offset-6/12` | `margin-inline-start: 50%` | — |
| `offset-7/12` | `margin-inline-start: 58.333333%` | — |
| `offset-8/12` | `margin-inline-start: 66.666667%` | — |
| `offset-9/12` | `margin-inline-start: 75%` | — |
| `offset-10/12` | `margin-inline-start: 83.333333%` | — |
| `offset-11/12` | `margin-inline-start: 91.666667%` | — |
| `static` | `position: static` | — |
| `fixed` | `position: fixed` | — |
| `absolute` | `position: absolute` | — |
| `relative` | `position: relative` | — |
| `sticky` | `position: sticky` | — |

Die bisherigen Klassennamen und ihre Nachfolger finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:top-0`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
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

## Verwendung

### Positionierungsart

- Bei `relative` bleibt das Element im Fluss und wird von seiner ursprünglichen Position aus verschoben. Häufig erhält das Elternelement `relative`, damit es den Bezugspunkt für ein Kind mit `absolute` bildet.
- Bei `absolute` verlässt das Element den Fluss. Seine Koordinaten beziehen sich auf den nächsten Vorfahren, dessen Position von `static` abweicht.
- Bei `fixed` richtet sich das Element am Ansichtsfenster aus und bleibt beim Scrollen an seiner Position.
- Bei `sticky` scrollt das Element zunächst mit dem Inhalt. Sobald es die angegebene Position erreicht, bleibt es dort innerhalb seines Elternelements stehen.
- Bei `static` bleibt das Element im normalen Fluss. Positionsangaben wirken sich nicht aus. So lässt sich zum Beispiel mit `absolute md:static` eine Positionierung ab einem Breakpoint aufheben.

### Positionsangaben

`inline-start` bezeichnet den logischen Zeilenanfang und `inline-end` das Zeilenende. `top` und `bottom` stehen für oben und unten. `block-start` und `block-end` bezeichnen Blockanfang und -ende. Bei horizontaler Schreibrichtung entsprechen sie `top` und `bottom`.

| Wert | Beispiel | Abstand |
| :--- | :--- | :--- |
| `0`, `auto`, `full` | `top-0`, `inline-end-full` | Null, automatisch, `100%` |
| Bruchteil | `top-1/2`, `inline-start-3/12` | Bruchteil der Größe des positionierenden Vorfahren |
| Größenskala | `bottom-b2`, `block-start-c6` | Token `--sf-{Wert}` |
| Negative Größenskala | `-top-b2`, `-inline-end-a8` | Token mit negativem Vorzeichen |

Kurzformen: `inset-0` setzt alle vier Seiten, `inset-x-0` Zeilenanfang und -ende, `inset-y-0` oben und unten.

```html
<div class="relative">
  <img src="photo.jpg" alt="">
  <span class="absolute top-b2 inline-end-b2">Neu</span>
</div>
```

### Zentrierung

Mit `inset-center` liegt die obere Ecke am logischen Zeilenanfang des Elements in der Mitte des Rahmens. Um das Element selbst zu zentrieren, verschieben Sie es um die Hälfte seiner eigenen Abmessungen:

```html
<div class="absolute inset-center -translate-x-half -translate-y-half">…</div>
```

### Versatz mit offset

`offset-1/12` bis `offset-11/12` setzen `margin-inline-start` in Zwölfteln der Breite des Elternelements. Zusammen mit einer Breite wie `w-*/12` lässt sich ein Block so in einem Raster aus zwölf Spalten platzieren.

```html
<div class="flex">
  <div class="offset-3/12 w-6/12">In einem Raster aus zwölf Spalten zentriert</div>
</div>
```

### Bildschirmbreite

Ein Breakpoint-Präfix aktiviert die Klasse ab der angegebenen Breite, etwa `md:absolute`, `md:top-0` oder `md:offset-3/12`. Bei negativen Werten steht das Minuszeichen vor dem Präfix: `-md:top-b2`.

## Einschränkungen

- Bei `static` haben Positionsangaben keine Wirkung. Bei `absolute` beziehen sie sich auf den nächsten positionierten Vorfahren. Fehlt ein solcher, gilt der anfängliche umschließende Block der Seite als Bezugspunkt.
- `sticky` haftet am nächsten Vorfahren, bei dem `overflow` von `visible` abweicht. Scrollt dieser Vorfahr nicht, tritt der Hafteffekt nicht ein.
- `inset-center` ist eine logische Angabe, `-translate-x-half` eine physische. Verwenden Sie zum Zentrieren bei einer Schreibrichtung von rechts nach links `translate-x-half`.
- Negative Bruchteile werden nicht unterstützt. Es gibt daher keine Klasse `-top-1/2`.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Stapelreihenfolge mit z-index](/de/utilities/layout/z-index/)
- [Verschiebung](/de/utilities/transform/transform-translate/)
- [Breite](/de/utilities/sizes/width/)
- [Außenabstand](/de/utilities/indents/margin/)
