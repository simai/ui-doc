---
title: "Diseño según el contenedor"
description: "Adapta la disposición, las columnas, la alineación y el espaciado al ancho del contenedor de consulta más cercano."
---

# Diseño según el contenedor

Los prefijos `cq-sm:`, `cq-md:`, `cq-lg:` y `cq-xl:` activan la clase cuando el [`query-container`](/es/utilities/layout/query-container/) más cercano alcanza el ancho indicado. Úsalos para bloques que pueden aparecer en columnas de distintos tamaños y deben adaptarse al espacio disponible.

## Ejemplo

### Dirección y columnas

Arrastra la esquina inferior derecha del contenedor de borde discontinuo para cambiar su ancho. A partir de `sm`, los elementos de la primera fila se colocan uno al lado del otro y la cuadrícula pasa a dos columnas. A partir de `md`, pasa a cuatro.

:::example {id="utilities/layout/query-layout" label="cq-sm:flex-row, cq-sm:grid-col-2 y cq-md:grid-col-4"}
:::

### Alineación, espaciado y ocultación

Reduce el ancho del contenedor. En una cabecera estrecha, el título y la acción quedan uno debajo del otro. A partir de `sm`, pasan a extremos opuestos, se centran en altura y aumenta la separación. En la segunda fila, a partir de `sm`, uno de los ejemplos se oculta y el otro aparece. En el marcado se establece `cq-sm:content-main-between`; la tabla que sigue nombra la misma clase con el nombre de la tabla de estilos, `cq-sm:content-main-between`, al que el Loader convierte la entrada de marcación.

:::example {id="utilities/layout/query-layout-align" label="cq-sm:content-main-between, cq-sm:gap-3 y cq-sm:hidden"}
:::

## Clases

