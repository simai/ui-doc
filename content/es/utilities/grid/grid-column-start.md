---
title: "Línea inicial de columna"
description: "Coloca el elemento de la cuadrícula en una columna con el número especificado."
---

# Línea inicial de columna

Las clases `col-start-*` definen `grid-column-start`, la línea de la cuadrícula donde empieza el elemento. Úsalas para desplazarlo hacia la derecha dejando columnas vacías a la izquierda o para colocarlo en una columna concreta independientemente del orden del marcado.

## Ejemplo

### Número de línea

Cuadrícula de seis columnas; el primer renglón está numerado. La línea `1` corresponde al borde izquierdo de la primera columna, por lo que `col-start-3` coloca el elemento en la tercera columna.

:::example {id="utilities/grid/grid-column-start" label="col-start-3, col-start-2 col-span-4, col-start-5 col-span-2"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `col-start-1` | `grid-column-start: 1` | — |
| `col-start-2` | `grid-column-start: 2` | — |
| `col-start-3` | `grid-column-start: 3` | — |
| `col-start-4` | `grid-column-start: 4` | — |
| `col-start-5` | `grid-column-start: 5` | — |
| `col-start-6` | `grid-column-start: 6` | — |
| `col-start-7` | `grid-column-start: 7` | — |
| `col-start-8` | `grid-column-start: 8` | — |
| `col-start-9` | `grid-column-start: 9` | — |
| `col-start-10` | `grid-column-start: 10` | — |
| `col-start-11` | `grid-column-start: 11` | — |
| `col-start-12` | `grid-column-start: 12` | — |
| `col-start-13` | `grid-column-start: 13` | — |
| `col-start-auto` | `grid-column-start: auto` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:col-start-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `col-start-1` … `col-start-13` — número de línea, desde el cual comienza el elemento. En una cuadrícula de doce columnas, hay trece líneas.
- `col-start-auto` — el lugar selecciona la distribución; la clase es necesario para anular `col-start-*` en otro ancho de pantalla.

La clase `col-span-*` define el inicio y la anchura; con [`col-end-*`](/es/utilities/grid/grid-column-end/) — el inicio y el final.

### Bloque centrado en la cuadrícula

```html
<div class="grid grid-col-12 gap-2">
  <article class="col-span-12 md:col-start-3 md:col-span-8">Texto del artículo</article>
</div>
```

## Limitaciones

- Un número mayor que el número de líneas del modelo agrega columnas a la derecha del modelo.
- Las líneas se consideran en dirección de lectura: según `dir="rtl"`, la línea `1` corresponde al borde derecho de la cuadrícula.

## Véase también

- [Línea final de columna](/es/utilities/grid/grid-column-end/)
- [Extensión de columna](/es/utilities/grid/grid-column/)
- [Línea inicial de fila](/es/utilities/grid/grid-row-start/)
