---
title: "Avatares"
description: "Muestra a una persona, organización o objeto mediante una imagen, iniciales o icono."
profile: reference
---

# Avatares

:badge[sf-avatar]{variant=outline scheme=on-surface size=1/2} :badge[1.12.2]{variant=outline scheme=on-surface size=1/2}

Un avatar identifica a una persona, una organización o una entidad del sistema mediante una foto, unas iniciales o un icono. Representa una identidad. Si además permite realizar una acción, envuélvelo en el control adecuado.

## Ejemplo

:::example {id="components/avatars/overview" label="Avatares junto a los nombres"}
:::

## Marcado

El marcado mínimo se muestra en el ejemplo anterior: un elemento con clases de bloque `sf-avatar`, de apariencia y tamaño (`sf-avatar--size-1`).

- Content — uno de los tres: fotografía `<img class="sf-avatar-image">`, iniciales con modificador `sf-avatar--text` o icono `sf-icon` con modificador `sf-avatar--placeholder`.
- El componente define el tamaño, la forma y los colores, pero no la distribución: el centrado del contenido lo definen las utilidades `flex items-cross-center content-main-center`.
- Oculta el avatar junto al nombre visible para tecnologías auxiliares (`aria-hidden="true"` en el avatar, `alt=""` en la fotografía).
- Haga la referencia o el botón solo a partir del avatar para un enlace o acción real, por ejemplo, para abrir el perfil: `<a class="sf-avatar">` o `<button class="sf-avatar">`.

## Variantes

### Contenido

