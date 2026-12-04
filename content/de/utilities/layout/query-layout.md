---
title: "Layout an die Containerbreite anpassen"
description: "Passt Darstellung, Richtung, Spalten, Ausrichtung und Abstände an die Breite des nächsten Abfragecontainers an."
---

# Layout an die Containerbreite anpassen

Die Präfixe `cq-sm:`, `cq-md:`, `cq-lg:` und `cq-xl:` aktivieren eine Layoutklasse, sobald der nächste [`query-container`](/de/utilities/layout/query-container/) die angegebene Mindestbreite erreicht. So passt sich ein Block an die tatsächlich verfügbare Spaltenbreite an, auch wenn das Fenster gleich breit bleibt.

## Beispiel

### Richtung und Spalten

Ziehen Sie die rechte untere Ecke des gestrichelten Containers nach innen, um ihn zu verschmälern. Ab einer Containerbreite von `sm` stehen die Elemente der ersten Zeile nebeneinander und das Raster hat zwei Spalten. Ab `md` hat es vier.

:::example {id="utilities/layout/query-layout" label="cq-sm:flex-row, cq-sm:grid-col-2 und cq-md:grid-col-4"}
:::

### Ausrichtung, Abstände und Sichtbarkeit

Verkleinern Sie den Container. Bei geringer Breite stehen Überschrift und Aktion untereinander. Ab `sm` liegen sie an den gegenüberliegenden Rändern, sind vertikal zentriert und haben mehr Abstand. In der zweiten Zeile wird ab `sm` ein Beispiel ausgeblendet und das andere eingeblendet. Das Markup verwendet `cq-sm:content-main-between`. Die Tabelle unten nennt dieselbe Klasse unter ihrem Namen im Stylesheet, `cq-sm:content-main-between`. Der Loader übersetzt die Schreibweise im Markup in diesen Namen.

