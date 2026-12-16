---
title: "Carga de archivos"
description: "Permite seleccionar o arrastrar archivos y muestra la lista, el progreso y los errores de transferencia."
---

# Carga de archivos

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.6.5]{variant=outline scheme=on-surface size=1/2}

Este componente permite seleccionar archivos en el diálogo del sistema o soltarlos en la zona de carga. La lista muestra los archivos seleccionados, el progreso y el estado de cada transferencia. La aplicación se encarga de validar y enviar los archivos.

`<sf-file-upload>` genera a partir de sus atributos el marcado de [Carga de archivos con clases CSS](/es/components/forms/file-upload/).

## Ejemplo

:::example {id="smart-components/file-upload/overview" label="Resultado" preview=sandbox log="change sf-file-upload-attach sf-file-upload-attached sf-file-upload-detach sf-file-upload-rejected sf-file-upload-retry sf-file-upload-completed sf-file-upload-failed sf-file-upload-cancelled sf-file-upload-finished" log_console=true log_open=false}
:::

## Marcado

Asigna a la zona de carga un nombre accesible que indique la acción:

```html
<sf-file-upload aria-label="Seleccionar documentos"></sf-file-upload>
```

El texto del invitado no lo proporciona, por lo que `aria-label` siempre debe establecerse. Sin atributos textuales, el componente escribe el invitado en el idioma de la página.

## Variantes

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

`size` elige el nivel de la escala de tamaños: `1/2`, `1` o `2`. La zona y las filas de los archivos cambian juntas.

:::example {id="components/file-upload/smart-sizes" label="Tamaños 1/2, 1 y 2"}
:::

### Partes de la zona de carga

