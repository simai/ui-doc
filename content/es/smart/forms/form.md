---
title: "Formulario"
description: "Genera un formulario a partir de la descripción de sus campos, con etiquetas, errores, grupos, botones, vista previa y respuesta."
---

# Formulario

:badge[sf-form]{variant=outline scheme=on-surface size=1/2} :badge[1.17.0]{variant=outline scheme=on-surface size=1/2}

El formulario se crea a partir de descripciones de campos. La página define los campos y sus valores. El formulario se encarga de sus etiquetas, los indicadores «*» y «?», la ayuda y los errores de cada campo, los grupos, la distribución, el resumen de errores y los botones. El módulo de campos de SIMAI Framework es el mismo que se utiliza en fichas de registros, tablas y filtros. Usa este componente para editar un registro, configurar una página o un bloque o enviar una solicitud desde un sitio. Para las filas de un menú de ajustes, consulta [Ajustes](/es/smart/navigation/settings/). Para montar el formulario campo a campo, consulta [Campos de formulario](/es/guide/components/form-fields/).

## Ejemplo

Borra el texto y el enlace y pulsa «Guardar». Cada campo muestra su error y el resumen encima del formulario incluye enlaces a los campos afectados. Consulta el código de la aplicación en la pestaña JavaScript.

:::example {id="smart-components/form/overview" label="Botón en el mensaje" preview=sandbox log="sf-form-submit sf-form-invalid sf-form-cancel" log_console=true log_open=false}
:::

## Marcado

Los campos, grupos y valores los define el bloque de configuración `<script type="application/json" data-sf-settings>` o las propiedades del script; `label` — el nombre del formulario para el dictador visual.

```html
<sf-form label="Botón">
  <script type="application/json" data-sf-settings>
    {"fields": [{"key": "text", "label": "Texto", "propertyType": "string", "required": true}],
     "value": {"text": "Más información"}}
  </script>
</sf-form>
```

Cada campo se describe con un tipo y sus parámetros del registro de campos (`propertyType`, `template`, `templateParams`, `required`, `readonly`, `placeholder`, `options`, `min`, `max`, `step`, `unit`, `decimals`, `currency` para importes, `currencies` y `currencyDisplay`), además de las siguientes claves del formulario:

