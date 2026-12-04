---
title: "Alineación de los elementos en el eje principal"
description: "Alinea todos los elementos de la cuadrícula horizontalmente dentro de sus celdas."
---

# Alineación de los elementos en el eje principal

Las clases `items-main-*` definen `justify-items`: donde el elemento de la cuadrícula se sitúa en su celda horizontalmente — al principio, en el centro, al final o en toda la anchura. Utilízalas cuando los elementos de la cuadrícula ya tienen sus columnas y no deben estirarse.

## Ejemplo

### Valores

Cuadrícula de tres columnas, elementos con ancho según su texto. La etiqueta sobre el ejemplo indica la clase del contenedor.

:::example {id="utilities/grid-and-flexbox-utilities/justify-items" label="items-main-start, center, end, stretch"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `items-main-start` | `justify-items: start` | — |
| `items-main-end` | `justify-items: end` | — |
| `items-main-center` | `justify-items: center` | — |
| `items-main-stretch` | `justify-items: stretch` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:items-main-start`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `items-main-stretch` — elementos que ocupan toda la anchura de la celda; valor predeterminado. La clase se necesita para restablecerlo en otro ancho de pantalla.
- `items-main-start`, `items-main-center`, `items-main-end` — elementos de su anchura en el principio, en el centro o al final de la celda.

### Botones centrados en las columnas

```html
<div class="grid grid-col-3 items-main-center gap-2">
  <button type="button">Uno</button>
  <button type="button">Dos</button>
  <button type="button">Tres</button>
</div>
```

El elemento individual se alinea con las clases [`self-main-*`](/es/utilities/grid-and-flexbox-utilities/justify-self/), ambas ejes al mismo tiempo — [`items-*`](/es/utilities/grid-and-flexbox-utilities/place-items/).

## Limitaciones

- Las clases funcionan solo en cuadrículas. En un contenedor flex `justify-items` no se aplican; los elementos en el eje principal allí reciben clases [`justify-*`](/es/utilities/grid-and-flexbox-utilities/justify-content/).
- El comienzo de la celda debe alinearse con la dirección del texto: en `dir="rtl"` `items-main-start` se adhiere a la derecha.

## Véase también

- [Alineación de un elemento en el eje principal](/es/utilities/grid-and-flexbox-utilities/justify-self/)
- [Alineación de los elementos en el eje transversal](/es/utilities/grid-and-flexbox-utilities/align-items/)
- [Alineación de los elementos en ambos ejes](/es/utilities/grid-and-flexbox-utilities/place-items/)