`link-text`, `text`, `supporting-text` · [Referencia](#atributos)

`link-text` define el texto del enlace en la zona («Selecciona un archivo»). `text` define las palabras que aparecen **después** del enlace en la misma línea («o arrástralo aquí»). `text` no sustituye a `link-text` ni representa toda la instrucción. Si escribes la frase completa en él, aparecerá junto al texto del enlace. `supporting-text` define la línea de información secundaria. Si se omite, el componente muestra `formats`. Si tampoco se indica `formats`, obtiene los formatos de `accept`. Cuando falta esa información, omite la línea de formatos. `icon` cambia el icono de la zona. Por defecto se utiliza `upload_file`, un icono neutro.

:::example {id="smart-components/file-upload/composition" label="Partes de la zona de carga"}
:::

### Uno o varios archivos

`accept`, `multiple` · [Referencia](#atributos)

El atributo `accept` filtra los tipos de archivo en el selector del sistema y al arrastrar archivos. El evento `sf-file-upload-rejected` informa de los archivos rechazados. Valida también el tamaño y el contenido en la aplicación y en el servidor. Con `multiple`, cada selección añade archivos a la lista y omite los duplicados. En modo de archivo único, un archivo aceptado sustituye al anterior.

:::example {id="components/file-upload/smart-selection" label="PDF y Word"}
:::

### Limitaciones

`max-files`, `max-size`, `max-total-size`, `required` · [Referencia](#atributos)

`max-files` limita el número de archivos, `max-size` el tamaño de cada archivo y `max-total-size` el tamaño total. Los tamaños se expresan en bytes. `0` indica que no hay límite. Si un archivo no cumple los requisitos, el componente lo descarta y muestra el motivo bajo el campo. `required` impide enviar el formulario sin archivos y muestra «Añade un archivo» o, con `multiple`, «Añade al menos un archivo». Incluye los límites en las instrucciones para que el usuario los conozca antes de seleccionar los archivos.

:::example {id="smart-components/file-upload/limits" label="Hasta tres archivos de 5 MB cada uno" log="sf-file-upload-rejected" log_open=false}
:::

### Apariencia

`root-class` agrega una zona de utilidades de SIMAI Framework — superficie, márgenes, radio — sin sus propios estilos.

:::example {id="components/file-upload/smart-customization" label="Apariencia"}
:::

## Estados

El estado de cada archivo en la lista establece la aplicación mediante el campo `state` del elemento a través de `setItems()`.

### Transferencia

`state: 'process'` muestra una barra de progreso; `progress` desde 0 hasta 100 se muestra tal como está definido.

:::example {id="smart-components/file-upload/state-process" label="Archivo en tránsito"}
:::

### Transferido

`state: 'done'` muestra la marca de disponibilidad.

:::example {id="smart-components/file-upload/state-done" label="Archivo transferido"}
:::

### Error

`state: 'error'` muestra la causa por línea en color de error — «No se cargó: …» según `errorMessage` — y un botón «Reintentar» con el nombre del archivo.

:::example {id="smart-components/file-upload/state-error" label="Archivo con error de transmisión"}
:::

### Deshabilitada

`disabled` · [Referencia](#atributos)

`disabled` desactiva la selección y el arrastre, elimina la zona del orden `Tab` y desactiva los botones en las filas; el listado se mantiene.

:::example {id="components/file-upload/smart-disabled" label="Zona deshabilitada"}
:::

## Comportamiento

### Transmisión y estado de los archivos

Cuando el usuario selecciona archivos, se emite `sf-file-upload-attach` con `event.detail.files` (un array de entradas de la lista) y `event.detail.source`, que vale `input` para el diálogo del sistema o `drop` para los archivos arrastrados. En cada entrada, `file` contiene el objeto `File` seleccionado, `name` y `fileSize` describen la fila, `progress` indica el progreso entre 0 y 100 y `state` contiene el estado (`process`, `done` o `error`). `getItems()` devuelve la lista actual. El evento nativo `change` solo se propaga al seleccionar en el diálogo del sistema. Utiliza `sf-file-upload-attach` para responder a ambos métodos de selección.

El flujo de transferencia muestra según `setItems()`: para un error, especifique `state: 'error'` y la causa en `errorMessage`. El cambio de archivo a `done` envía `sf-file-upload-completed`, a `error` — `sf-file-upload-failed`; cuando está en estado `done`, todos los archivos reciben `sf-file-upload-finished`. Los eventos se calculan según la diferencia con la lista anterior, por lo que envíe en `setItems()` nuevos objetos, no los antiguos modificados.

:::example {id="components/file-upload/smart-states" label="Tres archivos en tránsito"}
:::

### Elemento de lista

El elemento de lista es un objeto estándar. `getItems()` devuelve estos objetos, `setItems()` los recibe, y cada evento transmite el elemento a `event.detail.item` junto con su `index` y toda la lista `items`. A partir de la selección del usuario, el componente compila los elementos de esta forma y los almacena en cada objeto `File`.

| Clave | Valor |
| :--- | :--- |
| `id` | Identificador constante del elemento entre llamadas `setItems()`: a través de él, el cambio de estado se convierte en eventos `sf-file-upload-failed`, `sf-file-upload-completed` y `sf-file-upload-finished`. Para el archivo seleccionado, este es `<nombre>-<tamaño>-<lastModified>`. Sin `id`, el elemento se identifica por el archivo o por el nombre y la posición. |
| `name` (o `fileName`) | Nombre del archivo en la línea. Sin ninguno se muestra `File`. |
| `fileSize` (o `sizeText`) | Tamaño como texto completo («348 KB») para el elemento sin `File` y sin `size` en bytes. Bytes `File` o `size`, la línea los escribe ella misma, en el lenguaje y en unidades de página. |
| `progress` | De 0 a 100: la fracción se mantiene, el valor fuera de los bordes se ajusta a ellos. `null` — la fracción aún no es conocida, la banda avanza sin número. 100 no traslada el elemento a `done`. |
| `state` (o `status`) | `ready` — seleccionado, pero no enviado, sin barra; `process` — barra de progreso; `done` — marca de disponibilidad; `error` — razón e icono de repetición. La selección y el arrastre proporcionan archivos a `ready`, en `process` los transfiere la aplicación o `uploader`. |
| `errorMessage` (o `error`) | ¿Por qué el archivo en `error` no se eliminó: su propia línea con el color de error, «No se cargó: …». |
| `retryText` | La etiqueta del botón de repetición en la fila en clases; Smart-fila escribe «Repetir» con el nombre del archivo. |
| `icon` | Ícono de fila en clases. Smart-fila obtiene el icono del tipo de archivo de `sf-file-preview`. |
| `imageUrl` | Imagen de la fila para cualquier archivo: miniatura, cuadro de video, página PDF. La imagen seleccionada se muestra tanto con como sin ella. |
| `stored` | `true` — el archivo ya está guardado: su eliminación lo borra, el reciclaje «Eliminar» con el nombre del archivo lo pide primero. |
| `href` | Dirección del archivo transmitido (`done`): el nombre se convierte en enlace, la línea ofrece descargar. |
| `file` | El objeto mismo `File` para la transferencia al aplicativo. El componente no lo lee. |

Spécifiquez clairement `state` y `progress` dans chaque élément que vous transmettez en `setItems()`. La transmission, le progrès et la vérification sur serveur restent à l'application : ella modifica `progress` y `state` via `setItems()` pendant sa transmission.

### Borrado y repetición

Los botones en la fila de archivo eliminan el archivo de la lista y repiten la transmisión con error. El componente envía `sf-file-upload-detach` y `sf-file-upload-retry` con `detail.item`, `detail.index` y `detail.items`, y el repetir vuelve el archivo al estado `process` con progreso nulo. La solicitud misma cancela y repite la aplicación. `removeItem({index})` y `clear()` eliminan los archivos de la lista desde el código sin eventos.

### Suscripción hasta la registración del elemento

`onFileAdd()` y otros métodos `on…()` están disponibles cuando el cargador ha registrado el elemento. En `<sf-file-upload>`, que aún no ha sido registrado, la llamada falla con el error `… is not a function`. Dos métodos funcionan siempre:

```js
// 1. Evento: No requiere método y se muestra desde el elemento..
upload.addEventListener('sf-file-upload-attached', (event) => add(event.detail.item));

// 2. Esperar la registración y luego invocar los métodos.
await customElements.whenDefined('sf-file-upload');
upload.onFileAdd((event) => add(event.detail.item));
```

`sf-file-upload-attached` se produce con cada archivo agregado, y `sf-file-upload-attach` — una vez por todo el conjunto seleccionado. A los métodos les corresponden los eventos `sf-file-upload-attached`, `sf-file-upload-failed`, `sf-file-upload-completed`, `sf-file-upload-detach`, `sf-file-upload-retry` y `sf-file-upload-finished`.

### Envío de archivos

Un campo con `name` añade al `FormData` del formulario una entrada por archivo con ese nombre: un objeto `File` para un archivo local o un identificador para un archivo guardado. Los campos deshabilitados o sin nombre no aportan entradas. Para subir los archivos al seleccionarlos, proporciona una función `uploader`. El ejemplo espera una respuesta JSON con el campo `id`.

```js
const upload = document.querySelector('sf-file-upload');
await customElements.whenDefined('sf-file-upload');
upload.uploader = async (file, {signal}) => {
  const body = new FormData();
  body.append('file', file);
  const response = await fetch('/api/files', {method: 'POST', body, signal});
  if (!response.ok) throw new Error('El servidor rechazó el archivo');
  const {id} = await response.json();
  return {value: id};
};
```

### Importación en el navegador sin servidor

Los archivos se almacenan en IndexedDB, y el componente indica lo que ocurrió en cada caso: selección, validación, guardado y repetición tras error.

```js
const upload = document.querySelector('sf-file-upload');
const items = new Map(); // id → elemento

upload.addEventListener('sf-file-upload-attached', async (event) => {
  const item = {...event.detail.item};
  items.set(item.id, item);
  await store(item);
});

upload.addEventListener('sf-file-upload-retry', (event) => {
  const item = items.get(event.detail.item.id);
  if (item) store({...item, state: 'process', progress: 0});
});

async function store(item) {
  const next = {...item, state: 'process', progress: 10};
  items.set(item.id, next);
  upload.setItems([...items.values()]); // La banda se mueve
  try {
    if (item.file.size > 5 * 1024 * 1024) throw new Error('El archivo es más grande 5 MB');
    await put(item.id, item.file); // registro en IndexedDB
    items.set(item.id, {...next, state: 'done', progress: 100});
  } catch (error) {
    items.set(item.id, {...next, state: 'error', errorMessage: error.message});
  }
  upload.setItems([...items.values()]);
}
```

La causa del `errorMessage` se muestra en una línea bajo el nombre del archivo, y el botón de repetición indica el archivo: la persona lee por qué no funcionó y presiona «Repetir» para enviar el mismo archivo otra vez.

En el ejemplo, la caja de documentación no incluye IndexedDB, por lo que `put()` mantiene los archivos en la memoria; el resto es como en el código anterior. Actívelo «Almacenamiento lleno», elige un archivo, luego desactive el interruptor y haz clic en «Repetir».

:::example {id="smart-components/file-upload/browser-import" label="Importación sin servidor" preview=sandbox log="sf-file-upload-attached sf-file-upload-retry sf-file-upload-detach" log_open=true}
:::

## Accesibilidad

- La zona funciona como un botón con una única parada de `Tab`. `Enter` o `Space` abren el selector de archivos del sistema. Define `aria-label` con un nombre que identifique la acción, como «Seleccionar documentos». La instrucción visible no proporciona por sí sola el nombre accesible.
- Los botones de quitar y reintentar en cada fila son botones normales con sus propios nombres accesibles. Se desactivan cuando el componente está deshabilitado.
- El teclado ofrece la misma selección de archivos mediante el diálogo del sistema que la acción de arrastrar y soltar.
- Indique el final de la transferencia mediante texto, por ejemplo en la zona con `aria-live`; no se informa sobre el cambio de icono en la línea.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `name` | cadena | vacío | — | Nombre en el formulario, mediante el cual se envían los archivos: según la entrada en el archivo — File del archivo seleccionado, el id (valor) guardado enviado. |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Nivel de las escaleras de los campos, como en sf-input (`1/3`, `1/2`, `1`, `2`, `3`): los textos de la región — en tamaño de texto, sus márgenes y espacios — según la escalera de márgenes, la etiqueta, el signo de ayuda y la línea de archivos descartados — en el nivel inferior. La línea del archivo mantiene tres tamaños de la familia de archivos (`1/2` bajo `1/3`, `2` bajo `3`). |
| `label` | cadena | vacío | — | Etiqueta visible sobre la zona, color del texto una graduación inferior al texto de la zona, como en cualquier campo (C153 (1)); indica la zona si la página no ha proporcionado `aria-label`. A partir de `required`, la etiqueta obtiene «*» en su color. Vacío — no hay líneas en la etiqueta. |
| `help` | cadena | vacío | — | Explicación de «?» (sf-help-mark, tipo C133) después del texto de la etiqueta (C153 (8)): una línea por debajo del texto del área, como una etiqueta; la línea de la etiqueta mantiene su altura. El símbolo se nombra según el tema («Más detalles: `<etiqueta>`»). Vacío o sin etiqueta — no hay símbolo. |
| `icon` | cadena | `upload_file` | — | — |
| `link-text` | cadena | — | — | Vacio — texto en el lenguaje de la página (en inglés: «Haga clic para subir»). |
| `text` | cadena | — | — | — |
| `formats` | cadena | vacío | — | Fila de formatos en acción. Si no está especificada, se deriva de `accept`; vacía si no se ha especificado ni uno ni otro: el componente no indica formatos que no pueda conocer. |
| `supporting-text` | cadena | vacío | — | Fila auxiliar; por defecto se toma de formats. |
| `accept` | cadena | vacío | — | — |
| `multiple` | sí/no | ninguno | — | — |
| `max-size` | número | `0` | — | Tamaño máximo del archivo en bytes; 0 — sin límite. Un archivo más grande no se agrega, lo que se indica en la región (causa size). |
| `min-size` | número | `0` | — | Tamaño mínimo del archivo en bytes; 0 — sin límite (causa min-size). Un archivo vacío nunca se agrega (causa empty). |
| `max-files` | número | `0` | — | ¿Cuántos archivos puede contener la región para varios archivos; 0 — sin límite (causa count). La región para un solo archivo almacena uno y lo reemplaza. |
| `max-total-size` | número | `0` | — | Todos los archivos de la lista juntos en bytes; 0 — sin límite (causa total). |
| `disabled` | sí/no | ninguno | — | — |
| `required` | sí/no | ninguno | — | Sin archivo, la forma no se envía: valor faltante «Agregue un archivo» (en caso de múltiples — «Agregue al menos un archivo»), y el navegador muestra la zona. |
| `invalid` | sí/no | ninguno | — | Estado mostrado de error: borde discontinuo de la zona de arrastrar con el color de error. |
| `error-message` | cadena | vacío | — | El texto bajo el elemento mientras este está en estado de error, en color de error: qué está mal, como lo indican todos los campos del grupo (`sf-input`, `sf-input-choice`); describe el elemento de control original. Sin `invalid` no se dibuja nada. |
| `aria-label` | cadena | vacío | — | — |
| `items` | lista | `[]` | — | Archivos y su carga: la selección o arrastre coloca cada archivo en ready (seleccionado, no enviado); la aplicación o el cargador lo traslada a process con progreso del 0 al 100, luego a done o error. Cada entrada en proceso es un flujo. |
| `uploader` | objeto | `null` | — | Transmisión de archivo por la página, propiedad: función async- (archivo, {signal, onProgress, item}), que responde al valor guardado ({value, href} o id). Con ella, el componente envía cada archivo de la lista (listo o repetido) y mantiene la cadena: proceso con fracción de onProgress(done, total), done con el valor, error con mensaje y causa del error lanzado. «Eliminar» interrumpe la transmisión a través de signal. Sin ella, la aplicación maneja las cadenas a través de items y responde a retry. |
| `value` | lista | `[]` | — | Los archivos que recibe la forma, en la sección sf-input-image: {label, mime, size, file} para el archivo seleccionado enviado desde la forma, {value, label, mime, size, href} para los guardados. Si está especificado, los archivos guardados están disponibles como cadenas listas; el atributo toma una lista en formato JSON o direcciones separadas por comas. |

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
| `removeItem(args: object)` | objeto | Elimina del lista el elemento con este índice; si el índice está fuera de la lista, no realiza ninguna acción. Devuelve la etiqueta. |
| `clear()` | objeto | Limpia la lista. Devuelve la etiqueta. |
| `getItems()` | lista: objeto | Archivos de la lista en forma de objetos de elementos. |
| `setItems(items: array)` | objeto | Reemplaza la lista con estos elementos (nombre, tamañoArchivo, estado, progreso, mensajeError). Devuelve la etiqueta. |
| `setState(state: object)` | objeto | Aplica varios parámetros de entrada al mismo tiempo (size, icon, linkText, text, formats, supportingText, accept, multiple, disabled, items). Devuelve el etiquete. |
| `onFileAdd(handler: function, options?: object)` | objeto | Se asigna a sf-file-upload-attached; el manejador recibe el evento. Devuelve la etiqueta. |
| `onFileError(handler: function, options?: object)` | objeto | Se asigna a sf-file-upload-failed; el manejador recibe el evento. Devuelve la etiqueta. |
| `onFileComplete(handler: function, options?: object)` | objeto | Se asigna a sf-file-upload-completed; el manejador recibe el evento. Devuelve la etiqueta. |
| `onFileRemove(handler: function, options?: object)` | objeto | Se asigna a sf-file-upload-detach; el manejador recibe el evento. Devuelve la etiqueta. |
| `onFileRetry(handler: function, options?: object)` | objeto | Se asigna a sf-file-upload-retry; el manejador recibe el evento. Devuelve la etiqueta. |
| `onComplete(handler: function, options?: object)` | objeto | Se asigna a sf-file-upload-finished; el manejador recibe el evento. Devuelve la etiqueta. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `{ files: array, source: "input" \| "drop" }` | Se han seleccionado archivos — a través de la ventana de selección o arrastrando (entonces en `detail` hay `files` y `source: 'drop'`); la forma detecta ambos casos. |
| `sf-file-upload-attach` | `{ files: array, source: "input" \| "drop", multiple: boolean }` | Se han seleccionado los archivos para carga. |
| `sf-file-upload-attached` | `{ id: any, item: object, index: number, items: array, source: string, multiple: boolean }` | El archivo llegó a la lista. |
| `sf-file-upload-detach` | `{ id: any, item: object, index: number, items: array, action: "remove" \| "delete" }` | El archivo se eliminó de la lista. |
| `sf-file-upload-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | Los archivos que no fueron seleccionados ni arrastrados: cada uno tiene una causa y un mensaje: tipo no presente en accept (y durante la selección, y durante el arrastre), segundo archivo en una zona para un solo archivo, archivo ya existente en la lista. Los mismos mensajes se muestran debajo de la zona. Nombre anterior sf-file-upload:reject llega con el mismo detalle hasta 2026-12-01. |
| `sf-file-upload-retry` | `{ id: any, item: object, index: number, items: array }` | El archivo con error se envía de nuevo: la línea vuelve a estar en funcionamiento, progress es nulo (la barra avanza sin número), mientras la transferencia no indique la parte; el cargador envía el archivo nuevamente, la página sin cargador responde a este evento. Nombre anterior sf-file-upload:retry llega con los mismos detalles hasta 2026-12-01. |
| `sf-file-upload-begun` | `{ id: any, item: object }` | La entrada pasó a proceso — seleccionada, arrastrada o reenviada: comenzó su flujo de carga. |
| `sf-file-upload-chunk` | `{ id: any, done: number, total: number, item: object }` | La aplicación desplazó el progreso de la grabación mientras estaba en proceso: `{id, done, total}` con un total de 100. |
| `sf-file-upload-completed` | `{ id: any, item: object, index: number, items: array }` | Archivo cargado. |
| `sf-file-upload-failed` | `{ id: any, item: object, index: number, items: array, reason: string, message: string }` | El archivo no se cargó. |
| `sf-file-upload-cancelled` | `{ id: any, item: object }` | La entrada se fue, estando en proceso: fue eliminada por una persona o una aplicación; su flujo terminó sin completarse. |
| `sf-file-upload-finished` | `{ items: array }` | Todos los archivos han sido procesados. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-file-upload>`, contrato `smart.file-upload` versión `1.6.5` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como un botón; se recomienda una etiqueta o `aria-label`; desde teclado: `Tab`, `Enter`, `Barra espaciadora`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/file-upload` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-file-upload` |

## Véase también

- [Campo de imagen](/es/smart/forms/image-field/) — una imagen con miniatura.
- [Carga de archivos con clases CSS](/es/components/forms/file-upload/): la misma zona mediante marcado estático.
- Recetas: [Carga de archivos con progreso](/es/recipes/progress/file-upload-progress/)
