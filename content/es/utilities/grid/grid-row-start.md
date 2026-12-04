---
title: "Línea inicial de fila"
description: "Coloca el elemento de la cuadrícula en la fila con el número especificado."
---

# Línea inicial de fila

Las clases `row-start-*` definen `grid-row-start` — la línea de cuadrícula desde la cual comienza el elemento verticalmente. Utilízalas para colocar el elemento en la fila deseada, independientemente del orden de marcado.

## Ejemplo

### Número de línea

Cuadrícula de tres columnas. La línea `1` — borde superior de la primera fila, por lo que `row-start-2` coloca el elemento en la segunda fila, mientras que los demás elementos lo rodean.

:::example {id="utilities/grid/grid-row-start" label="row-start-2 y row-start-3 col-start-2"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `row-start-1` | `grid-row-start: 1` | — |
| `grid-row-start-1` | `grid-row-start: 1` | — |
| `row-start-2` | `grid-row-start: 2` | — |
| `grid-row-start-2` | `grid-row-start: 2` | — |
| `row-start-3` | `grid-row-start: 3` | — |
| `grid-row-start-3` | `grid-row-start: 3` | — |
| `row-start-4` | `grid-row-start: 4` | — |
| `grid-row-start-4` | `grid-row-start: 4` | — |
| `row-start-5` | `grid-row-start: 5` | — |
| `grid-row-start-5` | `grid-row-start: 5` | — |
| `row-start-6` | `grid-row-start: 6` | — |
| `grid-row-start-6` | `grid-row-start: 6` | — |
| `row-start-7` | `grid-row-start: 7` | — |
| `grid-row-start-7` | `grid-row-start: 7` | — |
| `row-start-auto` | `grid-row-start: auto` | — |
| `grid-row-start-auto` | `grid-row-start: auto` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:row-start-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `row-start-1` … `row-start-7` — número de línea desde la cual comienza el elemento.
- `row-start-auto` — el lugar selecciona la distribución; la clase es necesario para anular `row-start-*` en otro ancho de pantalla.

La clase `row-span-*` define el inicio y la altura; con [`row-end-*`](/es/utilities/grid/grid-row-end/) — el inicio y el final. Juntos con [`col-start-*`](/es/utilities/grid/grid-column-start/) coloca el elemento en una celda específica.

### Celda por número de línea

```html
<div class="grid grid-col-3 gap-2">
  <div class="row-start-2 col-start-3">Segunda fila, tercera columna</div>
</div>
```

### Segundo nombre

Cada clase admite también un nombre con el prefijo `grid-`, como `grid-row-start-2` o `grid-row-start-auto`. Ambos nombres tienen el mismo valor. Usa los nombres cortos en el marcado por coherencia con las clases de columna `col-start-*`.

## Limitaciones

- El número mayor que la cantidad de filas agrega líneas vacías hasta la línea deseada.
- El elemento con la línea especificada tiene prioridad sobre los demás en el marcado, por lo que el orden visible puede diferir del orden de marcado, según el cual avanza el foco del teclado y el acceso a la pantalla.

## Véase también

- [Línea final de fila](/es/utilities/grid/grid-row-end/)
- [Extensión de fila](/es/utilities/grid/grid-row/)
- [Línea inicial de columna](/es/utilities/grid/grid-column-start/)