| Clase | CSS | Valores |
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
| `cq-sm:grid-col-{valor}` (`.cq-sm:grid-col-{valor}.cq-sm:grid-col-{valor}`) | `grid-template-columns: repeat({valor}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm:grid-col-none` (`.cq-sm:grid-col-none.cq-sm:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-sm:grid-col-subgrid` (`.cq-sm:grid-col-subgrid.cq-sm:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-sm:col-span-{valor}` (`.cq-sm:col-span-{valor}.cq-sm:col-span-{valor}`) | `grid-column: span {valor} / span {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm:col-span-full` (`.cq-sm:col-span-full.cq-sm:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-sm:col-auto` (`.cq-sm:col-auto.cq-sm:col-auto`) | `grid-column: auto` | — |
| `cq-sm:col-start-{valor}` (`.cq-sm:col-start-{valor}.cq-sm:col-start-{valor}`) | `grid-column-start: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-sm:order-{valor}` (`.cq-sm:order-{valor}.cq-sm:order-{valor}`) | `order: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm:order-first` (`.cq-sm:order-first.cq-sm:order-first`) | `order: -9999` | — |
| `cq-sm:order-last` (`.cq-sm:order-last.cq-sm:order-last`) | `order: 9999` | — |
| `cq-sm:order-none` (`.cq-sm:order-none.cq-sm:order-none`) | `order: 0` | — |
| `cq-sm:content-main-start` (`.cq-sm:content-main-start.cq-sm:content-main-start`) | `justify-content: flex-start` | — |
| `cq-sm:content-main-end` (`.cq-sm:content-main-end.cq-sm:content-main-end`) | `justify-content: flex-end` | — |
| `cq-sm:content-main-center` (`.cq-sm:content-main-center.cq-sm:content-main-center`) | `justify-content: center` | — |
| `cq-sm:content-main-{valor}` (`.cq-sm:content-main-{valor}.cq-sm:content-main-{valor}`) | `justify-content: space-{valor}` | `between`, `around`, `evenly` |
| `cq-sm:items-cross-{valor}` (`.cq-sm:items-cross-{valor}.cq-sm:items-cross-{valor}`) | `align-items: {valor}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-sm:gap-{valor}` (`.cq-sm:gap-{valor}.cq-sm:gap-{valor}`) | `gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm:row-gap-{valor}` (`.cq-sm:row-gap-{valor}.cq-sm:row-gap-{valor}`) | `row-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm:col-gap-{valor}` (`.cq-sm:col-gap-{valor}.cq-sm:col-gap-{valor}`) | `column-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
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
| `cq-sm/sidebar:grid-col-{valor}` (`.cq-sm/sidebar:grid-col-{valor}.cq-sm/sidebar:grid-col-{valor}`) | `grid-template-columns: repeat({valor}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm/sidebar:grid-col-none` (`.cq-sm/sidebar:grid-col-none.cq-sm/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-sm/sidebar:grid-col-subgrid` (`.cq-sm/sidebar:grid-col-subgrid.cq-sm/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-sm/sidebar:col-span-{valor}` (`.cq-sm/sidebar:col-span-{valor}.cq-sm/sidebar:col-span-{valor}`) | `grid-column: span {valor} / span {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm/sidebar:col-span-full` (`.cq-sm/sidebar:col-span-full.cq-sm/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-sm/sidebar:col-auto` (`.cq-sm/sidebar:col-auto.cq-sm/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-sm/sidebar:col-start-{valor}` (`.cq-sm/sidebar:col-start-{valor}.cq-sm/sidebar:col-start-{valor}`) | `grid-column-start: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-sm/sidebar:order-{valor}` (`.cq-sm/sidebar:order-{valor}.cq-sm/sidebar:order-{valor}`) | `order: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-sm/sidebar:order-first` (`.cq-sm/sidebar:order-first.cq-sm/sidebar:order-first`) | `order: -9999` | — |
| `cq-sm/sidebar:order-last` (`.cq-sm/sidebar:order-last.cq-sm/sidebar:order-last`) | `order: 9999` | — |
| `cq-sm/sidebar:order-none` (`.cq-sm/sidebar:order-none.cq-sm/sidebar:order-none`) | `order: 0` | — |
| `cq-sm/sidebar:content-main-start` (`.cq-sm/sidebar:content-main-start.cq-sm/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-sm/sidebar:content-main-end` (`.cq-sm/sidebar:content-main-end.cq-sm/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-sm/sidebar:content-main-center` (`.cq-sm/sidebar:content-main-center.cq-sm/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-sm/sidebar:content-main-{valor}` (`.cq-sm/sidebar:content-main-{valor}.cq-sm/sidebar:content-main-{valor}`) | `justify-content: space-{valor}` | `between`, `around`, `evenly` |
| `cq-sm/sidebar:items-cross-{valor}` (`.cq-sm/sidebar:items-cross-{valor}.cq-sm/sidebar:items-cross-{valor}`) | `align-items: {valor}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-sm/sidebar:gap-{valor}` (`.cq-sm/sidebar:gap-{valor}.cq-sm/sidebar:gap-{valor}`) | `gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm/sidebar:row-gap-{valor}` (`.cq-sm/sidebar:row-gap-{valor}.cq-sm/sidebar:row-gap-{valor}`) | `row-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-sm/sidebar:col-gap-{valor}` (`.cq-sm/sidebar:col-gap-{valor}.cq-sm/sidebar:col-gap-{valor}`) | `column-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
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
| `cq-md:grid-col-{valor}` (`.cq-md:grid-col-{valor}.cq-md:grid-col-{valor}`) | `grid-template-columns: repeat({valor}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md:grid-col-none` (`.cq-md:grid-col-none.cq-md:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-md:grid-col-subgrid` (`.cq-md:grid-col-subgrid.cq-md:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-md:col-span-{valor}` (`.cq-md:col-span-{valor}.cq-md:col-span-{valor}`) | `grid-column: span {valor} / span {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md:col-span-full` (`.cq-md:col-span-full.cq-md:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-md:col-auto` (`.cq-md:col-auto.cq-md:col-auto`) | `grid-column: auto` | — |
| `cq-md:col-start-{valor}` (`.cq-md:col-start-{valor}.cq-md:col-start-{valor}`) | `grid-column-start: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-md:order-{valor}` (`.cq-md:order-{valor}.cq-md:order-{valor}`) | `order: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md:order-first` (`.cq-md:order-first.cq-md:order-first`) | `order: -9999` | — |
| `cq-md:order-last` (`.cq-md:order-last.cq-md:order-last`) | `order: 9999` | — |
| `cq-md:order-none` (`.cq-md:order-none.cq-md:order-none`) | `order: 0` | — |
| `cq-md:content-main-start` (`.cq-md:content-main-start.cq-md:content-main-start`) | `justify-content: flex-start` | — |
| `cq-md:content-main-end` (`.cq-md:content-main-end.cq-md:content-main-end`) | `justify-content: flex-end` | — |
| `cq-md:content-main-center` (`.cq-md:content-main-center.cq-md:content-main-center`) | `justify-content: center` | — |
| `cq-md:content-main-{valor}` (`.cq-md:content-main-{valor}.cq-md:content-main-{valor}`) | `justify-content: space-{valor}` | `between`, `around`, `evenly` |
| `cq-md:items-cross-{valor}` (`.cq-md:items-cross-{valor}.cq-md:items-cross-{valor}`) | `align-items: {valor}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-md:gap-{valor}` (`.cq-md:gap-{valor}.cq-md:gap-{valor}`) | `gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md:row-gap-{valor}` (`.cq-md:row-gap-{valor}.cq-md:row-gap-{valor}`) | `row-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md:col-gap-{valor}` (`.cq-md:col-gap-{valor}.cq-md:col-gap-{valor}`) | `column-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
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
| `cq-md/sidebar:grid-col-{valor}` (`.cq-md/sidebar:grid-col-{valor}.cq-md/sidebar:grid-col-{valor}`) | `grid-template-columns: repeat({valor}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md/sidebar:grid-col-none` (`.cq-md/sidebar:grid-col-none.cq-md/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-md/sidebar:grid-col-subgrid` (`.cq-md/sidebar:grid-col-subgrid.cq-md/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-md/sidebar:col-span-{valor}` (`.cq-md/sidebar:col-span-{valor}.cq-md/sidebar:col-span-{valor}`) | `grid-column: span {valor} / span {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md/sidebar:col-span-full` (`.cq-md/sidebar:col-span-full.cq-md/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-md/sidebar:col-auto` (`.cq-md/sidebar:col-auto.cq-md/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-md/sidebar:col-start-{valor}` (`.cq-md/sidebar:col-start-{valor}.cq-md/sidebar:col-start-{valor}`) | `grid-column-start: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-md/sidebar:order-{valor}` (`.cq-md/sidebar:order-{valor}.cq-md/sidebar:order-{valor}`) | `order: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-md/sidebar:order-first` (`.cq-md/sidebar:order-first.cq-md/sidebar:order-first`) | `order: -9999` | — |
| `cq-md/sidebar:order-last` (`.cq-md/sidebar:order-last.cq-md/sidebar:order-last`) | `order: 9999` | — |
| `cq-md/sidebar:order-none` (`.cq-md/sidebar:order-none.cq-md/sidebar:order-none`) | `order: 0` | — |
| `cq-md/sidebar:content-main-start` (`.cq-md/sidebar:content-main-start.cq-md/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-md/sidebar:content-main-end` (`.cq-md/sidebar:content-main-end.cq-md/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-md/sidebar:content-main-center` (`.cq-md/sidebar:content-main-center.cq-md/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-md/sidebar:content-main-{valor}` (`.cq-md/sidebar:content-main-{valor}.cq-md/sidebar:content-main-{valor}`) | `justify-content: space-{valor}` | `between`, `around`, `evenly` |
| `cq-md/sidebar:items-cross-{valor}` (`.cq-md/sidebar:items-cross-{valor}.cq-md/sidebar:items-cross-{valor}`) | `align-items: {valor}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-md/sidebar:gap-{valor}` (`.cq-md/sidebar:gap-{valor}.cq-md/sidebar:gap-{valor}`) | `gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md/sidebar:row-gap-{valor}` (`.cq-md/sidebar:row-gap-{valor}.cq-md/sidebar:row-gap-{valor}`) | `row-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-md/sidebar:col-gap-{valor}` (`.cq-md/sidebar:col-gap-{valor}.cq-md/sidebar:col-gap-{valor}`) | `column-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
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
| `cq-lg:grid-col-{valor}` (`.cq-lg:grid-col-{valor}.cq-lg:grid-col-{valor}`) | `grid-template-columns: repeat({valor}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg:grid-col-none` (`.cq-lg:grid-col-none.cq-lg:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-lg:grid-col-subgrid` (`.cq-lg:grid-col-subgrid.cq-lg:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-lg:col-span-{valor}` (`.cq-lg:col-span-{valor}.cq-lg:col-span-{valor}`) | `grid-column: span {valor} / span {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg:col-span-full` (`.cq-lg:col-span-full.cq-lg:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-lg:col-auto` (`.cq-lg:col-auto.cq-lg:col-auto`) | `grid-column: auto` | — |
| `cq-lg:col-start-{valor}` (`.cq-lg:col-start-{valor}.cq-lg:col-start-{valor}`) | `grid-column-start: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-lg:order-{valor}` (`.cq-lg:order-{valor}.cq-lg:order-{valor}`) | `order: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg:order-first` (`.cq-lg:order-first.cq-lg:order-first`) | `order: -9999` | — |
| `cq-lg:order-last` (`.cq-lg:order-last.cq-lg:order-last`) | `order: 9999` | — |
| `cq-lg:order-none` (`.cq-lg:order-none.cq-lg:order-none`) | `order: 0` | — |
| `cq-lg:content-main-start` (`.cq-lg:content-main-start.cq-lg:content-main-start`) | `justify-content: flex-start` | — |
| `cq-lg:content-main-end` (`.cq-lg:content-main-end.cq-lg:content-main-end`) | `justify-content: flex-end` | — |
| `cq-lg:content-main-center` (`.cq-lg:content-main-center.cq-lg:content-main-center`) | `justify-content: center` | — |
| `cq-lg:content-main-{valor}` (`.cq-lg:content-main-{valor}.cq-lg:content-main-{valor}`) | `justify-content: space-{valor}` | `between`, `around`, `evenly` |
| `cq-lg:items-cross-{valor}` (`.cq-lg:items-cross-{valor}.cq-lg:items-cross-{valor}`) | `align-items: {valor}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-lg:gap-{valor}` (`.cq-lg:gap-{valor}.cq-lg:gap-{valor}`) | `gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg:row-gap-{valor}` (`.cq-lg:row-gap-{valor}.cq-lg:row-gap-{valor}`) | `row-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg:col-gap-{valor}` (`.cq-lg:col-gap-{valor}.cq-lg:col-gap-{valor}`) | `column-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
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
| `cq-lg/sidebar:grid-col-{valor}` (`.cq-lg/sidebar:grid-col-{valor}.cq-lg/sidebar:grid-col-{valor}`) | `grid-template-columns: repeat({valor}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg/sidebar:grid-col-none` (`.cq-lg/sidebar:grid-col-none.cq-lg/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-lg/sidebar:grid-col-subgrid` (`.cq-lg/sidebar:grid-col-subgrid.cq-lg/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-lg/sidebar:col-span-{valor}` (`.cq-lg/sidebar:col-span-{valor}.cq-lg/sidebar:col-span-{valor}`) | `grid-column: span {valor} / span {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg/sidebar:col-span-full` (`.cq-lg/sidebar:col-span-full.cq-lg/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-lg/sidebar:col-auto` (`.cq-lg/sidebar:col-auto.cq-lg/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-lg/sidebar:col-start-{valor}` (`.cq-lg/sidebar:col-start-{valor}.cq-lg/sidebar:col-start-{valor}`) | `grid-column-start: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-lg/sidebar:order-{valor}` (`.cq-lg/sidebar:order-{valor}.cq-lg/sidebar:order-{valor}`) | `order: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-lg/sidebar:order-first` (`.cq-lg/sidebar:order-first.cq-lg/sidebar:order-first`) | `order: -9999` | — |
| `cq-lg/sidebar:order-last` (`.cq-lg/sidebar:order-last.cq-lg/sidebar:order-last`) | `order: 9999` | — |
| `cq-lg/sidebar:order-none` (`.cq-lg/sidebar:order-none.cq-lg/sidebar:order-none`) | `order: 0` | — |
| `cq-lg/sidebar:content-main-start` (`.cq-lg/sidebar:content-main-start.cq-lg/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-lg/sidebar:content-main-end` (`.cq-lg/sidebar:content-main-end.cq-lg/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-lg/sidebar:content-main-center` (`.cq-lg/sidebar:content-main-center.cq-lg/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-lg/sidebar:content-main-{valor}` (`.cq-lg/sidebar:content-main-{valor}.cq-lg/sidebar:content-main-{valor}`) | `justify-content: space-{valor}` | `between`, `around`, `evenly` |
| `cq-lg/sidebar:items-cross-{valor}` (`.cq-lg/sidebar:items-cross-{valor}.cq-lg/sidebar:items-cross-{valor}`) | `align-items: {valor}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-lg/sidebar:gap-{valor}` (`.cq-lg/sidebar:gap-{valor}.cq-lg/sidebar:gap-{valor}`) | `gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg/sidebar:row-gap-{valor}` (`.cq-lg/sidebar:row-gap-{valor}.cq-lg/sidebar:row-gap-{valor}`) | `row-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-lg/sidebar:col-gap-{valor}` (`.cq-lg/sidebar:col-gap-{valor}.cq-lg/sidebar:col-gap-{valor}`) | `column-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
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
| `cq-xl:grid-col-{valor}` (`.cq-xl:grid-col-{valor}.cq-xl:grid-col-{valor}`) | `grid-template-columns: repeat({valor}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl:grid-col-none` (`.cq-xl:grid-col-none.cq-xl:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-xl:grid-col-subgrid` (`.cq-xl:grid-col-subgrid.cq-xl:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-xl:col-span-{valor}` (`.cq-xl:col-span-{valor}.cq-xl:col-span-{valor}`) | `grid-column: span {valor} / span {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl:col-span-full` (`.cq-xl:col-span-full.cq-xl:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-xl:col-auto` (`.cq-xl:col-auto.cq-xl:col-auto`) | `grid-column: auto` | — |
| `cq-xl:col-start-{valor}` (`.cq-xl:col-start-{valor}.cq-xl:col-start-{valor}`) | `grid-column-start: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-xl:order-{valor}` (`.cq-xl:order-{valor}.cq-xl:order-{valor}`) | `order: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl:order-first` (`.cq-xl:order-first.cq-xl:order-first`) | `order: -9999` | — |
| `cq-xl:order-last` (`.cq-xl:order-last.cq-xl:order-last`) | `order: 9999` | — |
| `cq-xl:order-none` (`.cq-xl:order-none.cq-xl:order-none`) | `order: 0` | — |
| `cq-xl:content-main-start` (`.cq-xl:content-main-start.cq-xl:content-main-start`) | `justify-content: flex-start` | — |
| `cq-xl:content-main-end` (`.cq-xl:content-main-end.cq-xl:content-main-end`) | `justify-content: flex-end` | — |
| `cq-xl:content-main-center` (`.cq-xl:content-main-center.cq-xl:content-main-center`) | `justify-content: center` | — |
| `cq-xl:content-main-{valor}` (`.cq-xl:content-main-{valor}.cq-xl:content-main-{valor}`) | `justify-content: space-{valor}` | `between`, `around`, `evenly` |
| `cq-xl:items-cross-{valor}` (`.cq-xl:items-cross-{valor}.cq-xl:items-cross-{valor}`) | `align-items: {valor}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-xl:gap-{valor}` (`.cq-xl:gap-{valor}.cq-xl:gap-{valor}`) | `gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl:row-gap-{valor}` (`.cq-xl:row-gap-{valor}.cq-xl:row-gap-{valor}`) | `row-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl:col-gap-{valor}` (`.cq-xl:col-gap-{valor}.cq-xl:col-gap-{valor}`) | `column-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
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
| `cq-xl/sidebar:grid-col-{valor}` (`.cq-xl/sidebar:grid-col-{valor}.cq-xl/sidebar:grid-col-{valor}`) | `grid-template-columns: repeat({valor}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl/sidebar:grid-col-none` (`.cq-xl/sidebar:grid-col-none.cq-xl/sidebar:grid-col-none`) | `grid-template-columns: none` | — |
| `cq-xl/sidebar:grid-col-subgrid` (`.cq-xl/sidebar:grid-col-subgrid.cq-xl/sidebar:grid-col-subgrid`) | `grid-template-columns: subgrid` | — |
| `cq-xl/sidebar:col-span-{valor}` (`.cq-xl/sidebar:col-span-{valor}.cq-xl/sidebar:col-span-{valor}`) | `grid-column: span {valor} / span {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl/sidebar:col-span-full` (`.cq-xl/sidebar:col-span-full.cq-xl/sidebar:col-span-full`) | `grid-column: 1 / -1` | — |
| `cq-xl/sidebar:col-auto` (`.cq-xl/sidebar:col-auto.cq-xl/sidebar:col-auto`) | `grid-column: auto` | — |
| `cq-xl/sidebar:col-start-{valor}` (`.cq-xl/sidebar:col-start-{valor}.cq-xl/sidebar:col-start-{valor}`) | `grid-column-start: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `auto` |
| `cq-xl/sidebar:order-{valor}` (`.cq-xl/sidebar:order-{valor}.cq-xl/sidebar:order-{valor}`) | `order: {valor}` | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `cq-xl/sidebar:order-first` (`.cq-xl/sidebar:order-first.cq-xl/sidebar:order-first`) | `order: -9999` | — |
| `cq-xl/sidebar:order-last` (`.cq-xl/sidebar:order-last.cq-xl/sidebar:order-last`) | `order: 9999` | — |
| `cq-xl/sidebar:order-none` (`.cq-xl/sidebar:order-none.cq-xl/sidebar:order-none`) | `order: 0` | — |
| `cq-xl/sidebar:content-main-start` (`.cq-xl/sidebar:content-main-start.cq-xl/sidebar:content-main-start`) | `justify-content: flex-start` | — |
| `cq-xl/sidebar:content-main-end` (`.cq-xl/sidebar:content-main-end.cq-xl/sidebar:content-main-end`) | `justify-content: flex-end` | — |
| `cq-xl/sidebar:content-main-center` (`.cq-xl/sidebar:content-main-center.cq-xl/sidebar:content-main-center`) | `justify-content: center` | — |
| `cq-xl/sidebar:content-main-{valor}` (`.cq-xl/sidebar:content-main-{valor}.cq-xl/sidebar:content-main-{valor}`) | `justify-content: space-{valor}` | `between`, `around`, `evenly` |
| `cq-xl/sidebar:items-cross-{valor}` (`.cq-xl/sidebar:items-cross-{valor}.cq-xl/sidebar:items-cross-{valor}`) | `align-items: {valor}` | `start`, `end`, `center`, `baseline`, `stretch` |
| `cq-xl/sidebar:gap-{valor}` (`.cq-xl/sidebar:gap-{valor}.cq-xl/sidebar:gap-{valor}`) | `gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl/sidebar:row-gap-{valor}` (`.cq-xl/sidebar:row-gap-{valor}.cq-xl/sidebar:row-gap-{valor}`) | `row-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `cq-xl/sidebar:col-gap-{valor}` (`.cq-xl/sidebar:col-gap-{valor}.cq-xl/sidebar:col-gap-{valor}`) | `column-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado. Anchos del contenedor: `cq-sm:`, `cq-sm/sidebar:`, `cq-md:`, `cq-md/sidebar:`, `cq-lg:`, `cq-lg/sidebar:`, `cq-xl:` y `cq-xl/sidebar:`. Ejemplo: `cq-sm:block`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; a partir del ancho lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; a partir del ancho lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; a partir del ancho lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); a partir del ancho lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); a partir del ancho lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); a partir del ancho lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); a partir del ancho lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); a partir del ancho lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); a partir del ancho lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); a partir del ancho lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); a partir del ancho lg: var(--sf-e0)` |

En CSS, escapa la barra del nombre de la clase: `var(--sf-space-1\/4)`.

## Uso

### Umbrales

`cq-sm:` … `cq-xl:` se activan con los mismos umbrales nombrados que los prefijos de ancho de pantalla `sm:` … `xl:`, pero miden el ancho del contenedor. El prefijo `cq-xxl:` no existe. Al igual que los prefijos de ancho de pantalla, `cq-*` se aplica a partir de umbral y más allá, por lo que las clases se cargan de ancho estrecho a ancho amplio:

```html
<section class="query-container">
  <div class="grid grid-col-1 cq-sm:grid-col-2 cq-lg:grid-col-3 gap-1 cq-sm:gap-2">
    …
  </div>
</section>
```

### Clases que admiten el prefijo

El prefijo existe solo en las clases de marcado:

- visualización: `block`, `inline-block`, `flex`, `inline-flex`, `grid` y `hidden`;
- Dirección y desplazamiento del flex: `flex-row`, `flex-col`, sus variantes `-reverse`, `flex-wrap`, `flex-wrap-reverse`, `flex-nowrap`;
- Columnas de cuadrícula: `grid-col-1` … `grid-col-12`, `grid-col-none`, `grid-col-subgrid`;
- alineación: `justify-*` y `items-cross-*`;
- Intervalos: `gap-*`, `row-gap-*`, `col-gap-*`, desde `0` hasta `8`, así como `1/4`, `1/3`, `1/2`.

Consulta la lista completa en la tabla anterior.

### Contenedor con nombre

El prefijo con nombre, por ejemplo `cq-sm/sidebar:`, mide el contenedor más cercano `query-container/sidebar`, incluso si entre ellos hay un contenedor anónimo.

```html
<aside class="query-container/sidebar">
  <nav class="flex flex-col cq-sm/sidebar:flex-row gap-2">…</nav>
</aside>
```

## Limitaciones

- Las clases con el prefijo `cq-*` solo se activan si hay un elemento antecesor con `query-container`.
- `cq-*` no se combina con el prefijo de ancho de pantalla o del estado en una misma clase: `md:cq-sm:flex` no existe.
- Los tamaños, los márgenes internos y externos, la posición y el color no adoptan el prefijo `cq-*`.

## Véase también

- [Consultas de contenedor](/es/utilities/layout/query-container/)
- [Modo de visualización](/es/utilities/layout/display/)
- [Dirección de los elementos flexibles](/es/utilities/flex/flex-direction/)
- [Plantilla de columnas](/es/utilities/grid/grid-template-columns/)
- [Condiciones](/es/guide/utilities/conditions/)
