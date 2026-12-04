---
title: "Alineación del conjunto de pistas en ambos ejes"
description: "Alinea el contenido de una cuadrícula o de un contenedor flex multilínea en ambos ejes."
---

# Alineación del conjunto de pistas en ambos ejes

Las clases `content-*` definen `place-content`, que establece `align-content` y `justify-content` con un solo valor. En una cuadrícula, colocan las columnas y las filas. En un contenedor flex de varias líneas, colocan tanto los elementos de cada línea como las líneas mismas. Usa `content-center` para centrar el contenido en un bloque de altura fija.

## Ejemplo

### Valores

Contenedor flex con `flex-wrap` altura especificada. La etiqueta encima del ejemplo — clase del contenedor.

:::example {id="utilities/grid-and-flexbox-utilities/place-content" label="content-start … content-stretch"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `content-center` | `align-content: center; justify-content: center; place-content: center` | — |
| `content-start` | `align-content: start; justify-content: start; place-content: start` | — |
| `content-end` | `align-content: end; justify-content: end; place-content: end` | — |
| `content-between` | `align-content: space-between; justify-content: space-between; place-content: space-between` | — |
| `content-around` | `align-content: space-around; justify-content: space-around; place-content: space-around` | — |
| `content-evenly` | `align-content: space-evenly; justify-content: space-evenly; place-content: space-evenly` | — |
| `content-stretch` | `align-content: stretch; justify-content: stretch; place-content: stretch` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:content-center`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `content-start`, `content-center`, `content-end` — contenido juntos al principio, en el centro o al final según ambas direcciones.
- `content-between`, `content-around`, `content-evenly` — el espacio libre se divide entre los elementos y las filas en ambas direcciones.
- `content-stretch` — las filas dividen la altura; en el contenedor flex, los elementos se posicionan al inicio horizontalmente.

### Contenido en el centro del bloque

```html
<div class="grid content-center h-f0">
  <p>Centrado en ambos ejes</p>
</div>
```

A lo largo de un eje se alinean las clases [`justify-*`](/es/utilities/grid-and-flexbox-utilities/justify-content/) y [`content-cross-*`](/es/utilities/grid-and-flexbox-utilities/align-content/).

## Limitaciones

- En un contenedor flex sin [`flex-wrap`](/es/utilities/flex/flex-wrap/) la parte vertical de la clase no tiene efecto.
- Se necesita altura libre: en el bloque sin altura especificada en vertical no hay nada que mover.
- No confundir `content-*` con `content`: el último define `display: contents` y está descrito en la página [Método de visualización del elemento](/es/utilities/layout/display/).

## Véase también

- [Alineación del contenido en el eje principal](/es/utilities/grid-and-flexbox-utilities/justify-content/)
- [Alineación del contenido en el eje transversal](/es/utilities/grid-and-flexbox-utilities/align-content/)
- [Alineación de los elementos en ambos ejes](/es/utilities/grid-and-flexbox-utilities/place-items/)
