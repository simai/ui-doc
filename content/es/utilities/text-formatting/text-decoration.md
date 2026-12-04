---
title: "Líneas de decoración de texto"
description: "Subraya, suprarraya o tacha el texto y permite quitar la línea, por ejemplo en un enlace."
---

# Líneas de decoración de texto

Estas clases establecen la decoración del texto: subrayado, línea superior, tachado o ninguna línea. Úsalas para quitar el subrayado de un enlace, mostrarlo solo al pasar el puntero o indicar que un valor ya no está vigente.

## Ejemplo

### Tipos de línea

La etiqueta sobre cada ejemplo indica la clase aplicada.

:::example {id="utilities/text-formatting/text-decoration" label="underline, overline, line-through, decoration-none"}
:::

### Estados

El prefijo muestra la línea solo en su estado correspondiente. Pasa el puntero sobre el primer enlace, enfoca el segundo con Tab y mantén pulsado el tercero.

:::example {id="utilities/text-formatting/text-decoration-states" label="hover:, focus: y active:"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `underline` | `text-decoration-line: underline` | — |
| `overline` | `text-decoration-line: overline` | — |
| `line-through` | `text-decoration-line: line-through` | — |
| `decoration-none` | `text-decoration-line: none` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estados: `active:`, `focus:` y `hover:`. Ejemplo: `active:underline`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

La clase solo decide qué línea se dibuja. Para cambiar su color, estilo, grosor o separación, añade las clases específicas a un elemento que ya tenga una línea:

```html
<a class="decoration-none hover:underline" href="/es/">Documentación</a>
<p class="underline decoration-wavy decoration-error decoration-2">Palabra mal escrita</p>
<span class="line-through color-on-surface-variant">19,90 €</span>
```

`decoration-none` elimina la línea del propio elemento. Para quitar una línea que dibuja un antecesor, aplica la clase a ese antecesor.

## Limitaciones

- `underline`, `overline` y `line-through` definen `text-decoration-line` por completo. Al combinarlas, prevalece la última en la cascada.
- El subrayado ayuda a reconocer los enlaces. Si lo quitas de un enlace dentro del texto, conserva otras señales visibles: un color distintivo y subrayado al pasar el puntero o al recibir el foco.

## Véase también

- [Color de las líneas de decoración](/es/utilities/text-formatting/text-decoration-color/)
- [Estilo de las líneas de decoración](/es/utilities/text-formatting/text-decoration-style/)
- [Grosor de la decoración del texto](/es/utilities/text-formatting/text-formatting-thickness/)
- [Desplazamiento del subrayado](/es/utilities/text-formatting/text-decoration-offset/)
- [Enlaces](/es/utilities/links/links-formatting/)
