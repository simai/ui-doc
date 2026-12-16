---
title: "Extensión de fila"
description: "Establece cuántas filas de la cuadrícula ocupa el elemento."
---

# Extensión de fila

Las clases `row-span-*` definen `grid-row`: cuántas filas del contenedor de cuadrícula ocupa el elemento. Utilízalas para estirar una tarjeta, una imagen o un bloque lateral hasta la altura de varios elementos adyacentes.

## Ejemplo

### Número de filas

Cuadrícula de tres columnas. En el elemento seleccionado se muestra su clase. `row-span-full` funciona en una cuadrícula con plantilla de filas — aquí `grid-row-3`.

:::example {id="utilities/grid/grid-row" label="row-span-2, row-span-3 y row-span-full"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `row-auto` | `grid-row: auto` | — |
| `row-span-1` | `grid-row: span 1 / span 1` | — |
| `row-span-2` | `grid-row: span 2 / span 2` | — |
| `row-span-3` | `grid-row: span 3 / span 3` | — |
| `row-span-4` | `grid-row: span 4 / span 4` | — |
| `row-span-5` | `grid-row: span 5 / span 5` | — |
| `row-span-6` | `grid-row: span 6 / span 6` | — |
| `row-span-full` | `grid-row: 1 / -1` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:row-auto`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `row-span-1` … `row-span-6` — el elemento ocupa tantas filas, comenzando desde el lugar donde la distribución lo colocó.
- `row-span-full` — desde la primera hasta la última línea del modelo [`grid-row-*`](/es/utilities/grid/grid-template-rows/).
- `row-auto` — elimina el tamaño: el elemento ocupa una línea.

Donde comienza y termina el elemento se definen las clases [`row-start-*`](/es/utilities/grid/grid-row-start/) y [`row-end-*`](/es/utilities/grid/grid-row-end/).

### Tarjeta grande en la galería

```html
<div class="grid grid-col-3 gap-2">
  <figure class="row-span-2">Foto principal</figure>
  <figure>Foto</figure>
  <figure>Foto</figure>
  <figure>Foto</figure>
  <figure>Foto</figure>
</div>
```

### Segundo nombre

Cada clase tiene un segundo nombre con prefijo `grid-`: `grid-row-span-2`, `grid-row-span-full`, `grid-row-auto`. Los valores son los mismos. En el marcado escribe nombres cortos; estos corresponden a los de columna `col-span-*`.

## Limitaciones

- `row-span-full` abarca solo las filas del modelo; en la cuadrícula sin modelo, el elemento ocupará una fila.
- No confundir `row-span-2` con `grid-row-2`: la clase segundo establece el modelo de las líneas del contenedor, no el tamaño del elemento.

## Véase también

- [Plantilla de filas](/es/utilities/grid/grid-template-rows/)
- [Línea inicial de fila](/es/utilities/grid/grid-row-start/)
- [Línea final de fila](/es/utilities/grid/grid-row-end/)
- [Extensión de columna](/es/utilities/grid/grid-column/)
