---
title: "Teclas"
description: "Muestra el botón o combinación de teclas en la instrucción y la sugerencia."
profile: reference
---

# Teclas

:badge[sf-kbd]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Muestra la tecla o el atajo que se debe pulsar con el aspecto de una tecla física, por ejemplo «pulsa `Ctrl` + `S`». Úsalo en instrucciones, ayudas y referencias de atajos de teclado.

## Ejemplo

:::example {id="components/kbd/overview" label="Tecla dentro del texto"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: el elemento semántico `<kbd>` con el nombre de la tecla. El componente forma `<kbd>` sin clase; la clase `sf-kbd` proporciona el mismo aspecto a otro elemento.

- Coloque cada combinación de teclas en un `<kbd>` separado.
- Para un atajo que dependa del sistema, escribe una sola combinación en `data-sf-shortcut` (`mod+k`). El componente muestra ⌘ en Mac y Ctrl en los demás sistemas. Para una tecla individual, usa el nombre que aparece en el teclado, como `Esc` o `Enter`.
- El loader encuentra automáticamente `<kbd>` en la página y conecta los estilos y el script del componente; no es necesario conectarlo manualmente.

## Variantes

### Combinación

`sf-kbd--group` · [Referencia](#clases)

Hay tres formas de escribir una combinación. La más sencilla consiste en separar los elementos `<kbd>` con el carácter «+». También puedes anidar las teclas dentro de `<kbd>`, que es la forma de expresar una combinación en HTML. El elemento exterior pierde su borde y alinea las teclas en una fila con poca separación. `sf-kbd--group` permite obtener la misma disposición en un elemento sin `<kbd>` anidados.

:::example {id="components/kbd/group" label="Formas de escribir un atajo de teclado"}
:::

### Atajo dentro del texto

`data-sf-shortcut`

En un texto de ayuda o en una frase como «Pulsa … para buscar», escribe el atajo con la misma notación que usa `shortcut` en botones y campos. Colócalo en el atributo `data-sf-shortcut` de un `<kbd>` vacío. El componente añade las teclas y convierte `mod` en ⌘ en Mac y Ctrl en los demás sistemas. En el texto se muestran las teclas por separado, sin «+». El lector de pantalla recibe los nombres de las teclas en el idioma de la página, como «Comando K» o «Intro». Las etiquetas visuales quedan ocultas para él, así que no hace falta añadir `aria-label`. El script solo se carga en las páginas que contienen `<kbd>`. El `<kbd>` vacío permanece oculto hasta que se generan las teclas.

:::example {id="components/kbd/shortcut" label="Atajos dentro del texto"}
:::

### Tecla cuadrada

`sf-kbd--square` · [Referencia](#clases)

Una tecla de un solo carácter, letra, dígito o símbolo como `⌘`, se muestra como un cuadrado de igual ancho y alto. Las teclas con una palabra, como `Esc` o `Enter`, se ajustan al ancho de su nombre. Si usas un símbolo sin texto, proporciona un nombre con `aria-label`.

:::example {id="components/kbd/square" label="Teclas con un signo y con una palabra"}
:::

### Tamaño según el contexto

El tamaño de la tecla se toma del lugar: en el texto — un paso menor que su tamaño, en el botón o en el campo — un paso menor que su tamaño. No hay una clase separada para el tamaño.

| Lugar | Fondo y letras |
| :--- | :--- |
| texto 16/24 | 20 / 14 |
| texto 14/20 | 16 / 12 |
| botón y campo de tamaño 1/3 o 1/2 | 16 / 12 |
| botón y campo de tamaño 1 | 20 / 14 |
| botón y campo de tamaño 2 | 24 / 16 |
| botón y campo de tamaño 3 | 28 / 20 |

En el teléfono y en densidad compacta se aplica la misma regla en cuanto a sus niveles. El botón en la línea de texto no desplaza la línea y se sitúa en su centro.

:::example {id="components/kbd/sizes" label="Teclas en el texto de tres tamaños de nivel"}
:::

### En botones y menús

`sf-kbd-join` · [Referencia](#clases)

El aspecto del botón depende del lugar:

| Lugar | Apariencia | Aspecto |
| :--- | :--- | :--- |
| texto de la página | `key` | tecla con marco delgado y borde inferior |
| botón y campo | `cap` | etiqueta sin marco del color del texto del botón — se lee y en el fondo relleno del botón |
| menú, lista de selección, etiqueta | `plain` | indicios sin marcas de tamaño igual al nombre de la etiqueta de la línea, en tono tenue |

Si el lugar no es adecuado, el tipo se especifica explícitamente mediante el atributo `appearance="key"`, `"cap"` o `"plain"` en el botón o en el grupo; el tipo explícito es más importante que el lugar.

Dentro de un botón, coloca el atajo después de la etiqueta, en la parte `sf-button-shortcut` con `aria-hidden="true"`. El propio botón comunica el atajo mediante `aria-keyshortcuts`. En un botón las teclas tienen fondo. En menús, listas de selección y ayudas contextuales se muestran únicamente sus símbolos. El signo «+» que las separa forma parte de `sf-kbd-join`: es visible en el menú, mientras que en el botón las teclas se disponen sin él.

:::example {id="components/kbd/places" label="Atajo dentro de un botón y en un menú"}
:::

## Accesibilidad

- `<kbd>` indica a las tecnologías de asistencia que el contenido representa una entrada de teclado. Usar `sf-kbd` en otro elemento no aporta esa semántica.
- El lector de pantalla puede interpretar mal un símbolo de tecla sin texto, como `⌘` o `⇧`. Incluye en las instrucciones el nombre de la tecla en palabras, por ejemplo mediante `aria-label="Command"` en el elemento de tecla.
- El atajo documentado debe funcionar en la plataforma a la que se dirigen las instrucciones.
- En modo de alta contraste, el borde del botón toma el color del texto del sistema.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-kbd` |
| Partes | `sf-kbd-join`, `sf-kbd-spoken` |
| Modificadores | `sf-kbd--group`, `sf-kbd--square` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`kbd`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-kbd-size` | Altura y anchura mínima de la tecla: la altura es una línea de texto menos que el lugar. Se toma del lugar: el tamaño del botón o campo, la clase de texto, en caso contrario el texto principal. | `var(--sf-text-height-1\/2)` |
| `--sf-kbd-padding-inline` | Margen a los lados respecto a las letras de la etiqueta o la tecla. | `var(--sf-space-1\/4)` |
| `--sf-kbd-gap` | Espacio entre las teclas del atajo cuando se representan como etiquetas o teclas individuales. | `var(--sf-space-1\/4)` |
| `--sf-kbd-font-size` | Tamaño de las letras de la tecla, un nivel por debajo del texto circundante. Se toma del tamaño del botón o del campo, de la clase de texto o, en su defecto, del texto principal. | `var(--sf-text-size-1\/2)` |
| `--sf-kbd-font-family` | Fuente de la etiqueta y de la tecla. | `var(--sf-text--family)` |
| `--sf-kbd-radius` | Redondeo de la pestaña y del botón. | `var(--sf-radius--ui)` |
| `--sf-kbd-background-color` | Fondo de la etiqueta dentro de un botón o un campo. Se mezcla con el color del texto circundante. | `color-mix(in srgb, currentColor 8%, transparent)` |
| `--sf-kbd-color` | Color del texto en el botón o campo: contraste del texto sobre el fondo completo — no menor a 4.5:1 respecto al relleno de la tecla en cualquier apariencia `sf-button`. | `currentColor` |
| `--sf-kbd-border-color` | Frame de tecla y su borde inferior (en el texto). | `var(--sf-outline-variant)` |
| `--sf-kbd-plain-color` | Color de las etiquetas sin marcas (en menús o listas de selección). | `var(--sf-on-surface-variant)` |

```css
kbd {
  --sf-kbd-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-kbd`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-kbd--inline-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where(kbd.sf-kbd--square, .sf-kbd.sf-kbd--square)`: `var(--sf-kbd--size)` | `width`, `inline-size` |
| `--sf-kbd--padding-inline` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))`: `var(--sf-kbd-padding-inline, var(--sf-space-1/4))` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-kbd--size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))`: `var(--sf-kbd-size, var(--sf-kbd--step-size, var(--sf-text-height-1/2)))` | `margin`, `min-width`, `min-inline-size`, `height`, `block-size`, `--sf-kbd--inline-size` |
| `--sf-kbd--step-font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where(button, [role=button], [role=combobox], [role=searchbox])`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-kbd--step-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:where(button, [role=button], [role=combobox], [role=searchbox])`: `var(--sf-text-height-1/2)` | `--sf-kbd--size`, `line-height` |

## Véase también

- [Ayudas contextuales](/es/components/overlays-media/tooltip/)
