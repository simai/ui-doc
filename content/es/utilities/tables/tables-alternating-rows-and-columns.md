---
title: "Filas y columnas alternas"
description: "Aplica fondos alternos a las filas o las columnas para que el lector siga los datos con facilidad."
---

# Filas y columnas alternas

La clase `table-stripe` colorea las filas impares del cuerpo de la tabla y `table-stripe-col` colorea las columnas pares. Úsalas en tablas extensas o anchas donde sea fácil perder de vista una fila o una columna.

## Ejemplo

A la izquierda, franjas por filas. A la derecha, franjas por columnas.

:::example {id="utilities/tables/tables-alternating-rows-and-columns" label="table-stripe y table-stripe-col"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `table-stripe` | `.table-stripe > tbody > tr:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr[aria-selected=true]:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` | `.table-stripe-col > :not(caption) > tr > :nth-child(2n) { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr:hover > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr[aria-selected=true] > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-table-stripe-bg` | lo define el tema |
| `--sf-table-stripe-color` | lo define el tema |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |

## Uso

Aplica las clases a la tabla junto con `table`. `table` dibuja el fondo de la celda y las franjas modifican su variable.

```html
<table class="table table-stripe">…</table>
```

| Clase | Qué área tiene relleno |
| :--- | :--- |
| `table-stripe` | filas 1, 3, 5… de `tbody`, sin incluir el encabezado |
| `table-stripe-col` | columnas 2, 4… de todas las filas, incluido el encabezado |

El color de las franjas lo define `--sf-table-stripe-bg`. Su valor predeterminado es `var(--sf-surface-state-hover)`, la capa de resaltado al pasar el puntero al 4 %. `--sf-table-stripe-color` controla el color del texto en las franjas. El fondo semitransparente se distingue en cualquier superficie y en ambos temas.

## Limitaciones

- Las franjas prevalecen sobre `table-active` aplicado a una fila y tienen el mismo color. Consulta [Filas y celdas activas](/es/utilities/tables/tables-active-rows-and-cells/).
- La numeración de las filas vuelve a empezar en cada `tbody`.
- Sin prefijos de ancho de pantalla ni de estado.

## Véase también

- [Filas y celdas activas](/es/utilities/tables/tables-active-rows-and-cells/)
- [Valores predeterminados de las tablas](/es/utilities/tables/tables-default-parameters/)
