---
title: "Columnas"
description: "Distribuye el contenido del bloque según un número determinado de columnas, como en un periódico."
---

# Columnas

Las clases `layout-col-*` definen la propiedad `column-count` para que el contenido fluya de una columna a la siguiente, como en un periódico. Úsalas para textos largos, listas y tarjetas de distintas alturas. Si necesitas celdas alineadas por filas, usa una [cuadrícula](/es/utilities/grid/grid-template-columns/).

## Ejemplo

### Número de columnas

Seis elementos idénticos en dos, tres y cuatro columnas. El navegador alinea las columnas por altura.

:::example {id="utilities/layout-break/column" label="layout-col-2, layout-col-3, layout-col-4"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: en pantallas estrechas el texto ocupa una columna, a partir de `md` ocupa dos y a partir de `xl` ocupa tres.

:::example {id="utilities/layout-break/column-responsive" label="Número de columnas según el ancho de la ventana"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `layout-col-1` | `column-count: 1` | — |
| `layout-col-2` | `column-count: 2` | — |
| `layout-col-3` | `column-count: 3` | — |
| `layout-col-4` | `column-count: 4` | — |
| `layout-col-5` | `column-count: 5` | — |
| `layout-col-6` | `column-count: 6` | — |
| `layout-col-7` | `column-count: 7` | — |
| `layout-col-8` | `column-count: 8` | — |
| `layout-col-9` | `column-count: 9` | — |
| `layout-col-10` | `column-count: 10` | — |
| `layout-col-11` | `column-count: 11` | — |
| `layout-col-12` | `column-count: 12` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:layout-col-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Columnas y separación

La distancia entre las columnas la definen [`col-gap-*`](/es/utilities/layout-break/column-gap/), los espacios entre ellas — [`break-before-*`](/es/utilities/layout-break/break-before/), [`break-after-*`](/es/utilities/layout-break/break-after/) y [`break-inside-*`](/es/utilities/layout-break/break-inside/).

```html
<div class="layout-col-1 md:layout-col-2 col-gap-4">
  <article class="break-inside-avoid">Tarjeta 1</article>
  <article class="break-inside-avoid">Tarjeta 2</article>
</div>
```

### Desactivar las columnas

`layout-col-1` devuelve una columna, por ejemplo con un prefijo de ancho para la clase en pantallas estrechas.

```html
<div class="layout-col-2 lg:layout-col-1">
  <!-- párrafos -->
</div>
```

## Limitaciones

- `layout-col-auto` define `column-count: auto`. Sin ancho de columna (`column-width`, no existen utilidades para ella) el navegador no divide el bloque en columnas, y el contenido permanece en una sola columna.
- El orden de lectura en las columnas es de arriba a abajo, luego a la siguiente columna. Para tarjetas que se leen por filas, usa un grid.
- Esta familia no admite prefijos de estado.

## Véase también

- [Separación entre columnas](/es/utilities/layout-break/column-gap/)
- [Salto dentro del elemento](/es/utilities/layout-break/break-inside/)
- [Plantilla de columnas](/es/utilities/grid/grid-template-columns/)
