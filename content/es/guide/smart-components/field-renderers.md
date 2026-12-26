---
title: "Campos por tipo de propiedad"
description: "Cómo SF.fieldRenderers representa una propiedad según su tipo al mostrarla, editarla, usarla en una celda o filtrar por ella, y cómo recibe los cambios el host."
---

# Campos por tipo de propiedad

Un texto, un número, una fecha, una opción, una referencia a otro registro, un archivo o un color se muestran de forma coherente en fichas, filas de tabla y filtros. `SF.fieldRenderers` proporciona las funciones de representación de cada tipo de propiedad. La página o el componente que las invoca actúa como anfitrión: aporta los valores y responde a las solicitudes. Los renderizadores carecen de almacén de datos y conexión al servidor propios.

> Esta página describe la versión con la que se ha compilado este sitio. Según el estándar, una celda de solo lectura se representa con HTML y clases CSS. El elemento Smart solo aparece al editarla. Al escribir un valor, la celda espera la respuesta `settle`. Consulta [Editar un registro en una celda](/es/guide/smart-components/entries/#editar-un-registro-en-una-celda).

## Renderizadores disponibles

Cada tipo de propiedad admite hasta cuatro modos:

- **Lectura** muestra el valor de la propiedad en una ficha de registro.
- **Edición** ofrece un control de formulario para cambiar el valor.
- **Celda** muestra el valor en una fila de la tabla.
- **Filtro** ofrece un control para filtrar por esa propiedad.

`<sf-view-table>` utiliza los renderizadores de celdas y filtros. La ficha de registro, `<sf-view-properties>`, utiliza los de lectura y edición. Ambos componentes pertenecen al conjunto `view`. Consulta [Tabla de datos](/es/sets/view/table/) y [Vista de propiedades](/es/sets/view/properties/). Una página también puede llamar directamente a estas funciones.

Los renderizadores están disponibles en `window.SF.fieldRenderers`.

| Miembro | Propósito |
|:---|:---|
| `renderViewField(field, value, host, options)` | Vista del modelo |
| `renderEditField(field, value, host, options)` | Editar plantilla |
| `renderCellField(field, value, host)` | Contenido de la celda de tabla |
| `renderFilterField(field, host)` | Plantilla de control de filtro |
| `FILTER_RENDERERS` | Funciones de filtrado agrupadas por tipo de propiedad y nombre de control de filtrado |
| `dateTime` | Ayudas para fechas/horarios y helpers de hora: `split`, `compose`, `normalizeTime`, `splitTime`, y `composeTime` |
| `registry` | Tipos de propiedades con sus plantillas, parámetros y modos |

## Cuándo están disponibles los renderizadores

El conjunto de renderizadores no tiene una etiqueta que active su carga desde el marcado. El conjunto `view` incluye una copia en cada uno de estos componentes: `<sf-view-table>`, `<sf-view>` y `<sf-view-properties>`. La distribución también proporciona el archivo independiente `smart/field-renderers/js/field-renderers.js`, bajo la ruta base de los componentes Smart (`SF.Loader.smartPath`).

`SF.whenFieldRenderers()` devuelve una promesa que se resuelve con el conjunto de renderizadores. Si todavía no está disponible, la función carga el archivo independiente una sola vez. Utiliza el sufijo `.min.js` cuando `SF.Loader.minified` está activo. El paquete que aporta el conjunto emite `sf-field-renderers-ready` en `document`, con lo que se resuelve la promesa. Así se espera tanto la carga como la disponibilidad del conjunto:

```js
const set = await SF.whenFieldRenderers();
```

`SF.whenFieldRenderers` está disponible después de que inicie el Loader. Los scripts que se ejecutan antes deben primero `await SF.ready`.

La promesa también espera por cadenas de renderizado en el idioma de la página, hasta `SF_BOOT_CONFIG.languageWait` milisegundos (800 por defecto). Hasta que lleguen esas cadenas, los etiquetados de tipo y plantilla en `registry` (incluso en `label.ru`) devuelven texto en inglés. Si tu página copia etiquetas en su propio marcado, renderízalas después de `await SF.whenFieldRenderers()` y renderízalas nuevamente si las cadenas llegan más tarde. Suscríete con `SF.language.onChange(listener)` para recibir cada cambio en las cadenas de la página.

## Descriptor del campo

El primer argumento es un objeto simple, `field`. El renderizador utiliza el primer tipo definido en este orden: `propertyType`, `type`, `dataType`. Los filtros revisan `filter.control` en primer lugar y recurren a una búsqueda de texto si no está disponible ningún tipo.

| Clave | Comportamiento |
|:---|:---|
| `key` | Nombre del campo. El control de formulario recibe `name="sf_field_<key>"` y el filtro recibe `sf_filter_<key>`. |
| `label` | Proporciona el `aria-label` o `label` del control de edición, o la etiqueta de color. |
| `template` | Elige un modelo específico de tipo. Los números permiten `stepper`, `scale`, y `meter`. La opción única permite `buttons`, múltiples opciones permiten `checklist` y `badges`, y los archivos permiten `image`, `image_card`, y `image_list`. Omítelo para el modelo [predeterminado](#tipos-de-propiedades). |
| `templateParams` | Las opciones de la plantilla incluyen `size`, `swatches`, `trueText`, `falseText`, `badge` y `language`, descritas a continuación. |
| `options` | Elecciones como `{value, label}`. Opcional `color` establece el color del badge usando un esquema o valor hexadecimal. La búsqueda se vuelve a `filter.options`, luego a `constraints.options`. |
| `required` | Establece el atributo de edición del control `required` para cadenas, texto, números, fechas, opciones, seleccionadores de registros y código. Un booleano obligatorio utiliza un cuadro de verificación en un formulario con un botón de Guardar y un interruptor para cambios inmediatos (`apply: 'instant'`). Un color obligatorio no puede quedar vacío. |
| `readonly` | Con `true`, `renderEditField` devuelve la vista para cualquier tipo. |
| `unit` | Unidad mostrada después de un número en modo de vista. |
| `placeholder` | Sugerencia en cadena vacía, campo de texto y campos de registro; vacíos en desplegables de opción única o múltiple. |
| `mask` | Patrón para una cadena simple, soportado por la vista de registro 1.16.0. Véase `mask-pattern` en [Entradas](/es/smart/forms/inputs/). Los tipos `phone` y `password` lo ignoran. |
| `nullable` | Cuando `false`, una cadena mascarada clara devuelve `""`. |
| `templateParams.size` | Paso de tamaño para el modelo de elección `buttons`: `1/2`, `1`, o `2`. Por defecto, se usa el tamaño del panel. |
| `searchPlaceholder` | Sugerencia de búsqueda en un selector de registro. |
| `multiple` | Permite múltiples archivos en un campo de archivo. |
| `accept`, `formats`, `uploadText`, `uploadHint`, `uploadSupportingText` | Restricciones y texto de la zona de arrastrar y soltar de archivos. |
| `templateParams.swatches` | Paleta utilizada para editar muestras y opciones de filtros. |
| `inheritedValue` | Color del tema a utilizar hasta que se elija un color local. |
| `templateParams.trueText`, `templateParams.falseText` | Etiquetas sí/no para un campo booleano. También disponible como `labels.true` y `labels.false`. |
| `templateParams.badge` | Apariencia del badge en una vista o celda. Por defecto es `tonal`. Para opciones de selección, `true` muestra un badge y `false` muestra un punto de color. |
| `templateParams.language` | Lenguaje de código para `include`, expuesto como `data-language`. |
| `filter` | Opciones de filtro: `control`, `operators`, `defaultOperator`, `options`, y `searchable`. |

El único miembro que los renderizadores leen de `constraints` es `constraints.options`.

## Valores por tipo

El segundo argumento es el valor del campo. Puedes envolver un escalar como `{value, text}`, donde `value` contiene los datos y `text` es la representación formateada para el anfitrión, mostrada en modo de vista. Una escala numérica requiere la representación subyacente `value`.

| Tipo | Valor |
|:---|:---|
| `string`, `text`, `include` | Cadena |
| `email` | Dirección de correo electrónico tal como `name@example.com`. Vistas y celdas muestran un enlace `mailto:`. |
| `password` | `{set: true}` o `{set: false}`. El anfitrión nunca proporciona la contraseña almacenada. |
| `number` | Número o cadena decimal como `"1500.50"`. El modelo `scale` espera valores entre 0 y 100 y muestra otros valores como texto. |
| `date` | `YYYY-MM-DD` o una cadena de fecha/hora. Editar el día conserva la hora. |
| `datetime` | Fecha y hora según ISO 8601 tal como `2026-11-15T10:30:00`, con segundos opcionales, fracciones de segundo y zona horaria. También acepta `YYYY-MM-DD` por sí solo. |
| `time` | Hora del día en formato `hh:mm`, o `hh:mm:ss` con segundos fraccionarios opcionales cuando el anfitrión almacena segundos. |
| `boolean` | `true` o `false`. Un valor faltante significa no establecido. |
| `choice` | Un valor de `options` |
| `choices` | Array de valores provenientes de `options`. En una celda `badges`, cada elemento puede ser `{value, text}`. |
| `user` | `{value, label, avatarText, href}` |
| `record`, `relation` | `{value, label, href}`. Incluir `href` solo para un registro que el usuario puede abrir. |
| `lookup` | `{value, label}`, o un array de estos objetos con `multiple`. El valor no tiene objetivo de navegación. |
| `file` | `{label, mime, href, size}` o un array de estos objetos. Acepta `name` para `label` y `mimeType` para `mime`. Las celdas requieren `label`. |
| `color` | Cadena de color como `#1d4ed8` |

Proporciona los nombres que deben mostrarse para las personas y los registros. Los renderizadores no convierten sus identificadores en nombres.

El conjunto `view` (`sf-view-properties`, `sf-view-flow`) se encarga de mostrar y editar los tipos `money`, `percent`, `items`, `complex` y `ru.requisites`. Para estos tipos, los renderizadores de campos solo se encargan de las celdas y los filtros. Un importe se expresa como `{amount, currency}` o como una cantidad si ya se ha indicado `currency`. Algunos ejemplos de formato son «1500,50 €», «12,5 %» y «3 filas». Los importes numéricos se reciben como cadenas decimales para conservar la precisión.

## Valores devueltos

`renderViewField(field, value, host, options)` devuelve una plantilla de Lit para mostrar el valor, `SF.nothing` si no hay nada que mostrar o `null` si el tipo no tiene vista. El argumento `host` es opcional.

`renderEditField(field, value, host, options)` devuelve una plantilla de Lit. Si el tipo carece de editor o el anfitrión no proporciona `setFieldValue`, devuelve `null`. Con `readonly: true`, devuelve la plantilla de lectura. Un selector de registros (`user`, `record`, `relation`) necesita tanto `getFieldOptionsPage` como `loadFieldOptions`. Si falta alguno de estos métodos, el selector devuelve `null`. También devuelve `null` si el anfitrión responde con `status: 'unsupported'`.

Usa `SF.render(template, container)` para representar la plantilla en un contenedor de la página. `options.size` determina el nivel de tamaño del control: `'1/2'` o el valor predeterminado `'1'`. En el modo de lectura, determina el valor de `line` para las insignias, enlaces y avatares.

En una vista `choices`, cada valor obtiene un `<sf-tag>` lo suficientemente ancho como para su texto. Las etiquetas se envían a líneas siguientes, por lo que incluso cien valores permanecen legibles en una columna estrecha. La vista no puede colapsar una lista larga. En una tarjeta de registro, el campo en sí actúa como un botón para editar su grupo, y un botón no puede contener otro control.

El editor `choices` utiliza un menú desplegable de selección múltiple para hasta 12 opciones. A partir de 13 o más, utiliza casillas en dos columnas cuando hay espacio disponible, y en una columna en caso contrario. Esto mantiene las selecciones visibles y evita el desplazamiento anidado. Para sobrescribir el comportamiento predeterminado en cualquier cantidad de elementos, utiliza `template: 'checklist'` o `template: 'dropdown'`.

El editor de `datetime` utiliza un [selector de fecha](/es/smart/forms/datepicker/) (`<sf-input-date mode="datetime">`) con un campo para la hora debajo del calendario. Acepta, por ejemplo, «15/11/2026 10:30», tiene el mismo tamaño que los demás campos y obtiene el nombre accesible de su etiqueta. El editor de `time` utiliza el mismo elemento con `mode="time"` y muestra solo la hora (por ejemplo, «10:30»). Para `datetime`, indica `min` y `max` como fechas o fechas y horas ISO; para `time`, usa el formato `hh:mm`. `step` admite intervalos de 1 a 60 minutos.

- Un campo sin tocar envía nada.
- Cambiar el día conserva el tiempo almacenado, incluyendo los segundos y el huso horario. Cambiar el tiempo conserva el huso horario. Un nuevo valor no tiene huso horario y representa el tiempo local del anfitrión. Para la hora, mantener el mismo minuto devuelve el texto original. Un nuevo minuto conserva el formato de almacenamiento, como `hh:mm:00` cuando el anfitrión almacena segundos.
- Limpiar el campo envía `null`. Restaurar el valor original envía `undefined`, indicando que no ha habido cambios.
- El control acepta solo valores completos. Cada día siempre incluye una hora. Si el texto introducido no puede ser analizado, el campo restaura el valor anterior. Los valores incompletos nunca llegan al anfitrión.

Un anfitrión que renderiza su propio campo puede utilizar los mismos helpers `SF.fieldRenderers.dateTime`.

| Función | Comportamiento |
|:---|:---|
| `split(value)` | Devuelve `{date, time, rest, zone, known}`. Con `known: false`, el valor no es una fecha/hora. |
| `compose(stored, {date, time})` | Devuelve `{value}` para escribir o `{error}` con `dateMissing`, `dateInvalid`, `timeMissing`, o `timeInvalid`. |
| `normalizeTime(text)` | Devuelve `hh:mm`, una cadena vacía para entrada vacía, o `null` para un tiempo inválido. |
| `splitTime(value)` | Analiza un tiempo del día como `split` analiza una fecha/hora. |
| `composeTime(stored, text)` | Devuelve `{value}` para escribir (`null` lo borra) o `{error: 'timeInvalid'}`. |

```js
const {split, compose} = SF.fieldRenderers.dateTime;
const stored = split('2026-11-15T10:30:00+03:00');
compose(stored, {date: '2026-11-16', time: '10:30'});
// {value: '2026-11-16T10:30:00+03:00'}
compose(stored, {date: '2026-11-16', time: ''});
// {error: 'timeMissing'}
```

Para `password`, el anfitrión pasa solo `{set: true}` o `{set: false}`. Un valor faltante o `null` significa no establecido. Las vistas, celdas y campos de solo lectura muestran únicamente "Establecido" o "No establecido" en el lenguaje de la página. El editor inicia con un campo de contraseña vacío (`autocomplete="new-password"`). El botón de visibilidad se aplica al texto recién introducido y nombra la acción siguiente: "Mostrar contraseña" o "Ocultar contraseña". Cuando ya hay una contraseña establecida, el consejo explica que escribir una nueva contraseña la reemplaza. En ese caso, el campo ignora `required`. Dejarlo en blanco mantiene la contraseña existente. Solo la entrada del usuario activa `setFieldValue`. Guardar un campo no modificado neither limpia ni resubmite la contraseña. Este campo no puede eliminar una contraseña existente.

```js
const set = await SF.whenFieldRenderers();
const changes = {};
const host = {
  setFieldValue(field, value) {
    // undefined: el usuario borró la entrada — la clave se omite al guardar.
    if (value === undefined) delete changes[field.key];
    else changes[field.key] = value;
  },
};
const field = {key: 'secret', label: 'Contraseña del almacén', propertyType: 'password'};
SF.render(set.renderEditField(field, {set: true}, host), document.querySelector('#secret'));
```

**Cadenas ocultas.** Una cadena simple con `mask` utiliza un [input](/es/smart/forms/inputs/) con ese patrón. El anfitrión recibe el texto mostrado, incluyendo los literales de máscara. Un campo vacío envía `null`, o una cadena vacía con `nullable: false`. Para entrada incompleta, el renderizador pasa el texto tecleado y llama a `setFieldError` con un mensaje que pide al usuario completar el campo. El campo muestra el error al perder el enfoque. Si el anfitrión no posee `setFieldError`, el renderizador envía `undefined` para omitir la clave en el guardado. Al completar la entrada, el error se elimina.

**Opciones con la plantilla `buttons`.** Para listas breves, como las vistas, los niveles o las respuestas «sí/no/quizá», se utiliza un [control segmentado](/es/smart/actions/segmented/) con un botón por opción. Tab lleva el foco al control. Las flechas cambian el foco y la selección; Espacio o Intro seleccionan la opción. Los lectores de pantalla lo anuncian como grupo de botones de opción. Si falta espacio, los botones pasan a otra línea sin cambiar de control. Asigna a `size` el valor `1/2`, `1` o `2`, o hereda el tamaño del panel. La pista tiene la misma altura que un botón del tamaño elegido para alinearse con los campos adyacentes. Una opción numérica como `2` devuelve un número. Volver a pulsar la opción seleccionada vacía un campo opcional (`null`) y conserva la selección en uno obligatorio. En modo de solo lectura se muestra la selección sin permitir cambios. Deshabilitar el campo deshabilita todo el grupo.

`renderCellField(field, value, host)` devuelve contenido en el mismo formato que el anfitrión entrega a la tabla: una cadena, un objeto `{component: {type, props}}` o un array de estos elementos. Los tipos de color y código devuelven plantillas de Lit. Si el resultado es `null`, la tabla muestra el valor recibido. Los elementos de la celda usan `line` con valor `1/2`, de modo que el tamaño de un control no aumente la altura de la fila.

`renderFilterField(field, host)` devuelve un modelo de control de filtro. `FILTER_RENDERERS` expone las mismas funciones por tipo de propiedad y por nombre de control: `range`, `date-range`, `multi-select`, `single-select`, `entity-multi-select`, y `entity-single-select`.

## El anfitrión y los cambios

Los renderizadores no emiten eventos propios. El editor escucha `change` en el control de formulario y, para cadenas, texto, números y código, también `input`. Después llama a `host.setFieldValue(field, value)`. El anfitrión guarda el valor y decide cuándo volver a renderizarlo.

| Tipo | Valor pasado a `setFieldValue` |
|:---|:---|
| `string`, `text`, `include` | Cadena. Las cadenas maskeadas incluyen literales de máscara visibles. |
| `email` | Dirección con espacios en blanco al principio y al final eliminados. Si la dirección parece inválida, el campo muestra un error solicitando una dirección de correo electrónico. Los anfitriones con `setFieldError` reciben la entrada y el error. Otros anfitriones reciben `undefined`. |
| `password` | Contraseña ingresada nuevamente, o `undefined` cuando el input se borra. |
| `number` | Número, o `null` cuando está vacío. Si el valor original era una cadena o el campo indica `precision`, devuelve una cadena decimal como `"1500.50"` y rechaza lugares decimales adicionales. La plantilla `stepper` devuelve el valor numérico de un campo de [cantidad](/es/smart/forms/quantity/) con `step`, `min` y `max`. Los lugares decimales provienen de `precision`, luego de `step`, por defecto dos. Los enteros no tienen lugares decimales. |
| `date` | Cadena de fecha, manteniendo el tiempo anterior para un valor de fecha/hora. |
| `datetime` | cadena de fecha/hora según ISO 8601, `null` cuando está vacía, o `undefined` cuando se restaura al valor original. |
| `time` | Cadena de tiempo, `null` cuando se borra, o `undefined` cuando se restaura al valor original. |
| `boolean` | `true` o `false`, más `null` para un campo opcional. |
| `choice` | Valor de la opción. El modelo `buttons` también puede enviar `null` cuando el botón activo se presiona nuevamente. |
| `choices` | Array de valores. |
| `user`, `record`, `relation` | Registro seleccionado como `{value, label}`, o `null`. |
| `lookup` | Opción seleccionada como `{value, label}`, o `null`. Con `multiple`, un array. |
| `file` | Archivos restantes tras la eliminación como un array, un solo archivo, o `null`. Para un solo archivo con el modelo `image`, el campo [imagen](/es/smart/forms/image-field/) devuelve un objeto de archivo con un `File` en `file` y su URL en `href`, o `null` tras la eliminación. |
| `color` | Cadena de color. |

Cada método opcional de host habilita una capacidad específica.

| Método del anfitrión | Propósito |
|:---|:---|
| `formatFieldValue(field, value)` | Formateo personalizado en vistas y en celdas de fechas y números. Devuelve una cadena o nada. |
| `getFieldText(key)` | Sobrescribe cadenas de renderizado como “Sí”, “Reintentar” y “Cargar más”. |
| `setFieldError(field, message)` | Informa un error de campo que ha mostrado el renderizador, como una cadena mascarada incompleta. Un mensaje `null` elimina el error. |
| `getFieldOptionsPage(field)` | Proporciona una página de selección de registro como `{items, status, nextCursor}`. |
| `loadFieldOptions(field, {cursor, search})` | Pide la siguiente página o una búsqueda. |
| `getFieldOptionSearch(field)`, `setFieldOptionSearch(field, text)` | Lee o escribe la cadena de búsqueda del selector de registro. |
| `startFieldUpload(field, items)`, `getFieldUploads(field)` | Maneja subidas. La zona de subida requiere ambos métodos. |
| `retryFieldUpload(field, index)` | Repite el subida de un archivo. |

Los filtros usan un host diferente que administra el estado de diálogo del filtro de la tabla. Usa `getFilterControlValue(key)` y `patchTempFilterValue(key, {value, values, operator, currency})` para consultar o actualizar el valor. La lista `values` contiene los valores pegados en una condición `in`. En los campos monetarios que admiten varias divisas, `currency` identifica la divisa. Los identificadores de operador usan el formato `snake_case`, por ejemplo `not_empty`, `last_days` y `next_days`. Usa `getFilterOperatorLabel(operator)` para obtener las etiquetas de los operadores. Usa `getVisibleFilterOptions(field)` y `renderFilterOption(field, option)` para la lista de opciones, `getFilterOptionSearch(key)` y `patchTempFilterOptionSearch(key, search)` para búsquedas de opciones, y `getEndpointFilterPage(field)` y `loadEndpointFilterPage(field, cursor, search)` para opciones proporcionadas por el servidor. `host.size` establece el paso de tamaño de los controles de filtro.

## Cómo llamar a los renderizadores

### Valor de solo lectura

```js
const set = await SF.whenFieldRenderers();
const field = {key: 'weight', label: 'Peso', propertyType: 'number', unit: 'kg'};
SF.render(set.renderViewField(field, 2.5), document.querySelector('#weight'));
```

### Campo editable

```js
const values = {title: 'SIMAI: Pagos'};
const host = {
  setFieldValue(field, value) {
    values[field.key] = value;
  },
};
const field = {key: 'title', label: 'Nombre', propertyType: 'string', required: true};
SF.render(set.renderEditField(field, values.title, host, {size: '1/2'}), document.querySelector('#title'));
```

### Celda de tabla

```js
const status = {key: 'status', propertyType: 'choice', options: [
  {value: 'live', label: 'Publicado', color: 'success'},
]};
set.renderCellField(status, 'live');
// {component: {type: 'badge', props: {line: '1/2', text: 'Publicado', appearance: 'tonal', scheme: 'success'}}}
```

### Ejemplo de lectura, edición y representación en una celda

La página obtiene los renderizadores a través de `SF.whenFieldRenderers()`, muestra cuatro campos de lectura solo y dos campos editables, luego muestra los valores recibidos por el anfitrión y el contenido de la celda debajo de ellos.

:::example {id="guide/field-renderers/overview" label="Lectura"}
:::

Consulta el [Tipo de propiedad](/es/guide/smart-components/property-types/) para cada tipo y plantilla en modo de vista y edición.

## Tipos de propiedades

La tabla proviene del registro de liberaciones, lista igual que la disponible en una página a través de `SF.fieldRenderers.registry`. Genérala con `node scripts/build-property-types-reference.mjs`. Ediciones manuales se desviarán de la liberación cuando se ejecute la verificación.

**Vista** y **Edición** indican si el tipo tiene su propio control de visualización y edición. En **Celda** y **Filtro**, "Personalizado" significa que el tipo tiene una función dedicada. Con "Texto", la celda muestra el valor tal como se proporciona o el filtro utiliza una búsqueda de texto.

| Tipo | Nombre | Plantillas | Parámetros | Vista | Edición | Celda | Filtro |
|:---|:---|:---|:---|:---|:---|:---|:---|
| `string` | Cadena | `input` — Entrada de texto (predeterminado) | `placeholder`, `mask`, `nullable`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `phone` | Teléfono | `phone_input` — Entrada de teléfono con código de país (predeterminado) | `defaultCountry`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `password` | Contraseña | `input` — Entrada de contraseña (predeterminado) | `placeholder`, `required`, `readonly` | Sí | Sí | Personalizada | Personalizada |
| `url` | URL | `input` — URL de entrada (predeterminado) | `placeholder`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `email` | Correo electrónico | `input` — Entrada de correo electrónico (predeterminado) | `placeholder`, `autocomplete`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `link` | Enlace con texto | `link` — Enlace (predeterminado) | `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `ru.inn` | Identificador fiscal del contribuyente ruso | `input` — Entrada numérica (predeterminado) | `holder`, `placeholder`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `text` | Texto | `textarea` — Entrada de texto multilinea (predeterminado) | `placeholder`, `required`, `readonly` | Sí | Sí | Texto | Personalizado |
| `html` | Texto rico | `editor` — Editor (predeterminado) | `placeholder`, `required`, `readonly` | Sí | Sí | Personalizado | Texto |
| `number` | Número | `input` — Entrada de número (predeterminado), `stepper` — Botones de más y menos, `scale` — Escala de nivel, `meter` — Fracción de un límite | `decimals`, `unit`, `min`, `max`, `step`, `precision`, `low`, `high`, `optimum`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `date` | Fecha | `datepicker` — Fecha de entrada con calendario (predeterminado) | `min`, `max`, `format`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `datetime` | Fecha y hora | `datepicker` — Entrada de fecha y hora (predeterminada) | `min`, `max`, `step`, `format`, `required`, `readonly` | Sí | Sí | Personalizada | Personalizada |
| `time` | Tiempo | `timepicker` — Entrada de tiempo (predeterminado) | `min`, `max`, `step`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `boolean` | Boolean | `switch` — Interruptor (predeterminado), `checkbox` — Casilla de verificación, `buttons` — Botones Sí/No | `trueText`, `falseText`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `choice` | Elección simple | `dropdown` — Desplazamiento (predeterminado), `buttons` — Botones | `options`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `choices` | múltiple opción | `dropdown` — desplegable (predeterminado), `checklist` — casillas, `badges` — etiquetas | `options`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `user` | Usuario | `reference_picker` — Seleccionador de empleado (predeterminado) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `record` | Registro | `reference_picker` — Seleccionador de registro (predeterminado) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `relation` | Relación | `reference_picker` — Seleccionador de registro (predeterminado) | `placeholder`, `searchPlaceholder`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `lookup` | Búsqueda | `source_picker` — Selector de búsqueda (predeterminado) | `options`, `multiple`, `placeholder`, `searchPlaceholder`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `file` | Archivo | `upload` — Subida de archivo (predeterminado), `image` — Imagen, `image_card` — Tarjeta de imagen, `image_list` — Lista de imágenes | `accept`, `multiple`, `formats`, `uploadText`, `uploadSupportingText`, `uploadHint`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `color` | Color | `color_picker` — Selector de color (predeterminado) | `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `include` | Código | `script` — Código (predeterminado) | `required`, `readonly` | Sí | Sí | Personalizado | Texto |
| `money` | Dinero | `money_input` — Cantidad con moneda (predeterminado) | `currency`, `currencies`, `currencyDisplay`, `min`, `max`, `placeholder`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `percent` | Porcentaje | `input` — Entrada numérica (predeterminado), `stepper` — Botones de más y menos, `scale` — Escala de nivel, `meter` — Fracción de un límite | `decimals`, `min`, `max`, `step`, `precision`, `placeholder`, `required`, `readonly` | Sí | Sí | Personalizado | Personalizado |
| `items` | Filas | `rows` — Tabla de filas (predeterminado) | `columns`, `minRows`, `maxRows`, `required`, `readonly` | No | No | Personalizado | Personalizado |
| `complex` | Composite | `parts` — Piezas (predeterminado) | `parts`, `required`, `readonly` | No | No | Texto | Texto |
| `ru.requisites` | Detalles de registro | `requisites` — Bloque de detalles de registro (predeterminado) | `parts`, `required`, `readonly` | No | No | Texto | Texto |
