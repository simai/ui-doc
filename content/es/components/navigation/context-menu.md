---
title: "Menú contextual"
description: "Muestra una lista breve de acciones sobre el objeto seleccionado junto a él."
profile: reference
---

# Menú contextual

:badge[sf-context-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.19.1]{variant=outline scheme=on-surface size=1/2}

El menú contextual reúne acciones que se aplican al objeto seleccionado, como una fila, un archivo o una tarjeta. El panel ajusta su ancho a la opción más larga. Para elegir un valor de un formulario, usa una [lista desplegable](/es/components/navigation/dropdown/).

## Ejemplo

:::example {id="components/context-menu/overview" label="Menú de acciones"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `sf-context-menu` → `relative` → panel `sf-context-menu-content`.

- La raíz `sf-context-menu` proporciona la sombra.
- Envoltura intermedia con utilería `relative` obligatoria: a través de ella, CSS limita el tamaño del panel.
- El panel `sf-context-menu-content` con utilidades `flex flex-col` proporciona fondo, radio y desplazamiento si el número de elementos supera lo que cabe.
- Los elementos de menú — filas de menú `sf-context-menu-item` (botones o enlaces) que son descendientes directos `sf-context-menu-content`; su marcado se muestra en el apartado [Filas](#filas). Los botones `sf-button` colocados directamente en la barra de menú también se construyen como filas — así se muestra en el ejemplo anterior; la etiqueta del elemento no se rompe.
- Componente — solo aspecto visual. Abrir el menú del objeto, colocarlo junto, cerrarlo con Escape y devolver el foco: responsabilidad del código que lo llama o del componente Smart `<sf-menu-context>`.

## Variantes

### Filas

`sf-context-menu-item`, `sf-context-menu-heading`, `sf-context-menu-separator` · [Referencia](#clases)

Cada fila de menú es `sf-context-menu-item`. Comienza con la columna `sf-context-menu-item-lead` y su icono `sf-context-menu-item-icon`. La etiqueta `sf-context-menu-item-label` va dentro de `sf-context-menu-item-text`. Al final aparece el valor `sf-context-menu-item-value` o un atajo de teclado (componente [Teclas](/es/components/content/kbd/), `sf-context-menu-item-shortcut`). `sf-context-menu-heading` representa el título de un grupo y `sf-context-menu-separator` la línea entre grupos. Usa `sf-context-menu-item--danger` para una acción peligrosa. El icono y el texto quedan a 16 px del borde del panel (12 en densidad compacta o en el teléfono), y el resaltado de la fila se sitúa a 4 px del borde. El componente Smart `<sf-menu-context>` genera el mismo marcado.

:::example {id="components/context-menu/rows" label="Filas de menú agrupadas con atajos de teclado"}
:::

### Densidad

Fila del menú con altura igual a la del elemento de control en su nivel: 32 px en densidad normal, 28 px en compacta (`data-sf-density="compact"` en la zona o en `<html>`). Al tocar con el dedo, cada fila debe ser al menos de 44 px.

:::example {id="components/context-menu/density" label="Densidad normal y compacta"}
:::

### Tamaño de los elementos

El tamaño lo definen las propias botones: `sf-button--size-1/2`, `sf-button--size-1` o `sf-button--size-2`. El menú desplaza las etiquetas de los ítems hasta la misma línea donde comienza el texto del campo de ese mismo tamaño, por lo que el menú se alinea con el campo. En un mismo menú, mantén los ítems de un mismo tamaño.

:::example {id="components/context-menu/sizes" label="Elementos en tres tamaños"}
:::

### Búsqueda

`sf-context-menu-content--search` · [Referencia](#clases)

En un menú con búsqueda, el panel usa `sf-context-menu-content--search` y deja de desplazarse como conjunto. Arriba se sitúa el campo `sf-context-menu-search` con el input `sf-context-menu-search-input`. Debajo, `sf-context-menu-list` proporciona una zona desplazable para las opciones y el mensaje sin resultados. El campo permanece fijo y la barra de desplazamiento empieza debajo. En ambos tamaños del menú, el campo tiene 8 px a su alrededor (`--sf-space-1/3`), igual que el espaciado del panel. La lista conserva el espaciado lateral e inferior del panel para que las opciones se alineen con las de un menú sin búsqueda. El ejemplo utiliza el contenedor `h-f6` para establecer la altura. En un menú junto a un botón, la ventana limita la altura.

:::example {id="components/context-menu/search" label="Menú con búsqueda por ciudad"}
:::

## Estados

### Fila seleccionada

`sf-context-menu-item--chosen` · [Referencia](#clases)

En una lista de selección única, `sf-context-menu-item--chosen` marca la fila seleccionada. Usa el fondo suave `--sf-primary-container` (nivel 12 en el tema claro y 24 en el oscuro; la selección y el elemento actual comparten el rol). Al pasar el puntero se aplica el nivel siguiente. No hay una marca ni se reserva espacio para ella al final de la fila. Así el valor `sf-context-menu-item-value` llega hasta el margen derecho del panel. Si se pueden elegir varias opciones, coloca la marca `sf-context-menu-item-check` a la izquierda, en la columna de iconos `sf-context-menu-item-lead`. Todas las filas deben incluir esa columna para alinear sus etiquetas.

:::example {id="components/context-menu/chosen" label="Fila seleccionada"}
:::

## Accesibilidad

- El marcado estática `sf-context-menu` no define roles. No asigne `role="menu"` si no implemente completamente el modelo de teclado de menú.
- Para una lista plana de acciones, use el componente Smart `<sf-menu-context>` con `aria-label`: otorga al botón y enlace el rol `menuitem`, mantiene el orden de Tab en un elemento y transfiere el foco con las teclas de flecha hacia arriba y hacia abajo, Home y End.
- El botón que abre el menú informa su estado a través de `aria-expanded`; después de cerrarlo, el foco vuelve a él.
- La relleno `sf-context-menu-item--chosen` es visible solo al ojo: a la fila seleccionada le corresponde `aria-checked="true"` con rol `menuitemradio`, y a la fila con marca le corresponde `menuitemcheckbox`. Estos roles y teclas las proporciona `<sf-menu-context>`.
- No oculte en el menú contextual el único camino al acción principal.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-context-menu` |
| Partes | `sf-context-menu-back`, `sf-context-menu-body`, `sf-context-menu-body--scrollbar`, `sf-context-menu-choice`, `sf-context-menu-choice--band`, `sf-context-menu-choice--icons`, `sf-context-menu-choice-option`, `sf-context-menu-close`, `sf-context-menu-content`, `sf-context-menu-content--scrollbar`, `sf-context-menu-content--search`, `sf-context-menu-drill-head`, `sf-context-menu-footer`, `sf-context-menu-frame`, `sf-context-menu-group`, `sf-context-menu-head`, `sf-context-menu-header`, `sf-context-menu-header-avatar`, `sf-context-menu-header-caption`, `sf-context-menu-header-name`, `sf-context-menu-header-text`, `sf-context-menu-heading`, `sf-context-menu-item`, `sf-context-menu-item--chosen`, `sf-context-menu-item--current`, `sf-context-menu-item--danger`, `sf-context-menu-item--disabled`, `sf-context-menu-item--switch`, `sf-context-menu-item-avatar`, `sf-context-menu-item-caption`, `sf-context-menu-item-check`, `sf-context-menu-item-chevron`, `sf-context-menu-item-icon`, `sf-context-menu-item-label`, `sf-context-menu-item-lead`, `sf-context-menu-item-swatch`, `sf-context-menu-item-switch`, `sf-context-menu-item-switch-thumb`, `sf-context-menu-item-text`, `sf-context-menu-item-under`, `sf-context-menu-item-value`, `sf-context-menu-level-title`, `sf-context-menu-list`, `sf-context-menu-list--scrollbar`, `sf-context-menu-meter`, `sf-context-menu-meter-head`, `sf-context-menu-meter-name`, `sf-context-menu-meter-value`, `sf-context-menu-note`, `sf-context-menu-point`, `sf-context-menu-range`, `sf-context-menu-range-input`, `sf-context-menu-range-value`, `sf-context-menu-row`, `sf-context-menu-row-text`, `sf-context-menu-search`, `sf-context-menu-search-icon`, `sf-context-menu-search-input`, `sf-context-menu-separator`, `sf-context-menu-tabs`, `sf-context-menu-tile`, `sf-context-menu-tile--on`, `sf-context-menu-tile-icon`, `sf-context-menu-tile-name`, `sf-context-menu-tile-value`, `sf-context-menu-tiles`, `sf-context-menu-tiles--1`, `sf-context-menu-tiles--2`, `sf-context-menu-tooltip`, `sf-context-menu-top`, `sf-context-menu-value-row` |
| Modificadores | `sf-context-menu--drill`, `sf-context-menu--entries`, `sf-context-menu--open`, `sf-context-menu--panel` |
| Tamaños | `sf-context-menu--size-1` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-context-menu`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-context-menu-background-color` | Fondo del menú, incluido el pie fijo. | `var(--sf-surface-popup)` |
| `--sf-context-menu-color` | Color de la etiqueta de la línea en estado inactivo; en la línea actual, peligrosa y no accesible — propiedad. | `var(--sf-on-surface)` |
| `--sf-context-menu-border-color` | Color del borde fino del menú. | `var(--sf-outline-variant)` |
| `--sf-context-menu-border-width` | Grosor del borde del menú. | `var(--sf-px)` |
| `--sf-context-menu-radius` | Radio de las esquinas del menú y de su sombra. | `var(--sf-radius--surface)` |
| `--sf-context-menu-padding-inline` | Espacio desde el borde del menú hasta la iluminación de la línea a izquierda y derecha; allí también se sitúan el texto de la cabecera de búsqueda y los márgenes de la barra de desplazamiento laterales al deslizador. | `var(--sf-space-1/4)` |
| `--sf-context-menu-padding-block` | Margen superior respecto a la iluminación de la primera línea y respecto a la última; la barra de búsqueda — altura de la línea y este margen arriba y abajo. | `var(--sf-space-1/4)` |
| `--sf-context-menu-row-radius` | Redondez del efecto de resaltado de la línea — al pasar el cursor, en el seleccionado y actual; por defecto como en los elementos de control. | `var(--sf-radius--ui)` |
| `--sf-context-menu-gap` | Espacio entre filas. | `var(--sf-px)` |
| `--sf-context-menu-inline-size` | Anchura fija de la barra de transiciones (`submenu="drill"`), anchura propia de la barra de configuraciones: no crece ni por la palabra más larga del nivel ni por el valor. Por defecto — `--sf-popup-menu-max-width`, anchura máxima del menú, que se deriva de la densidad. | `var(--sf-popup-menu-max-width)` |

```css
.sf-context-menu {
  --sf-context-menu-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-context-menu`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-context-menu--block-space` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-space-1/3)` | `padding-bottom`, `padding-block-end`, `padding` |
| `--sf-context-menu--box-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu[data-sf-sheet]`: `var(--sf-shadow-modal)` | `box-shadow` |
| `--sf-context-menu--field-space-x` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--space-x)` | — |
| `--sf-context-menu--inner-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/3--control-height)` | `--sf-context-menu-choice--option-height` |
| `--sf-context-menu--inner-line` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-height-1/3)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-context-menu--inner-space-x` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/3--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--inner-text-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-context-menu--inset-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `padding-right`, `padding-left`, `padding-inline`, `padding`, `margin-right`, `margin-left`, `margin-inline` |
| `--sf-context-menu--inset-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `padding-left`, `padding-right`, `padding-inline`, `padding`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-context-menu--item-inset-end-1` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-end-2` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-start-1` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--item-inset-start-2` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--label-inset-1` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu--item-inset-start-1) + var(--sf-ui-1--text-space-x))` | — |
| `--sf-context-menu--label-inset-2` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu--item-inset-start-2) + var(--sf-ui-2--text-space-x))` | — |
| `--sf-context-menu--line` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `padding-top`, `padding-bottom`, `padding-block`, `width`, `inline-size`, `--sf-avatar--width`, `--sf-avatar--height`, `height`, `block-size`, `margin-inline-start`, `--sf-context-menu-switch--track`, `min-width`, `min-inline-size` |
| `--sf-context-menu--row-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-context-menu-choice--option-height`, `--sf-scroll--thumb-min`, `--sf-context-menu--row-step` |
| `--sf-context-menu--row-padding` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-space-1/2)` | `--sf-context-menu--inset-start`, `--sf-context-menu--inset-end`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--row-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-row-radius, var(--sf-radius--ui))` | `border-radius` |
| `--sf-context-menu--row-step` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `max(var(--sf-context-menu--row-height), var(--sf-d1))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-context-menu--screen-inline-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content:is([data-sf-width=list], [data-sf-width=panel], [data-sf-width=form], [data-sf-width=form-wide])`: `var(--sf-context-menu-available-inline-size, calc(100vi - var(--sf-space-1)))` | `min-width`, `min-inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu--space-y` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--space-y)` | `padding`, `min-width`, `min-inline-size` |
| `--sf-context-menu--text-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-context-menu--thumb` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-scroll-thumb-width)` | `--sf-context-menu--track` |
| `--sf-context-menu--track` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu--panel .sf-context-menu-body`: `calc(2 * var(--sf-space-1/4) + var(--sf-context-menu--thumb))` | `--sf-scroll-bg-width` |
| `--sf-context-menu-choice--option-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu-choice-option.sf-context-menu-item`: `min(var(--sf-context-menu--inner-height), calc(var(--sf-context-menu--row-height) - 2 * var(--sf-a2)))` | `min-height`, `min-block-size`, `width`, `inline-size` |
| `--sf-context-menu-content--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-background-color, var(--sf-surface-popup))` | `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground`, `background-color` |
| `--sf-context-menu-content--border-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-context-menu-content--edge-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu-content--padding-inline-end) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-end`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--edge-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu-content--padding-inline-start) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-start`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-bottom`, `min-height`, `min-block-size`, `padding-block`, `bottom`, `inset-block-end`, `margin-bottom`, `margin-block-end`, `padding-block-end` |
| `--sf-context-menu-content--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-end`, `--sf-context-menu--track`, `--sf-scroll--gap-content`, `--sf-scroll--gap-edge` |
| `--sf-context-menu-content--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-start` |
| `--sf-context-menu-content--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-top`, `min-height`, `min-block-size`, `padding-block`, `margin-top`, `margin-block-start` |
| `--sf-context-menu-drill--inline-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu.sf-context-menu--drill .sf-context-menu-content`: `var(--sf-context-menu-inline-size, var(--sf-popup-menu-max-width))` | `width`, `inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu-item--icon` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu-item:not(:disabled):not(.sf-context-menu-item--disabled):is(:hover, :active, [aria-expanded=true])`: `currentColor` | `--sf-icon--color` |
| `--sf-context-menu-panel--inline-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu.sf-context-menu--panel .sf-context-menu-content`: `max(var(--sf-context-menu-trigger-inline-size, var(--sf-a0)), var(--sf-popup-panel-width))` | `width`, `inline-size` |
| `--sf-context-menu-switch--direction` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu-item-switch:dir(rtl)`: `-1` | `transform` |
| `--sf-context-menu-switch--seat` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu-item-switch`: `var(--sf-a2)` | `--sf-context-menu-switch--thumb`, `padding` |
| `--sf-context-menu-switch--thumb` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu-item-switch`: `calc(var(--sf-context-menu-switch--track) - 2 * var(--sf-context-menu-switch--seat))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-context-menu-switch--track` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-context-menu-item-switch`: `var(--sf-context-menu--line)` | `--sf-context-menu-switch--thumb`, `width`, `inline-size`, `height`, `block-size`, `transform` |
| `--sf-context-menu-tail-corner-offset` | `0px` | — |
| `--sf-context-menu-tail-half` | `0px` | — |
| `--sf-context-menu-tail-size` | `0px` | — |
| `--sf-context-menu-viewport-space` | `var(--sf-space-1/2)` | — |

## Véase también

- [Lista desplegable](/es/components/navigation/dropdown/)
- [Botones](/es/components/actions/buttons/)
- [Menú contextual (componente Smart)](/es/smart/navigation/context-menu/)
