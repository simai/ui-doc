---
title: "Alineación del texto"
description: "Alinea el texto al inicio o al final de la línea, lo centra o lo justifica."
---

# Alineación del texto

Estas clases alinean las líneas de texto dentro de un bloque. `text-start` y `text-end` respetan la dirección de escritura: en un documento de derecha a izquierda, el inicio de la línea está a la derecha. Prefiere estas clases al alineado físico a la izquierda o a la derecha.

## Ejemplo

### Valores

La etiqueta sobre cada ejemplo indica la clase aplicada.

:::example {id="utilities/typography/text-align" label="text-start, text-center, text-end, text-justify"}
:::

### Dirección de escritura

La misma clase aplicada a un bloque de izquierda a derecha y a otro de derecha a izquierda.

:::example {id="utilities/typography/text-align-direction" label="text-start y text-end con dir=ltr y dir=rtl"}
:::

### Ancho de la ventana

Cambia el ancho de la ventana gráfica: a partir de `md`, el texto se alinea al inicio de la línea.

:::example {id="utilities/typography/text-align-responsive" label="text-center md:text-start"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `text-start` | `text-align: start` | — |
| `text-center` | `text-align: center` | — |
| `text-end` | `text-align: end` | — |
| `text-justify` | `text-align: justify` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:text-start`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

La alineación afecta al contenido en línea del bloque, incluidos texto, enlaces, iconos y bloques en línea. Para mover el propio bloque, usa flexbox o márgenes.

```html
<td class="text-end num-tabular">1 204,50</td>
<p class="text-center md:text-start">Texto bajo la tarjeta</p>
```

En las tablas, alinea las cifras al final de la línea y aplica `num-tabular` para que las posiciones decimales coincidan en la columna.

## Limitaciones

- `text-justify` estira los espacios entre palabras. En columnas estrechas o sin división de palabras (`hyphens`), pueden aparecer huecos grandes.
- El texto largo centrado dificulta la lectura. Reserva `text-center` para títulos y etiquetas breves.

## Véase también

- [Dirección de escritura](/es/guide/size-and-type/directions/)
- [Variantes numéricas](/es/utilities/typography/font-variant-numeric/)
