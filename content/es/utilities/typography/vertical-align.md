---
title: "Alineación vertical"
description: "Alinea un elemento en línea con la línea base, el borde superior, el centro o el borde inferior de la línea de texto."
---

# Alineación vertical

Estas clases controlan la alineación vertical de un elemento en línea o de una celda de tabla. Permiten alinearlo con la línea base, la parte superior, el centro o la parte inferior de la línea, o colocarlo como superíndice o subíndice. Úsalas en iconos e imágenes junto al texto y en celdas de tabla.

## Ejemplo

### Posición en la línea

El cuadrado es un elemento en línea dentro del texto. El fondo muestra la altura de la línea.

:::example {id="utilities/typography/vertical-align" label="text-baseline, text-top, text-middle, text-bottom"}
:::

### Superíndices y subíndices

`text-sup` eleva el elemento como superíndice y `text-sub` lo baja como subíndice.

:::example {id="utilities/typography/vertical-align-indices" label="text-sup y text-sub"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `text-baseline` | `vertical-align: baseline` | — |
| `text-top` | `vertical-align: top` | — |
| `text-middle` | `vertical-align: middle` | — |
| `text-bottom` | `vertical-align: bottom` | — |
| `text-sup` | `vertical-align: super` | — |
| `text-sub` | `vertical-align: sub` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

Aplica la clase al propio elemento en línea:

```html
<p>Guardado <span class="sf-icon text-middle" aria-hidden="true">check</span></p>
<td class="text-top">Celda, alineada con la parte superior de la fila de la tabla</td>
```

En fórmulas y unidades de medida, usa las etiquetas `sup` y `sub` para conservar el significado de los índices. Usa `text-sup` y `text-sub` si solo necesitas el efecto visual.

## Limitaciones

- Estas clases se aplican a los elementos en línea y a las celdas de tabla. Para alinear bloques en un contenedor flex o de cuadrícula, usa `items-*` y `self-*`.
- `text-sup` y `text-sub` conservan el tamaño del texto. Añade `text-1/2` si quieres reducirlo.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Alineación del texto](/es/utilities/typography/text-align/)
