---
title: "Icono destacado"
description: "Destaca el tema de la tarjeta, el estado o el estado vacío mediante una iconografía en una fondo de color."
profile: reference
---

# Icono destacado

:badge[sf-featured-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

El icono destacado presenta un [icono](/es/components/content/icons/) sobre un fondo de color para identificar el tema de una tarjeta, una sección, un estado o una vista vacía. Úsalo al principio de un bloque de contenido. Un icono dentro de una línea de texto o un botón no necesita ese fondo.

## Ejemplo

:::example {id="components/featured-icon/overview" label="Icono destacado"}
:::

## Marcado

El marcado mínimo se muestra en el ejemplo anterior: `<span class="sf-featured-icon">` con icono `<i class="sf-icon">` dentro.

- Sin modificadores, el fondo es un círculo gris `--sf-surface-container` y el icono tiene el color atenuado `--sf-on-surface-variant` y el tamaño `1`. Puedes elegir el color principal u otro color. Cada modificador controla una propiedad independiente.
- El icono está a 12 px del texto adjunto (`gap-1/2`; en el teléfono y en la zona compacta 8).
- El tamaño y el color del icono definen el fondo: no hacen falta las clases de tamaño según `sf-icon`.

## Variantes

### Apariencia

`sf-featured-icon--soft`, `sf-featured-icon--solid` · [Referencia](#clases)

Hay dos variantes. `sf-featured-icon--soft` aplica el tono suave predeterminado, apropiado para la mayoría de las tarjetas. `sf-featured-icon--solid` rellena el fondo con el color del rol para destacar un único elemento principal. Los nombres anteriores `--medium`, `--light`, `--mid`, `--modern` y `--elevated` producen el tono suave, y `--dark` el relleno sólido. Funcionan hasta el 2027-01-01 y su uso se registra en `SF.deprecations`. El icono no tiene sombra.

:::example {id="components/featured-icon/tones" label="Tono suave y llenado"}
:::

### Color

El rol determina el color: `primary` identifica el tema del producto, `neutral` una sección neutra y `info`, `success`, `warning` y `error` representan estados.

:::example {id="components/featured-icon/colors" label="Colores del icono de acento"}
:::

### Forma

`sf-featured-icon--circle`, `sf-featured-icon--square` · [Referencia](#clases)

`sf-featured-icon--circle` crea un círculo, la forma predeterminada. `sf-featured-icon--square` redondea las esquinas con un radio proporcional al tamaño y resulta adecuado para tarjetas rectangulares.

:::example {id="components/featured-icon/shapes" label="Fondo circular y cuadrado"}
:::

### Tamaño

Los tamaños `1/3`, `1/2`, `1`, `2` y `3` ajustan a la vez el espaciado del fondo, el tamaño del icono y el radio de la forma cuadrada. Elige el nivel del título junto al que aparezca el icono.

:::example {id="components/featured-icon/sizes" label="Tamaños del icono de acento"}
:::

## Accesibilidad

- Si el significado transmite el texto adyacente, oculte completamente el fondo: `aria-hidden="true"`.
- Si el icono es independiente y comunica un significado, asígnale `role="img"` y proporciona un nombre breve mediante `aria-label`. El elemento `sf-icon` de su interior permanece oculto a las tecnologías de asistencia.
- El estado no se debe indicar solo con color: etiqueta o texto adjunto son obligatorios.
- En modo de alta contraste, el fondo se convierte en el fondo sistémico con un borde del color del texto.

:::example {id="components/featured-icon/accessibility" label="Icono decorativa y semántica"}
:::

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-featured-icon` |
| Modificadores | `sf-featured-icon--circle`, `sf-featured-icon--error`, `sf-featured-icon--info`, `sf-featured-icon--neutral`, `sf-featured-icon--primary`, `sf-featured-icon--soft`, `sf-featured-icon--solid`, `sf-featured-icon--square`, `sf-featured-icon--success`, `sf-featured-icon--warning` |
| Tamaños | `sf-featured-icon--size-1`, `sf-featured-icon--size-1/2`, `sf-featured-icon--size-1/3`, `sf-featured-icon--size-2`, `sf-featured-icon--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

La tabla muestra cómo se define el aspecto del componente. Los modificadores asignan valores a las variables y el componente los lee. Estas variables son internas y tanto sus nombres como su funcionamiento pueden cambiar. Para personalizar el aspecto del proyecto, usa los tokens compartidos. Para modificar en profundidad el aspecto de un componente Smart, usa su plantilla (consulta [Variables del componente](/es/guide/components/what-is/#variables-del-componente)). El valor predeterminado procede de la regla base del bloque (`.sf-featured-icon`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-featured-icon--background-color` | `var(--sf-featured-icon--container)` | `background-color` |
| `--sf-featured-icon--box-shadow` | `none` | `box-shadow` |
| `--sf-featured-icon--container` | `var(--sf-surface-container)` | `--sf-featured-icon--background-color`, `border-color` |
| `--sf-featured-icon--foreground-color` | `var(--sf-featured-icon--on-container)` | `--sf-icon--color` |
| `--sf-featured-icon--icon-size` | `var(--sf-text-height-1)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-featured-icon--padding` |
| `--sf-featured-icon--on-container` | `var(--sf-on-surface-variant)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--on-tone` | `var(--sf-on-surface-inverse)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--padding` | `var(--sf-ui-1--space-y-tightness-default)` | `padding` |
| `--sf-featured-icon--radius` | `var(--sf-radius-circle)` | `border-radius` |
| `--sf-featured-icon--square-radius` | `var(--sf-radius-1)` | `--sf-featured-icon--radius` |
| `--sf-featured-icon--tone` | `var(--sf-on-surface)` | `--sf-featured-icon--background-color` |

## Véase también

- [Iconos](/es/components/content/icons/)
