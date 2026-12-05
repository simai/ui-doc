---
title: "Lista desplegable"
description: "Permite elegir uno o varios valores de una lista oculta de opciones."
profile: reference
---

# Lista desplegable

:badge[sf-dropdown]{variant=outline scheme=on-surface size=1/2} :badge[1.18.5]{variant=outline scheme=on-surface size=1/2}

Una lista desplegable permite elegir uno o varios valores sin mostrar todas las opciones de forma permanente. Cada opción tiene una etiqueta visible y un valor para la aplicación. Si hay pocas opciones y caben en la pantalla, usa [botones de opción](/es/components/forms/radio/) para selección única o [casillas de verificación](/es/components/forms/checkbox/) para selección múltiple.

## Ejemplo

:::example {id="components/dropdown/overview" label="Selección de ciudad"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `sf-dropdown` contiene la etiqueta `sf-dropdown-label`, el campo `sf-dropdown-field` y la lista `sf-list`.

- Raíz `sf-dropdown` con tamaño `sf-dropdown--size-{tamaño}`, apariencia del campo (`sf-dropdown--outlined` o `sf-dropdown--filled`), visualización de selección (`sf-dropdown--text` o `sf-dropdown--tag`) y herramientas `flex flex-col`. El atributo `value` define la selección inicial — valores máquina separados por comas.
- La etiqueta del campo es `sf-dropdown-label` y su texto se encuentra en `sf-dropdown-text`.
- El campo `sf-dropdown-field` con las utilidades `cursor-pointer items-cross-center transition flex relative` contiene un `input` oculto de tipo `hidden`, con la clase `sf-dropdown-hidden-input` y el atributo `name`, que envía la selección con el formulario. También incluye el elemento de texto `input` con `placeholder` y el botón para desplegar la lista `sf-icon-button … absolute` con la flecha `keyboard_arrow_down`.
- Lista `sf-list` → `sf-list-container-wrap` → `sf-list-container` → ítems `sf-list-item`. Valor máquina del ítem — en `data-value`, etiqueta — en `sf-list-item-container`.
- El script vincula el botón con la lista, asigna roles y estados, muestra la selección en el campo y envía eventos; no es necesario hacer llamadas.

## Variantes

### Aspecto del campo

`sf-dropdown--outlined`, `sf-dropdown--filled` · [Referencia](#clases)

`sf-dropdown--outlined` — campo con borde, `sf-dropdown--filled` — con relleno tonal. El campo adopta el radio de los elementos de control (`--sf-radius--ui`), mientras que el panel de lista adopta el radio de superficies grandes (`--sf-radius--surface`). Mientras el panel con relleno esté abierto o tenga el foco, el campo se muestra como campo con borde. Utiliza el aspecto que tienen los demás campos del formulario.

:::example {id="components/dropdown/variants" label="Campo con borde y con relleno"}
:::

### Presentación de la selección

`sf-dropdown--text`, `sf-dropdown--tag` · [Referencia](#clases)

`sf-dropdown--text` muestra las etiquetas seleccionadas en una línea, `sf-dropdown--tag` las muestra como etiquetas individuales. La selección múltiple incluye el atributo `multiple` (en `sf-dropdown--tag` está habilitado por defecto); el campo oculto envía entonces los valores como cadena separada por comas.

El tag se quita con un signo de cruz en el propio tag o mediante la selección nuevamente de su elemento en la lista. La etiqueta larga se recorta con tres puntos, los tags pasan a la siguiente línea y no cubren el botón de expansión.

:::example {id="components/dropdown/tags" label="Etiquetas en una línea o en fichas"}
:::

### Tamaño

`sf-dropdown--size-1/2`, `sf-dropdown--size-1`, `sf-dropdown--size-2` · [Referencia](#clases)

Tres niveles, como los campos de formulario: `sf-dropdown--size-1/2`, `sf-dropdown--size-1` y `sf-dropdown--size-2`. El tamaño modifica la altura, los márgenes, el texto, los elementos de lista y el botón de despliegue conjuntamente; a los elementos de lista se les asigna el tamaño de la lista `sf-list-item--size-…` del mismo nivel. Los valores `1/3` y `3` se interpretan como `1/2` y `2` y generan un aviso en la consola.

:::example {id="components/dropdown/sizes" label="Tamaños 1/2, 1 y 2"}
:::

### Ancho

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` · [Referencia](#clases)

Elige el ancho del campo según el valor que va a recibir. La escala `short` admite 20 caracteres para fechas, números o códigos. `medium` admite 28 para nombres o teléfonos y `long` admite 44 para rutas, correos electrónicos o direcciones. Aplica la clase a la raíz (`.sf-dropdown`). El campo no supera el ancho de ese nivel ni el de su contenedor. Los anchos se ajustan al tamaño del texto, la densidad y el teléfono: 160, 224 y 352 px con texto de 16 px, o 140, 196 y 308 px con densidad compacta o en el teléfono. Sin la clase, el campo ocupa todo el ancho del contenedor. El componente Smart `sf-dropdown` genera la misma clase mediante `width="short | medium | long"`, por lo que el ancho es correcto desde el primer fotograma.

:::example {id="components/dropdown/width" label="Ancho de la lista desplegable"}
:::

### Densidad

En densidad compacta (`data-sf-density="compact"` en el área o en `<html>`), el campo y las filas de la lista se reducen un nivel, junto con el texto: el campo del nivel 1 mide 32 px en lugar de 40.

:::example {id="components/dropdown/density" label="Densidad normal y compacta"}
:::

### Elementos de la lista

El elemento incluye texto (`sf-list-item--text`), icono (`sf-list-item--icon`), casilla (`sf-list-item--checkbox`), avatar (`sf-list-item--avatar`) o marca de color (`sf-list-item--color`). La gráfica anidada es decorativa: el foco y la selección pertenecen al elemento completo. El elemento no es un botón o casilla independiente: el rol, el teclado y `aria-selected` los define el menú desplegable.

:::example {id="components/dropdown/options" label="Tipos de elementos"}
:::

### Banderas en las opciones

[Bandera](/es/components/content/flag/) se coloca en el punto `sf-list-item--icon` en lugar de la iconografía: elemento `sf-flag sf-flag--rect` con el código del país en `data-country` y `aria-hidden="true"`. La bandera seleccionada se repite en el campo. El nombre del idioma debe escribirse en dicho idioma y debe marcarse con el atributo `lang`. La bandera indica el país, no el idioma: cuando hay varias naciones que comparten un mismo idioma, especifique el caso en la etiqueta, por ejemplo «Inglés (Reino Unido)».

:::example {id="components/dropdown/language" label="Selección de idioma"}
:::

Conmutador listo para usar del sitio web — componente Smart [Selección de idioma](/es/smart/navigation/language/) (`sf-language`): muestra los idiomas en el propio idioma, redirige a la dirección de cada idioma y cambia automáticamente el idioma de la página. No tiene banderas.

### Búsqueda

Búsqueda — encabezado de la lista `sf-list-search` sin marco: la iconografía y el texto de búsqueda se alinean directamente sobre las iconografías y textos de las filas, y la línea de búsqueda ocupa toda la anchura. El encabezado permanece fijo, mientras que solo se desplazan las filas. La búsqueda filtra los elementos según la etiqueta visible; no modifica los valores internos. Coloque la búsqueda en una lista de diez filas; en listas cortas con varios elementos no es necesaria — esto aplica también al componente Smart `<sf-dropdown>`.

```html
<div class="sf-list sf-list--size-1 flex flex-col">
  <label class="sf-list-search">
    <i class="sf-icon sf-list-search-icon" aria-hidden="true">search</i>
    <input class="sf-list-search-input" type="text" aria-label="Buscar en la lista" placeholder="Búsqueda">
  </label>
  <div class="sf-list-container-wrap">…</div>
</div>
```

:::example {id="components/dropdown/search" label="Lista con búsqueda"}
:::

### Grupos

La línea `sf-list-heading` con texto en `sf-list-heading-container` inicia un grupo: los puntos bajo ella se leen conjuntamente, y el nombre del grupo no se repite en cada punto. El encabezado no se selecciona ni recibe foco.

:::example {id="components/dropdown/groups" label="Opciones agrupadas"}
:::

### Disparador personalizado

En lugar de un campo, la lista puede abrir otro elemento: un botón-icono en la cabecera del grupo, «+» en la barra. Colóquelo en `sf-dropdown-trigger` en lugar de `sf-dropdown-field`: el componente hereda solo el clic, el aspecto permanece tuyo. `sf-list--free-width` proporciona al listado su propia anchura en lugar de la anchura del desencadenante.

En el ejemplo, la lista también se organiza en una cuadrícula: `sf-list-container--grid` coloca los elementos en filas de seis (el número lo define `--sf-list-container--columns`), y la altura de la cuadrícula recorrida — `--sf-dropdown--grid-height`. En la cuadrícula, cada elemento muestra una imagen, mientras que la etiqueta mantiene su nombre para búsqueda y sugerencia `title`.

:::example {id="components/dropdown/trigger" label="Disparador personalizado"}
:::

### Colocación de la lista

La lista pública se muestra en la capa superior (Popover nativo), por lo que los contenedores recortados y los ventanas modales no interfieren. Se abre bajo el campo, gira hacia arriba si no caben por debajo, se desplaza hacia el borde de la pantalla y limita la altura de la zona visible. El atributo `portal="false"` mantiene la lista en el flujo de la página.

:::example {id="components/dropdown/portal" label="Colocación de la lista"}
:::

## Estados

### Seleccionado, deshabilitado y obligatorio

El elemento seleccionado obtiene la clase `selected` y `aria-selected="true"`; el script los asigna automáticamente al atributo `value` o según la opción elegida. El atributo `disabled` en el nodo raíz (o en la clase `disabled`) desactiva toda la lista, mientras que la clase `disabled` en el elemento seleccionado activa solo ese ítem. El atributo `required` marca un campo obligatorio; la estrella en la etiqueta la formatea `sf-dropdown-required`. El restablecimiento de la forma devuelve la selección establecida al conectar.

:::example {id="components/dropdown/states" label="Obligatorio"}
:::

### Error

La clase `error` en el origen muestra el error igual que en el [campo de entrada](/es/components/forms/inputs/): marco y etiqueta del color de error, debajo del campo — el mensaje `sf-dropdown-message` en un nivel de tamaño más pequeño que el del campo, sin icono. Asocie el mensaje con el campo mediante `aria-describedby` y establezca el campo `aria-invalid="true"`. El estado de error se mantiene durante el pasado por el cursor, el foco y cuando el listado está abierto.

:::example {id="components/dropdown/error" label="Error de selección"}
:::

## Accesibilidad

- Etiqueta visible `sf-dropdown-label` — nombre del campo; el script la vincula con un botón y una lista. `placeholder` — solo invitación a la selección, no etiqueta.
- El botón de despliegue obtiene `aria-haspopup="listbox"`, `aria-expanded` y `aria-controls`; la lista — `role="listbox"` y `aria-multiselectable`, los ítems — `role="option"`, `aria-selected` y `aria-disabled`.
- Botón de despliegue — punto de tecla Tab. Flechas hacia abajo y hacia arriba, Enter y espacio en él despliegan la lista; dentro de la lista, las flechas navegan entre los elementos, Home y End van al primero y al último, Enter y espacio seleccionan el elemento, Escape cierra la lista, Tab la cierra y continúa el recorrido por las páginas.
- Los iconos, banderas y marcadores dentro de los elementos están ocultos a través de `aria-hidden="true"`.

## JavaScript

El script se conecta por sí mismo y atiende cada `.sf-dropdown`, incluidos los agregados más tarde. Los raíces que dibujó el componente Smart `<sf-dropdown>` se omiten.

Al seleccionar, el root emite un evento pop-up `change`. En `detail`: `value` y `label` del elemento seleccionado, `values` — todos los valores seleccionados, `item`, `root` y `multiple`. Al quitar la etiquetado con el signo de eliminación, se envía el mismo evento con los `value`, `label` y `item: null` vacíos.

:::example {id="components/dropdown/change" label="Ciudad y plazo de entrega" preview=sandbox log="change" log_open=true}
:::

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-dropdown` |
| Partes | `sf-dropdown-field`, `sf-dropdown-field-visual`, `sf-dropdown-label`, `sf-dropdown-message`, `sf-dropdown-option-dot`, `sf-dropdown-option-ink--error`, `sf-dropdown-placeholder`, `sf-dropdown-required`, `sf-dropdown-tag-container`, `sf-dropdown-text`, `sf-dropdown-trigger`, `sf-dropdown-value` |
| Modificadores | `sf-dropdown--band`, `sf-dropdown--filled`, `sf-dropdown--outlined`, `sf-dropdown--tag`, `sf-dropdown--text` |
| Tamaños | `sf-dropdown--size-1`, `sf-dropdown--size-1/2`, `sf-dropdown--size-1/3`, `sf-dropdown--size-2`, `sf-dropdown--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

La tabla muestra cómo se define el aspecto del componente. Los modificadores asignan valores a las variables y el componente los lee. Estas variables son internas y tanto sus nombres como su funcionamiento pueden cambiar. Para personalizar el aspecto del proyecto, usa los tokens compartidos. Para modificar en profundidad el aspecto de un componente Smart, usa su plantilla (consulta [Variables del componente](/es/guide/components/what-is/#variables-del-componente)). El valor predeterminado procede de la regla base del bloque (`.sf-dropdown`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-dropdown--band-edge` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-edge, calc(var(--sf-px) * 0))` | `--sf-dropdown--band-inset`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-dropdown--band-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-end, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-inset` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--band`: `calc(var(--sf-space-1/4) + var(--sf-space-1/2) + var(--sf-dropdown--band-edge))` | `--sf-dropdown-field--padding-inline-start`, `--sf-dropdown-field--padding-inline-end` |
| `--sf-dropdown--band-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--band`: `var(--sf-dropdown-band-radius, calc(var(--sf-px) * 0))` | `--sf-dropdown-field--border-start-start-radius`, `--sf-dropdown-field--border-start-end-radius` |
| `--sf-dropdown--band-row` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--band`: `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size` |
| `--sf-dropdown--inset` | `var(--sf-space-1)` | `--sf-field-action--inset`, `--sf-dropdown--value-inset`, `--sf-dropdown-field--padding-inline-end`, `--sf-dropdown-field--padding-inline-start`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--line-radius` | `min(var(--sf-dropdown-radius, var(--sf-dropdown--radius, var(--sf-radius--ui))), var(--sf-ui-1--control-height) / 2)` | `--sf-dropdown--value-inset`, `--sf-dropdown--tag-radius`, `--sf-list-item--padding-inline-start`, `--sf-dropdown--search-padding` |
| `--sf-dropdown--search-padding` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown .sf-list > .sf-list-search`: `calc(var(--sf-dropdown--inset, var(--sf-space-1)) - var(--sf-space-1/4) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius, var(--sf-radius-1/2)) - var(--sf-radius-1/2)) / 2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-dropdown--tag-picture` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container .sf-tag.sf-tag--inline.sf-tag--inline > .sf-avatar`: `max(var(--sf-b6), calc(var(--sf-dropdown-tag-line--box) - 2 * var(--sf-space-1/4)))` | `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--line-height` |
| `--sf-dropdown--tag-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown .sf-dropdown-tag-container`: `var(--sf-tag-radius, max(var(--sf-radius-1/2), var(--sf-dropdown--line-radius) - var(--sf-space-1/4)))` | `--sf-tag--border-top-left-radius`, `--sf-tag--border-top-right-radius`, `--sf-tag--border-bottom-left-radius`, `--sf-tag--border-bottom-right-radius` |
| `--sf-dropdown--value-inset` | `calc(var(--sf-dropdown--inset) + max(calc(var(--sf-px) * 0), var(--sf-dropdown--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-dropdown-field--padding-inline-start` |
| `--sf-dropdown-field--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-dropdown-field--border` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown .sf-dropdown-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `0` | `border-end-end-radius` |
| `--sf-dropdown-field--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `0` | `border-end-start-radius` |
| `--sf-dropdown-field--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `var(--sf-dropdown--band-radius)` | `border-start-end-radius` |
| `--sf-dropdown-field--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--band.sf-dropdown--band > .sf-dropdown-field.sf-dropdown-field`: `var(--sf-dropdown--band-radius)` | `border-start-start-radius` |
| `--sf-dropdown-field--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-field--line-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--filled.sf-dropdown--text:not(:has(> .sf-dropdown-field > :disabled)) .sf-dropdown-field`: `var(--sf-dropdown-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-dropdown-field--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-dropdown-field--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-ui-1/2--space-x)` | `padding-inline-end`, `inset-inline-end` |
| `--sf-dropdown-field--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `var(--sf-ui-1/2--space-x)` | `padding-inline-start` |
| `--sf-dropdown-field--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-field`: `calc(var(--sf-ui-1/2--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-dropdown-input--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-input--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-input--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text-size-1)` | `font-size`, `--sf-dropdown-placeholder--font-size` |
| `--sf-dropdown-input--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-input--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text input`: `var(--sf-text-height-1)` | `line-height`, `--sf-dropdown-placeholder--line-height` |
| `--sf-dropdown-input--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`: `var(--sf-text-size-4)` | `padding-inline-end` |
| `--sf-dropdown-input--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start` |
| `--sf-dropdown-label--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown .sf-dropdown-label`: `transparent` | `background-color` |
| `--sf-dropdown-label--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown .sf-dropdown-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-dropdown-message--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.error .sf-dropdown-message`: `var(--sf-error)` | `color` |
| `--sf-dropdown-message--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-dropdown-message--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1/2 .sf-dropdown-message`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-dropdown-placeholder--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-dropdown-placeholder--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-placeholder--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-dropdown-placeholder--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1.sf-dropdown--outlined.sf-dropdown--text .sf-dropdown-field input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-dropdown-required--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown .sf-dropdown-required`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-required--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown .sf-dropdown-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-required--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-required--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown .sf-dropdown-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-required--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-dropdown-tag-container--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--tag .sf-dropdown-tag-container`: `var(--sf-gap--tags)` | `gap` |
| `--sf-dropdown-tag-line--box` | `var(--sf-dropdown-tag-line--height)` | `--sf-tag--line`, `--sf-dropdown--tag-picture`, `height`, `block-size`, `width`, `inline-size`, `margin-top`, `margin-bottom`, `margin-block`, `max-height`, `max-block-size`, `--sf-flag--size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-avatar--height`, `--sf-avatar--width`, `--sf-avatar--font-size`, `--sf-avatar--line-height`, `--sf-tag-color-icon--height`, `--sf-tag-color-icon--width` |
| `--sf-dropdown-tag-line--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1/2`: `var(--sf-text-height-1/2)` | `--sf-dropdown-tag-line--box` |
| `--sf-dropdown-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown .sf-dropdown-text`: `var(--sf-on-surface)` | `color` |
| `--sf-dropdown-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown .sf-dropdown-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-dropdown-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-dropdown-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown .sf-dropdown-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-dropdown-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-dropdown.sf-dropdown--size-1 .sf-dropdown-text`: `var(--sf-text-height-1/2)` | `line-height` |

## Véase también

- [Menú contextual](/es/components/navigation/context-menu/)
- [Lista desplegable (componente Smart)](/es/smart/navigation/dropdown/)
- [Selector de idioma (componente Smart)](/es/smart/navigation/language/)
