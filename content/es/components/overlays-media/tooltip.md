---
title: "Ayuda contextual"
description: "Muestra una breve explicación cuando el elemento recibe el foco o el puntero pasa sobre él."
profile: reference
---

# Ayuda contextual

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

La ayuda contextual muestra una breve explicación al pasar el puntero o llegar con el teclado. Mantén fuera de ella toda información imprescindible para realizar la acción. En una pantalla táctil solo aparece tras una pulsación prolongada.

## Ejemplo

Pasa el puntero sobre el botón o usa Tab para llegar a él. La ayuda permanece visible mientras el puntero esté sobre ella. Escape la cierra sin mover el foco.

:::example {id="components/tooltip/overview" label="Ayuda contextual de un botón"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: contenedor `sf-tooltip-anchor` → elemento disparador y superficie `sf-tooltip` → `sf-tooltip-content` → `sf-tooltip-wrap` con `sf-tooltip-text` y `sf-tooltip-supporting-text`, seguido de la punta `sf-tooltip-tail`.

- Usa como disparador un elemento nativo que pueda recibir el foco, como un botón, un enlace o un campo. En la etiqueta de un componente Smart, por ejemplo `<sf-button-icon>`, la descripción se asocia con la etiqueta y no con el botón interno. Para una ayuda contextual, usa el botón basado en clases `sf-icon-button`. Su atributo `data-tooltip` contiene el `id` de la superficie. Si `data-tooltip` está vacío, el componente busca la superficie dentro del mismo contenedor.
- La superficie define la apariencia, el tamaño y la posición de la flecha. El atributo `hidden` la mantiene oculta hasta la primera apertura.
- `sf-tooltip-text` contiene el texto principal y `sf-tooltip-supporting-text` la explicación. Coloca el atajo después del texto, dentro de `sf-tooltip-text`: usa `<kbd class="sf-kbd--group sf-tooltip-shortcut">` con `<kbd>` para cada tecla. La punta `sf-tooltip-tail` se oculta al lector de pantalla.
- No es necesario repetir el nombre de un botón de icono en una ayuda contextual: el botón Smart [`<sf-button-icon>`](/es/smart/actions/icon-buttons/) ya muestra su nombre.
- Una superficie sin contenedor ni disparador no se oculta ni se posiciona automáticamente. Así la utilizan componentes que gestionan su propia visibilidad, como el [control deslizante de rango](/es/components/forms/range-slider/).

## Variantes

### Apariencia

`sf-tooltip--dark`, `sf-tooltip--light` · [Referencia](#clases)

`sf-tooltip--dark` presenta una superficie oscura de alto contraste que destaca sobre cualquier fondo. `sf-tooltip--light` presenta una superficie clara elevada sin borde. En ambas variantes, la superficie y la punta comparten la sombra del elemento emergente. Si se omite la clase de apariencia, `.sf-tooltip` usa la variante oscura.

:::example {id="components/tooltip/appearances" label="Variantes de la ayuda contextual"}
:::

La ayuda tiene un único tamaño: texto de 12/16 con espaciado interior de 4 × 8 px. Está pensada para un mensaje breve y conserva ese tamaño junto a cualquier botón, campo o icono. Las clases anteriores `sf-tooltip--size-*` no tienen efecto visual y pueden permanecer en el marcado.

### Posición de la flecha

`sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-none` · [Referencia](#clases)

La ayuda no tiene flecha de forma predeterminada. Añade una clase de flecha solo si necesitas mostrarla. Sin flecha se abre 4 px debajo del disparador y cambia a la parte superior si está cerca del borde inferior de la ventana. Con flecha, su punta queda a 4 px del disparador. La posición de la flecha determina dónde se abre la ayuda: una flecha inferior (`sf-tooltip--arrow-bottom-*`) coloca la ayuda encima y una flecha superior (`sf-tooltip--arrow-top-*`), debajo. `sf-tooltip--arrow-inline-end` la sitúa antes del disparador y `sf-tooltip--arrow-inline-start`, después. Los sufijos `center`, `inline-start` y `inline-end` permiten alinearla con el centro, el inicio o el final del disparador respetando la dirección de escritura. `sf-tooltip--arrow-none` quita la flecha. Si falta espacio, la ayuda cambia al lado opuesto e invierte la flecha. Las clases `left`, `right`, `top-left`, `top-right`, `bottom-left` y `bottom-right` indican posiciones físicas fijas y no cambian con la dirección de escritura.

:::example {id="components/tooltip/arrows" label="Posiciones de la flecha"}
:::

### Texto largo

Una ayuda breve se ajusta al ancho de su texto. `--sf-tooltip--max-inline-size` limita el ancho de los textos largos. Toda la ayuda dispone de un máximo de dos líneas. Si solo hay texto principal o explicación, se trunca después de la segunda línea. Si aparecen ambos, cada uno ocupa una línea. Cuando la ayuda es más larga, el componente lo indica una vez en la consola por página. Coloca esa explicación en un botón «?» ([`sf-help-mark`](/es/smart/feedback/help-mark/)) junto al elemento.

:::example {id="components/tooltip/wrapping" label="Ayuda contextual con texto largo"}
:::

## Accesibilidad

- El script aplica `role="tooltip"` a la superficie y añade su `id` al `aria-describedby` del disparador, manteniendo las descripciones existentes. La ayuda complementa el nombre del disparador. En los botones de icono, `aria-label` proporciona ese nombre. Si la ayuda solo repite el nombre, el script no la incorpora a `aria-describedby` para evitar que el lector de pantalla lo anuncie dos veces.
- La ayuda aparece después de medio segundo al pasar el puntero y de inmediato cuando el disparador recibe el foco del teclado. Tras la primera, las ayudas contiguas se abren sin demora. La ayuda permanece abierta mientras el puntero esté sobre ella. Escape la cierra sin mover el foco del disparador.
- En una pantalla táctil, mantén pulsado el disparador durante medio segundo para mostrar la ayuda. Permanece visible mientras mantienes el dedo y durante 1,5 segundos después de levantarlo. La pulsación prolongada no activa el botón. Un toque breve lo activa normalmente.
- Coloca los enlaces, botones o campos dentro de un diálogo o un panel emergente. La ayuda contextual se reserva para contenido no interactivo.
- Omite `aria-expanded` y `aria-haspopup` en el disparador. La ayuda contextual no es una ventana emergente que controle el usuario.

## JavaScript

El script localiza los disparadores `[data-tooltip]` al cargar la página y en el marcado que se añade posteriormente. Las nuevas ayudas funcionan sin llamadas de inicialización. El módulo de posicionamiento del framework mantiene la ayuda junto al disparador durante el desplazamiento y al cambiar el tamaño de la ventana. El componente no emite eventos.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-tooltip` |
| Partes | `sf-tooltip-anchor`, `sf-tooltip-content`, `sf-tooltip-shortcut`, `sf-tooltip-supporting-text`, `sf-tooltip-tail`, `sf-tooltip-text`, `sf-tooltip-wrap` |
| Modificadores | `sf-tooltip--arrow-bottom-center`, `sf-tooltip--arrow-bottom-inline-end`, `sf-tooltip--arrow-bottom-inline-start`, `sf-tooltip--arrow-bottom-left`, `sf-tooltip--arrow-bottom-right`, `sf-tooltip--arrow-inline-end`, `sf-tooltip--arrow-inline-start`, `sf-tooltip--arrow-left`, `sf-tooltip--arrow-none`, `sf-tooltip--arrow-right`, `sf-tooltip--arrow-top-center`, `sf-tooltip--arrow-top-inline-end`, `sf-tooltip--arrow-top-inline-start`, `sf-tooltip--arrow-top-left`, `sf-tooltip--arrow-top-right`, `sf-tooltip--dark`, `sf-tooltip--light` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-tooltip`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-tooltip-background-color` | Fondo de la ayuda contextual, incluida su punta. | `var(--sf-surface-inverse)`; depende de la apariencia |
| `--sf-tooltip-color` | Color del texto principal y de la explicación. | `var(--sf-on-surface-inverse)`; depende de la apariencia |
| `--sf-tooltip-border-color` | Color del borde en todas las variantes. La oscura solo dibuja un borde cuando se define su grosor. | `var(--sf-outline-variant)`; depende de la apariencia |
| `--sf-tooltip-border-width` | Grosor del borde en los cuatro lados. La variante clara tiene una línea fina. La oscura no tiene borde hasta que se define su grosor. | `0`; depende de la apariencia |
| `--sf-tooltip-radius` | Redondeo de bordes. | `var(--sf-radius--ui)` |
| `--sf-tooltip-padding-inline` | Espacio antes y después del texto en el eje en línea. | `var(--sf-a8)`; depende del tamaño |
| `--sf-tooltip-padding-block` | Espacio encima y debajo del texto. | `var(--sf-a4)`; depende del tamaño |
| `--sf-tooltip-gap` | Espacio entre el texto principal y la explicación. | `var(--sf-space-1/4)` |

```css
.sf-tooltip {
  --sf-tooltip-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-tooltip`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-tooltip--tail-gap` | `calc(var(--sf-tooltip-tail-half) * 1.4142 + var(--sf-space-1/4))` | `bottom`, `inset-block-end`, `top`, `inset-block-start`, `inset-inline-end`, `inset-inline-start` |
| `--sf-tooltip-content--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip--dark .sf-tooltip-content`: `var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-content--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-tooltip-content--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-tooltip-content--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-tooltip-content--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip .sf-tooltip-content`: `var(--sf-tooltip-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-tooltip-supporting-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip.sf-tooltip--dark .sf-tooltip-supporting-text`: `var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-supporting-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-supporting-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-tooltip-supporting-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-supporting-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip .sf-tooltip-supporting-text`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-tooltip-tail--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip.sf-tooltip--dark .sf-tooltip-tail`: `var(--sf-tooltip-background-color, var(--sf-surface-inverse))` | `background-color` |
| `--sf-tooltip-tail-corner-offset` | `var(--sf-b6)` | `inset-inline-start`, `inset-inline-end` |
| `--sf-tooltip-tail-half` | `calc(var(--sf-tooltip-tail-size) / 2)` | `--sf-tooltip--tail-gap`, `inset-inline-start`, `top`, `inset-block-start`, `bottom`, `inset-block-end`, `inset-inline-end` |
| `--sf-tooltip-tail-size` | `var(--sf-b2)` | `--sf-tooltip-tail-half`, `width`, `height` |
| `--sf-tooltip-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip--dark .sf-tooltip-text`: `var(--sf-tooltip-color, var(--sf-on-surface-inverse))` | `color` |
| `--sf-tooltip-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip .sf-tooltip-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-tooltip-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip .sf-tooltip-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-tooltip-wrap--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip .sf-tooltip-wrap`: `transparent` | `background-color` |
| `--sf-tooltip-wrap--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-tooltip .sf-tooltip-wrap`: `var(--sf-tooltip-gap, var(--sf-space-1/4))` | `gap` |

## Véase también

- [Ayuda contextual (componente Smart)](/es/smart/feedback/tooltip/)
