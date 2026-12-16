---
title: "Estilo de las líneas de decoración"
description: "Dibuja líneas decorativas de texto continuas, dobles, de puntos, discontinuas u onduladas."
---

# Estilo de las líneas de decoración

Estas clases definen el patrón de la línea decorativa. Úsalas para dar un significado visual al subrayado, por ejemplo una línea ondulada en un error o una línea discontinua en un término con ayuda emergente.

## Ejemplo

Los ejemplos subrayan el texto con distintos estilos de línea. La etiqueta indica la clase aplicada.

:::example {id="utilities/text-formatting/text-decoration-style" label="Estilos de línea"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `decoration-solid` | `text-decoration-style: solid` | — |
| `decoration-double` | `text-decoration-style: double` | — |
| `decoration-dotted` | `text-decoration-style: dotted` | — |
| `decoration-dashed` | `text-decoration-style: dashed` | — |
| `decoration-wavy` | `text-decoration-style: wavy` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

El estilo por sí solo no dibuja la línea. Aplícalo a un enlace o a un elemento con `underline`, `overline` o `line-through`. La línea predeterminada es continua y `decoration-solid` restablece ese estilo.

```html
<abbr class="underline decoration-dotted" title="Cascading Style Sheets">CSS</abbr>
<span class="underline decoration-wavy decoration-error">errata</span>
```

## Limitaciones

- Una línea de puntos o discontinua muy fina resulta difícil de ver. Aplica un grosor de `decoration-2` o superior.
- Añade otra señal además del patrón de la línea para comunicar su significado.

## Véase también

- [Líneas de decoración de texto](/es/utilities/text-formatting/text-decoration/)
- [Grosor de la decoración del texto](/es/utilities/text-formatting/text-formatting-thickness/)
- [Color de las líneas de decoración](/es/utilities/text-formatting/text-decoration-color/)
