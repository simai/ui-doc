---
title: "Texto predeterminado"
description: "Cómo aplica el núcleo las fuentes, el espaciado y los roles de texto a los párrafos y títulos, incluso sin clases."
---

# Texto predeterminado

El núcleo aplica estilos al texto sin necesidad de añadir clases. `body` toma la familia, el tamaño de letra y la altura de línea de variables. Los párrafos y las listas reciben un margen inferior, y los títulos `h1`–`h6` adoptan sus respectivos roles. Para cambiar el texto en todo el proyecto, redefine las variables.

## Cuándo utilizarla

Consulta esta página si el texto sin clases tiene un aspecto inesperado o si necesitas cambiar en todas las páginas la fuente, el peso de los títulos o el espacio entre párrafos. Para elegir un rol según la función del texto, consulta [Tipografía](/es/guide/size-and-type/typography/).

## Variables de texto

`body` lee seis variables: estilo, tamaño, altura de línea, peso, familia y espaciado entre letras. Sus descendientes las heredan salvo que establezcan sus propios valores.

| Variable | Valor predeterminado | Función |
| :--- | :--- | :--- |
| `--sf-text--size` | `var(--sf-text--size-1)` | Tamaño del texto principal |
| `--sf-text--height` | `var(--sf-text--height-1)` | Altura de línea del texto principal |
| `--sf-text--family` | `"Inter Variable", "Inter Fallback", system-ui, …` | Familia del texto principal |
| `--sf-text--weight` | `400` | Peso del texto principal |
| `--sf-text--style` | `inherit` | Estilo de la letra, normal o cursiva |
| `--sf-text--tracking` | `inherit` | Espaciado entre letras |
| `--sf-heading--family` | Misma lista de fuentes que para el texto | Familia de los títulos |
| `--sf-heading--weight` | `700` | Peso de los títulos |
| `--sf-display--family` | Misma lista de fuentes que para el texto | Familia de los textos de gran formato |
| `--sf-display--weight` | `300` | Peso de los textos de gran formato |

Las familias de títulos y textos de gran formato se configuran por separado. Cada una tiene su propio valor. Si cambias la fuente de todo el proyecto, define las tres variables de familia.

El tamaño y la altura de línea son adaptables: `--sf-text--size-1` y `--sf-text--height-1` cambian con el ancho de pantalla. El texto sin clases crece en pantallas anchas sin añadir condiciones al marcado.

## Espaciado del texto

Las variables de espaciado separan párrafos, listas, tablas, citas y títulos. Consulta los niveles en [Espacio](/es/guide/size-and-type/spacing/).

| Elementos | Arriba | Abajo |
| :--- | :--- | :--- |
| `p`, `table`, `ol`, `ul`, `q`, `blockquote` | — | `--sf-text--space-bottom` |
| `h1`, `.sf-h-1` | `0` | `--sf-heading--space-bottom` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading--space-top` | `--sf-heading--space-bottom` |
| `.sf-display-1` … `.sf-display-6` | `0` | `--sf-heading--space-bottom` |
| `.sf-body-large`, `.sf-body-medium`, `.sf-body-small` | `0` | `--sf-text--space-bottom` |

`--sf-text--space-bottom` y `--sf-heading--space-bottom` equivalen a `--sf-content--space-text`. `--sf-heading--space-top` equivale a `--sf-content--space-section`. Así, el espacio antes de un título de sección es mayor que entre dos párrafos.

## Roles de texto

El rol define el tamaño de letra y la altura de línea con una sola clase. Los títulos `h1`–`h6` reciben sus roles automáticamente. Para los demás, añade una clase.

| Clase o etiqueta | Tamaño de letra | Altura de línea |
| :--- | :--- | :--- |
| `h1`, `.sf-h-1` | `--sf-heading-1--size` | `--sf-heading-1--height` |
| `h2`–`h6`, `.sf-h-2` … `.sf-h-6` | `--sf-heading-{n}--size` | `--sf-heading-{n}--height` |
| `.sf-display-1` … `.sf-display-6` | `--sf-display-{n}--size` | `--sf-display-{n}--height` |
| `.sf-body-large`, `.text-large` | `--sf-text-large--size` | `--sf-text-large--height` |
| `.sf-body-medium`, `.text`, `.text-medium` | `--sf-text-medium--size` | `--sf-text-medium--height` |
| `.sf-body-small`, `.text-small` | `--sf-text-small--size` | `--sf-text-small--height` |
| `.sf-label-large`, `.label-large` | `--sf-label-large--size` | `--sf-label-large--height` |
| `.sf-label-medium`, `.label`, `.label-medium` | `--sf-label-medium--size` | `--sf-label-medium--height` |
| `.sf-label-small`, `.label-small` | `--sf-label-small--size` | `--sf-label-small--height` |

Las clases completas `.sf-…` también asignan la familia y el peso. Los títulos y los textos de gran formato utilizan las variables de sus respectivas familias. `body` y `label` utilizan la familia del texto con peso `400`. Las clases `body` también aplican el margen inferior de párrafo. Las clases cortas `.text-*` y `.label-*` solo cambian el tamaño y la altura de línea y conservan la familia y el peso heredados.

El núcleo también ofrece alias para los textos de gran formato: `.display1`…`.display6` y `.d1`…`.d6` equivalen a `.sf-display-1`…`.sf-display-6`.

Las variables de los roles toman sus valores de la escala común:

| Rol | Tamaño de letra | Altura de línea |
| :--- | :--- | :--- |
| `heading-1`…`heading-6` | `--sf-text--size-6`, `-5`, `-3`, `-2`, `-1`, `-1` | `--sf-title--height-6`, `-5`, `-3`, `-2`, `-1`, `-1` (consulta [Escala de títulos](/es/guide/size-and-type/typography/#escala-de-títulos)) |
| `display-1` … `display-6` | `--sf-text--size-12` … `--sf-text--size-7` | `--sf-title--height-12` … `--sf-title--height-7` |
| `text-large` | `--sf-text--size-2` | `--sf-text--height-2` |
| `text-medium` | `--sf-text--size-1` | `--sf-text--height-1` |
| `text-small` | `--sf-text--size-1/2` | `--sf-text--height-1/2` |
| `label-large` | `--sf-b4` | `--sf-c0` |
| `label-medium` | `--sf-text--size-1/3` | `--sf-text--height-1/3` |
| `label-small` | `--sf-text--size-1/4` | `--sf-text--height-1/4` |

Los roles carecen de variantes con prefijos de ancho o estado. Las propias variables de la escala se adaptan al ancho: los títulos, los textos de gran formato y `body` crecen en pantallas anchas, mientras que las etiquetas `label` conservan su tamaño.

## Ejemplo

Compara el texto sin clases con los roles de texto:

:::example {id="guide/fundamentals/default-text" label="Texto sin clases y roles de texto"}
:::

Para cambiar la fuente y el peso de los títulos en todo el proyecto, redefine estas variables en `:root`:

```css
:root {
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--weight: var(--sf-weight--semi-bold);
}
```

Puedes aplicar un rol de título a un elemento que no sea un encabezado:

```html
<p class="sf-h-4">Subtítulo de la tarjeta</p>
<span class="text-1/4">Actualizado ayer</span>
```