| Clave | Qué define |
| :--- | :--- |
| `key` | Nombre del valor en `value`. |
| `label` | Etiqueta sobre el campo; dicho término también se utiliza para nombrar el control. |
| `hint` | Sugerencia debajo del campo; el error aparece en su lugar. El lector de pantalla lo lee junto con el campo. |
| `help` | Explicación del signo «?» después de la etiqueta. |
| `width` | `short` — no más de 20 caracteres, `medium` — 28 caracteres, `full` — ocupando toda la línea. Sin él, el campo se alinea con el vecino. |
| `group` | Clave del grupo de `groups`. |
| `when` | Cuando el campo está mostrado, es obligatorio y accesible — véase [Condiciones de campos](#condiciones-de-los-campos). |

`groups` — grupos `{key, label}` en orden. De cada grupo, dos: conjunto de campos con encabezado, separados por una línea. Selección breve, hasta cinco opciones, la forma dibuja los botones de opción o casillas en grupo; larga — como menú desplegable. `readonly: true` muestra el valor como texto, no como campo desactivado. El campo de tipo que el módulo de campos no dibuja, no se muestra.

## Variantes

### Etiquetas

`labels` • por defecto `top` • [guía](#atributos)

| Valor | Cuándo usarlo |
| :--- | :--- |
| `top` | Etiqueta sobre el campo: solicitud, corrección de registro, formulario en la ventana. |
| `start` | En las páginas de configuración y en las fichas de administración, las etiquetas se alinean en una columna junto a los campos cuando la ventana mide al menos 44rem de ancho y el formulario supera los 20rem. En los demás casos, cada etiqueta aparece encima de su campo. |

La distribución de la forma se basa en su propia anchura, no en la del navegador: desde 44rem, los campos sin `width` se colocan dos por fila, ya después, en una sola columna.

:::example {id="smart-components/form/labels" label="Etiqueta encima del campo y a la izquierda"}
:::

## Estados

### Vista

`mode` • por defecto `edit` • [guía](#atributos)

`mode="view"` muestra los valores como texto, como una tarjeta de registro, y un botón «Editar» debajo de él. «Editar» abre los campos; «Guardar» y «Cancelar» devuelven la vista. Un valor vacío se muestra como «No especificado».

:::example {id="smart-components/form/view" label="Contacto en modo de consulta y edición" preview=sandbox log="sf-form-submit sf-form-cancel" log_console=true log_open=false}
:::

### La respuesta se ha enviado

`apply="answer"`, `state` · [Referencia](#atributos)

Para un cuestionario de una sola respuesta, como un mensaje de chat o una entrada en un feed, se muestran «Enviar» y «Cancelar». Al enviar, se validan los campos y el formulario pasa a `pending`: se bloquean los campos, aparece «Enviando…» y se emite `sf-form-answer`. La página comunica el resultado mediante `state`. `accepted` muestra los valores como texto con la marca «Enviado»; `declined` oculta el contenido; `expired` indica que se ha agotado el tiempo de respuesta; `open` permite volver a editar si no se ha recibido la respuesta. `size="1/2"` reduce un nivel el tamaño de los campos y botones para integrarlos en un mensaje.

:::example {id="smart-components/form/answer" label="Evaluación de la respuesta en el chat" preview=sandbox log="sf-form-answer" log_console=true log_open=false}
:::

## Comportamiento

### Guardado y errores

«Guardar» siempre está disponible: el formulario mismo indica qué está mal. Al hacer clic (y `Enter` en un campo de una sola línea) se validan los campos. Si todo es correcto, llega `sf-form-submit` con `{value}` — los valores de todos los campos mostrados. Un evento no cancelado hace que los valores se guarden; un evento cancelado mantiene la forma tal como está, hasta que el servidor responda. La respuesta del servidor con errores en los campos — método `setErrors`:

```js
form.addEventListener('sf-form-submit', async (event) => {
  event.preventDefault();               // Esperamos la respuesta del servidor
  const answer = await save(event.detail.value);
  if (answer.errors) form.setErrors({errors: answer.errors});
  else form.value = answer.value;       // nuevo estado guardado
});
```

Al pulsar «Guardar», cada campo incorrecto muestra su error. A partir de entonces, se comprueba cada campo que se modifica y pierde el foco. El error desaparece en cuanto se corrige el valor. Si hay dos errores o más, el foco pasa al resumen sobre el formulario («Corrige 2 campos»), con un enlace a cada campo. Si solo hay uno, se enfoca el campo directamente. Tras el primer cambio, aparece «Hay cambios sin guardar» debajo de los botones. «Cancelar» restaura los valores guardados y emite `sf-form-cancel`.

### Cambios inmediatos

`apply="instant"` aplica cada cambio de inmediato. No hay botones de envío. Úsalo en paneles de ajustes o para editar los parámetros de un bloque. Cada cambio de campo emite `sf-form-change` con `{key, value}`. Los valores de sí o no se presentan como interruptores por defecto.

:::example {id="smart-components/form/instant" label="Parámetros del bloque" log="sf-form-change" log_console=true log_open=false}
:::

### Condiciones de los campos

`when` en la descripción del campo indica cuando el campo está mostrado (`visible`), obligatorio (`required`) y accesible (`enabled`). La condición lee los valores de los demás campos tal como aparecen en la pantalla actual:

| Condición | Cuando es verdadero |
| :--- | :--- |
| `{"field": "k", "op": "eq", "value": v}` | El valor del campo `k` es `v`; `ne` — no es igual. |
| `{"field": "k", "op": "in", "value": [v1, v2]}` | El valor coincide con uno de los enumerados. `not_in` exige que no coincida con ninguno. |
| `{"field": "k", "op": "empty"}` | Campo vacío; `not_empty` — lleno |
| `{"field": "k", "op": "gt", "value": 1000}` | Número o fecha posterior. `gte`, `lt` y `lte` significan, respectivamente, mayor o igual, menor y menor o igual. |
| `{"all": […]}`, `{"any": […]}`, `{"not": {…}}` | Todas las condiciones, aunque una, son incorrectas. |

El campo oculto no se verifica ni se envía, pero el formulario recuerda su valor: si el campo vuelve a mostrarse, su valor se restablecerá. El campo no accesible se muestra como `readonly`.

:::example {id="smart-components/form/conditions" label="Dirección solo para el repartidor" preview=sandbox log="sf-form-submit sf-form-invalid" log_console=true log_open=false}
:::

### Valores del script

- `value` — valores por claves. Definido desde el script — estado guardado: el formulario lo muestra, olvida errores y no se considera modificado. Leído — aquello que actualmente está en los campos.
- `valid` indica que todos los campos son válidos y `dirty` que hay cambios pendientes de guardar. Ambas propiedades son de solo lectura.
- `checkValidity()` verifica los campos y muestra errores sin enviar; `reset()` devuelve los valores guardados sin eventos.
- `fieldHost` — propiedad para el registro que mismo recorre la selección de registros y carga archivos (la tarjeta de registro la transmite a la forma durante la edición del grupo).

### Aspecto visual

Variables abiertas: `--sf-form-field-gap`, `--sf-form-group-gap`, `--sf-form-label-color`, `--sf-form-summary-background-color` y `--sf-form-footer-background-color`. `footer="sticky"` coloca los botones en una banda que se adhiere al borde inferior del área desplazable mientras la forma sea más larga que ésta: página larga de configuración.

## Accesibilidad

- Forma — referencia «forma» con nombre según `label`; idealmente, un encabezado bajo el cual se encuentra.
- La etiqueta identifica el campo; la sugerencia y el error están relacionados con el campo y se leen conjuntamente con él; los grupos son conjuntos de campos con encabezado.
- `Tab` Se recorren los campos en orden, luego «Guardar» y «Cancelar» (en vista de lectura — «Modificar»).
- Después de enviar con un error, el foco se queda en el campo; con dos o más errores — en el resumen (`role="alert"`); el enlace al resumen traslada el foco a su campo.
- «Editar» lleva el foco al primer campo. Al volver a la vista de lectura, el foco regresa a «Editar».

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `apply` | cadena | `submit` | `submit`, `instant`, `answer` | `submit`: se guarda mediante «Guardar» y «Cancelar» debajo de los campos. Un valor obligatorio de sí o no se muestra como casilla. Tras una modificación, aparece «Hay cambios sin guardar». `instant`: cada cambio se aplica de inmediato y emite su propio evento. No hay botones y se utiliza un interruptor para el valor obligatorio de sí o no, por ejemplo en un panel de ajustes o en los parámetros de un bloque. `answer`: formulario de una sola respuesta para mensajes o feeds. Ofrece «Enviar» y «Cancelar». Al enviar, pasa al estado `pending` y muestra «Enviando…». La aplicación establece el resultado. `accepted` presenta los valores como texto con la marca «Enviado» sin botón «Editar» ni posibilidad de reabrirlos. Se ignora `mode`. |
| `size` | cadena | `1` | `1`, `1/2` | Nivel de los campos y botones en la escala de tamaños: `1` o `1/2` — para el formulario en el mensaje. Etiqueta, sugerencia e error se sitúan en el nivel de texto `1/2` en ambos casos. |
| `state` | cadena | `open` | `open`, `pending`, `accepted`, `declined`, `expired` | Solo en `apply="answer"`: donde está la respuesta, en forma de marcado de la superficie de confirmación (`sf-confirm`). `open` — campos, «Enviar» y «Cancelar». `pending` — respuesta en tránsito, se establece al hacer clic: los campos están bloqueados, el botón pulsado espera, «Enviando…» («Cancelando…»). `accepted` — valores enviados mostrados como texto junto con «Enviado». `declined` — no se dibuja nada: el rechazo no emite mensaje. `expired` — solo «El tiempo de respuesta ha expirado». El estado lo establece la aplicación; `open` nuevamente — si la respuesta no ha llegado (con `setErrors` para los campos que deben corregirse). |
| `labels` | cadena | `top` | `top`, `start` | `top` (por defecto) coloca la etiqueta encima del campo. `start` coloca las etiquetas del grupo en una columna junto a los campos. La columna toma la anchura de la etiqueta más larga hasta un máximo del 40 % de la fila y todos los campos quedan alineados. Es útil en una página de ajustes, una ficha administrativa o un grupo de registro editable. Como `layout="auto"` en `sf-list-description`, las etiquetas se sitúan al lado si el formulario supera 20rem y encima en formularios más estrechos o en teléfonos por debajo de `md`. |
| `footer` | cadena | `static` | `static`, `sticky` | `static` coloca los botones bajo el último campo con el principal al principio. `sticky` los sitúa en una barra que permanece en el borde inferior del área de desplazamiento mientras el formulario sea más alto que ella. Úsalo en una página de ajustes. |
| `label` | cadena | vacío | — | Nombre accesible del formulario (`aria-label` del formulario): el lector de pantalla lo utiliza como referencia para nombrar «formulario»; lo mejor es un encabezado bajo el cual se encuentra el formulario. |
| `guard` | sí/no | ninguno | — | Protección contra salir: mientras la forma tiene cambios no guardados, el cierre o la recarga de la pestaña plantea una pregunta al navegador; al hacer clic en un enlace que lleva fuera de la página (a otra página o a una ruta que la página dibuja en el lugar — dirección de la página que no identifica un elemento), se suspende: se retarda el evento cancelable `leave`, y la forma pregunta «¿Salir sin guardar?» en un cuadro de diálogo con respuestas «No guardar» (roja, primera; los campos se restablecen y el enlace se vuelve a hacer clic) y «Continuar editando» (silenciosa, con foco; la página y el menú permanecen). Un enlace dentro de la forma, un enlace a otra pestaña o a descarga, o un clic con una tecla modificador, se realiza sin pregunta. |
| `readonly` | sí/no | ninguno | — | La forma que la persona puede leer, pero no modificar: los valores como texto, tal como los muestra el modo `view`, sin «Modificar» ni «Guardar»; en lugar de los botones aparece una línea con la razón (`readonly-reason`). No se lee en `apply="answer"`. |
| `readonly-reason` | cadena | vacío | — | `readonly`: por qué no se puede modificar el formulario — se indica en los botones («El administrador del sitio puede modificar las configuraciones del sitio»); por defecto «Solo lectura». |
| `mode` | cadena | `edit` | `edit`, `view` | `edit` — campos. `view` — valores en texto (apariencia del módulo de campos para visualización, como en la ficha de registro) y «Modificar» debajo de ellos; «Modificar» abre la edición, «Guardar» y «Cancelar» devuelven la vista. |
| `busy` | sí/no | ninguno | — | Mientras se guardan los datos, «Guardar» muestra un indicador de carga en su propio color. «Cancelar» espera, los campos pasan a solo lectura y nuevos clics o Intro no vuelven a enviar. El formulario recibe `aria-busy`. Si la aplicación cancela `submit` para guardar por su cuenta, debe activar este estado. Puede quitarlo mediante `saved`, `set-errors`, un valor nuevo o `busy` con false. |
| `saved-at` | cadena | vacío | — | Cuando los valores se guardan por última vez — fecha y hora en formato ISO: la etiqueta de estado bajo los botones indica «Guardado a las 14:35» según las horas del usuario hasta el próximo cambio, que la limpia y muestra «Hay cambios no guardados». Se registra como no revesable `submit` y mediante la acción `saved`; la aplicación puede establecerlo desde el código. |
| `fields` | lista | `[]` | — | Campos en orden: descripción del campo de SIMAI Framework, igual que el `sf-view-properties` — tipo de registro de propiedades, su plantilla y parámetros (`propertyType`, `template`, `templateParams`, `required`, `readonly`, `placeholder`, `options`, `min`, `max`, `step`, `unit`, `decimals`, `currency`, `currencies`, `currencyDisplay`, `holder` — para el campo de INN: `any`, `organization` (10 dígitos) o `person` (12), `defaultCountry` — para el teléfono: código de país según ISO 3166 alpha-2, desde el cual comienza el campo vacío, de lo contrario el código de país de la página … como lo especifica `SF.fieldRenderers.registry`) y claves de formulario `key`, `label`, `hint`, `help`, `width` y `group`. `width`: `short` (pasos de anchura del campo en 20 caracteres, 160 px para texto de 16), `medium` (28 caracteres, 224 px) o `full`; sin él, el campo se une al vecino con anchura de 44rem. Los campos del tipo que el módulo de campos no dibuja no se muestran. |
| `groups` | lista | `[]` | — | Grupos que nombran claves `group` de los campos, en orden: `{key, label}`. De cada grupo, dos grupos — conjunto de campos con etiqueta-de-título, entre grupos 24 y una línea. El campo sin grupo o con grupo no en la lista se coloca en su grupo después de los mencionados. |
| `field-host` | objeto | `null` | — | La mitad de la interfaz del propietario de campos, que mantiene el registro; solo la propiedad. `getFieldOptionsPage`, `getFieldOptionSearch`, `setFieldOptionSearch` y `loadFieldOptions` recorren y buscan el registro, la conexión o el colaborador (modelo `reference_picker`); `getFieldUploads`, `startFieldUpload` y `retryFieldUpload` transmiten el archivo (modelo `upload`: el formulario dibuja el campo de carga, y este mismo informa su error); `getFieldText` y `formatFieldValue` son palabras y formato del propietario; `renderField(field, value, host, {editing, size})` dibuja el tipo que dibuja un conjunto de componentes (`items`, `complex`, `ru.requisites`). Cada uno se invoca con argumentos del módulo de campos y con el último argumento — el propietario del formulario para dicho campo; su `setFieldValue` escribe en el valor del formulario (por ejemplo, el archivo guardado). Los valores, su validación y envío permanecen en el formulario. Sin esta propiedad, el selector recorre sus propios `options` campos, y el campo de archivo mantiene los archivos seleccionados en el valor (`{name, size, mime, file}`: el propio `File` aplicación los envía junto con los valores). |
| `origin` | objeto | `{}` | — | Los valores de los campos provienen de palabras que indican el origen de cada campo: `own` (etiqueta propia del valor, «Propia para simai.ru»; por defecto «Valor propio»), `above` (nivel superior antes de su valor, «Para todos los sitios»; por defecto «común»), `inherited` (fila silenciosa del valor heredado, «Como en todos los sitios»; por defecto no presente — se marcan solo el propio y el valor cerrado) y `locked` (razón por la que el campo está cerrado en un nivel superior; «Cerrado en un nivel superior»). Las palabras propias del origen del campo tienen mayor prioridad. |
| `value` | objeto | `{}` | — | Valores según las claves de los campos: `{text: "Más información", tone: "accent"}`. Establecido desde el código — estado guardado: el formulario lo muestra, olvida errores y no se considera modificado. Leído — aquello que actualmente está en los campos y que se perderá al guardar: el campo oculto por condición (`when.visible`), no está incluido en él, pero el formulario recuerda su valor, y este se devolverá cuando el campo vuelva a mostrarse. Los valores que la persona no ha establecido no existen. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `checkValidity()` | objeto | Verifica cada campo visible y muestra todos los errores, como «Guardar», pero sin enviar: `applied`, si todo es correcto, de lo contrario, rechazo `{reason: invalid}`. El foco no se traduce. |
| `reset()` | objeto | Cada campo vuelve a su estado guardado, sin eventos; errores y resumen desaparecen. |
| `refreshFields()` | objeto | Los valores de los propietarios de los campos han cambiado: página de opciones, proceso de carga, archivo guardado — y los campos se dibujan de nuevo con lo que responde ahora. Cuando la llamada del propietario responde con una promesa, la forma se vuelve a dibujar automáticamente en cuanto se complete. |
| `setErrors(args: object)` | objeto | Respuesta de la aplicación al envío. Con `{clave: mensaje}`, cada campo indicado muestra el mensaje como error hasta que el usuario lo modifica. A partir de dos errores se enfoca el resumen igual que al pulsar «Guardar». Un objeto vacío elimina los errores. El formulario en modo de lectura activa la edición. Se devuelve `{reason: missing}` si ninguna clave corresponde a un campo visible. |
| `saved(args?: object)` | objeto | Respuesta de la aplicación al guardar, que asumió (anulada según `submit`): los valores en los campos se convierten en guardados — `dirty` falso, `busy` falso, `saved-at` el tiempo especificado en formato ISO o en este momento, en la línea de estado «Guardado en HH:MM»; la forma abierta desde la vista vuelve a la vista. Rechazo `{reason: mode}` a la vista, en caso de `apply="instant"` y `apply="answer"`. |
| `confirmLeave()` | objeto | El propio cambio de la aplicación pregunta antes de salir: se aplica inmediatamente si en el formulario no hay cambios no guardados; en caso contrario, después de la pregunta «Salir sin guardar?» — se aplica la respuesta «No guardar» (los campos se restablecen a los guardados), rechazo `{reason: stayed}` — mediante la respuesta «Continuar editando». |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-form-input` | `{ key: string, value: any }` | La persona cambió el valor del campo: su clave y el nuevo valor (`undefined`, si el campo se deshace del texto no escrito). Llega como `sf-form-input`, no como `input`: los eventos propios del campo `input` pasan a través de la forma sin cambios. |
| `sf-form-change` | `{ key: string, value: any }` | Solo con `apply="instant"`. Se ha aplicado el valor de un campo y se emite un evento por confirmación. Para texto, el control debe confirmar su valor mediante `change`. Una opción, una casilla o un archivo se aplican de inmediato. Solo se comunica un valor distinto del último aplicado. El evento es `sf-form-change` en lugar de `change` porque los `change` nativos de los campos se propagan por el formulario sin modificaciones. |
| `sf-form-submit` | `{ value: object, inherited: array }` | `apply="submit"`: «Guardar» (o Enter en un campo único) detecta que todos los campos son válidos; `value` — los valores de todos los campos mostrados según sus claves (el campo oculto por condición no se envía). Si el evento no está cancelado, su valor se considera guardado (`dirty` falso), y la forma abierta desde la vista vuelve a la vista; si está cancelado, la forma permanece tal como está (la aplicación responderá más adelante mediante `set-errors` o un nuevo `value`). Si no está cancelado, el estado de la línea indica «Guardado a HH:MM» (`saved-at`); la aplicación que cancela el evento para guardar el propio valor establece `busy` y responde mediante la acción `saved`. |
| `sf-form-answer` | `{ accepted: boolean, value?: object }` | `apply="answer"`: «Enviar» detecta todos los campos como válidos (`accepted` verdadero, con valor) o se ha pulsado «Cancelar» (`accepted` falso). Cambia al estado `pending`; el estado inicial activa el manejador de la aplicación o más adelante: `accepted`, `declined` o nuevamente `open`. El evento cancelado — la respuesta no fue recibida: el formulario se vuelve a abrir, y se puede responder otra vez. |
| `sf-form-invalid` | `{ fields: array }` | Envío o `checkValidity()` encontró campos incorrectos: sus claves en orden. A cada campo le corresponde su error; cuando hay dos errores en el formulario, se muestra un resumen con enlace a cada campo y adquiere el foco. El error de la aplicación (`setErrors`) para un campo oculto condicional se denomina en el resumen como etiqueta del campo, sin enlace, y no retrasa el envío siguiente. |
| `sf-form-cancel` | `{ value: object }` | Anulación: los campos regresan al estado guardado (`value`), los errores desaparecen; la forma, abierta desde la vista, vuelve a la vista. |
| `sf-form-reset-field` | `{ key: string, value: any }` | «Restaurar valor heredado», bajo un campo modificado, incluye la clave del campo y el valor del nivel superior. Si nadie cancela el evento, se utiliza el valor heredado como cambio del usuario: `dirty` antes de guardar o aplicación inmediata mediante `change` en un formulario con `apply="instant"`. El foco vuelve al campo. Si se cancela, el campo conserva su valor. |
| `sf-form-leave` | `{ href: string }` | `guard`: al hacer clic en un enlace que lleva fuera de la página mientras hay cambios no guardados en el formulario; `href` — hacia dónde lleva. El clic se retrasa antes de que otro lo detecte. Si no se cancela, el formulario pregunta «Salir sin guardar?» y tras «No guardar», vuelve a hacer clic en el enlace; si se cancela, la pregunta la asume la aplicación (su propia pregunta o acción `reset` y su propio redirigir). |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-form>`, contrato `smart.form` versión `1.17.0` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Rol `form`; recomendable incluir etiqueta o `aria-label`; desde teclado: Tab navega por los campos en orden, luego «Guardar» y «Cancelar» (en vista de revisión — «Modificar»); Enter en un campo de una sola línea envía el formulario; después de la entrega con dos errores o más, el foco se dirige a la resumen; Tab llega hasta sus enlaces, Enter en un enlace traslada el foco al campo. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/form` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-form` |

## Véase también

- [Ajustes](/es/smart/navigation/settings/): filas de un menú de preferencias.
- [Campos del formulario](/es/guide/components/form-fields/) — formulario compuesto manualmente por campos.
- [Campo de texto](/es/smart/forms/inputs/) — campo que dibuja la forma para una línea.
- [Confirmación](/es/smart/actions/confirm/): responder a una pregunta en el mismo lugar, sin campos.
