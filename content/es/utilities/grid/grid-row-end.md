---
title: "Línea final de fila"
description: "Establece la línea de cuadrícula en la que el elemento finaliza verticalmente."
---

# Línea final de fila

Las clases `row-end-*` definen `grid-row-end` — la línea de cuadrícula en la que el elemento finaliza verticalmente. Usa estas clases junto con [`row-start-*`](/es/utilities/grid/grid-row-start/) cuando sea más conveniente nombrar el inicio y el final del elemento que su altura.

## Ejemplo

### Inicio y fin

Cuadrícula de tres columnas. `row-start-1 row-end-3` ocupa las filas desde la primera hasta la segunda: la línea `3` corresponde al borde inferior de la segunda fila.

:::example {id="utilities/grid/grid-row-end" label="row-start-1 row-end-3 y row-start-2 row-end-4"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `row-end-1` | `grid-row-end: 1` | — |
| `grid-row-end-1` | `grid-row-end: 1` | — |
| `row-end-2` | `grid-row-end: 2` | — |
| `grid-row-end-2` | `grid-row-end: 2` | — |
| `row-end-3` | `grid-row-end: 3` | — |
| `grid-row-end-3` | `grid-row-end: 3` | — |
| `row-end-4` | `grid-row-end: 4` | — |
| `grid-row-end-4` | `grid-row-end: 4` | — |
| `row-end-5` | `grid-row-end: 5` | — |
| `grid-row-end-5` | `grid-row-end: 5` | — |
| `row-end-6` | `grid-row-end: 6` | — |
| `grid-row-end-6` | `grid-row-end: 6` | — |
| `row-end-7` | `grid-row-end: 7` | — |
| `grid-row-end-7` | `grid-row-end: 7` | — |
| `row-end-auto` | `grid-row-end: auto` | — |
| `grid-row-end-auto` | `grid-row-end: auto` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:row-end-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `row-end-1` … `row-end-7` — número de línea en la que finaliza el elemento. Sin `row-start-*`, el elemento ocupa una sola línea anterior a esta línea.
- `row-end-auto` — el fin elige la pestaña; la clase es necesario para anular `row-end-*` en otra anchura de pantalla.

### Bloque lateral que ocupa tres filas

```html
<div class="grid grid-col-3 gap-2">
  <aside class="row-start-1 row-end-4">Bloque lateral</aside>
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>
```

### Segundo nombre

Cada clase admite también un nombre con el prefijo `grid-`, como `grid-row-end-3` o `grid-row-end-auto`. Ambos nombres tienen el mismo valor. Usa los nombres cortos en el marcado por coherencia con las clases de columna `col-end-*`.

## Limitaciones

- El número mayor que la cantidad de filas agrega líneas vacías hasta la línea deseada.

## Véase también

- [Línea inicial de fila](/es/utilities/grid/grid-row-start/)
- [Extensión de fila](/es/utilities/grid/grid-row/)
- [Línea final de columna](/es/utilities/grid/grid-column-end/)
