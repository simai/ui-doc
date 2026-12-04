---
title: "Etiquetas"
description: "Mostrado de forma compacta muestra la categoría, el valor seleccionado, el filtro o el estado."
profile: reference
---

# Etiquetas

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.10.0]{variant=outline scheme=on-surface size=1/2}

Una etiqueta muestra una categoría, un filtro, un estado o un valor seleccionado. Usa un botón solo si la etiqueta permite seleccionar el valor. Si se puede quitar, añade un botón de eliminación independiente. Para mostrar un número o un estado en la esquina de otro elemento, usa una [insignia](/es/components/feedback/badges/).

## Ejemplo

:::example {id="components/tags/overview" label="Etiquetas de sección"}
:::

## Marcado

El marcado mínimo se muestra en el ejemplo anterior: un elemento con clases de bloque `sf-tag`, de contenido (`sf-tag--default`) y de tamaño (`sf-tag--size-1`), dentro de él — etiqueta `<span class="sf-tag-container">`.

- La distribución la definen las utilidades `inline-flex flex-row flex-nowrap items-center`.
- Tag estático — `<div>` o `<span>` sin rol y sin punto Tab.
- El filtro seleccionado — nativo `<button type="button">` con `sf-tag--interactive` y `aria-pressed`.
- Valor eliminable — etiqueta estática con `sf-tag--removable` y un botón de eliminación dentro. No combinar selección y eliminación en la misma etiqueta.
- Oculta la iconografía, la marca colorida, el avatar y la marca (`aria-hidden="true"`) cuando la etiqueta ya transmite su significado.
- Este componente no tiene su propio JavaScript: la selección y eliminación se gestionan en la aplicación.

## Variantes

### Contenido

