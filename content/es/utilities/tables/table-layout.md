---
title: "Distribución de la tabla"
description: "Elige cómo calcula el navegador el ancho de las columnas: a partir del contenido de todas las celdas o de la primera fila."
---

# Distribución de la tabla

Las clases `table-auto` y `table-fixed` definen la propiedad `table-layout`, que determina cómo distribuye el navegador el ancho de la tabla entre las columnas. Usa `table-fixed` si necesitas anchos predecibles con independencia de los datos.

## Ejemplo

Ambas tablas contienen los mismos datos. Con `table-auto`, la columna del texto largo ocupa casi todo el ancho. Con `table-fixed`, las columnas tienen igual ancho y el texto se distribuye en varias líneas.

:::example {id="utilities/tables/table-layout" label="table-auto y table-fixed"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `table-auto` | `table-layout: auto` | — |
| `table-fixed` | `table-layout: fixed` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

| Clase | Ancho de las columnas |
| :--- | :--- |
| `table-auto` | según el contenido de todas las celdas; comportamiento predeterminado de la tabla |
| `table-fixed` | Por anchos de la primera fila o de los elementos `col`; el resto se divide equitativamente |

El `table-fixed` define el ancho de la columna en la celda de la primera fila:

```html
<table class="table table-fixed">
  <thead>
    <tr><th class="w-e0">Código</th><th>Descripción</th><th class="w-f0">Estado</th></tr>
  </thead>
  …
</table>
```

`table-fixed` agiliza la presentación de las tablas grandes, ya que el navegador puede calcular el ancho de las columnas sin examinar todas las filas.

## Limitaciones

- `table-fixed` requiere un ancho definido para la tabla. La clase `table` establece `width: 100%`.
- En una columna estrecha con `table-fixed`, una palabra larga sin espacios puede sobresalir de la celda. Habilita la división de palabras en esa celda.
- Sin prefijos de ancho de pantalla ni de estado.

## Véase también

- [Valores predeterminados de las tablas](/es/utilities/tables/tables-default-parameters/)
- [Bordes y espaciado de tabla](/es/utilities/tables/table-border-spacing/)
