---
title: "Avisos"
description: "Destaca dentro de la página una sugerencia, advertencia, error o confirmación de resultado."
profile: reference
---

# Avisos

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.3.5]{variant=outline scheme=on-surface size=1/2}

Un aviso comunica información dentro de la página o de una sección: una sugerencia, una advertencia, un error o una confirmación. Para informar de un estado general del sitio, usa una [barra de avisos](/es/smart/feedback/alert-bar/). Para comunicar brevemente el resultado de una acción, usa un [mensaje emergente](/es/components/feedback/toast/). Cuando la persona deba elegir cómo continuar, usa una [ventana de confirmación](/es/smart/actions/confirm/).

## Ejemplo

:::example {id="components/alerts/basic" label="Aviso informativo"}
:::

## Marcado

El marcado mínimo se muestra en el ejemplo anterior. Las partes están anidadas así: `sf-alert` → icono `sf-icon` e `sf-alert-wrap` → `sf-alert-content` → `sf-alert-text` e `sf-alert-supporting-text`.

- En el bloque `sf-alert` — una clase de estado y una clase de apariencia.
- `sf-alert-text` es el título y `sf-alert-supporting-text` la explicación. Ambos tienen el mismo tamaño de letra. El título se distingue con un grosor medio.
- Icon no es obligatoria; es decorativa y se obtiene `aria-hidden="true"`.
- Los botones de acción se colocan en `sf-alert-buttons` dentro de `sf-alert-wrap`, el botón de cierre es el último descendiente del bloque.

## Variantes

### Estado

