---
title: "Bordes de tabla"
description: "Dibuja un borde alrededor de cada celda y del conjunto de la tabla."
---

# Bordes de tabla

La clase `table-border` añade líneas verticales entre las columnas y un borde exterior a la tabla. Las filas reciben bordes superior e inferior y las celdas, bordes izquierdo y derecho. Úsala en tablas de datos densas que necesiten separar las columnas.

## Ejemplo

A la izquierda, una tabla con `table` muestra solo líneas horizontales bajo las filas. A la derecha, `table-border` añade un borde a cada celda.

:::example {id="utilities/tables/table-border" label="table y table table-border"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `table-border` | `.table-border > :not(caption) > * { border-width: var(--sf-px) var(--sf-0) }; .table-border > :not(caption) > * > * { border-width: var(--sf-0) var(--sf-px) }` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-px` | `1px` |
| `--sf-0` | `0` |

## Uso

Aplica la clase al elemento `table` junto con `table`, que define el color de las líneas y el relleno de las celdas:

```html
<table class="table table-border">
  <thead>…</thead>
  <tbody>…</tbody>
</table>
```

Las líneas usan el color `--sf-table-border-color` de la clase `table`, cuyo valor predeterminado corresponde a `outline-variant`. Redefine la variable en una tabla si quieres modificar solo sus líneas.

## Limitaciones

- El marco se forma con los bordes de las filas y las celdas. Solo se dibuja completo en el modelo de bordes contraídos, el predeterminado para las tablas de una página que utiliza `table`. Con `border-separate` se omiten los bordes de las filas.
- La clase afecta a los hijos directos `thead`, `tbody` y `tfoot` y a sus filas. La leyenda `caption` queda fuera del borde.
- Sin prefijos de ancho de pantalla ni de estado.

## Véase también

- [Valores predeterminados de las tablas](/es/utilities/tables/tables-default-parameters/)
- [Bordes y espaciado de tabla](/es/utilities/tables/table-border-spacing/)
