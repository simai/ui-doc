---
title: "Decoración de cajas fragmentadas"
description: "Controla cómo se dibujan el fondo, el borde, el espaciado y las esquinas de un elemento en línea que ocupa varias líneas."
---

# Decoración de cajas fragmentadas

Las clases `box-slice` y `box-clone` definen la propiedad `box-decoration-break`. Un elemento en línea que se transfiere a varias líneas se divide en fragmentos; la clase determina si su formato se corta según las líneas de transferencia o se repite en su totalidad en cada fragmento. Utilízalos para el texto destacado, etiquetas y enlaces con fondo y borde que puedan transferirse.

## Ejemplo

Un mismo elemento en línea con fondo, borde, márgenes internos y redondez dividido en tres filas. La etiqueta encima del ejemplo — la clase que se le asigna.

:::example {id="utilities/layout/box-decoration-break" label="box-slice y box-clone"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `box-slice` | `box-decoration-break: slice` | — |
| `box-clone` | `box-decoration-break: clone` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

`box-slice` — valor predeterminado del navegador: el diseño se dibuja como si el elemento no fuera dividido y se recorta según las líneas de ruptura. El borde y el redondeo solo aparecen al principio de la primera línea y al final de la última; no se añaden márgenes internos en los bordes de las líneas en puntos de ruptura.

`box-clone` Formatea cada fragmento como elemento independiente: cada línea tiene su propia cuadro completo, redondeo, márgenes internos y sombra, y el fondo se dibuja nuevamente para cada fragmento.

```html
<p class="line-loose">
  <span class="box-clone p-x-2 bg-primary-container color-on-primary-container radius-ui">
    Texto seleccionado, que se traslada a varias filas
  </span>
</p>
```

Los espacios verticales del elemento de línea no separan las líneas: con fondo y marco, aumente la altura de la línea, por ejemplo con la clase [`line-loose`](/es/utilities/typography/line-height/), para que los fragmentos no se superpongan.

## Limitaciones

- La diferencia se aprecia solo en el elemento que está dividido en fragmentos: en un elemento de línea simple que se ha desplazado a varias líneas. En un elemento en una sola línea, ambos clases se ven iguales.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Altura de línea](/es/utilities/typography/line-height/)
- [Espaciado interior](/es/utilities/indents/padding/)
