---
title: "Plantilla de filas"
description: "Divide el contenedor de cuadrícula en un número determinado de filas de igual altura."
---

# Plantilla de filas

Las clases `grid-row-*` definen `grid-template-rows`: cuántas filas tiene el contenedor de cuadrícula. Las filas tienen altura igual. Úsalas cuando los elementos se distribuyen por columnas (`grid-flow-col`) o cuando se necesita dividir un bloque de altura fija en franjas iguales.

## Ejemplo

### Número de filas

Según el `grid-flow-col`, los elementos rellenan la columna de arriba a abajo, y el modelo de fila determina cuándo comienza la siguiente columna. En un bloque de altura definida, las filas dividen la altura de forma equitativa, incluso si una de ellas contiene más texto.

:::example {id="utilities/grid/grid-template-rows" label="grid-row-2, grid-row-3"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `grid-row-1` | `grid-template-rows: repeat(1, minmax(0, 1fr))` | — |
| `grid-row-2` | `grid-template-rows: repeat(2, minmax(0, 1fr))` | — |
| `grid-row-3` | `grid-template-rows: repeat(3, minmax(0, 1fr))` | — |
| `grid-row-4` | `grid-template-rows: repeat(4, minmax(0, 1fr))` | — |
| `grid-row-5` | `grid-template-rows: repeat(5, minmax(0, 1fr))` | — |
| `grid-row-6` | `grid-template-rows: repeat(6, minmax(0, 1fr))` | — |
| `grid-row-none` | `grid-template-rows: none` | — |
| `grid-row-subgrid` | `grid-template-rows: subgrid` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:grid-row-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `grid-row-1` … `grid-row-6`: filas de igual altura.
- `grid-row-none` — elimina el diseño: las filas se crean según su contenido, su altura la definen las clases [`auto-rows-*`](/es/utilities/grid/grid-auto-rows/).
- `grid-row-subgrid` — el bloque anidado toma las filas de la cuadrícula de su padre; el bloque debe ocupar varias filas en el padre.

### Lista en columnas

```html
<ul class="grid grid-row-4 grid-flow-col gap-1">
  <li>Elemento 1</li>
  <li>Elemento 2</li>
  <li>Elemento 3</li>
  <li>Elemento 4</li>
  <li>Elemento 5</li>
</ul>
```

## Limitaciones

- Los nombres `grid-row-2` y `row-span-2` son similares, pero tienen funciones distintas: el primero define el modelo de las filas del contenedor, el segundo indica cuántas filas ocupa el elemento. Véase [Tamaño de la fila de cuadrícula](/es/utilities/grid/grid-row/).
- Las filas se definen como `minmax(0, 1fr)`: si la altura del bloque está especificada, el contenido que carece de espacio sale de la línea.

## Véase también

- [Plantilla de columnas](/es/utilities/grid/grid-template-columns/)
- [Extensión de fila](/es/utilities/grid/grid-row/)
- [Colocación automática en la cuadrícula](/es/utilities/grid/grid-auto-flow/)