`sf-alert--neutral`, `sf-alert--info`, `sf-alert--success` · [Referencia](#clases)

El estado define el color de relleno, bordes, texto e icono: `sf-alert--neutral`, `sf-alert--info`, `sf-alert--success`, `sf-alert--warning`, `sf-alert--error` — diccionario general de estados del marco. Para una sugerencia normal, utilice `neutral`; los demás elija según el significado del mensaje, no según el color deseado.

:::example {id="components/alerts/overview" label="Estados del aviso"}
:::

### Apariencia

`sf-alert--default`, `sf-alert--outlined`, `sf-alert--flat` · [Referencia](#clases)

El aspecto define cómo el aviso se separa del entorno: `sf-alert--default` — con relleno y borde, para una comunicación autónoma y destacada; `sf-alert--outlined` — solo con borde, más tranquilo en el fondo de la página; `sf-alert--flat` — solo con relleno, dentro de la superficie, cuyos bordes son definidos por el contenedor circundante. En un escenario dado, mantenga un solo aspecto.

:::example {id="components/alerts/appearance" label="Variantes del aviso"}
:::

### Acciones

Botones de acción — tonos grises, tamaño `sf-button--tonal sf-button--on-surface`, altura baja `1`; el segundo — silencioso `sf-button--ghost sf-button--on-surface`, misma altura `sf-button--height-low`. La etiqueta del botón es una en cualquier estado. El botón de cierre — `sf-icon-button--close` con misma altura baja `sf-close--size-1`: cruz de 16 px (en móvil 14) en color de texto del tema al 64 % — negro en tema claro, blanco en tema oscuro, por lo tanto, un solo tono en cualquier estado y apariencia; bajo el cursor toma el color del texto de la notificación.

Mientras el aviso es lo suficientemente ancho, los botones se colocan en línea con el texto: uno a partir de 36rem (576 px), dos a partir de 48rem (768 px). En un aviso más estrecho, pasan debajo del texto. `sf-alert--actions-under` los mantiene debajo del texto en cualquier ancho — así es mejor para texto largo. Cuando los botones están debajo del texto, el espacio bajo el último de ellos es igual al espacio sobre el icono de estado, y la parte inferior del aviso se ve lisa como la parte superior.

:::example {id="components/alerts/actions-layout" label="Posición de los botones"}
:::

### Explicación antes de la acción

Explicación antes de la acción — aviso estándar `sf-alert--info sf-alert--outlined`: solo la frontera, sin botón de cierre y sin acciones. El enlace en el texto dirige solo a la guía («Saber más») y adopta el color del texto del aviso; todo lo demás — botones en `sf-alert-buttons`.

:::example {id="components/alerts/callout" label="Explicación antes de la acción"}
:::

### Composición

Solo el encabezado es obligatorio. La explicación, la iconografía, los botones de acción y el botón de cierre se agregan según la necesidad; la iconografía toma el color del estado, en `neutral` el color de texto es auxiliar. El tamaño del aviso no tiene especificación: el texto se establece en el tamaño estándar.

:::example {id="components/alerts/composition" label="Partes del aviso"}
:::

## Accesibilidad

- Al aviso que aparece dinámicamente, asigna `role="status"` para un mensaje tranquilo y `role="alert"` para un error urgente. Al mensaje que ya está presente en la página al momento de la carga inicial, no se requiere rol activo.
- El texto comunica el significado. El color y el icono sirven de apoyo.
- El botón de cierre necesita un nombre accesible: `aria-label="Cerrar aviso"`.
- Si el foco estaba dentro de un aviso al cerrarlo, la aplicación traslada el foco al elemento siguiente significativo: el componente elimina el bloque junto con el foco.

## JavaScript

El script del componente procesa las pulsaciones dentro de `.sf-alert`:

| Atributo del botón | Comportamiento |
| :--- | :--- |
| `data-action="valor"` | Se produce un evento en el bloque `sf-alert-action`; el aviso permanece. |
| `data-close` | se genera un evento `sf-alert-close` en el bloque, luego el bloque se elimina |

El botón «Descargar» en el ejemplo indica la selección y mantiene el aviso en el lugar; el botón con cruz lo elimina; después de cerrar el ejemplo se permite volver a mostrar el aviso.

Ambos eventos se activan. `sf-alert-action` contiene en `detail` los campos `action` (valor del atributo), `alert` y `trigger`; `sf-alert-close` — `alert` y `trigger`. Un botón no accesible (`disabled` o `aria-disabled="true"`) no dispara eventos. Durante la eliminación del bloque, este adquiere la clase `closing` y se apaga suavemente mediante tokens de movimiento; en caso de configuración del sistema que reduzca el movimiento, el bloque se elimina inmediatamente.

:::example {id="components/alerts/actions" label="Aviso con un botón «Descargar»" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

Suscripción a la acción:

```js
document.addEventListener('sf-alert-action', (event) => {
  if (event.detail.action === 'download') startDownload();
});
```

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-alert` |
| Partes | `sf-alert-buttons`, `sf-alert-content`, `sf-alert-supporting-text`, `sf-alert-text`, `sf-alert-wrap` |
| Modificadores | `sf-alert--actions-under`, `sf-alert--default`, `sf-alert--error`, `sf-alert--flat`, `sf-alert--info`, `sf-alert--neutral`, `sf-alert--outlined`, `sf-alert--success`, `sf-alert--warning` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-alert`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-alert-background-color` | Fondo de la advertencia. | `var(--sf-surface-container)`; depende del tipo, estado |
| `--sf-alert-border-color` | Color del borde. | `var(--sf-outline)`; depende del tipo, estado |
| `--sf-alert-color` | Color del texto. | `var(--sf-on-surface)`; depende del tipo, estado |
| `--sf-alert-border-width` | Anchura de la cuadrícula desde todos los lados. | `var(--sf-px)` |
| `--sf-alert-radius` | Redondeo de bordes. | `var(--sf-radius--surface)` |
| `--sf-alert-padding-inline` | Espacio antes y después del contenido a lo largo del eje vertical. | `calc(var(--sf-space-1) - var(--sf-alert-border-width, var(--sf-px)))` |
| `--sf-alert-padding-block` | Espacio encima y debajo del contenido. La primera línea queda dentro del marco de un control de poca altura. | `var(--sf-space-1/2)` |
| `--sf-alert-gap` | Espacio entre el icono, el texto y los botones. | `var(--sf-space-1/2)` |

```css
.sf-alert {
  --sf-alert-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-alert`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-alert--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`: `var(--sf-alert-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-alert--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`: `var(--sf-alert-border-color, var(--sf-outline))` | `border-color` |
| `--sf-alert--color` | `var(--sf-alert-color, var(--sf-on-surface))` | `color`, `--sf-alert-supporting-text--color`, `--sf-alert-text--color`, `--sf-close-icon--background-color` |
| `--sf-alert--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-inline-end` |
| `--sf-alert--opacity` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert.closing`: `0` | `opacity` |
| `--sf-alert-buttons--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-buttons`: `transparent` | `background-color` |
| `--sf-alert-buttons--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-buttons`: `var(--sf-gap--actions)` | `gap` |
| `--sf-alert-content--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-content`: `transparent` | `background-color` |
| `--sf-alert-content--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-content`: `var(--sf-0)` | `gap` |
| `--sf-alert-supporting-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-supporting-text`: `var(--sf-alert--color)` | `color` |
| `--sf-alert-supporting-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-alert-supporting-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-supporting-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-supporting-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-alert-supporting-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-supporting-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-text`: `var(--sf-alert--color)` | `color` |
| `--sf-alert-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-alert-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-text`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-alert-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-wrap--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-wrap`: `transparent` | `background-color` |
| `--sf-alert-wrap--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-alert .sf-alert-wrap`: `var(--sf-space-1/2)` | `gap` |

## Véase también

- [Mensajes emergentes](/es/components/feedback/toast/)
- [Aviso (componente Smart)](/es/smart/feedback/alert/)