`sf-avatar--text`, `sf-avatar--placeholder` · [Referencia](#clases)

Foto es la mejor manera de conocer a una persona. Las iniciales (`sf-avatar--text`) son adecuadas cuando no hay fotos, pero se conoce el nombre; el icono (`sf-avatar--placeholder`) se usa para un huésped o un objeto desconocido. Las iniciales y el icono se sitúan sobre un fondo neutro.

:::example {id="components/avatars/content" label="Fotografía, iniciales e icono"}
:::

### Tamaño

La escala `1/4`, `1/3`, `1/2`, `1`, `2` y `3` alinea el avatar con la altura de los controles del mismo nivel de tamaño. El tamaño se selecciona según la densidad de la interfaz: en la lista y en la tabla — `1/2` o `1`, en la ficha de perfil — `2` o `3`.

:::example {id="components/avatars/sizes" label="Tamaños del avatar"}
:::

### Tamaño según el texto por línea

`sf-avatar--line-1/2`, `sf-avatar--line-1`, `sf-avatar--line-2` · [Referencia](#clases)

`sf-avatar--line-1/2`, `sf-avatar--line-1` y `sf-avatar--line-2` hacen que el avatar tenga una altura igual a la altura de una línea de texto del mismo nivel de tamaño — para el avatar dentro de una oración, comentario o celda. Colócalos en lugar de la clase de tamaño.

:::example {id="components/avatars/line" label="Avatar por altura de línea"}
:::

### Forma

`sf-avatar--square` · [Referencia](#clases)

Circulo — forma del avatar de una persona. `sf-avatar--square` redondea los bordes con un radio definido por los controles: así lo muestran las organizaciones, aplicaciones y otros objetos, para los que una "fotografía" circular sería una metáfora inapropiada.

:::example {id="components/avatars/shapes" label="Avatar redondo y cuadrado"}
:::

### Estado

`sf-online-indicator--online`, `sf-online-indicator--offline` · [Referencia](#clases)

El indicador `sf-online-indicator` en una esquina del avatar muestra la disponibilidad: `sf-online-indicator--online` significa en línea y `sf-online-indicator--offline`, sin conexión. La insignia `sf-avatar-badge sf-avatar-badge--company` identifica la organización asociada. Elige para el indicador y la insignia el mismo tamaño que el del avatar (`--size-1/4` … `--size-3`). Las utilidades `relative` en el avatar y `absolute bottom-0 inline-end-0` en el indicador los sitúan en la esquina. Como el indicador solo cambia de color y el avatar está oculto a las tecnologías de asistencia, indica también el estado con texto junto al avatar, por ejemplo «Ana Beltrán, en línea».

:::example {id="components/avatars/status" label="Estado"}
:::

### Contador y punto de estado

Coloca el contador de mensajes sin leer o el punto de novedades directamente dentro del avatar: `<span class="sf-badge sf-badge--anchored" data-count="3"></span>`, o el mismo elemento con `data-dot`, debe ser un hijo directo de `sf-avatar`. El framework lo coloca sin utilidades adicionales. El centro de la insignia queda en la esquina superior final del avatar, a la derecha si el texto se lee de izquierda a derecha y a la izquierda en el sentido contrario. En un avatar circular se sitúa a 45° sobre la circunferencia. En un avatar cuadrado `sf-avatar--square` ocupa la posición equivalente sobre el arco de la esquina redondeada. El indicador de estado permanece en la esquina inferior final, de modo que ambos son visibles.

:::example {id="components/avatars/badge-sizes" label="Contador y punto de estado"}
:::

El tamaño del badge define el tamaño del avatar:

| Tamaño del avatar | Contador | Punto | Anillo |
| :--- | :--- | :--- | :--- |
| `sf-avatar--size-1/4`, `--size-1/3`, `--line-1/2`, `--line-1` | se dibuja como un punto | 6px | 1px |
| `sf-avatar--size-1/2`, `--line-2` | se dibuja como un punto | 8px | 2px |
| `sf-avatar--size-1` | altura 16px | 10px | 2px |
| `sf-avatar--size-2` | altura 20px | 12px | 2px |
| `sf-avatar--size-3` | altura 24px | 14px | 2px |

Estos valores corresponden a un tamaño de fuente raíz de 16 px. En los avatares pequeños (`1/4`, `1/3` y `1/2`), un punto sustituye al número porque los dígitos serían ilegibles. El nombre accesible y la ayuda emergente conservan el número exacto. Un dígito se muestra en un círculo. Con dos o tres, la insignia se ensancha. Si el número supera el umbral `data-cap` (por defecto `99`), se muestra `99+`.

:::example {id="components/avatars/badge-kinds" label="Umbral y punto de estado"}
:::

Los dígitos y el punto se ocultan a las tecnologías de asistencia. El script de las insignias añade una frase al `aria-label` del avatar, por ejemplo «Ana Beltrán, 3 sin leer». En ruso, la forma de la palabra cambia con el número: 1, 21 y 101 usan una forma, mientras que 3, 5 y 120 usan otra. El punto indica que hay novedades. En inglés se anuncia «3 unread» o «new». El nombre siempre contiene el número exacto: si en pantalla aparece `99+`, el lector anuncia «Ana Beltrán, 120 sin leer». Con `0` se oculta la insignia y se restaura el nombre original. Usa `data-label` para personalizar el texto. Consulta [Insignia anclada](/es/components/feedback/badges/#insignia-anclada).

El badge separa al anillo del avatar según el color de la superficie en la que se encuentra el avatar. En superficies elevadas — en el menú desplegable, el menú contextual, el submenú, el panel de menú administrativo, la cortina, el popover, el cuadro modal y el toast — el anillo toma el color de dicha superficie, tanto en modo claro como en modo oscuro. Establezca su color en la superficie en `--sf-badge-ring-color`.

### Etiqueta

`sf-avatar-label-group` coloca junto al avatar el nombre (`sf-avatar-label-group-title`) y la segunda línea (`sf-avatar-label-group-text`) dentro de `sf-avatar-label-group-container`. El tamaño del grupo `sf-avatar-label-group--size-*` debe ser igual al tamaño del avatar: asegura la alineación del texto y el espacio.

:::example {id="components/avatars/label" label="Avatar con etiqueta"}
:::

### Grupo

`sf-avatar-group--size-xs` · [Referencia](#clases)

`sf-avatar-group` muestra los participantes de la pila: los avatares se encuentran en `sf-avatar-group-avatars` y se superponen entre sí. Hasta qué punto — lo determinan `sf-avatar-group--size-xs`, `--size-sm` y `--size-md`. El envolvente `sf-add-button` con botón contorno con icono finaliza el grupo mediante la acción «Agregar».

:::example {id="components/avatars/group" label="Grupos de avatares"}
:::

### Tarjeta

`sf-avatar-card--square`, `sf-avatar-card--portrait` · [Referencia](#clases)

`sf-avatar-card` muestra una fotografía ampliada con nombre (`sf-avatar-card-title`) y una línea (`sf-avatar-card-row`) debajo de ella. `sf-avatar-card--square` proporciona al imagen una proporción 1:1, `sf-avatar-card--portrait` — 9:16. La superficie y los márgenes de la tarjeta definen los componentes.

:::example {id="components/avatars/cards" label="Tarjeta"}
:::

### Color de las iniciales

Solo para los iniciales: `.sf-avatar--text.sf-hue-<nombre>`, donde el nombre es cualquier uno de los dieciséis tonos [paleta estática](/es/guide/colour/palettes/#paleta-estática). Rellenado suave y tinta que se lee en ambos temas, derivados de los tonos `--sf-hue-container` y `--sf-on-hue-container`. La imagen y el fondo no cambian, mientras que `--sf-avatar-background-color` y `--sf-avatar-color` siguen siendo más importantes. Cómo elegir el color por nombre en el servidor — en la página [avatar inteligente](/es/smart/content/avatar/#color-de-las-iniciales).

:::example {id="components/avatars/tones" label="Ocho colores de iniciales"}
:::

## Estados

### Foco

La etiqueta de avatar `a.sf-avatar` y el botón de avatar `button.sf-avatar` obtienen una delgada línea de enfoque en color destacado al pasar el cursor, y al navegar con las teclas Tab reciben un anillo de foco según `:focus-visible`. En el ejemplo, el enfoque se muestra mediante la clase `focus-visible`, que CSS interpreta igual que `:focus-visible`.

:::example {id="components/avatars/state-focus" label="Enlace de avatar con foco"}
:::

## Accesibilidad

- Fotografía que transmite sentido por sí misma recibe un tratamiento significativo `alt`; si el nombre está escrito junto a ella — `alt=""`.
- Initials, icon, indicator y badge oculte de tecnologías auxiliares cuando su significado ya está expresado en el texto adyacente.
- El estado no se debe indicar solo con el color del indicador: debe repetirse en texto, por ejemplo «en red», o en el nombre accesible del enlace.
- El avatar que funciona como enlace recibe su nombre de `aria-label` o de un texto visible, por ejemplo «Perfil de Ana Beltrán».
- El grupo es un `role="group"` con su nombre y el número de integrantes, por ejemplo «Participantes: 3». Cada avatar es un `role="img"` con el nombre de la persona en `aria-label`. El componente Smart genera este marcado.
- Indicador, etiqueta y pila de grupo se sitúan en lados lógicos y se reflejan al escribir de derecha a izquierda.

## Clases

**`sf-avatar`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-avatar` |
| Partes | `sf-avatar-anchor`, `sf-avatar-badge`, `sf-avatar-badge--company`, `sf-avatar-badge--size-1`, `sf-avatar-badge--size-1/2`, `sf-avatar-badge--size-1/3`, `sf-avatar-badge--size-1/4`, `sf-avatar-badge--size-2`, `sf-avatar-badge--size-3`, `sf-avatar-badge--verified`, `sf-avatar-badge-glyph`, `sf-avatar-badge-plate`, `sf-avatar-card`, `sf-avatar-card--portrait`, `sf-avatar-card--square`, `sf-avatar-card-content`, `sf-avatar-card-image`, `sf-avatar-card-initials`, `sf-avatar-card-placeholder`, `sf-avatar-card-placeholder--text`, `sf-avatar-card-portrait`, `sf-avatar-card-row`, `sf-avatar-card-square`, `sf-avatar-card-title`, `sf-avatar-group`, `sf-avatar-group-avatars`, `sf-avatar-group-list`, `sf-avatar-group-list-item`, `sf-avatar-group-list-name`, `sf-avatar-group-more`, `sf-avatar-image`, `sf-avatar-label-group`, `sf-avatar-label-group--size-1`, `sf-avatar-label-group--size-1/2`, `sf-avatar-label-group--size-1/3`, `sf-avatar-label-group--size-1/4`, `sf-avatar-label-group--size-2`, `sf-avatar-label-group--size-3`, `sf-avatar-label-group-container`, `sf-avatar-label-group-text`, `sf-avatar-label-group-title`, `sf-avatar-text` |
| Modificadores | `sf-avatar--expressive`, `sf-avatar--line-1`, `sf-avatar--line-1/2`, `sf-avatar--line-2`, `sf-avatar--picture`, `sf-avatar--placeholder`, `sf-avatar--square`, `sf-avatar--text` |
| Tamaños | `sf-avatar--size-1`, `sf-avatar--size-1/2`, `sf-avatar--size-1/3`, `sf-avatar--size-1/4`, `sf-avatar--size-2`, `sf-avatar--size-3` |

**`sf-online-indicator`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-online-indicator` |
| Modificadores | `sf-online-indicator--away`, `sf-online-indicator--online` |
| Tamaños | `sf-online-indicator--size-1`, `sf-online-indicator--size-1/2`, `sf-online-indicator--size-1/3`, `sf-online-indicator--size-1/4`, `sf-online-indicator--size-2`, `sf-online-indicator--size-3` |

**`sf-add-button`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-add-button` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-avatar`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-avatar-background-color` | Fondo sobre las iniciales o la tapa; la imagen la oculta. | `var(--sf-surface-container)`; depende de la apariencia |
| `--sf-avatar-color` | Color de las iniciales y el logotipo de relleno. | `var(--sf-on-surface-variant)` |
| `--sf-avatar-border-color` | Color de la línea del borde en estado estático; diferente al pasar el ratón. | `transparent` |
| `--sf-avatar-border-width` | Anchura de la cuadrícula desde todos los lados. | `var(--sf-px)` |
| `--sf-avatar-radius` | Rounding de los ángulos es igual para forma redonda y cuadrada. | `var(--sf-radius-circle)`; depende de la apariencia |

```css
.sf-avatar {
  --sf-avatar-radius: 0;
}
```

### Estructura interna

Las demás variables son la conexión interna del componente: los modificadores les asignan valores, mientras que sus partes las leen. Sus nombres y estructura pueden variar en cualquier compilación, por lo que el proyecto no las define. El valor predeterminado proviene de la regla básica del bloque (`.sf-avatar`, `.sf-online-indicator`, `.sf-add-button`); las variables sin ella son definidas únicamente por modificadores.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-avatar--background-color` | `var(--sf-avatar-background-color, transparent)` | `background-color` |
| `--sf-avatar--border-bottom-left-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-start-radius` |
| `--sf-avatar--border-bottom-right-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-end-radius` |
| `--sf-avatar--border-bottom-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-bottom-width` |
| `--sf-avatar--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.disabled .sf-avatar`: `transparent` | `outline`, `border-color` |
| `--sf-avatar--border-inline-end-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-end-width` |
| `--sf-avatar--border-inline-start-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-start-width` |
| `--sf-avatar--border-style` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`: `solid` | `border-style` |
| `--sf-avatar--border-top-left-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-start-radius` |
| `--sf-avatar--border-top-right-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-end-radius` |
| `--sf-avatar--border-top-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-top-width` |
| `--sf-avatar--border-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`: `var(--sf-px)` | `border-width` |
| `--sf-avatar--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar--text:is(.sf-hue-red, .sf-hue-orange, .sf-hue-amber, .sf-hue-yellow, .sf-hue-lime, .sf-hue-green, .sf-hue-teal, .sf-hue-cyan, .sf-hue-sky, .sf-hue-blue, .sf-hue-indigo, .sf-hue-violet, .sf-hue-purple, .sf-hue-pink, .sf-hue-brown, .sf-hue-gray, .sf-hue-primary, .sf-hue-secondary, .sf-hue-tertiary)`: `var(--sf-avatar-color, var(--sf-on-hue-container))` | `color` |
| `--sf-avatar--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar--size-1`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-avatar--glyph-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar .sf-icon`: `calc(var(--sf-b2)
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c2) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c6) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c8) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d1) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d3) + var(--sf-a1)) * 1000, var(--sf-a4)))` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-avatar--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar--size-1`: `var(--sf-ui-1--control-height)` | `height` |
| `--sf-avatar--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar--size-1`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-avatar--square-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar--square`: `var(--sf-radius--ui)` | `--sf-avatar--border-bottom-right-radius`, `--sf-avatar--border-bottom-left-radius`, `--sf-avatar--border-top-right-radius`, `--sf-avatar--border-top-left-radius` |
| `--sf-avatar--width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar--size-1`: `var(--sf-ui-1--control-height)` | `width`, `--sf-avatar--glyph-size`, `background-size` |
| `--sf-avatar-badge--border` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color` |
| `--sf-avatar-badge--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-surface-place)` | `border-color` |
| `--sf-avatar-badge--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-avatar-badge--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-avatar-badge--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-avatar-badge--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-avatar-badge--border-style` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `solid` | `border-style` |
| `--sf-avatar-badge--border-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-px)` | `border-width` |
| `--sf-avatar-badge--width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar-badge--size-1`: `var(--sf-micro--badge-1)` | `width`, `height` |
| `--sf-avatar-group--overlap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar-group .sf-avatar-group-avatars > *`: `var(--sf-space-1/4)` | `margin-inline-start` |
| `--sf-avatar-group--ring` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar-group .sf-avatar--size-1/4`: `var(--sf-micro--ring-1/4)` | `border`, `border-width` |
| `--sf-avatar-label-group--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar-label-group`: `var(--sf-space-1/2)` | `gap` |
| `--sf-avatar-label-group-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`: `var(--sf-text-size-2)` | `font-size` |
| `--sf-avatar-label-group-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`: `var(--sf-text-height-2)` | `line-height` |
| `--sf-avatar-label-group-title--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`: `var(--sf-text-size-3)` | `font-size` |
| `--sf-avatar-label-group-title--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`: `var(--sf-text-height-3)` | `line-height` |
| `--sf-online-indicator--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-online-indicator--online`: `var(--sf-success)` | `background-image` |
| `--sf-online-indicator--height` | `var(--sf-micro--point-2)` | `height` |
| `--sf-online-indicator--ring-fill` | `color-mix(in srgb, var(--sf-surface-place-fill) 100%, var(--sf-surface-underlay) 0%)` | `outline` |
| `--sf-online-indicator--ring-width` | `var(--sf-micro--ring-2)` | `box-shadow`, `outline`, `--sf-dot-item--ring`, `border-width` |
| `--sf-online-indicator--width` | `var(--sf-micro--point-2)` | `width`, `--sf-dot-item--size` |

## Véase también

- [Avatar — componente Smart](/es/smart/content/avatar/)
- [Avatares (componente Smart)](/es/smart/content/avatars/)
- [Etiquetas](/es/components/content/tags/)
