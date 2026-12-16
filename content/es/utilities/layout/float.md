---
title: "Elementos flotantes"
description: "Empuja el elemento al principio o final de la línea para que el texto se ajuste a su otro lado."
---

# Elementos flotantes

Las clases `float-*` definen la propiedad `float`: el elemento sale del flujo normal, se adhiere al principio o final de la línea, y el texto y los elementos inline lo rodean. Úsalas para imágenes y anclajes dentro del texto.

## Ejemplo

### Lado del elemento flotante

La etiqueta encima del ejemplo — clase que se sitúa sobre la imagen.

:::example {id="utilities/layout/float" label="float-inline-start, float-inline-end y float-none"}
:::

### Elementos flotantes según el ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: la imagen aparece sobre el texto por debajo de `md`. A partir de `md`, el texto fluye a su alrededor.

:::example {id="utilities/layout/float-responsive" label="float-none y md:float-inline-start"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `float-inline-end` | `float: inline-end` | — |
| `float-inline-start` | `float: inline-start` | — |
| `float-none` | `float: none` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:float-inline-end`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Lados lógicos

`float-inline-start` coloca el elemento al inicio de la línea y `float-inline-end` al final. En un documento de izquierda a derecha, estos lados son el izquierdo y el derecho. En un documento de derecha a izquierda (`dir="rtl"`), se invierten. Aplica el margen respecto al texto por el lado lógico correspondiente: `m-inline-end-*` con `float-inline-start` y `m-inline-start-*` con `float-inline-end`.

```html
<img class="float-inline-start w-e5 m-inline-end-2 m-bottom-1" src="photo.jpg" alt="Foto">
<p>El texto rodea la imagen por el lado opuesto y continúa debajo de ella.</p>
```

### Borde solo en pantallas amplias

En una pantalla estrecha, el flujo deja demasiado poco espacio para el texto. Actívelo con una anchura adecuada, y `float-none` deje el valor base:

```html
<img class="float-none md:float-inline-start w-e8" src="photo.jpg" alt="Foto">
```

### Contenedor y bloque siguiente

Un elemento flotante no estira al padre en altura. Para que el contenedor incluya a este elemento, aplica en el contenedor [`flow-root`](/es/utilities/layout/display/). Para que el bloque siguiente comience debajo del elemento flotante, aplica en él la clase [`clear-*`](/es/utilities/layout/clear/).

## Limitaciones

- En los descendientes directos de contenedores de flex y de cuadrícula `float` no se aplica. Para organizar columnas usa [flex](/es/utilities/layout/display/) o cuadrícula, y `float` para el flujo del texto.
- Esta familia no admite prefijos de estado.

## Véase también

- [Separación de elementos flotantes](/es/utilities/layout/clear/)
- [Modo de visualización](/es/utilities/layout/display/)
- [Margen exterior](/es/utilities/indents/margin/)
