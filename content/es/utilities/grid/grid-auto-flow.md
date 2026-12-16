---
title: "Colocación automática en la cuadrícula"
description: "Establece cómo la cuadrícula distribuye los elementos sin posición definida: por filas o por columnas, con relleno de espacios en blanco o sin él."
---

# Colocación automática en la cuadrícula

Las clases `grid-flow-*` definen `grid-auto-flow`: en qué dirección el contenedor de cuadrícula distribuye los elementos que no tienen un lugar asignado y si rellena los espacios vacíos. Utilízalas para distribuir elementos en columnas o empaquetar tarjetas de diferentes anchos de forma compacta.

## Ejemplo

### Filas y columnas

Los elementos con `grid-flow-row` rellenan la fila y pasan a la siguiente; los que tienen `grid-flow-col` rellenan la columna de arriba a abajo — aquí en una cuadrícula de dos filas.

:::example {id="utilities/grid/grid-auto-flow" label="grid-flow-row y grid-flow-col"}
:::

### Rellenar huecos

Los elementos 2 y 3 son anchos. Sin compactación después de ellos en la fila quedan celdas vacías; con `grid-flow-row-dense` los siguientes elementos ocupan los espacios en blanco y el orden visible cambia.

:::example {id="utilities/grid/grid-auto-flow-dense" label="grid-flow-row y grid-flow-row-dense"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `grid-flow-row` | `grid-auto-flow: row` | — |
| `grid-flow-col` | `grid-auto-flow: column` | — |
| `grid-flow-row-dense` | `grid-auto-flow: row dense` | — |
| `grid-flow-col-dense` | `grid-auto-flow: column dense` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:grid-flow-row`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `grid-flow-row` — por filas; valor predeterminado del contenedor de cuadrícula. Se necesita la clase para restablecerlo en otro ancho de pantalla.
- `grid-flow-col` — por columnas. El número de filas se establece según el patrón [`grid-row-*`](/es/utilities/grid/grid-template-rows/); en caso contrario, todos los elementos se colocarán en una sola fila.
- `grid-flow-row-dense` y `grid-flow-col-dense` — lo mismo, pero los elementos llenan los espacios dejados por vecinos amplios.

### Galería compacta

```html
<div class="grid grid-col-4 grid-flow-row-dense gap-2">
  <figure class="col-span-2">Foto ancha</figure>
  <figure class="col-span-3">Panorámica</figure>
  <figure>Foto</figure>
  <figure>Foto</figure>
</div>
```

## Limitaciones

- Con compactación, el orden visible difiere del orden de marcado, según el cual avanza el foco del teclado y el lector de pantalla. Evita este comportamiento en lugares donde el orden es crítico: en listas de enlaces, formularios, pasos.

## Véase también

- [Plantilla de columnas](/es/utilities/grid/grid-template-columns/)
- [Plantilla de filas](/es/utilities/grid/grid-template-rows/)
- [Ancho automático de las columnas](/es/utilities/grid/grid-auto-columns/)
