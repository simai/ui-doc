---
title: "Filas y celdas activas"
description: "Resalta la fila o celda seleccionada y la fila situada bajo el puntero."
---

# Filas y celdas activas

La clase `table-active` aplica el fondo de selección a una fila o celda y `table-hover` resalta la fila al pasar el puntero. Úsalas en tablas donde hacer clic permite seleccionar o abrir una fila.

## Ejemplo

### Fila y celda seleccionadas

Aplica `table-active` a un elemento `tr` para resaltar toda la fila o a un elemento `td` para resaltar una sola celda.

:::example {id="utilities/tables/tables-active-rows-and-cells" label="table-active en la fila y en la celda"}
:::

### Fila bajo el puntero

Pase el puntero sobre la fila de la tabla con clase `table-hover`.

:::example {id="utilities/tables/tables-active-rows-and-cells-hover" label="table-hover"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `table-active` | `--sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg); .table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; tr.table-active > :first-child { box-shadow: inset calc(var(--sf-px) * 2) 0 0 var(--sf-primary) }` | — |
| `table-stripe` | `:is(.table-stripe, .table-stripe-col) > :not(caption) > tr.table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; :is(.table-stripe, .table-stripe-col) > :not(caption) > tr > .table-active:nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr.table-active:nth-of-type(odd) > :nth-child(n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` (`.table-stripe-col > :not(caption) > tr.table-active > :nth-child(2n)`) | `--sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg)` | — |
| `table-hover` | `.table-hover > tbody > tr:hover > * { --sf-table-accent-bg: var(--sf-table-hover-bg); color: var(--sf-table-hover-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-hover.table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-table-active-bg` | lo define el tema |
| `--sf-table-active-color` | lo define el tema |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-px` | `1px` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-table-hover-bg` | lo define el tema |
| `--sf-table-hover-color` | lo define el tema |

## Uso

Ambas clases funcionan dentro de una tabla con `table`. `table` dibuja el fondo de la celda y estas clases modifican su variable `--sf-table-accent-bg`.

```html
<table class="table table-hover">
  <tbody>
    <tr class="table-active" aria-selected="true">…</tr>
    <tr>…</tr>
  </tbody>
</table>
```

Aplica `table-hover` a la tabla para resaltar las filas de `tbody` al pasar el puntero. El encabezado mantiene su aspecto. Aplica `table-active` a la fila o celda seleccionada.

Las variables de la tabla definen los colores:

| Variable | Valor de la clase `table` |
| :--- | :--- |
| `--sf-table-active-bg` | `var(--sf-surface-state-select)` |
| `--sf-table-active-color` | `var(--sf-on-surface)` |
| `--sf-table-hover-bg` | `var(--sf-surface-state-hover)` |
| `--sf-table-hover-color` | `var(--sf-on-surface)` |

## Limitaciones

- El fondo de selección coincide con el de las franjas [`table-stripe`](/es/utilities/tables/tables-alternating-rows-and-columns/), por lo que una fila seleccionada puede parecer otra franja. Las franjas y el resaltado al pasar el puntero colorean las celdas y prevalecen sobre `table-active` aplicado a la fila. En estas tablas, aplica `table-active` a las celdas.
- El resaltado solo aporta una señal visual. Indica también la selección a los lectores de pantalla, por ejemplo con `aria-selected="true"` en una tabla con la función `grid`.
- Sin prefijos de ancho de pantalla ni de estado. `table-hover` ya responde al puntero.

## Véase también

- [Filas y columnas alternas](/es/utilities/tables/tables-alternating-rows-and-columns/)
- [Valores predeterminados de las tablas](/es/utilities/tables/tables-default-parameters/)
