---
title: "Alineación del contenido en el eje transversal"
description: "Distribuye el espacio libre entre las filas de una cuadrícula o las líneas de un contenedor flex en el eje transversal."
---

# Alineación del contenido en el eje transversal

Las clases `content-cross-*` definen `align-content`. Cuando un contenedor es más alto que sus filas, controlan cómo se colocan y se reparten el espacio disponible, tanto en una cuadrícula como en un contenedor flex con varias líneas. Úsalas en bloques de altura fija cuyos elementos saltan a la línea siguiente.

## Ejemplo

### Valores

Contenedor flex con `flex-wrap` altura especificada: cinco elementos en dos filas. La etiqueta encima del ejemplo — clase del contenedor.

:::example {id="utilities/grid-and-flexbox-utilities/align-content" label="content-cross-start … content-cross-stretch"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `content-cross-start` | `align-content: flex-start` | — |
| `content-cross-end` | `align-content: flex-end` | — |
| `content-cross-center` | `align-content: center` | — |
| `content-cross-between` | `align-content: space-between` | — |
| `content-cross-around` | `align-content: space-around` | — |
| `content-cross-evenly` | `align-content: space-evenly` | — |
| `content-cross-stretch` | `align-content: stretch` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:content-cross-start`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `content-cross-start`, `content-cross-center`, `content-cross-end` — filas juntas al principio, en el centro o al final.
- `content-cross-between`, `content-cross-around`, `content-cross-evenly` — espacio libre entre líneas, como el de [`justify-between`, `justify-around`, `justify-evenly`](/es/utilities/grid-and-flexbox-utilities/justify-content/).
- `content-cross-stretch` — las filas se estiran y dividen la altura; este valor es el predeterminado para el contenedor flexible.

### Etiquetas dentro de un bloque de altura fija

```html
<div class="flex flex-wrap content-cross-start gap-1 h-f0">
  <span>Marcador</span>
  <span>Marcador</span>
  <span>Marcador</span>
</div>
```

## Limitaciones

- En un contenedor flex, la clase actúa solo en conjunto con [`flex-wrap`](/es/utilities/flex/flex-wrap/) o `flex-wrap-reverse`.
- Se necesita altura libre: en el contenedor sin altura definida, las líneas ocupan toda la altura, y no hay nada por alinear.
- Las clases `content-cross-*` mueven las filas enteramente. Los elementos dentro de la fila aplican las clases [`items-cross-*`](/es/utilities/grid-and-flexbox-utilities/align-items/).

## Véase también

- [Alineación de los elementos en el eje transversal](/es/utilities/grid-and-flexbox-utilities/align-items/)
- [Alineación del conjunto de pistas en ambos ejes](/es/utilities/grid-and-flexbox-utilities/place-content/)
- [Ajuste de elementos en varias líneas](/es/utilities/flex/flex-wrap/)
