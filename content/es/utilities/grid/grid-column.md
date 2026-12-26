---
title: "Extensión de columna"
description: "Establece cuántas columnas de la cuadrícula ocupa el elemento."
---

# Extensión de columna

Las clases `col-span-*` definen `grid-column`, el número de columnas que ocupa un elemento de la cuadrícula. Úsalas para que una tarjeta, un campo de formulario o una zona de la página abarque varias columnas.

## Ejemplo

### Número de columnas

Cuadrícula de seis columnas. En cada elemento se escribe su clase.

:::example {id="utilities/grid/grid-column" label="col-span-2 … col-span-full y col-auto"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: en pantallas estrechas, cada elemento ocupa toda la fila. A partir de `md` ocupa dos de las seis columnas.

:::example {id="utilities/grid/grid-column-responsive" label="col-span-full md:col-span-2"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `col-auto` | `grid-column: auto` | — |
| `col-span-1` | `grid-column: span 1 / span 1` | — |
| `col-span-2` | `grid-column: span 2 / span 2` | — |
| `col-span-3` | `grid-column: span 3 / span 3` | — |
| `col-span-4` | `grid-column: span 4 / span 4` | — |
| `col-span-5` | `grid-column: span 5 / span 5` | — |
| `col-span-6` | `grid-column: span 6 / span 6` | — |
| `col-span-7` | `grid-column: span 7 / span 7` | — |
| `col-span-8` | `grid-column: span 8 / span 8` | — |
| `col-span-9` | `grid-column: span 9 / span 9` | — |
| `col-span-10` | `grid-column: span 10 / span 10` | — |
| `col-span-11` | `grid-column: span 11 / span 11` | — |
| `col-span-12` | `grid-column: span 12 / span 12` | — |
| `col-span-full` | `grid-column: 1 / -1` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:col-auto`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `col-span-1` … `col-span-12` — el elemento ocupa tantas columnas, comenzando desde el lugar donde la grilla lo colocó.
- `col-span-full` — desde la primera hasta la última columna del modelo.
- `col-auto` — elimina el tamaño: el elemento ocupa una columna.

Donde comienza y termina el elemento se definen las clases [`col-start-*`](/es/utilities/grid/grid-column-start/) y [`col-end-*`](/es/utilities/grid/grid-column-end/).

### Campo de formulario de ancho completo

```html
<form class="grid grid-col-1 md:grid-col-2 gap-2">
  <label>Nombre <input type="text"></label>
  <label>Apellido <input type="text"></label>
  <label class="md:col-span-full">Comentario <textarea></textarea></label>
</form>
```

## Limitaciones

- `col-span-*` Un número mayor de columnas del modelo agrega columnas a la derecha del modelo, y la cuadrícula se vuelve más ancha de lo previsto.
- `col-span-full` abarca solo las columnas definidas por el modelo [`grid-col-*`](/es/utilities/grid/grid-template-columns/); en una cuadrícula sin modelo, el elemento ocupará una sola columna.

## Véase también

- [Plantilla de columnas](/es/utilities/grid/grid-template-columns/)
- [Línea inicial de columna](/es/utilities/grid/grid-column-start/)
- [Línea final de columna](/es/utilities/grid/grid-column-end/)
- [Extensión de fila](/es/utilities/grid/grid-row/)