:::example {id="utilities/layout/query-layout-align" label="cq-sm:content-main-between, cq-sm:gap-3 und cq-sm:hidden"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `cq-sm:block` (`.cq-sm:block.cq-sm:block`) | `display: block` | — |
| `cq-sm:inline-block` (`.cq-sm:inline-block.cq-sm:inline-block`) | `display: inline-block` | — |
| `cq-sm:flex` (`.cq-sm:flex.cq-sm:flex`) | `display: flex` | — |
| `cq-sm:inline-flex` (`.cq-sm:inline-flex.cq-sm:inline-flex`) | `display: inline-flex` | — |
| `cq-sm:grid` (`.cq-sm:grid.cq-sm:grid`) | `display: grid` | — |
| `cq-sm:hidden` (`.cq-sm:hidden.cq-sm:hidden`) | `display: none` | — |
| `cq-sm:flex-row` (`.cq-sm:flex-row.cq-sm:flex-row`) | `flex-direction: row` | — |
| `cq-sm:flex-col` (`.cq-sm:flex-col.cq-sm:flex-col`) | `flex-direction: column` | — |
| `cq-sm:flex-row-reverse` (`.cq-sm:flex-row-reverse.cq-sm:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-sm:flex-col-reverse` (`.cq-sm:flex-col-reverse.cq-sm:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-sm:flex-wrap` (`.cq-sm:flex-wrap.cq-sm:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-sm:flex-wrap-reverse` (`.cq-sm:flex-wrap-reverse.cq-sm:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-sm:flex-nowrap` (`.cq-sm:flex-nowrap.cq-sm:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-sm:grid-col-1` (`.cq-sm:grid-col-1.cq-sm:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-sm:grid-col-{Wert}` (`.cq-sm:grid-col-{Wert}.cq-sm:grid-col-{Wert}`) | `grid-template-columns: repeat({Wert}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm:grid-col-none` (`.cq-sm:grid-col-none.cq-sm:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-sm:grid-col-subgrid` (`.cq-sm:grid-col-subgrid.cq-sm:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-sm:col-span-{Wert}` (`.cq-sm:col-span-{Wert}.cq-sm:col-span-{Wert}`) | `grid-column: span {Wert} / span {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm:col-span-full` (`.cq-sm:col-span-full.cq-sm:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-sm:col-auto` (`.cq-sm:col-auto.cq-sm:col-auto`) | `grid-column: auto` | — |
| `cq-sm:col-start-{Wert}` (`.cq-sm:col-start-{Wert}.cq-sm:col-start-{Wert}`) | `grid-column-start: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-sm:order-{Wert}` (`.cq-sm:order-{Wert}.cq-sm:order-{Wert}`) | `order: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm:order-first` (`.cq-sm:order-first.cq-sm:order-first`) | `order: -9999` | — |
| `cq-sm:order-last` (`.cq-sm:order-last.cq-sm:order-last`) | `order: 9999` | — |
| `cq-sm:order-none` (`.cq-sm:order-none.cq-sm:order-none`) | `order: 0` | — |
| `cq-sm:content-main-start` (`.cq-sm:content-main-start.cq-sm:content-main-start`) | `justify-content: flex-start` | — |
| `cq-sm:content-main-end` (`.cq-sm:content-main-end.cq-sm:content-main-end`) | `justify-content: flex-end` | — |
| `cq-sm:content-main-center` (`.cq-sm:content-main-center.cq-sm:content-main-center`) | `justify-content: center` | — |
| `cq-sm:content-main-{Wert}` (`.cq-sm:content-main-{Wert}.cq-sm:content-main-{Wert}`) | `justify-content: space-{Wert}` | `between`, `around`, `evenly` |
| `cq-sm:items-cross-{Wert}` (`.cq-sm:items-cross-{Wert}.cq-sm:items-cross-{Wert}`) | `align-items: {Wert}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-sm:gap-{Wert}` (`.cq-sm:gap-{Wert}.cq-sm:gap-{Wert}`) | `gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm:row-gap-{Wert}` (`.cq-sm:row-gap-{Wert}.cq-sm:row-gap-{Wert}`) | `row-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm:col-gap-{Wert}` (`.cq-sm:col-gap-{Wert}.cq-sm:col-gap-{Wert}`) | `column-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm/sidebar:block` (`.cq-sm/sidebar:block.cq-sm/sidebar:block`) | `display: block` | — |
| `cq-sm/sidebar:inline-block` (`.cq-sm/sidebar:inline-block.cq-sm/sidebar:inline-block`) | `display: inline-block` | — |
| `cq-sm/sidebar:flex` (`.cq-sm/sidebar:flex.cq-sm/sidebar:flex`) | `display: flex` | — |
| `cq-sm/sidebar:inline-flex` (`.cq-sm/sidebar:inline-flex.cq-sm/sidebar:inline-flex`) | `display: inline-flex` | — |
| `cq-sm/sidebar:grid` (`.cq-sm/sidebar:grid.cq-sm/sidebar:grid`) | `display: grid` | — |
| `cq-sm/sidebar:hidden` (`.cq-sm/sidebar:hidden.cq-sm/sidebar:hidden`) | `display: none` | — |
| `cq-sm/sidebar:flex-row` (`.cq-sm/sidebar:flex-row.cq-sm/sidebar:flex-row`) | `flex-direction: row` | — |
| `cq-sm/sidebar:flex-col` (`.cq-sm/sidebar:flex-col.cq-sm/sidebar:flex-col`) | `flex-direction: column` | — |
| `cq-sm/sidebar:flex-row-reverse` (`.cq-sm/sidebar:flex-row-reverse.cq-sm/sidebar:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-sm/sidebar:flex-col-reverse` (`.cq-sm/sidebar:flex-col-reverse.cq-sm/sidebar:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-sm/sidebar:flex-wrap` (`.cq-sm/sidebar:flex-wrap.cq-sm/sidebar:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-sm/sidebar:flex-wrap-reverse` (`.cq-sm/sidebar:flex-wrap-reverse.cq-sm/sidebar:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-sm/sidebar:flex-nowrap` (`.cq-sm/sidebar:flex-nowrap.cq-sm/sidebar:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-sm/sidebar:grid-col-1` (`.cq-sm/sidebar:grid-col-1.cq-sm/sidebar:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-sm/sidebar:grid-col-{Wert}` (`.cq-sm/sidebar:grid-col-{Wert}.cq-sm/sidebar:grid-col-{Wert}`) | `grid-template-columns: repeat({Wert}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm/sidebar:grid-col-none` (`.cq-sm/sidebar:grid-col-none.cq-sm/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-sm/sidebar:grid-col-subgrid` (`.cq-sm/sidebar:grid-col-subgrid.cq-sm/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-sm/sidebar:col-span-{Wert}` (`.cq-sm/sidebar:col-span-{Wert}.cq-sm/sidebar:col-span-{Wert}`) | `grid-column: span {Wert} / span {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm/sidebar:col-span-full` (`.cq-sm/sidebar:col-span-full.cq-sm/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-sm/sidebar:col-auto` (`.cq-sm/sidebar:col-auto.cq-sm/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-sm/sidebar:col-start-{Wert}` (`.cq-sm/sidebar:col-start-{Wert}.cq-sm/sidebar:col-start-{Wert}`) | `grid-column-start: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-sm/sidebar:order-{Wert}` (`.cq-sm/sidebar:order-{Wert}.cq-sm/sidebar:order-{Wert}`) | `order: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm/sidebar:order-first` (`.cq-sm/sidebar:order-first.cq-sm/sidebar:order-first`) | `order: -9999` | — |
| `cq-sm/sidebar:order-last` (`.cq-sm/sidebar:order-last.cq-sm/sidebar:order-last`) | `order: 9999` | — |
| `cq-sm/sidebar:order-none` (`.cq-sm/sidebar:order-none.cq-sm/sidebar:order-none`) | `order: 0` | — |
| `cq-sm/sidebar:content-main-start` (`.cq-sm/sidebar:content-main-start.cq-sm/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-sm/sidebar:content-main-end` (`.cq-sm/sidebar:content-main-end.cq-sm/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-sm/sidebar:content-main-center` (`.cq-sm/sidebar:content-main-center.cq-sm/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-sm/sidebar:content-main-{Wert}` (`.cq-sm/sidebar:content-main-{Wert}.cq-sm/sidebar:content-main-{Wert}`) | `justify-content: space-{Wert}` | `between`, `around`, `evenly` |
| `cq-sm/sidebar:items-cross-{Wert}` (`.cq-sm/sidebar:items-cross-{Wert}.cq-sm/sidebar:items-cross-{Wert}`) | `align-items: {Wert}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-sm/sidebar:gap-{Wert}` (`.cq-sm/sidebar:gap-{Wert}.cq-sm/sidebar:gap-{Wert}`) | `gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm/sidebar:row-gap-{Wert}` (`.cq-sm/sidebar:row-gap-{Wert}.cq-sm/sidebar:row-gap-{Wert}`) | `row-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm/sidebar:col-gap-{Wert}` (`.cq-sm/sidebar:col-gap-{Wert}.cq-sm/sidebar:col-gap-{Wert}`) | `column-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md:block` (`.cq-md:block.cq-md:block`) | `display: block` | — |
| `cq-md:inline-block` (`.cq-md:inline-block.cq-md:inline-block`) | `display: inline-block` | — |
| `cq-md:flex` (`.cq-md:flex.cq-md:flex`) | `display: flex` | — |
| `cq-md:inline-flex` (`.cq-md:inline-flex.cq-md:inline-flex`) | `display: inline-flex` | — |
| `cq-md:grid` (`.cq-md:grid.cq-md:grid`) | `display: grid` | — |
| `cq-md:hidden` (`.cq-md:hidden.cq-md:hidden`) | `display: none` | — |
| `cq-md:flex-row` (`.cq-md:flex-row.cq-md:flex-row`) | `flex-direction: row` | — |
| `cq-md:flex-col` (`.cq-md:flex-col.cq-md:flex-col`) | `flex-direction: column` | — |
| `cq-md:flex-row-reverse` (`.cq-md:flex-row-reverse.cq-md:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-md:flex-col-reverse` (`.cq-md:flex-col-reverse.cq-md:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-md:flex-wrap` (`.cq-md:flex-wrap.cq-md:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-md:flex-wrap-reverse` (`.cq-md:flex-wrap-reverse.cq-md:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-md:flex-nowrap` (`.cq-md:flex-nowrap.cq-md:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-md:grid-col-1` (`.cq-md:grid-col-1.cq-md:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-md:grid-col-{Wert}` (`.cq-md:grid-col-{Wert}.cq-md:grid-col-{Wert}`) | `grid-template-columns: repeat({Wert}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md:grid-col-none` (`.cq-md:grid-col-none.cq-md:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-md:grid-col-subgrid` (`.cq-md:grid-col-subgrid.cq-md:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-md:col-span-{Wert}` (`.cq-md:col-span-{Wert}.cq-md:col-span-{Wert}`) | `grid-column: span {Wert} / span {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md:col-span-full` (`.cq-md:col-span-full.cq-md:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-md:col-auto` (`.cq-md:col-auto.cq-md:col-auto`) | `grid-column: auto` | — |
| `cq-md:col-start-{Wert}` (`.cq-md:col-start-{Wert}.cq-md:col-start-{Wert}`) | `grid-column-start: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-md:order-{Wert}` (`.cq-md:order-{Wert}.cq-md:order-{Wert}`) | `order: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md:order-first` (`.cq-md:order-first.cq-md:order-first`) | `order: -9999` | — |
| `cq-md:order-last` (`.cq-md:order-last.cq-md:order-last`) | `order: 9999` | — |
| `cq-md:order-none` (`.cq-md:order-none.cq-md:order-none`) | `order: 0` | — |
| `cq-md:content-main-start` (`.cq-md:content-main-start.cq-md:content-main-start`) | `justify-content: flex-start` | — |
| `cq-md:content-main-end` (`.cq-md:content-main-end.cq-md:content-main-end`) | `justify-content: flex-end` | — |
| `cq-md:content-main-center` (`.cq-md:content-main-center.cq-md:content-main-center`) | `justify-content: center` | — |
| `cq-md:content-main-{Wert}` (`.cq-md:content-main-{Wert}.cq-md:content-main-{Wert}`) | `justify-content: space-{Wert}` | `between`, `around`, `evenly` |
| `cq-md:items-cross-{Wert}` (`.cq-md:items-cross-{Wert}.cq-md:items-cross-{Wert}`) | `align-items: {Wert}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-md:gap-{Wert}` (`.cq-md:gap-{Wert}.cq-md:gap-{Wert}`) | `gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md:row-gap-{Wert}` (`.cq-md:row-gap-{Wert}.cq-md:row-gap-{Wert}`) | `row-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md:col-gap-{Wert}` (`.cq-md:col-gap-{Wert}.cq-md:col-gap-{Wert}`) | `column-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md/sidebar:block` (`.cq-md/sidebar:block.cq-md/sidebar:block`) | `display: block` | — |
| `cq-md/sidebar:inline-block` (`.cq-md/sidebar:inline-block.cq-md/sidebar:inline-block`) | `display: inline-block` | — |
| `cq-md/sidebar:flex` (`.cq-md/sidebar:flex.cq-md/sidebar:flex`) | `display: flex` | — |
| `cq-md/sidebar:inline-flex` (`.cq-md/sidebar:inline-flex.cq-md/sidebar:inline-flex`) | `display: inline-flex` | — |
| `cq-md/sidebar:grid` (`.cq-md/sidebar:grid.cq-md/sidebar:grid`) | `display: grid` | — |
| `cq-md/sidebar:hidden` (`.cq-md/sidebar:hidden.cq-md/sidebar:hidden`) | `display: none` | — |
| `cq-md/sidebar:flex-row` (`.cq-md/sidebar:flex-row.cq-md/sidebar:flex-row`) | `flex-direction: row` | — |
| `cq-md/sidebar:flex-col` (`.cq-md/sidebar:flex-col.cq-md/sidebar:flex-col`) | `flex-direction: column` | — |
| `cq-md/sidebar:flex-row-reverse` (`.cq-md/sidebar:flex-row-reverse.cq-md/sidebar:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-md/sidebar:flex-col-reverse` (`.cq-md/sidebar:flex-col-reverse.cq-md/sidebar:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-md/sidebar:flex-wrap` (`.cq-md/sidebar:flex-wrap.cq-md/sidebar:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-md/sidebar:flex-wrap-reverse` (`.cq-md/sidebar:flex-wrap-reverse.cq-md/sidebar:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-md/sidebar:flex-nowrap` (`.cq-md/sidebar:flex-nowrap.cq-md/sidebar:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-md/sidebar:grid-col-1` (`.cq-md/sidebar:grid-col-1.cq-md/sidebar:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-md/sidebar:grid-col-{Wert}` (`.cq-md/sidebar:grid-col-{Wert}.cq-md/sidebar:grid-col-{Wert}`) | `grid-template-columns: repeat({Wert}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md/sidebar:grid-col-none` (`.cq-md/sidebar:grid-col-none.cq-md/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-md/sidebar:grid-col-subgrid` (`.cq-md/sidebar:grid-col-subgrid.cq-md/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-md/sidebar:col-span-{Wert}` (`.cq-md/sidebar:col-span-{Wert}.cq-md/sidebar:col-span-{Wert}`) | `grid-column: span {Wert} / span {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md/sidebar:col-span-full` (`.cq-md/sidebar:col-span-full.cq-md/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-md/sidebar:col-auto` (`.cq-md/sidebar:col-auto.cq-md/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-md/sidebar:col-start-{Wert}` (`.cq-md/sidebar:col-start-{Wert}.cq-md/sidebar:col-start-{Wert}`) | `grid-column-start: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-md/sidebar:order-{Wert}` (`.cq-md/sidebar:order-{Wert}.cq-md/sidebar:order-{Wert}`) | `order: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md/sidebar:order-first` (`.cq-md/sidebar:order-first.cq-md/sidebar:order-first`) | `order: -9999` | — |
| `cq-md/sidebar:order-last` (`.cq-md/sidebar:order-last.cq-md/sidebar:order-last`) | `order: 9999` | — |
| `cq-md/sidebar:order-none` (`.cq-md/sidebar:order-none.cq-md/sidebar:order-none`) | `order: 0` | — |
| `cq-md/sidebar:content-main-start` (`.cq-md/sidebar:content-main-start.cq-md/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-md/sidebar:content-main-end` (`.cq-md/sidebar:content-main-end.cq-md/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-md/sidebar:content-main-center` (`.cq-md/sidebar:content-main-center.cq-md/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-md/sidebar:content-main-{Wert}` (`.cq-md/sidebar:content-main-{Wert}.cq-md/sidebar:content-main-{Wert}`) | `justify-content: space-{Wert}` | `between`, `around`, `evenly` |
| `cq-md/sidebar:items-cross-{Wert}` (`.cq-md/sidebar:items-cross-{Wert}.cq-md/sidebar:items-cross-{Wert}`) | `align-items: {Wert}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-md/sidebar:gap-{Wert}` (`.cq-md/sidebar:gap-{Wert}.cq-md/sidebar:gap-{Wert}`) | `gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md/sidebar:row-gap-{Wert}` (`.cq-md/sidebar:row-gap-{Wert}.cq-md/sidebar:row-gap-{Wert}`) | `row-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md/sidebar:col-gap-{Wert}` (`.cq-md/sidebar:col-gap-{Wert}.cq-md/sidebar:col-gap-{Wert}`) | `column-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg:block` (`.cq-lg:block.cq-lg:block`) | `display: block` | — |
| `cq-lg:inline-block` (`.cq-lg:inline-block.cq-lg:inline-block`) | `display: inline-block` | — |
| `cq-lg:flex` (`.cq-lg:flex.cq-lg:flex`) | `display: flex` | — |
| `cq-lg:inline-flex` (`.cq-lg:inline-flex.cq-lg:inline-flex`) | `display: inline-flex` | — |
| `cq-lg:grid` (`.cq-lg:grid.cq-lg:grid`) | `display: grid` | — |
| `cq-lg:hidden` (`.cq-lg:hidden.cq-lg:hidden`) | `display: none` | — |
| `cq-lg:flex-row` (`.cq-lg:flex-row.cq-lg:flex-row`) | `flex-direction: row` | — |
| `cq-lg:flex-col` (`.cq-lg:flex-col.cq-lg:flex-col`) | `flex-direction: column` | — |
| `cq-lg:flex-row-reverse` (`.cq-lg:flex-row-reverse.cq-lg:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-lg:flex-col-reverse` (`.cq-lg:flex-col-reverse.cq-lg:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-lg:flex-wrap` (`.cq-lg:flex-wrap.cq-lg:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-lg:flex-wrap-reverse` (`.cq-lg:flex-wrap-reverse.cq-lg:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-lg:flex-nowrap` (`.cq-lg:flex-nowrap.cq-lg:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-lg:grid-col-1` (`.cq-lg:grid-col-1.cq-lg:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-lg:grid-col-{Wert}` (`.cq-lg:grid-col-{Wert}.cq-lg:grid-col-{Wert}`) | `grid-template-columns: repeat({Wert}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg:grid-col-none` (`.cq-lg:grid-col-none.cq-lg:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-lg:grid-col-subgrid` (`.cq-lg:grid-col-subgrid.cq-lg:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-lg:col-span-{Wert}` (`.cq-lg:col-span-{Wert}.cq-lg:col-span-{Wert}`) | `grid-column: span {Wert} / span {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg:col-span-full` (`.cq-lg:col-span-full.cq-lg:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-lg:col-auto` (`.cq-lg:col-auto.cq-lg:col-auto`) | `grid-column: auto` | — |
| `cq-lg:col-start-{Wert}` (`.cq-lg:col-start-{Wert}.cq-lg:col-start-{Wert}`) | `grid-column-start: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-lg:order-{Wert}` (`.cq-lg:order-{Wert}.cq-lg:order-{Wert}`) | `order: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg:order-first` (`.cq-lg:order-first.cq-lg:order-first`) | `order: -9999` | — |
| `cq-lg:order-last` (`.cq-lg:order-last.cq-lg:order-last`) | `order: 9999` | — |
| `cq-lg:order-none` (`.cq-lg:order-none.cq-lg:order-none`) | `order: 0` | — |
| `cq-lg:content-main-start` (`.cq-lg:content-main-start.cq-lg:content-main-start`) | `justify-content: flex-start` | — |
| `cq-lg:content-main-end` (`.cq-lg:content-main-end.cq-lg:content-main-end`) | `justify-content: flex-end` | — |
| `cq-lg:content-main-center` (`.cq-lg:content-main-center.cq-lg:content-main-center`) | `justify-content: center` | — |
| `cq-lg:content-main-{Wert}` (`.cq-lg:content-main-{Wert}.cq-lg:content-main-{Wert}`) | `justify-content: space-{Wert}` | `between`, `around`, `evenly` |
| `cq-lg:items-cross-{Wert}` (`.cq-lg:items-cross-{Wert}.cq-lg:items-cross-{Wert}`) | `align-items: {Wert}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-lg:gap-{Wert}` (`.cq-lg:gap-{Wert}.cq-lg:gap-{Wert}`) | `gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg:row-gap-{Wert}` (`.cq-lg:row-gap-{Wert}.cq-lg:row-gap-{Wert}`) | `row-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg:col-gap-{Wert}` (`.cq-lg:col-gap-{Wert}.cq-lg:col-gap-{Wert}`) | `column-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg/sidebar:block` (`.cq-lg/sidebar:block.cq-lg/sidebar:block`) | `display: block` | — |
| `cq-lg/sidebar:inline-block` (`.cq-lg/sidebar:inline-block.cq-lg/sidebar:inline-block`) | `display: inline-block` | — |
| `cq-lg/sidebar:flex` (`.cq-lg/sidebar:flex.cq-lg/sidebar:flex`) | `display: flex` | — |
| `cq-lg/sidebar:inline-flex` (`.cq-lg/sidebar:inline-flex.cq-lg/sidebar:inline-flex`) | `display: inline-flex` | — |
| `cq-lg/sidebar:grid` (`.cq-lg/sidebar:grid.cq-lg/sidebar:grid`) | `display: grid` | — |
| `cq-lg/sidebar:hidden` (`.cq-lg/sidebar:hidden.cq-lg/sidebar:hidden`) | `display: none` | — |
| `cq-lg/sidebar:flex-row` (`.cq-lg/sidebar:flex-row.cq-lg/sidebar:flex-row`) | `flex-direction: row` | — |
| `cq-lg/sidebar:flex-col` (`.cq-lg/sidebar:flex-col.cq-lg/sidebar:flex-col`) | `flex-direction: column` | — |
| `cq-lg/sidebar:flex-row-reverse` (`.cq-lg/sidebar:flex-row-reverse.cq-lg/sidebar:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-lg/sidebar:flex-col-reverse` (`.cq-lg/sidebar:flex-col-reverse.cq-lg/sidebar:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-lg/sidebar:flex-wrap` (`.cq-lg/sidebar:flex-wrap.cq-lg/sidebar:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-lg/sidebar:flex-wrap-reverse` (`.cq-lg/sidebar:flex-wrap-reverse.cq-lg/sidebar:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-lg/sidebar:flex-nowrap` (`.cq-lg/sidebar:flex-nowrap.cq-lg/sidebar:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-lg/sidebar:grid-col-1` (`.cq-lg/sidebar:grid-col-1.cq-lg/sidebar:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-lg/sidebar:grid-col-{Wert}` (`.cq-lg/sidebar:grid-col-{Wert}.cq-lg/sidebar:grid-col-{Wert}`) | `grid-template-columns: repeat({Wert}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg/sidebar:grid-col-none` (`.cq-lg/sidebar:grid-col-none.cq-lg/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-lg/sidebar:grid-col-subgrid` (`.cq-lg/sidebar:grid-col-subgrid.cq-lg/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-lg/sidebar:col-span-{Wert}` (`.cq-lg/sidebar:col-span-{Wert}.cq-lg/sidebar:col-span-{Wert}`) | `grid-column: span {Wert} / span {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg/sidebar:col-span-full` (`.cq-lg/sidebar:col-span-full.cq-lg/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-lg/sidebar:col-auto` (`.cq-lg/sidebar:col-auto.cq-lg/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-lg/sidebar:col-start-{Wert}` (`.cq-lg/sidebar:col-start-{Wert}.cq-lg/sidebar:col-start-{Wert}`) | `grid-column-start: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-lg/sidebar:order-{Wert}` (`.cq-lg/sidebar:order-{Wert}.cq-lg/sidebar:order-{Wert}`) | `order: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg/sidebar:order-first` (`.cq-lg/sidebar:order-first.cq-lg/sidebar:order-first`) | `order: -9999` | — |
| `cq-lg/sidebar:order-last` (`.cq-lg/sidebar:order-last.cq-lg/sidebar:order-last`) | `order: 9999` | — |
| `cq-lg/sidebar:order-none` (`.cq-lg/sidebar:order-none.cq-lg/sidebar:order-none`) | `order: 0` | — |
| `cq-lg/sidebar:content-main-start` (`.cq-lg/sidebar:content-main-start.cq-lg/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-lg/sidebar:content-main-end` (`.cq-lg/sidebar:content-main-end.cq-lg/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-lg/sidebar:content-main-center` (`.cq-lg/sidebar:content-main-center.cq-lg/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-lg/sidebar:content-main-{Wert}` (`.cq-lg/sidebar:content-main-{Wert}.cq-lg/sidebar:content-main-{Wert}`) | `justify-content: space-{Wert}` | `between`, `around`, `evenly` |
| `cq-lg/sidebar:items-cross-{Wert}` (`.cq-lg/sidebar:items-cross-{Wert}.cq-lg/sidebar:items-cross-{Wert}`) | `align-items: {Wert}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-lg/sidebar:gap-{Wert}` (`.cq-lg/sidebar:gap-{Wert}.cq-lg/sidebar:gap-{Wert}`) | `gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg/sidebar:row-gap-{Wert}` (`.cq-lg/sidebar:row-gap-{Wert}.cq-lg/sidebar:row-gap-{Wert}`) | `row-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg/sidebar:col-gap-{Wert}` (`.cq-lg/sidebar:col-gap-{Wert}.cq-lg/sidebar:col-gap-{Wert}`) | `column-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl:block` (`.cq-xl:block.cq-xl:block`) | `display: block` | — |
| `cq-xl:inline-block` (`.cq-xl:inline-block.cq-xl:inline-block`) | `display: inline-block` | — |
| `cq-xl:flex` (`.cq-xl:flex.cq-xl:flex`) | `display: flex` | — |
| `cq-xl:inline-flex` (`.cq-xl:inline-flex.cq-xl:inline-flex`) | `display: inline-flex` | — |
| `cq-xl:grid` (`.cq-xl:grid.cq-xl:grid`) | `display: grid` | — |
| `cq-xl:hidden` (`.cq-xl:hidden.cq-xl:hidden`) | `display: none` | — |
| `cq-xl:flex-row` (`.cq-xl:flex-row.cq-xl:flex-row`) | `flex-direction: row` | — |
| `cq-xl:flex-col` (`.cq-xl:flex-col.cq-xl:flex-col`) | `flex-direction: column` | — |
| `cq-xl:flex-row-reverse` (`.cq-xl:flex-row-reverse.cq-xl:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-xl:flex-col-reverse` (`.cq-xl:flex-col-reverse.cq-xl:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-xl:flex-wrap` (`.cq-xl:flex-wrap.cq-xl:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-xl:flex-wrap-reverse` (`.cq-xl:flex-wrap-reverse.cq-xl:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-xl:flex-nowrap` (`.cq-xl:flex-nowrap.cq-xl:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-xl:grid-col-1` (`.cq-xl:grid-col-1.cq-xl:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-xl:grid-col-{Wert}` (`.cq-xl:grid-col-{Wert}.cq-xl:grid-col-{Wert}`) | `grid-template-columns: repeat({Wert}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl:grid-col-none` (`.cq-xl:grid-col-none.cq-xl:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-xl:grid-col-subgrid` (`.cq-xl:grid-col-subgrid.cq-xl:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-xl:col-span-{Wert}` (`.cq-xl:col-span-{Wert}.cq-xl:col-span-{Wert}`) | `grid-column: span {Wert} / span {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl:col-span-full` (`.cq-xl:col-span-full.cq-xl:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-xl:col-auto` (`.cq-xl:col-auto.cq-xl:col-auto`) | `grid-column: auto` | — |
| `cq-xl:col-start-{Wert}` (`.cq-xl:col-start-{Wert}.cq-xl:col-start-{Wert}`) | `grid-column-start: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-xl:order-{Wert}` (`.cq-xl:order-{Wert}.cq-xl:order-{Wert}`) | `order: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl:order-first` (`.cq-xl:order-first.cq-xl:order-first`) | `order: -9999` | — |
| `cq-xl:order-last` (`.cq-xl:order-last.cq-xl:order-last`) | `order: 9999` | — |
| `cq-xl:order-none` (`.cq-xl:order-none.cq-xl:order-none`) | `order: 0` | — |
| `cq-xl:content-main-start` (`.cq-xl:content-main-start.cq-xl:content-main-start`) | `justify-content: flex-start` | — |
| `cq-xl:content-main-end` (`.cq-xl:content-main-end.cq-xl:content-main-end`) | `justify-content: flex-end` | — |
| `cq-xl:content-main-center` (`.cq-xl:content-main-center.cq-xl:content-main-center`) | `justify-content: center` | — |
| `cq-xl:content-main-{Wert}` (`.cq-xl:content-main-{Wert}.cq-xl:content-main-{Wert}`) | `justify-content: space-{Wert}` | `between`, `around`, `evenly` |
| `cq-xl:items-cross-{Wert}` (`.cq-xl:items-cross-{Wert}.cq-xl:items-cross-{Wert}`) | `align-items: {Wert}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-xl:gap-{Wert}` (`.cq-xl:gap-{Wert}.cq-xl:gap-{Wert}`) | `gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl:row-gap-{Wert}` (`.cq-xl:row-gap-{Wert}.cq-xl:row-gap-{Wert}`) | `row-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl:col-gap-{Wert}` (`.cq-xl:col-gap-{Wert}.cq-xl:col-gap-{Wert}`) | `column-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl/sidebar:block` (`.cq-xl/sidebar:block.cq-xl/sidebar:block`) | `display: block` | — |
| `cq-xl/sidebar:inline-block` (`.cq-xl/sidebar:inline-block.cq-xl/sidebar:inline-block`) | `display: inline-block` | — |
| `cq-xl/sidebar:flex` (`.cq-xl/sidebar:flex.cq-xl/sidebar:flex`) | `display: flex` | — |
| `cq-xl/sidebar:inline-flex` (`.cq-xl/sidebar:inline-flex.cq-xl/sidebar:inline-flex`) | `display: inline-flex` | — |
| `cq-xl/sidebar:grid` (`.cq-xl/sidebar:grid.cq-xl/sidebar:grid`) | `display: grid` | — |
| `cq-xl/sidebar:hidden` (`.cq-xl/sidebar:hidden.cq-xl/sidebar:hidden`) | `display: none` | — |
| `cq-xl/sidebar:flex-row` (`.cq-xl/sidebar:flex-row.cq-xl/sidebar:flex-row`) | `flex-direction: row` | — |
| `cq-xl/sidebar:flex-col` (`.cq-xl/sidebar:flex-col.cq-xl/sidebar:flex-col`) | `flex-direction: column` | — |
| `cq-xl/sidebar:flex-row-reverse` (`.cq-xl/sidebar:flex-row-reverse.cq-xl/sidebar:flex-row-reverse`) | `flex-direction: row-reverse` | — |
| `cq-xl/sidebar:flex-col-reverse` (`.cq-xl/sidebar:flex-col-reverse.cq-xl/sidebar:flex-col-reverse`) | `flex-direction: column-reverse` | — |
| `cq-xl/sidebar:flex-wrap` (`.cq-xl/sidebar:flex-wrap.cq-xl/sidebar:flex-wrap`) | `flex-wrap: wrap` | — |
| `cq-xl/sidebar:flex-wrap-reverse` (`.cq-xl/sidebar:flex-wrap-reverse.cq-xl/sidebar:flex-wrap-reverse`) | `flex-wrap: wrap-reverse` | — |
| `cq-xl/sidebar:flex-nowrap` (`.cq-xl/sidebar:flex-nowrap.cq-xl/sidebar:flex-nowrap`) | `flex-wrap: nowrap` | — |
| `cq-xl/sidebar:grid-col-1` (`.cq-xl/sidebar:grid-col-1.cq-xl/sidebar:grid-col-1`) | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `cq-xl/sidebar:grid-col-{Wert}` (`.cq-xl/sidebar:grid-col-{Wert}.cq-xl/sidebar:grid-col-{Wert}`) | `grid-template-columns: repeat({Wert}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl/sidebar:grid-col-none` (`.cq-xl/sidebar:grid-col-none.cq-xl/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-xl/sidebar:grid-col-subgrid` (`.cq-xl/sidebar:grid-col-subgrid.cq-xl/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-xl/sidebar:col-span-{Wert}` (`.cq-xl/sidebar:col-span-{Wert}.cq-xl/sidebar:col-span-{Wert}`) | `grid-column: span {Wert} / span {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl/sidebar:col-span-full` (`.cq-xl/sidebar:col-span-full.cq-xl/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-xl/sidebar:col-auto` (`.cq-xl/sidebar:col-auto.cq-xl/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-xl/sidebar:col-start-{Wert}` (`.cq-xl/sidebar:col-start-{Wert}.cq-xl/sidebar:col-start-{Wert}`) | `grid-column-start: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-xl/sidebar:order-{Wert}` (`.cq-xl/sidebar:order-{Wert}.cq-xl/sidebar:order-{Wert}`) | `order: {Wert}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl/sidebar:order-first` (`.cq-xl/sidebar:order-first.cq-xl/sidebar:order-first`) | `order: -9999` | — |
| `cq-xl/sidebar:order-last` (`.cq-xl/sidebar:order-last.cq-xl/sidebar:order-last`) | `order: 9999` | — |
| `cq-xl/sidebar:order-none` (`.cq-xl/sidebar:order-none.cq-xl/sidebar:order-none`) | `order: 0` | — |
| `cq-xl/sidebar:content-main-start` (`.cq-xl/sidebar:content-main-start.cq-xl/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-xl/sidebar:content-main-end` (`.cq-xl/sidebar:content-main-end.cq-xl/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-xl/sidebar:content-main-center` (`.cq-xl/sidebar:content-main-center.cq-xl/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-xl/sidebar:content-main-{Wert}` (`.cq-xl/sidebar:content-main-{Wert}.cq-xl/sidebar:content-main-{Wert}`) | `justify-content: space-{Wert}` | `between`, `around`, `evenly` |
| `cq-xl/sidebar:items-cross-{Wert}` (`.cq-xl/sidebar:items-cross-{Wert}.cq-xl/sidebar:items-cross-{Wert}`) | `align-items: {Wert}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-xl/sidebar:gap-{Wert}` (`.cq-xl/sidebar:gap-{Wert}.cq-xl/sidebar:gap-{Wert}`) | `gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl/sidebar:row-gap-{Wert}` (`.cq-xl/sidebar:row-gap-{Wert}.cq-xl/sidebar:row-gap-{Wert}`) | `row-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl/sidebar:col-gap-{Wert}` (`.cq-xl/sidebar:col-gap-{Wert}.cq-xl/sidebar:col-gap-{Wert}`) | `column-gap: var(--sf-space-{Wert})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

[Bedingungen](/de/guide/utilities/conditions/): Containerbreiten `cq-sm:`, `cq-sm/sidebar:`, `cq-md:`, `cq-md/sidebar:`, `cq-lg:`, `cq-lg/sidebar:`, `cq-xl:` und `cq-xl/sidebar:`. Breakpoint- und Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `cq-sm:block`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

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

In CSS wird der Schrägstrich im Namen mit einem Backslash maskiert: `var(--sf-space-1\/4)`.

## Verwendung

### Schwellenwerte

`cq-sm:` bis `cq-xl:` verwenden dieselben benannten Schwellenwerte wie die Breakpoints `sm:` bis `xl:`, messen jedoch die Containerbreite. Ein Präfix `cq-xxl:` gibt es nicht. `cq-*` gilt ab dem Schwellenwert aufwärts. Beginnen Sie daher bei der schmalsten Variante:

```html
<section class="query-container">
  <div class="grid grid-col-1 cq-sm:grid-col-2 cq-lg:grid-col-3 gap-1 cq-sm:gap-2">
    …
  </div>
</section>
```

### Welche Klassen unterstützen das Präfix?

Das Präfix steht nur für Layoutklassen zur Verfügung:

- Darstellung: `block`, `inline-block`, `flex`, `inline-flex`, `grid`, `hidden`.
- Richtung und Umbruch in Flexbox: `flex-row`, `flex-col` und ihre Varianten `-reverse`, `flex-wrap`, `flex-wrap-reverse`, `flex-nowrap`.
- Grid-Spalten: `grid-col-1` bis `grid-col-12`, `grid-col-none` und `grid-col-subgrid`.
- Ausrichtung: `justify-*` und `items-cross-*`.
- Abstände: `gap-*`, `row-gap-*`, `col-gap-*` von `0` bis `8` sowie `1/4`, `1/3`, `1/2`.

Die vollständige Liste steht in der Tabelle oben.

### Benannter Container

Ein benanntes Präfix wie `cq-sm/sidebar:` bezieht sich auf den nächsten Container `query-container/sidebar`, auch wenn dazwischen ein unbenannter Container liegt.

```html
<aside class="query-container/sidebar">
  <nav class="flex flex-col cq-sm/sidebar:flex-row gap-2">…</nav>
</aside>
```

## Einschränkungen

- Ohne einen Vorfahren mit `query-container` bleiben Klassen mit dem Präfix `cq-*` wirkungslos.
- Das Präfix `cq-*` lässt sich innerhalb derselben Klasse nicht mit einem Breakpoint- oder Zustandspräfix kombinieren. Es gibt daher keine Klasse `md:cq-sm:flex`.
- Klassen für Größen, Innen- und Außenabstände, Position und Farbe unterstützen das Präfix `cq-*` nicht.

## Siehe auch

- [Containerabfragen](/de/utilities/layout/query-container/)
- [Darstellung mit display](/de/utilities/layout/display/)
- [Anordnungsrichtung](/de/utilities/flex/flex-direction/)
- [Spaltendefinition für Grid](/de/utilities/grid/grid-template-columns/)
- [Bedingungen](/de/guide/utilities/conditions/)