`sf-tag--default`, `sf-tag--checkbox`, `sf-tag--icon` · [Referencia](#clases)

El modificador de contenido agrega un marcador antes de la etiqueta: `sf-tag--default` — solo texto; `sf-tag--checkbox` — filtro seleccionable: mientras no esté seleccionado, no hay marcador, al estar seleccionado recibe una marca de verificación `sf-tag-check`; `sf-tag--icon` — icono `sf-icon`; `sf-tag--color` — etiqueta coloreada `sf-tag-color-icon` (el color lo define la utilidad del fondo); `sf-tag--avatar` — avatar de tamaño `1/4`.

:::example {id="components/tags/types" label="Contenido de la etiqueta"}
:::

### Estado

`sf-tag--info`, `sf-tag--success`, `sf-tag--warning`, `sf-tag--error` · [Referencia](#clases)

`sf-tag--info`, `sf-tag--success`, `sf-tag--warning` y `sf-tag--error` pintan el etiquete con el color del estado, el punto [`sf-dot`](/es/components/feedback/dot/) antes de la etiqueta lo repite. El estado neutro es `sf-tag--default`. No transmita el estado solo mediante el color: la etiqueta lo nombra con palabras.

Tag — eso que el usuario elige, agrega o elimina. El estado que solo informa y no cambia al hacer clic — no es un tag, sino una [marca de tono](/es/components/feedback/badges/).

:::example {id="components/tags/statuses" label="Estados de las etiquetas"}
:::

### Apariencia

`sf-tag--appearance-outline`, `sf-tag--appearance-ghost` · [Referencia](#clases)

Appearance — eje independiente. Sin clase, el elemento está en un relleno neutro. `sf-tag--appearance-outline` adopta un relleno débil y un contorno en el nivel de tamaño más intenso desde [la escala neutra](/es/guide/colour/palettes/) — para un elemento sobre fondo o imagen coloreado. `sf-tag--appearance-ghost` es transparente; el fondo del elemento seleccionado aparece al pasar el cursor. Se usan elementos neutros (`default`, `icon`, `color`, `avatar`, `checkbox`); no se incluyen elementos de estado, para no disminuir el color del estado. El contorno `outline` — sombra interna, no un borde: el elemento no se vuelve más alto que sus vecinos.

:::example {id="components/tags/appearance" label="Variantes de las etiquetas"}
:::

### Tamaño

Los tamaños `1/3`, `1/2`, `1`, `2` y `3` se alinean con el texto y los márgenes dla etiquetado según los niveles de texto; el redondeo es el mismo para todos los tamaños — radio de control `--sf-radius--ui`. Fuera del área dla etiquetado — el elemento de control de la escalera de altura: el tamaño dla etiquetado N tiene altura igual a la del botón de tamaño N (28, 32, 40, 48, 56 px), por lo que tome el mismo tamaño que el botón. Dentro del área dla etiquetado — parte del área y toma la línea correspondiente. Los etiquetados de grupo están separados entre sí en 4 px y entre filas (`gap-1/4`).

:::example {id="components/tags/sizes" label="Tamaños de las etiquetas"}
:::

### Altura

`sf-tag--height-low`, `sf-tag--height-high`, `sf-tag--height-highest` · [Referencia](#clases)

La altura modifica solo los márgenes superior e inferior, como en los botones: `sf-tag--height-low` debajo de la altura normal, sin clase — normal, `sf-tag--height-high` y `sf-tag--height-highest` más arriba. El texto y el redondeo permanecen según el tamaño.

:::example {id="components/tags/spacing" label="Altura de la etiqueta"}
:::

### Enlace y punto de color

`sf-tag--link`, `sf-tag-color-icon--hue` · [Referencia](#clases)

Una etiqueta que lleva a una página es un enlace `<a>` con la clase `sf-tag--link`. No tiene marca de selección ni botón de cierre y su texto se subraya al pasar el puntero. Para mostrar un color procedente de los datos, usa un punto antes de la etiqueta y conserva el fondo neutro. `<span class="sf-tag-color-icon sf-tag-color-icon--hue sf-hue-teal">` usa el tono saturado de la paleta en ambos temas. El diámetro del punto depende del tamaño de la etiqueta: 6 px en 1/3, 8 px en 1/2, 12 px en 1 y 2, y 16 px en 3.

:::example {id="components/tags/link-and-dot" label="Etiquetas de enlace y etiquetas con punto de color"}
:::

### Contador y eliminación

`sf-tag--removable` · [Referencia](#clases)

`sf-tag-count` después de la etiqueta muestra una cifra complementaria, como el número de tareas. `sf-tag--removable` prepara la etiqueta para incluir un [botón de cierre](/es/components/actions/close/) de tamaño `1/3`. El nombre accesible del botón identifica el valor que se eliminará.

:::example {id="components/tags/actions" label="Tag con contador y tag con eliminación"}
:::

### En línea

`sf-tag--inline`, `sf-tag--line-1/2` · [Referencia](#clases)

`sf-tag--inline` coloca la etiqueta en una línea de otro elemento — texto, celda, campo desplegable: elimina los márgenes superior e inferior y hace que el botón de eliminación tenga una altura igual a la línea. En la línea de texto, la etiqueta suele tener un nivel de tamaño menor que el texto circundante. La altura de la línea se define mediante `sf-tag--line-1/2`, `--line-1` y `--line-2` o la variable `--sf-tag--line` en el elemento. En conjunto con `sf-tag--height-low`, la etiqueta en la línea se convierte en una etiqueta compacta de su tamaño — así, el campo desplegable muestra los valores seleccionados.

:::example {id="components/tags/inline" label="Etiquetas en una línea de texto"}
:::

### Texto largo

El etiquete no es ancho más de 20rem y su área: una etiqueta larga se recorta con tres puntos, sin generar desplazamiento horizontal, y el etiquete no se comprime por el vecino. Los salto de fila y los espacios entre etiquetes de un grupo definen las utilidades del contenedor.

:::example {id="components/tags/wrapping" label="Texto largo"}
:::

## Estados

Foco y clic del elemento seleccionado muestra el propio.

### Seleccionado

La clase `active` junto con `aria-pressed="true"` marca el filtro seleccionado: ante la etiqueta aparece una marca — el icono `sf-icon sf-tag-icon sf-tag-check`. Para el filtro no seleccionado, no hay marca y el espacio para ella no ocupa la etiqueta. El estado informa `aria-pressed`, no la clase.

:::example {id="components/tags/state-active" label="Seleccionado"}
:::

### Desactivado

La clase `disabled` asigna un fondo gris al etiquete y desactiva la etiqueta. Al botón-filtro, añada también el nativo `disabled`: solo él quita el enfoque y el clic.

:::example {id="components/tags/state-disabled" label="Etiquetas deshabilitadas"}
:::

### Foco

El tag seleccionado y el botón de eliminación al navegar con las teclas Tab reciben un anillo de foco según `:focus-visible`; permanece visible incluso en el modo de alto contraste. En el ejemplo, el enfoque se muestra mediante la clase `focus-visible`, que CSS lee igual que `:focus-visible`.

:::example {id="components/tags/state-focus" label="Etiquetas con foco"}
:::

## Accesibilidad

- El etiquete fija no obtiene rol y punto Tab.
- El filtro seleccionado — `<button>` con `aria-pressed`; agrupe los filtros en un elemento con `role="group"` y nombre accesible común.
- El botón de eliminación tiene el valor: «Eliminar etiqueta Importante». Después de la eliminación, coloque el foco en la etiqueta adyacente o en el campo de entrada.
- El estado se debe comunicar mediante palabras en la etiqueta, y no solo mediante colores.
- Los marcadores antes de la etiqueta y el botón de eliminación se ubican en los lados lógicos y se reflejan al escribir de derecha a izquierda.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-tag` |
| Partes | `sf-tag-action`, `sf-tag-check`, `sf-tag-color-icon`, `sf-tag-color-icon--hue`, `sf-tag-container`, `sf-tag-count` |
| Modificadores | `sf-tag--appearance-ghost`, `sf-tag--appearance-outline`, `sf-tag--appearance-surface`, `sf-tag--avatar`, `sf-tag--checkbox`, `sf-tag--color`, `sf-tag--default`, `sf-tag--error`, `sf-tag--icon`, `sf-tag--info`, `sf-tag--inline`, `sf-tag--interactive`, `sf-tag--line-1`, `sf-tag--line-1/2`, `sf-tag--line-2`, `sf-tag--link`, `sf-tag--removable`, `sf-tag--success`, `sf-tag--warning` |
| Tamaños | `sf-tag--size-1`, `sf-tag--size-1/2`, `sf-tag--size-1/3`, `sf-tag--size-2`, `sf-tag--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-tag`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-tag-background-color` | Fondo de la etiqueta en reposo. Los estados de puntero, pulsación, selección y deshabilitado tienen sus propios fondos. | `var(--sf-surface-container)`; depende del tipo, estado |
| `--sf-tag-color` | Color de la etiqueta y el contador en estado de reposo; para no accesible — propio. | `var(--sf-on-surface)`; depende del estado |
| `--sf-tag-radius` | Redondeo de bordes. | `var(--sf-radius--ui)` |
| `--sf-tag-padding-inline` | Margin antes y después del contenido; la etiqueta en la línea mantiene los márgenes de su propietario. | `var(--sf-ui-1--space-x)`; depende del tamaño |
| `--sf-tag-padding-block` | Margin superior y inferior respecto al contenido; la etiqueta en la línea mantiene los márgenes de su propietario. | `var(--sf-ui-1--space-y-tightness-default)`; depende del tamaño, espaciado |
| `--sf-tag-gap` | Intervalo entre partes de la etiqueta (cada tamaño establece 0: la etiqueta separa su propio nivel de tamaño). | `0`; depende del tamaño |

```css
.sf-tag {
  --sf-tag-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-tag`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-tag--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-tag-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-tag--block` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-block, var(--sf-ui-1/3--space-y-tightness-default))` | `padding-top`, `padding-bottom`, `--sf-tag--picture-pad` |
| `--sf-tag--box-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--appearance-outline, .sf-tag--appearance-surface):is(.sf-tag--color, .sf-tag--icon, .sf-tag--default, .sf-tag--avatar, .sf-tag--checkbox)`: `inset 0 0 0 var(--sf-px) var(--sf-surface-state-select)` | `box-shadow` |
| `--sf-tag--close-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--size-1/3`: `var(--sf-micro--cross-1/3)` | `--sf-close-icon--height`, `--sf-close-icon--width` |
| `--sf-tag--dot` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--size-1/3`: `var(--sf-micro--point-1/3)` | `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-tag--edge` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--size-1/3`: `var(--sf-a8)` | `--sf-tag--inline-start`, `--sf-tag--inline-end` |
| `--sf-tag--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--size-1/3`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tag--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-gap, 0)` | `gap` |
| `--sf-tag--inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-end` |
| `--sf-tag--inline-line` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--inline.sf-tag--inline`: `var(--sf-tag--line)` | `line-height` |
| `--sf-tag--inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--size-1/3`: `var(--sf-tag-padding-inline, var(--sf-tag--edge))` | `padding-inline-start` |
| `--sf-tag--label-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--inline.sf-tag--inline`: `0` | `padding-inline-end` |
| `--sf-tag--label-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--inline.sf-tag--inline`: `0` | `padding-inline-start` |
| `--sf-tag--line` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--line-1/2`: `var(--sf-text-height-1/2)` | `--sf-tag--picture`, `line-height`, `--sf-tag--inline-line`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--size-1/3`: `var(--sf-text-height-1/3)` | `--sf-tag--picture`, `line-height`, `min-height`, `min-block-size`, `height`, `block-size`, `width`, `inline-size`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height` |
| `--sf-tag--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-tag--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`: `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3)`: `var(--sf-ui-1--space-x)` | `padding-inline-start`, `--sf-tag-container--padding-inline-start` |
| `--sf-tag--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top`, `--sf-tag--picture-pad` |
| `--sf-tag--picture` | `calc(var(--sf-tag--line-height) + 2 * var(--sf-tag--picture-pad) - 2 * var(--sf-space-1/4))` | `--sf-tag--picture`, `--sf-tag--picture-pull`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag--picture-pad` | `var(--sf-tag--block, var(--sf-tag-padding-block, var(--sf-tag--padding-top)))` | `--sf-tag--picture`, `--sf-tag--picture-pull` |
| `--sf-tag--picture-pull` | `calc(var(--sf-space-1/4) - var(--sf-tag--picture-pad))` | `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-tag-color-icon--border-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--color .sf-tag-color-icon`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-tag-color-icon--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`: `var(--sf-text-height-1)` | `height` |
| `--sf-tag-color-icon--opacity` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--color.disabled .sf-tag-color-icon`: `var(--sf-opacity-30)` | `opacity` |
| `--sf-tag-color-icon--width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-color-icon`: `var(--sf-text-height-1)` | `width`, `margin-inline-start` |
| `--sf-tag-container--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag .sf-tag-container`: `transparent` | `background-color` |
| `--sf-tag-container--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--color .sf-tag-container`: `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-container--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-tag-container--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-container--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-container--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-container--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-ui-1--space-x)` | `padding-inline-end` |
| `--sf-tag-container--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--color .sf-tag-container`: `var(--sf-ui-1--space-x)` | `padding-inline-start` |
| `--sf-tag-count--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--default .sf-tag-count`: `transparent` | `background-color` |
| `--sf-tag-count--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag.sf-tag--default .sf-tag-count`: `var(--sf-tag-color, var(--sf-on-surface))` | `color` |
| `--sf-tag-count--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text--family)` | `font-family` |
| `--sf-tag-count--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-tag-count--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tag-count--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3).sf-tag--default .sf-tag-count`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-tag-count--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tag:is(.sf-tag--size-1, .sf-tag--size-2, .sf-tag--size-3) .sf-tag-count`: `var(--sf-space-1/3)` | `padding-inline-end` |

## Véase también

- [Insignias](/es/components/feedback/badges/)
- [Avatares](/es/components/content/avatars/)
- [Etiquetas (componente Smart)](/es/smart/content/tags/)
