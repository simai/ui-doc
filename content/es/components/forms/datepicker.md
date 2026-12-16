---
title: "Calendario"
description: "Clases de superficie del calendario: días, fecha seleccionada, periodo, meses y años."
profile: reference
---

# Calendario

:badge[sf-datepicker]{variant=outline scheme=on-surface size=1/2} :badge[1.12.1]{variant=outline scheme=on-surface size=1/2}

El calendario muestra los días de un mes y permite representar una fecha o un intervalo seleccionado. Las clases definen el aspecto. La navegación entre meses, la selección y el manejo con el teclado corresponden a la aplicación o al [componente Smart Calendario](/es/smart/forms/datepicker/).

## Ejemplo

:::example {id="components/datepicker/overview" label="Mes con un día seleccionado"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `sf-datepicker` contiene la cabecera `sf-datepicker-top`, la fila de los días de la semana `sf-datepicker-row` con `sf-datepicker-weekday` y el bloque `sf-datepicker-main` con la fila de días `sf-datepicker-row`.

- `sf-datepicker` — superficie del calendario: fondo elevado, sombra, redondez y anchura durante siete días. Asigne a ella `role="group"` y `aria-label` con el mes.
- `sf-datepicker-top` con las utilidades `grid items-cross-center` divide la cabecera en tres columnas: botón para retroceder, `sf-datepicker-period` con el nombre del mes y botón para avanzar. Usa `sf-icon-button--size-1/2` para los botones de flecha, como en el calendario Smart, para que la cabecera tenga la misma altura que una fila de días.
- Los días de la semana — `sf-datepicker-weekday` en la fila `grid grid-col-7`; oculte la fila para tecnologías de asistencia: la fecha completa la indica un botón del día.
- Cada día es un `<button type="button" class="sf-datepicker-day">` con el número en `sf-datepicker-day-date` y la fecha completa en `aria-label`.
- Para seleccionar el mes o el año sobre los días se colocan `sf-datepicker-context` con botones `sf-datepicker-text`.

## Variantes

### Aspecto del día

`sf-datepicker-day-off` cambia el color del número de un día de fin de semana sin impedir que se seleccione. `sf-datepicker-another-month` atenúa los días de los meses contiguos que aparecen en la primera o la última semana. `sf-datepicker-day-info` añade bajo el número una etiqueta breve, por ejemplo con el número de plazas o eventos, o con el precio. `sf-datepicker-day-special` añade un punto debajo para indicar un festivo o un día con eventos.

:::example {id="components/datepicker/day-kinds" label="Aspecto del día"}
:::

### Celdas de mes y año

`sf-datepicker-text` es una celda para seleccionar un mes o un año sin mostrar días. Admite los mismos estados que una celda de día: `active`, `disabled` y, en un intervalo, `sf-datepicker-text-start`, `sf-datepicker-text-selected` y `sf-datepicker-text-end`. Para que la franja del intervalo sea continua, usa una cuadrícula sin separación (`grid grid-col-3` sin la clase `gap-*`). Aplica `aria-pressed="true"` a todas las celdas del intervalo, incluidas las intermedias.

:::example {id="components/datepicker/text-cells" label="Celdas de mes y año"}
:::

## Estados

Los estados del día definen clases y el `disabled` nativo en el botón. El estado de pasador y presionado muestra el componente.

### Seleccionado

La clase `active` rellena el día con el color principal, incluidos los días festivos. Indique la selección en `aria-pressed="true"` o en `aria-label`.

:::example {id="components/datepicker/state-active" label="Día seleccionado"}
:::

### Intervalo

Aplica `sf-datepicker-day-start` al primer día del intervalo, `sf-datepicker-day-selected` a los intermedios y `sf-datepicker-day-end` al último. Los extremos usan el color principal y se redondean en los bordes exteriores. Los días intermedios usan un fondo claro.

:::example {id="components/datepicker/state-range" label="Período del 14 al 18 de septiembre"}
:::

### Desactivado

El nativo `disabled` en el botón o la clase `disabled` anula el número y la etiqueta; el valor de salida no disponible pierde el color de salida. El nativo `disabled` elimina también el día del orden de enfoque.

:::example {id="components/datepicker/state-disabled" label="Días no disponibles"}
:::

### Foco

Al pasar con las teclas Tab, el día obtiene un anillo de foco según `:focus-visible`. En el ejemplo, el enfoque se muestra mediante la clase `focus-visible`, que el CSS del componente lee igual que `:focus-visible`.

:::example {id="components/datepicker/state-focus" label="Día con foco"}
:::

## Accesibilidad

- Al botón de día le corresponde la fecha completa en `aria-label`: «15 de septiembre de 2026». El número sin mes y año será leído por el lector de pantalla sin contexto.
- Además del color, indica la selección, el intervalo, los días de fin de semana y los días no disponibles mediante `aria-pressed`, `disabled` y un texto en `aria-label`. En el marcado estático basado en clases, cada día es un botón con `aria-pressed`. El [calendario Smart](/es/smart/forms/datepicker/) usa una tabla `role="grid"`: cada día es `role="gridcell"` con `aria-selected` y el día actual lleva `aria-current="date"`.
- Hoy debes destacar `aria-current="date"` (o mediante la clase `sf-datepicker-day-today`): el calendario lo delimita con un marco.
- Navegación por teclado entre los días (flechas, Home, End, desplazamiento de meses) no la proporcionan las clases: esta función la ofrece el Smart Datepicker o tu código.
- En modo de colores forzados, los días seleccionados y no accesibles se dibujan con colores sistémicos.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-datepicker` |
| Partes | `sf-datepicker-another-month`, `sf-datepicker-choice`, `sf-datepicker-container`, `sf-datepicker-context`, `sf-datepicker-day`, `sf-datepicker-day-date`, `sf-datepicker-day-end`, `sf-datepicker-day-info`, `sf-datepicker-day-mark`, `sf-datepicker-day-mark--dot`, `sf-datepicker-day-mark--error`, `sf-datepicker-day-mark--neutral`, `sf-datepicker-day-mark--success`, `sf-datepicker-day-mark--tertiary`, `sf-datepicker-day-mark--warning`, `sf-datepicker-day-off`, `sf-datepicker-day-selected`, `sf-datepicker-day-special`, `sf-datepicker-day-start`, `sf-datepicker-day-today`, `sf-datepicker-dayline`, `sf-datepicker-dayline-date`, `sf-datepicker-grid`, `sf-datepicker-indicator`, `sf-datepicker-main`, `sf-datepicker-period`, `sf-datepicker-preset`, `sf-datepicker-presets`, `sf-datepicker-ribbon`, `sf-datepicker-ribbon-month`, `sf-datepicker-ribbon-title`, `sf-datepicker-row`, `sf-datepicker-sheet-close`, `sf-datepicker-sheet-foot`, `sf-datepicker-sheet-head`, `sf-datepicker-sheet-presets`, `sf-datepicker-sheet-summary`, `sf-datepicker-sheet-title`, `sf-datepicker-sheet-today`, `sf-datepicker-sheet-weekdays`, `sf-datepicker-text`, `sf-datepicker-text-end`, `sf-datepicker-text-selected`, `sf-datepicker-text-start`, `sf-datepicker-time`, `sf-datepicker-time-part`, `sf-datepicker-time-separator`, `sf-datepicker-time-step`, `sf-datepicker-time-value`, `sf-datepicker-top`, `sf-datepicker-top--years`, `sf-datepicker-week`, `sf-datepicker-weekday`, `sf-datepicker-weekday-off`, `sf-datepicker-weekdays`, `sf-datepicker-wrap` |
| Modificadores | `sf-datepicker--inline`, `sf-datepicker--presets`, `sf-datepicker--range`, `sf-datepicker--sheet`, `sf-datepicker--time` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-datepicker`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-datepicker-background-color` | Superficie del calendario y de las listas de meses y años. | `var(--sf-surface-popup)` |
| `--sf-datepicker-day-color` | Número de días en reposo; los días del otro mes, los días festivos, los días desactivados y los días seleccionados propios. | `var(--sf-on-surface)` |
| `--sf-datepicker-selected-background-color` | Día seleccionado y extremos del intervalo seleccionado. | `var(--sf-primary)` |
| `--sf-datepicker-selected-color` | Número del día seleccionado. | `var(--sf-on-primary)` |
| `--sf-datepicker-range-background-color` | Días comprendidos en el intervalo seleccionado. | `var(--sf-primary-container)` |
| `--sf-datepicker-weekday-color` | Nombres de los días de la semana sobre la cuadrícula. | `var(--sf-on-surface-variant)` |
| `--sf-datepicker-day-off` | El papel del día festivo en el calendario: el número del día festivo en rojo de la paleta, y no como papel de error. El día del mes siguiente o anterior lo toma al 80 %. | `light-dark(var(--sf-red-40), var(--sf-red-80))` |

```css
.sf-datepicker {
  --sf-datepicker-background-color: var(--sf-surface-popup);
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-datepicker`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-datepicker--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-surface-place, var(--sf-surface-popup))` | `--sf-datepicker-context--background-color`, `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-datepicker--border-bottom-left-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-end-start-radius` |
| `--sf-datepicker--border-bottom-right-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-end-end-radius` |
| `--sf-datepicker--border-top-left-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-start-start-radius` |
| `--sf-datepicker--border-top-right-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `border-start-end-radius` |
| `--sf-datepicker--box-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker.sf-datepicker--sheet`: `none` | `box-shadow` |
| `--sf-datepicker--day-off-color` | `var(--sf-datepicker-day-off, light-dark(var(--sf-red-40), var(--sf-red-80)))` | `--sf-datepicker-day-date--color`, `--sf-datepicker-day-info--color`, `--sf-datepicker-weekday--color` |
| `--sf-datepicker--inline-size` | `calc(var(--sf-datepicker-day--height, var(--sf-ui-1--control-height)) * 7 + var(--sf-datepicker--padding-left, var(--sf-space-1/3)) + var(--sf-datepicker--padding-right, var(--sf-space-1/3)))` | `width`, `inline-size` |
| `--sf-datepicker--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `padding-bottom` |
| `--sf-datepicker--padding-left` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-start` |
| `--sf-datepicker--padding-right` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `--sf-datepicker--inline-size`, `padding-inline-end` |
| `--sf-datepicker--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-0)` | `padding-top` |
| `--sf-datepicker-another-month--opacity` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day.sf-datepicker-another-month:not(:disabled):not(.active):not(.disabled):not(.sf-datepicker-day-selected):not(.sf-datepicker-day-start):not(.sf-datepicker-day-end)`: `1` | `opacity` |
| `--sf-datepicker-context--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker .sf-datepicker-context`: `var(--sf-datepicker--background-color, var(--sf-datepicker-background-color, var(--sf-surface-popup)))` | `background` |
| `--sf-datepicker-day--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-day--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`: `0` | `border-end-end-radius` |
| `--sf-datepicker-day--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`: `0` | `border-end-start-radius` |
| `--sf-datepicker-day--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day.sf-datepicker-day-start:not(.sf-datepicker-day.sf-datepicker-day-end)`: `0` | `border-start-end-radius` |
| `--sf-datepicker-day--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day.sf-datepicker-day-end:not(.sf-datepicker-day.sf-datepicker-day-start)`: `0` | `border-start-start-radius` |
| `--sf-datepicker-day--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker.sf-datepicker--sheet`: `var(--sf-ui-2--control-height)` | `height`, `block-size`, `--sf-datepicker--inline-size` |
| `--sf-datepicker-day-date--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-datepicker-day-color, var(--sf-on-surface))` | `color` |
| `--sf-datepicker-day-date--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-date--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--size)` | `font-size` |
| `--sf-datepicker-day-date--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-date--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day .sf-datepicker-day-date`: `var(--sf-text--height)` | `line-height`, `top`, `inset-block` |
| `--sf-datepicker-day-info--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-datepicker-day-info--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text--family)` | `font-family` |
| `--sf-datepicker-day-info--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-datepicker-day-info--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-datepicker-day-info--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day .sf-datepicker-day-info`: `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-datepicker-day-mark--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day > .sf-datepicker-day-mark`: `var(--sf-primary)` | `color` |
| `--sf-datepicker-day-mark--size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day > .sf-datepicker-day-mark`: `var(--sf-a6)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-datepicker-day-special--size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-day.sf-datepicker-day-special .sf-datepicker-day-date::after`: `var(--sf-space-1/4)` | `width`, `inline-size`, `height`, `block-size`, `margin-inline-start` |
| `--sf-datepicker-main--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker .sf-datepicker-main`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-presets--inline-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker.sf-datepicker--presets`: `calc(var(--sf-ui-1--control-height) * 5)` | `width`, `inline-size`, `flex` |
| `--sf-datepicker-row--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker .sf-datepicker-row`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-text`: `var(--sf-transparent)` | `background-color` |
| `--sf-datepicker-text--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-text.sf-datepicker-text-start`: `var(--sf-radius-square)` | `border-end-end-radius` |
| `--sf-datepicker-text--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-text.sf-datepicker-text-end`: `var(--sf-radius-square)` | `border-end-start-radius` |
| `--sf-datepicker-text--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-text.sf-datepicker-text-start`: `var(--sf-radius-square)` | `border-start-end-radius` |
| `--sf-datepicker-text--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-text.sf-datepicker-text-end`: `var(--sf-radius-square)` | `border-start-start-radius` |
| `--sf-datepicker-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker-text`: `var(--sf-on-surface)` | `color` |
| `--sf-datepicker-top--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker .sf-datepicker-top`: `var(--sf-surface-popup)` | `background-color` |
| `--sf-datepicker-top--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/4)` | `padding-bottom` |
| `--sf-datepicker-top--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/3)` | `padding-inline-end` |
| `--sf-datepicker-top--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/3)` | `padding-inline-start` |
| `--sf-datepicker-top--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker .sf-datepicker-top`: `var(--sf-space-1/4)` | `padding-top` |
| `--sf-datepicker-weekday--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-datepicker .sf-datepicker-weekday.sf-datepicker-weekday-off`: `var(--sf-datepicker--day-off-color)` | `color` |

## Véase también

- [Calendario (componente Smart)](/es/smart/forms/datepicker/)
