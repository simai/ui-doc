---
title: "Botón de cierre"
description: "Dibuja la etiqueta de cierre para un botón que cierra una ventana, una pestaña o un aviso."
profile: reference
---

# Botón de cierre

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

El botón de cierre permite cerrar una ventana, un panel o una notificación, o quitar una etiqueta. Usa las clases de esta página para escribir tu propio marcado. El componente Smart [Botón de cierre](/es/smart/actions/close/) genera el mismo marcado y asigna al botón el nombre accesible «Cerrar».

## Ejemplo

:::example {id="components/close/overview" label="Botón de cierre"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo. Las partes se anidan así: `button.sf-icon-button.sf-icon-button--close` → `span.sf-close` → `span.sf-close-icon`.

- Botón — elemento nativo `<button type="button">` con clases `sf-icon-button sf-icon-button--size-* sf-icon-button--close` (caja y tamaño del botón con icono) y `sf-button-close` con apariencia y color: `sf-button-close--ghost sf-button-close--on-surface`.
- `sf-close` con `aria-hidden="true"` — envoltura del signo con márgenes; `sf-close-icon` dentro de ella dibuja un cruce.
- El tamaño de la etiqueta `sf-close--size-*` coincide con el tamaño del botón `sf-icon-button--size-*`.
- El cierre y el retorno del foco lo realiza el componente propietario: el diálogo modal, el aviso o tu script. El componente `sf-close` no tiene JavaScript propio.

## Variantes

### Tamaño

El botón de cierre toma los tamaños del botón con icono `1/3`, `1/2`, `1`, `2` y `3`. Elige el tamaño según los elementos de control adyacentes: en el encabezado de la ventana — como los botones de la ventana, en el etiquete — más pequeño.

:::example {id="components/close/sizes" label="Tamaño de la etiqueta de cierre"}
:::

### Apariencia

Hay tres variantes. La predeterminada, `sf-button-close--ghost`, muestra una cruz del color de su entorno. Al pasar el puntero aparece un fondo semitransparente con la forma de los botones de icono contiguos. `sf-button-close--radius-rounded` lo hace circular. `sf-button-close--plain` prescinde del fondo: al pasar el puntero solo se oscurece la cruz y el foco se indica con un anillo. Usa esta variante para cerrar una etiqueta, vaciar un campo o eliminar una fila. Para vaciar un campo se muestra un [botón de icono sin fondo](/es/components/actions/icon-buttons/#sin-fondo). `sf-button-close--media` muestra una cruz blanca sobre un círculo oscuro semitransparente, igual en ambos temas, para fotos y vídeos. El color de la cruz se define con `sf-button-close--on-surface` o `sf-button-close--on-surface-variant`. En una superficie de color, aplica `sf-button-close--backdrop-color` para que la cruz y el fondo al pasar el puntero usen el color del texto. Cuando está deshabilitada, la cruz se muestra al 50 % de esa intensidad.

El valor del color lo define la variable pública `--sf-close-color`. Por defecto, para el signo sin botón, es `--sf-on-surface-variant`; en el botón, el color de la cruz define su apariencia (`--on-surface`, `--on-surface-variant` o el color de la etiqueta), y si está definida, la variable es más importante que el aspecto.

:::example {id="components/close/appearance" label="Tipos de botón de cierre"}
:::

### Tamaño de la etiqueta

El símbolo admite una escala desde `1/4` hasta `7`. Los símbolos grandes requieren una composición especial, por ejemplo, en una gran área de visualización; el área de presión se define siempre por el botón.

:::example {id="components/close/glyph-sizes" label="Tamaños de la etiqueta de cierre"}
:::

## Estados

El propio botón muestra los efectos al pasar el puntero y al pulsarlo.

### Desactivada

El nativy `disabled` atenúa el botón y el signo: el botón no adquiere foco ni se activa.

:::example {id="components/close/state-disabled" label="Desactivada"}
:::

### Foco

Al llegar al botón con Tab, aparece el anillo de foco mediante `:focus-visible`. El ejemplo utiliza la clase `focus-visible`, que el CSS trata del mismo modo que `:focus-visible`.

:::example {id="components/close/state-focus" label="Botones de cierre con foco"}
:::

## Accesibilidad

- El botón obtiene su nombre mediante `aria-label`. Indica qué cierra, por ejemplo «Cerrar ventana» o «Cerrar aviso». Si la página tiene varios botones de cierre, dales nombres que permitan distinguirlos.
- El símbolo se oculta a las tecnologías de asistencia (`aria-hidden="true"`). El foco, el estado y la acción corresponden al botón.
- Al cerrar la ventana o el panel, devuelve el foco al elemento que lo abrió.
- En modo de alta contraste, el signo se dibuja con el color del texto del sistema; en el botón no accesible, con el color `GrayText`.

## Clases

**`sf-close`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-close` |
| Partes | `sf-close-icon` |
| Tamaños | `sf-close--size-1`, `sf-close--size-1/2`, `sf-close--size-1/3`, `sf-close--size-1/4`, `sf-close--size-2`, `sf-close--size-3`, `sf-close--size-4`, `sf-close--size-5`, `sf-close--size-6`, `sf-close--size-7` |

**`sf-button-close`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-button-close` |
| Modificadores | `sf-button-close--backdrop-color`, `sf-button-close--ghost`, `sf-button-close--media`, `sf-button-close--on-surface-variant`, `sf-button-close--plain`, `sf-button-close--radius-rounded` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-close`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-close-color` | Color del círculo: se dibuja mediante relleno de máscara; el modo de colores forzados lo mantiene. | `var(--sf-on-surface)` |
| `--sf-close-background-color` | Fondo detrás de la cruz. De forma predeterminada no tiene fondo propio, ya que el botón que la contiene define el suyo. | `transparent` |
| `--sf-close-glyph-size` | Anchura y altura del signo. | `var(--sf-text-size-1/3)`; depende del tamaño |
| `--sf-close-padding-inline` | Espacio al principio y al final del signo. | `var(--sf-a4)`; depende del tamaño |
| `--sf-close-padding-block` | Margen superior y inferior del icono de cierre. | `var(--sf-a4)`; depende del tamaño |

```css
.sf-close {
  --sf-close-color: var(--sf-on-surface);
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de las reglas base del bloque (`.sf-close`, `.sf-button-close`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-close--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-close--size-1`: `var(--sf-a4)` | `padding-bottom` |
| `--sf-close--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-close--size-1`: `var(--sf-a4)` | `padding-inline-end` |
| `--sf-close--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-close--size-1`: `var(--sf-a4)` | `padding-inline-start` |
| `--sf-close--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-close--size-1`: `var(--sf-a4)` | `padding-top` |
| `--sf-close-icon---webkit-mask-image` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-close.sf-close--size-1 .sf-close-icon`: `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | — |
| `--sf-close-icon---webkit-mask-repeat` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-close .sf-close-icon`: `no-repeat` | — |
| `--sf-close-icon---webkit-mask-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-close .sf-close-icon`: `contain` | — |
| `--sf-close-icon--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-close .sf-close-icon`: `var(--sf-close-color, var(--sf-on-surface-variant))` | `background-color` |
| `--sf-close-icon--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-close-icon--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `height` |
| `--sf-close-icon--mask-image` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-close.sf-close--size-1 .sf-close-icon`: `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | `mask-image` |
| `--sf-close-icon--mask-repeat` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-close .sf-close-icon`: `no-repeat` | `mask-repeat` |
| `--sf-close-icon--mask-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-close .sf-close-icon`: `contain` | `mask-size` |
| `--sf-close-icon--width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `width` |
| `--sf-button-close--base` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button.sf-button-close.sf-button-close--plain`: `var(--sf-on-surface)` | `--sf-button-close--ink` |
| `--sf-button-close--ink` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-icon-button.sf-button-close`: `var(--sf-on-surface)` | `--sf-close-icon--background-color` |

## Véase también

- [Botones de icono](/es/components/actions/icon-buttons/)
- [Botón de cierre (componente Smart)](/es/smart/actions/close/)
