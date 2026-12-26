---
title: "Ancho automático de las columnas"
description: "Establece el ancho de las columnas que la cuadrícula crea por sí misma, sin plantilla."
---

# Ancho automático de las columnas

Las clases `auto-cols-*` definen `grid-auto-columns` — el ancho de columnas que no están en el diseño y que la cuadrícula crea automáticamente. Utilízalas junto con `grid-flow-col` cuando el número de columnas depende del número de elementos: panel de botones, fila de pestañas, bandeja de tarjetas.

## Ejemplo

### Ancho de las columnas

Cuadrícula con `grid-flow-col` sin plantilla de columnas: cada elemento obtiene su propia columna. La etiqueta encima del ejemplo — clase de contenedor.

:::example {id="utilities/grid/grid-auto-columns" label="auto-cols, auto-cols-min, auto-cols-max, auto-cols-fr"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `auto-cols` | `grid-auto-columns: auto` | — |
| `auto-cols-min` | `grid-auto-columns: -webkit-min-content; grid-auto-columns: min-content` | — |
| `auto-cols-max` | `grid-auto-columns: -webkit-max-content; grid-auto-columns: max-content` | — |
| `auto-cols-fr` | `grid-auto-columns: minmax(0, 1fr)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:auto-cols`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `auto-cols` — según el contenido, el espacio libre se divide entre las columnas. Este es el valor predeterminado.
- `auto-cols-min` — según la palabra más larga: el texto se rompe, las columnas son las más estrechas.
- `auto-cols-max` — según el texto sin saltos de línea; el espacio libre permanece.
- `auto-cols-fr` — columnas de ancho igual, independientemente de cuántas haya.

### Botones de igual ancho

```html
<div class="grid grid-flow-col auto-cols-fr gap-1">
  <button type="button">Atrás</button>
  <button type="button">Guardar borrador</button>
  <button type="button">Siguiente</button>
</div>
```

## Limitaciones

- Las clases solo se aplican a las columnas fuera del diseño: en `grid-col-*` se refieren a las columnas que los elementos agregaron a la derecha del diseño.

## Véase también

- [Colocación automática en la cuadrícula](/es/utilities/grid/grid-auto-flow/)
- [Altura automática de las filas](/es/utilities/grid/grid-auto-rows/)
- [Plantilla de columnas](/es/utilities/grid/grid-template-columns/)
