---
title: "Insignias"
description: "Muestra junto al objeto un breve estado, categoría o contador."
profile: reference
---

# Insignias

:badge[sf-badge]{value=1.15.1 variant=outline scheme=on-surface size=1/2}

Una insignia muestra un estado breve, una categoría o un contador junto al elemento al que se refiere. Complementa el contenido. Para una acción usa un botón, para un mensaje más amplio un [aviso](/es/components/feedback/alerts/) y para un estado sin texto un [indicador de estado](/es/components/feedback/dot/). Si el valor debe funcionar como filtro, usa un control específico para filtrarlo.

## Ejemplo

:::example {id="components/badges/basic" label="Insignia de estado"}
:::

## Marcado

El marcado mínimo se muestra en el ejemplo anterior. Las partes están anidadas así: `sf-badge` → `sf-badge-text-container` → `sf-badge-text`; el icono está en `sf-icon` dentro de `sf-badge-icon-container`.

- En el bloque `sf-badge` — una clase de apariencia, una clase de color y tamaño. Sin clases de apariencia y color, la etiquetado se rellena con el color de texto auxiliar; sin tamaño se toma el nivel `1/3`.
- Text — en `sf-badge-text`: no se rompe y se recorta con tres puntos si no queda espacio para el badge.
- El icono es opcional y puede colocarse antes o después del texto.

Más clases que modifican el badge:

- `sf-badge--line-text` — badge de la línea del texto adyacente: altura — la línea del texto, número — su tamaño de fuente, sin su propio tamaño. Una cifra — círculo de altura igual a la línea.
- `sf-badge--disabled` — etiqueta dentro del elemento, que actualmente no se puede utilizar (tarjeta de selección, fila del menú): adopta los colores del estado no disponible independientemente del aspecto.
- `sf-badge--dot` — etiqueta en el fondo sin número: punto de nivel del ancla.
- `sf-badge-spinner` — el indicador de carga se muestra en lugar del icono mientras se realiza el trabajo; el tamaño del badge no cambia en este caso.

## Variantes

### Apariencia

