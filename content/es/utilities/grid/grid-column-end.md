---
title: "Línea final de columna"
description: "Establece la línea de cuadrícula en la que finaliza el elemento."
---

# Línea final de columna

Las clases `col-end-*` definen `grid-column-end`, la línea de la cuadrícula donde termina el elemento. Combínalas con [`col-start-*`](/es/utilities/grid/grid-column-start/) cuando te resulte más práctico indicar sus líneas de inicio y fin que especificar su ancho.

## Ejemplo

### Número de línea

Cuadrícula de seis columnas; el primer renglón está numerado. La línea `7` corresponde al borde derecho de la sexta columna, por lo tanto `col-start-1 col-end-7` ocupa toda la fila.

:::example {id="utilities/grid/grid-column-end" label="col-end-4, col-start-2 col-end-6, col-start-1 col-end-7"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `col-end-1` | `grid-column-end: 1` | — |
| `col-end-2` | `grid-column-end: 2` | — |
| `col-end-3` | `grid-column-end: 3` | — |
| `col-end-4` | `grid-column-end: 4` | — |
| `col-end-5` | `grid-column-end: 5` | — |
| `col-end-6` | `grid-column-end: 6` | — |
| `col-end-7` | `grid-column-end: 7` | — |
| `col-end-8` | `grid-column-end: 8` | — |
| `col-end-9` | `grid-column-end: 9` | — |
| `col-end-10` | `grid-column-end: 10` | — |
| `col-end-11` | `grid-column-end: 11` | — |
| `col-end-12` | `grid-column-end: 12` | — |
| `col-end-13` | `grid-column-end: 13` | — |
| `col-end-auto` | `grid-column-end: auto` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:col-end-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `col-end-1` … `col-end-13` — número de línea en la que finaliza el elemento. Sin `col-start-*`, el elemento ocupa una columna antes de esta línea.
- `col-end-auto` — el fin elige la pestaña; la clase es necesario para anular `col-end-*` en otra anchura de pantalla.

### Inicio y fin

```html
<div class="grid grid-col-6 gap-2">
  <div class="col-start-2 col-end-6">Columnas de la segunda a la quinta</div>
</div>
```

## Limitaciones

- Un número mayor que el número de líneas del modelo agrega columnas a la derecha del modelo.
- Las líneas se consideran en dirección de lectura: según `dir="rtl"`, la última línea corresponde al borde izquierdo de la cuadrícula.

## Véase también

- [Línea inicial de columna](/es/utilities/grid/grid-column-start/)
- [Extensión de columna](/es/utilities/grid/grid-column/)
- [Línea final de fila](/es/utilities/grid/grid-row-end/)
