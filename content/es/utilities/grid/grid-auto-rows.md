---
title: "Altura automática de las filas"
description: "Define la altura de las filas que la cuadrícula crea fuera de la plantilla explícita."
---

# Altura automática de las filas

Las clases `auto-rows-*` definen `grid-auto-rows`, la altura de las filas que la cuadrícula crea al añadir elementos y que no figuran en la plantilla. Úsalas para dar la misma altura a las filas o evitar que se estiren hasta ocupar la altura del contenedor.

## Ejemplo

### Altura de las filas

Cuadrícula de tres columnas en un bloque de altura definida; en el segundo elemento, dos líneas de texto. La etiqueta sobre el ejemplo indica la clase del contenedor.

:::example {id="utilities/grid/grid-auto-rows" label="auto-rows, auto-rows-min, auto-rows-max, auto-rows-fr"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `auto-rows` | `grid-auto-rows: auto` | — |
| `auto-rows-min` | `grid-auto-rows: -webkit-min-content; grid-auto-rows: min-content` | — |
| `auto-rows-max` | `grid-auto-rows: -webkit-max-content; grid-auto-rows: max-content` | — |
| `auto-rows-fr` | `grid-auto-rows: minmax(0, 1fr)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:auto-rows`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `auto-rows` — según su contenido, la altura libre del contenedor se divide entre las líneas. Este es el valor predeterminado.
- `auto-rows-min` e `auto-rows-max` — por contenido sin estiramiento; la altura libre permanece en la parte inferior.
- `auto-rows-fr` — líneas de altura igual: la más alta establece la altura para todas.

### Tarjetas de igual altura

```html
<div class="grid grid-col-1 md:grid-col-3 auto-rows-fr gap-2">
  <article>Tarjeta breve</article>
  <article>Tarjeta con descripción larga en varias líneas</article>
  <article>Tarjeta</article>
</div>
```

## Limitaciones

- Las clases se aplican solo a las líneas fuera del modelo [`grid-row-*`](/es/utilities/grid/grid-template-rows/).

## Véase también

- [Ancho automático de las columnas](/es/utilities/grid/grid-auto-columns/)
- [Plantilla de filas](/es/utilities/grid/grid-template-rows/)
- [Colocación automática en la cuadrícula](/es/utilities/grid/grid-auto-flow/)