`sf-badge--main`, `sf-badge--tonal`, `sf-badge--outline` · [Referencia](#clases)

Por defecto, el badge es de color gris tonal: relleno tranquilo `neutral` — así se muestra el badge sin clase de apariencia. `sf-badge--tonal` con rol o estado colorea el relleno con su color. `sf-badge--outline` — solo borde, para indicar junto al título: versión, tipo. `sf-badge--main` — relleno sólido, solo para el contador de atención con estado de error (`sf-badge--main sf-badge--error`); con otro color `main` se dibuja como tonal.

:::example {id="components/badges/types" label="Variantes de la insignia"}
:::

### Color

`sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary` · [Referencia](#clases)

El color se obtiene de los roles del tema: `sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--tertiary`, `sf-badge--on-surface`, y los estados `sf-badge--info`, `sf-badge--success`, `sf-badge--warning`, `sf-badge--error`. El estado se debe seleccionar según el significado, no según el color deseado. El `on-surface` no tiene un tipo tonal.

:::example {id="components/badges/overview" label="Colores de cada variante"}
:::

### Color de la paleta

`sf-badge--<tono>` · [Referencia](#clases)

El color que proviene de los datos (la sección del catálogo, la etiqueta del proyecto) se toma solo de la [paleta estática](/es/guide/colour/palettes/#paleta-estática), con la clase del tono: `sf-badge--teal`, `sf-badge--pink`, `sf-badge--violet`, para cualquiera de los dieciséis nombres de `red` a `gray`. La clase aplica el relleno (tono 50 en el nivel de relleno 24, `--sf-teal-50--alfa-24`) y el texto `--sf-on-surface`, de modo que el badge se lee igual en los temas claro y oscuro. No pongas un código de color propio (`#00838f`) en el badge y deja los estados (éxito, error) a las clases de estado: con una clase de estado, el tono no tiene efecto. Marcado: en la pestaña HTML.

:::example {id="components/badges/palette" label="Insignias con colores de la paleta"}
:::

### Tamaño

`sf-badge--size-1/3`, `sf-badge--size-1/2`, `sf-badge--size-1` · [Referencia](#clases)

Tres niveles — `sf-badge--size-1/3`, `sf-badge--size-1/2` y `sf-badge--size-1` — con altura de 24, 28 y 32 px en ordenador y en teléfono; el tamaño de fuente, márgenes y icono cambian en conjunto. Los badges de un mismo tamaño tienen la misma altura en cualquier apariencia, por lo que `tonal`, `outline` y `main` alineados están exactamente alineados. Tome el nivel del fondo de los elementos de control. Contador de una sola cifra — siempre circular: agregue `sf-badge--figure`, y el ancho del badge será igual a su altura.

:::example {id="components/badges/sizes" label="Tamaños de la insignia"}
:::

Margen del texto respecto a la derecha — `--sf-space-1/2`: 12 px en ordenador y 8 px en teléfono, como todos los márgenes de la línea; margen denso `sf-badge--tight` — margen del tamaño.

:::example {id="components/badges/tight" label="Badge denso junto a un badge normal"}
:::

### En una línea de texto

`sf-badge--line-1/2`, `sf-badge--line-1`, `sf-badge--line-2` · [Referencia](#clases)

Las clases `sf-badge--line-1/2`, `sf-badge--line-1` y `sf-badge--line-2` colocan el badge en la línea de texto del mismo nivel de tamaño: el badge adquiere la altura de la línea, mientras que la etiqueta tiene un tamaño de letra un nivel de tamaño menor y no añade márgenes verticales. Así, la línea de la tabla o el grupo de campos mantiene su altura.

:::example {id="components/badges/line" label="Insignia en una línea de texto"}
:::

### Iconos

Icon en `sf-badge-icon-container` está en el principio lógico o en el final del badge y hereda el color y el tamaño del badge. Un badge compuesto por un solo icono y un contador reducido obtiene el texto completo en `sr-only`. `sf-badge--icon-only` deja un solo icono: el badge se vuelve cuadrado, y el texto permanece como copia oculta —el nombre del badge.

:::example {id="components/badges/icons" label="Insignias con iconos"}
:::

### Insignia anclada

El contador o la marca se coloca dentro del ancla, y el marco de trabajo los coloca automáticamente en su posición: no son necesarias las utilidades de posición. El ancla es un avatar `sf-avatar`, un botón-icono `sf-icon-button` o una envoltura `sf-badge-anchor` alrededor de un icono o de cualquier otro elemento. El badge es un hijo directo del ancla:

```html
<span class="sf-badge sf-badge--anchored" data-count="3"></span>
```

El centro del badge se encuentra en el extremo superior del ancla (a la derecha, cuando se escribe de derecha a izquierda — a la izquierda). En el ancla redondo, esta es la intersección de la circunferencia a 45°, en el ancla redondeado — el mismo punto de la arco del ángulo, en el ancla cuadrado — el propio ángulo. El badge cubre el ancla y sale de él en máximo la mitad de su tamaño. El indicador de estado del avatar permanece en el extremo inferior.

:::example {id="components/badges/anchored" label="Insignia anclada"}
:::

El icono se envuelve con `sf-badge-anchor`: el texto del glifo — su ligatura, por lo tanto, no se colocan marcas internas `sf-icon`. El paso de envoltura — `sf-badge-anchor--size-1/3`, `--size-1/2`, `--size-1`, `--size-2` o `--size-3` (sin clase — `1`); forma — `sf-badge-anchor--square` (por defecto), `--rounded` (radio de elementos de control) o `--round`. Asimismo, la envoltura sirve de anclaje para el elemento del paquete.

:::example {id="components/badges/anchor-wrapper" label="Contenedor alrededor del icono"}
:::

| Atributo | Función |
| :--- | :--- |
| `data-count` | Entero. `0`, un valor vacío o negativo oculta la etiqueta. |
| `data-dot` | Punto sin número que indica novedades. Se muestra cuando no se ha definido `data-count`. |
| `data-cap` | Umbral, con valor predeterminado `99`. Si el número lo supera, se muestra `99+`. |
| `data-label` | Tus palabras. Para un punto — su equivalente textual, para el conteo — formas del plural a través de `\|` con `{count}` en lugar del número: `{count} solicitud\|{count} solicitudes\|{count} solicitudes`. |

El script del componente `SF.AnchoredBadge` supervisa estos marcadores por sí mismo, incluidos los agregados y modificados posteriormente: la página puede cambiar los atributos. `SF.AnchoredBadge.init(scope)` procesa el subárbol inmediatamente, `update(badge)` — un marcador. En la página funciona un solo script así, independientemente del número de elementos a los que se conecte: el nombre del propietario se escribe, solo cuando cambia, y la frase no se completa por segunda vez.

El tamaño del badge define el paso del ancla:

| Incremento del anclaje | Contador | Punto | Anillo |
| :--- | :--- | :--- | :--- |
| `1/4`, `1/3` | se dibuja como un punto | 6px | 1px |
| `1/2` | se dibuja como un punto | 8px | 2px |
| `1` | altura 16px | 12px | 2px |
| `2` | altura 16px | 12px | 2px |
| `3` | altura 16px | 16px | 2px |

Estos valores corresponden a un tamaño de fuente raíz de 16 px. El nivel de un botón de icono o de su contenedor coincide con su tamaño `--size-N`. Los avatares `1/4` y `1/3` y los avatares alineados con el texto `--line-1/2` y `--line-1` usan el nivel `1/3`. Los avatares `1/2` y `--line-2` usan el nivel `1/2`. El número en los anclajes `1/3` y `1/2` se sustituye por un punto, pero el nombre accesible y la ayuda emergente conservan su valor. Los dígitos tienen ancho tabular: una cifra se presenta en un círculo y con dos o tres la insignia se ensancha.

Tanto en el tema claro como en el oscuro, el contador y el punto anclados usan los colores del rol de error: `--sf-error` para el fondo y `--sf-on-error` para los dígitos. Así se llama la atención sobre el número. Las clases de color de las insignias no cambian el color cuando están ancladas.

Un anillo del color de la superficie que hay debajo separa la insignia del anclaje. Si la página ha definido `--sf-badge-ring-color`, se usa ese color. En su defecto, se toma el de la superficie elevada del framework: lista desplegable, menú contextual, submenú, panel del menú de administración, panel deslizante, panel emergente, ventana modal o mensaje emergente. Si no hay una superficie elevada, se usa el fondo de la página `--sf-surface-page`. El anillo se adapta a los temas claro y oscuro.

Elementos inteligentes [Avatar](/es/smart/content/avatar/), [Iconos](/es/smart/content/icons/) y [Botones con icono](/es/smart/actions/icon-buttons/) dibujan un badge según los atributos `badge-count`, `badge-dot`, `badge-cap` y `badge-label`. En la [barra de menú](/es/components/navigation/menu/#contador-y-barra-lateral-compacta), el contador de fila se traslada a su icono.

## Accesibilidad

- Badge: texto no interactivo: no recibe enfoque y no tiene rol.
- Comunica el significado mediante texto y usa el color como apoyo.
- Oculta la iconografía decorativa mediante `aria-hidden="true"`. Para el badge con una sola iconografía o con un acrónimo como «99+», el texto completo se encuentra en `sr-only`, mientras que la parte visible está oculta del hablante del sistema.
- El contador necesita contexto: «3 nuevos mensajes», no «3». Asigne este contexto al texto adyacente o mediante `sr-only`.
- El badge en el ancla se identifica por sí mismo: los dígitos y el punto están ocultos del hablante del dispositivo, mientras que el texto se añade al `aria-label` del ancla o enlace o botón circundante: "Ana Beltrán, 3 no leídos". El punto se interpreta como "hay nuevo", en la página en inglés — "3 unread" y "new". En el nombre siempre aparece un número exacto, y también en `99+`.
- Si el valor cambia al ojo del usuario, el aviso define el entorno circundante con `aria-live` o `role="status"`.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-badge` |
| Partes | `sf-badge-anchor`, `sf-badge-anchor--round`, `sf-badge-anchor--rounded`, `sf-badge-anchor--size-1`, `sf-badge-anchor--size-1/2`, `sf-badge-anchor--size-1/3`, `sf-badge-anchor--size-2`, `sf-badge-anchor--size-3`, `sf-badge-anchor--square`, `sf-badge-anchored-text`, `sf-badge-divider`, `sf-badge-icon-container`, `sf-badge-spinner`, `sf-badge-text`, `sf-badge-text-container`, `sf-badge-value`, `sf-badge-value-label` |
| Modificadores | `sf-badge--anchored`, `sf-badge--disabled`, `sf-badge--dot`, `sf-badge--error`, `sf-badge--figure`, `sf-badge--icon-only`, `sf-badge--info`, `sf-badge--line-1`, `sf-badge--line-1/2`, `sf-badge--line-2`, `sf-badge--line-text`, `sf-badge--main`, `sf-badge--neutral`, `sf-badge--on-surface`, `sf-badge--outline`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--success`, `sf-badge--tertiary`, `sf-badge--tight`, `sf-badge--tonal`, `sf-badge--warning` |
| Tamaños | `sf-badge--size-1`, `sf-badge--size-1/2`, `sf-badge--size-1/3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-badge`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-badge-background-color` | Color de fondo de la insignia; es más intensa y del nivel de tono `sf-badge--<tono>` (el nivel dibuja el tono 50 en el paso de llenado 24). | `var(--sf-surface-container)`; depende del tipo, diseño, estado, tono |
| `--sf-badge-color` | Color del texto y del icono; es más intenso y pertenece a un nivel de tonalidad `sf-badge--<tono>` (el nivel dibuja --sf-on-surface). | `var(--sf-on-surface)`; depende del tipo, diseño, estado, tono |
| `--sf-badge-border-color` | Color de la línea del borde; visible cuando se ha definido el grosor del borde. En estado de reposo, por defecto, coincide con el color gráfico del borde tonal: se dibuja únicamente en las zonas donde el borde requiere espacio (zona inversa), y cuando el grosor es 0 por defecto no es visible. | `var(--sf-on-neutral-container-graphic)`; depende del tipo, diseño, estado |
| `--sf-badge-border-width` | La anchura de la línea en todas las direcciones, longitud. El marco se dibuja dentro del tamaño del badge: el margen cede su anchura, por lo que el badge tiene el mismo tamaño y altura que el marco, con o sin él. | `0`; depende de la apariencia |
| `--sf-badge-radius` | Redondeo de bordes. | `var(--sf-radius-circle)` |
| `--sf-badge-padding-inline` | Espacio antes y después del texto: por defecto --sf-space-1/2 en cualquier tamaño; sf-badge--tight (sf-badge tight) toma --sf-space-1/3; una cifra y contador en clases toma --sf-space-1/4, para que la cifra quede redonda; el badge con solo símbolo (sf-badge--icon-only) toma un salto vertical y mantiene el cuadrado. | `var(--sf-space-1/2)`, depende del tamaño y de tight |
| `--sf-badge-padding-block` | Espacio encima y debajo del texto. | `var(--sf-ui-1/3--space-y-tightness-low)`; depende del tamaño |
| `--sf-badge-gap` | Distancia entre el icono y el texto; para el icono con nombre y valor — distancia a ambos lados respecto al separador, allí se especifica `--sf-space-1/3`. | `var(--sf-space-1/4)` |
| `--sf-badge-ring-color` | Anillo que separa el badge en el avatar, icono o botón-icono del ancla: color de la superficie en la que está el ancla. Las superficies del Framework (menús, listas, cortinas, ventanas modales, notificaciones) definen su propio color; establezca ese color allí donde la página dibuje su propia superficie. | `var(--sf-surface-place)` |
| `--sf-badge-divider-color` | Separador de un píxel entre el nombre y el valor en un icono («sf-wizard») | (1.5.3): color del borde del icono del icono con borde, `--sf-outline` del relleno. | `var(--sf-outline)`; depende del tipo, diseño, estado |

```css
.sf-badge {
  --sf-badge-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-badge`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-badge--anchor-border` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-width, var(--sf-a0))` | `--sf-badge--anchored-inset`, `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchor-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar > .sf-badge--anchored`: `var(--sf-avatar--border-top-right-radius, var(--sf-avatar-radius, var(--sf-radius-circle)))` | `--sf-badge--anchored-inset` |
| `--sf-badge--anchored-count` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge.sf-badge--anchored`: `var(--sf-micro--count-1)` | `--sf-badge--anchored-size` |
| `--sf-badge--anchored-dot` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge.sf-badge--anchored`: `var(--sf-micro--point-1)` | `--sf-badge--anchored-size`, `--sf-badge--anchored-max`, `--sf-dot-item--size` |
| `--sf-badge--anchored-font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge.sf-badge--anchored`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-badge--anchored-inset` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge.sf-badge--anchored`: `calc(min(var(--sf-badge--anchor-radius), 50% + var(--sf-badge--anchor-border)) * 0.29289)` | `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchored-max` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge.sf-badge--anchored`: `none` | `max-width`, `max-inline-size` |
| `--sf-badge--anchored-padding` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge.sf-badge--anchored`: `var(--sf-a4)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-badge--anchored-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge.sf-badge--anchored`: `var(--sf-badge--anchored-count)` | `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `line-height` |
| `--sf-badge--background-color` | `var(--sf-badge-background-color, var(--sf-surface-container))` | `background-image`, `background-color`, `--sf-dot-item--background-color` |
| `--sf-badge--border-bottom-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-bottom`, `padding-block-end`, `border-bottom-width`, `--sf-badge--line-box` |
| `--sf-badge--border-color` | `var(--sf-badge-border-color, transparent)` | `--sf-badge--divider-color`, `border-color` |
| `--sf-badge--border-inline-end-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-badge--border-inline-start-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-badge--border-style` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge--outline`: `solid` | `border-style` |
| `--sf-badge--border-top-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-top`, `padding-block-start`, `border-top-width`, `--sf-badge--line-box` |
| `--sf-badge--color` | `var(--sf-badge-color, var(--sf-on-surface))` | `--sf-badge--value-color`, `--sf-icon--color`, `--sf-badge-text--color`, `--sf-badge--divider-color`, `color` |
| `--sf-badge--divider-color` | `var(--sf-badge-divider-color, var(--sf-outline))` | `background-color` |
| `--sf-badge--font-size` | `var(--sf-text-size-1/3)` | `font-size`, `--sf-icon--font-size`, `--sf-badge-text--font-size` |
| `--sf-badge--gap` | `var(--sf-badge-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-badge--line-1` | `var(--sf-c2)` | `--sf-badge--line-height` |
| `--sf-badge--line-box` | `calc(var(--sf-badge--line-height) - max(var(--sf-a0), calc(var(--sf-badge--border-top-width) - var(--sf-badge--padding-block))) - max(var(--sf-a0), calc(var(--sf-badge--border-bottom-width) - var(--sf-badge--padding-block))))` | `line-height`, `--sf-badge-text--line-height` |
| `--sf-badge--line-height` | `var(--sf-badge--line-1/3)` | `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge-spinner--size` |
| `--sf-badge--min-size` | `calc(var(--sf-badge--line-height) + 2 * var(--sf-badge--padding-block))` | `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-badge--padding-block` | `var(--sf-badge-padding-block, var(--sf-badge--space-y-1/3))` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge--padding-inline-start`, `--sf-badge--padding-inline-end` |
| `--sf-badge--padding-inline-end` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-end` |
| `--sf-badge--padding-inline-start` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-start` |
| `--sf-badge--ring` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge.sf-badge--anchored`: `var(--sf-badge-ring-color, var(--sf-badge--surface, var(--sf-surface-place)))` | `box-shadow`, `outline` |
| `--sf-badge--ring-fill` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge.sf-badge--anchored`: `var(--sf-surface-place-fill, transparent)` | `box-shadow` |
| `--sf-badge--ring-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge.sf-badge--anchored`: `var(--sf-micro--ring-1)` | `box-shadow`, `outline` |
| `--sf-badge--side-room` | `var(--sf-space-1/2)` | `--sf-badge--padding-inline-end`, `--sf-badge--padding-inline-start` |
| `--sf-badge--side-tight` | `var(--sf-space-1/3)` | `--sf-badge--side-room` |
| `--sf-badge--space-y-1` | `var(--sf-a4)` | `--sf-badge--padding-block` |
| `--sf-badge--text-max` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge:has(> .sf-badge-divider)`: `var(--sf-measure-28)` | `max-width`, `max-inline-size` |
| `--sf-badge--tonal-edge` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge:where(.sf-badge--tonal, .sf-badge--main:not(.sf-badge--error):not(.sf-badge--danger), :not(.sf-badge--main):not(.sf-badge--tonal):not(.sf-badge--outline)):is(.sf-badge--neutral, .sf-badge--on-surface)`: `var(--sf-on-neutral-container-graphic)` | `--sf-badge--border-color` |
| `--sf-badge--value-color` | `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-anchor--radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge-anchor`: `var(--sf-radius-square)` | `--sf-badge--anchor-radius` |
| `--sf-badge-spinner--size` | `var(--sf-text-size-1/3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-badge-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge.sf-badge--tonal .sf-badge-text`: `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--font-size)` | `font-size` |
| `--sf-badge-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-badge--size-1 .sf-badge-text`: `var(--sf-badge--line-box)` | `line-height` |

## Véase también

- [Indicador de estado](/es/components/feedback/dot/)
- [Avisos](/es/components/feedback/alerts/)
- [Insignias (componente Smart)](/es/smart/feedback/badges/)
