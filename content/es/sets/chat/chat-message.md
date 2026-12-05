---
title: "Mensaje de chat"
description: "Un mensaje puede ser una respuesta del asistente con formato, fuentes y valoración, una pregunta con archivos o un mensaje entre personas."
---

# Mensaje de chat

:badge[sf-chat-message]{variant=outline scheme=on-surface size=1/2} :badge[1.8.2]{variant=outline scheme=on-surface size=1/2}

El componente muestra un solo mensaje. Puede ser la respuesta del asistente con formato, fuentes, una marca de verificación y una valoración, o una pregunta de la persona con archivos adjuntos. La plantilla `person` permite mostrar mensajes entre personas. El componente comunica las acciones del usuario a la aplicación, que decide cómo gestionarlas y se encarga del envío. Úsalo en una lista de mensajes que construyas a medida.

**Componente del conjunto `chat`.** Se distribuye con [SIMAI Chat](/es/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`) bajo la licencia [Pro](/es/sets/licence/). El conjunto tiene su propio ciclo de versiones. El ejemplo y la referencia corresponden a la versión del conjunto que carga este sitio. La insignia muestra la versión del componente. Consulta las versiones de todos sus componentes en [Chat](/es/sets/chat/#versión-del-conjunto).

## Ejemplo

:::example {id="smart-components/chat-message/overview" label="Respuesta con formato, fuentes y valoración"}
:::

## Marcado

En el marcado — un etiqueta `<sf-chat-message>`; el mensaje `display` y `features` transmite al host sus propiedades o como un isla de configuración JSON.

- `message` — el propio mensaje; sin él, el elemento está vacío. Una nueva instalación, incluso de un objeto idéntico, vuelve a cargar el mensaje.
- `display` — lo que sabe el host pero el servidor no: espera, ocupado, evaluación, repetición, fuentes abiertas, borradores; para el modelo `person`: si este mensaje es suyo, si es el primero y el último en el grupo, edición y pregunta sobre eliminación.
- `features` — lo que ofrece la superficie: evaluación, sugerencias de cambios, memoria, aclaración de la tarea.
- El marcado de la respuesta del servidor se limpia nuevamente en el navegador: párrafos, listas, citas, código, tablas, encabezados de tres tamaños y enlaces solo `http`, `https`, `mailto` y los raíces.

## Variantes

### Conversación entre personas

El modelo `person` dibuja el mensaje de conversación entre personas: autor, agrupación con vecinos, propio a la derecha, tiempo, etiqueta «modificado», archivos, edición y eliminación.

:::example {id="smart-components/chat-message/person" label="Un mensaje recibido y otro propio"}
:::

## Estados

### Respuesta en curso

Mientras se prepara la respuesta, el mensaje muestra una línea de etapa: «Buscando en la base de conocimientos», «Escribiendo la respuesta». Cuando hay una pausa o retraso en la espera y no hay conexión, aparece «Actualizar» a lado.

:::example {id="smart-components/chat-message/waiting" label="Indicador de la etapa actual"}
:::

### Cuando no hay respuesta

Error, conversación cerrada, error y límite de peticiones se muestran en términos del host. «Reintentar» solo está disponible para la última respuesta fallida, hasta que no se haya reintentado: la ventana del chat marca esta respuesta con la clase `sf-chat-message--last`, y a este mensaje aparte le asigna la página la clase. Si el servidor envía el límite de actualización, este aparece en la segunda línea, en `limit_resets_at`.

:::example {id="smart-components/chat-message/failed" label="Error y límite de solicitudes"}
:::

## Uso

### Un mensaje independiente en la página

```html
<sf-chat-message></sf-chat-message>
<script type="module">
  const message = document.querySelector('sf-chat-message');
  message.message = {id: 'msg_03', role: 'assistant', status: 'completed',
                     text: 'Licencia anual — 28 días calendarios.'};
  message.addEventListener('sf-chat-message-rate', (event) => rate(event.detail.id, event.detail.value));
</script>
```

### Mensajes en el historial

La ventana del chat coloca el mensaje en [Línea](/es/smart/content/list-feed/) a través de su `renderMessage`; la propia línea no sabe nada sobre el chat. A la página que necesita un solo mensaje, por ejemplo, para una vista previa, se le coloca el elemento directamente.

```js
log.renderMessage = (message, {view}) => {
  const node = document.createElement('sf-chat-message');
  node.features = features;
  node.display = view ?? {};
  node.message = message;
  return node;
};
```

### Fuentes y valoración

Las notas `[n]` en el texto se convierten en botones donde haya una fuente, y no dentro del código; «Fuentes · N» en la barra de acciones abre la lista, mientras que la nota abre la lista en su fuente específica. Un pasaje más largo de 160 caracteres se dobla a dos líneas. La evaluación «Útil» y «No útil» pregunta «¿Qué no funciona en la respuesta?» —la causa y el comentario— y se envía mediante los eventos `rate`, `cancel` y `drafted`.

### Mensajes entre personas

Todo se incluye mediante campos y `display`, que proporciona el host; sin ellos, el mensaje permanece igual.

| Campo o configuración | Propósito |
| :--- | :--- |
| `message.reactions` | `[{emoji, count, mine}]`, ambos los modelos: pastillas con el mensaje, clic — evento `react {id, emoji, on}`. El mensaje no modifica el contador por sí mismo. |
| `message.reply_to` | `{id, author: {name}, text, is_deleted?}`, ambos los modelos: cita en la parte superior, presionar — `open {id, kind: quote, target}`. |
| `message.speaker` | `{kind: assistant\|agent\|bot, name}`, plantilla `default`: quién habla. |
| `message.asked_by` | `{name}`: «a solicitud de …», nombre tal como está dado (el host proporciona la terminación: «de Anna»). |
| `display.document` | Documento sin burbuja en toda la columna, el copiado y la evaluación son visibles siempre. `display.showAuthor: false` — sin signo y sin nombre (uno a uno). |
| `display.canReact`, `canReply` | botones «Reacción» y «Responder»; con `person` «Modificar» y «Eliminar» entonces se van a «⋯». Sin los dos, las dos anteriores. |
| `display.reacting` | Emojis en camino: la píldora espera, no hay segundo toque. |
| `display.picker` | Abre la selección de seis; apertura y cierre — `toggle {kind: react, open, quiet?}`. |
| `display.replyLoaded: false`, `replyDeleted` | En el original no aparece en la lista: sugerencia, nada se mueve; ha sido eliminado: «El mensaje ha sido eliminado». |
| `display.canStop` | «Detener respuesta» mientras se espera el documento, evento `stop {id}`. |
| `display.fold_open` | El texto largo se despliega; `toggle {kind: fold, open}`. |

El texto largo del documento se dobla si contiene aproximadamente 14 líneas (y dos más de reserva), contando por la altura de la línea en la columna; las tablas no se cuentan y permanecen visibles, el enunciado está fuera del texto. El avatares de una persona — `sf-avatar` (`inert`, no un punto de tabulación en la barra; la imagen no se cargó — las iniciales en color desvanecido según el nombre); el signo que no representa a una persona — marcado `avatars` desde `sf-icon`: no hay configuraciones de icono para `sf-avatar`. La palabra junto al nombre — `sf-badge`. La vista sin tiempo de ejecución (widget, piloto) dibuja las letras anteriores y el icono, no posee `ctx.avatar`.

### Apariencia

Las variables abiertas se leen pero no se definen el componente: `--sf-chat-message-width` (ancho de la columna de lectura), `--sf-chat-message-text-color`, `--sf-chat-message-muted-color`, `--sf-chat-message-bubble-color` y `--sf-chat-message-border-color`.

## Accesibilidad

- Mensaje — `article` con su nombre: «Asistente», «Usted», y con el modelo `person` — autor. El que espera respuesta lleva `aria-busy="true"`.
- Los botones de copia, evaluación, fuentes y citas están marcados; el resultado de la copia y evaluación se informa en una región activa amable, mientras que el error y la pérdida de conexión se indican `role="alert"`.
- En la pregunta «¿Qué está mal?», Enter la envía, Escape la borra; en el editor de plantilla `person` Enter la guarda, Shift+Enter realiza un salto de línea, Escape la cancela, y la pregunta de eliminación coloca el foco en «Cancelar».

## Referencia de la API

Esta referencia se genera a partir del manifiesto del componente del paquete `chat` en la versión `chat-1b76c55e12c8`, que usa SIMAI Framework `ui-22467e65a6a9`. Se actualiza con cada versión. Para corregir una descripción, modifica el manifiesto.

Cada atributo tiene una propiedad equivalente en camelCase. Por ejemplo, `search-placeholder` corresponde a `searchPlaceholder`. La propiedad de `template` se llama `templateName`.

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-chat-message>` |
| Finalidad | Un mensaje de chat: respuesta del asistente con marcado, fuentes, etiqueta de verificación, notas, propuesta de cambio, evaluación y aclaración de la tarea — o su espera; pregunta del usuario con archivos; según el modelo `person` — mensaje de conversación entre personas. El mensaje indica lo que hizo el usuario; lo que significa, lo resuelve la aplicación. |
| Contrato | `smart.chat-message`, versión `1.8.2` |
| Distribución | conjunto `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [Ciclo de vida](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | experimental: la API puede cambiar entre versiones |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | `host-required` |

### Atributos

- `template` — `string`, por defecto `default`. `default` — respuesta del asistente o pregunta del usuario (API.md Message); `person` — mensaje de conversación entre personas.
- `root-class` — `string`, por defecto vacío. Clases CSS propias para el elemento dibujado.
- `root-style` — `string`, por defecto vacío. Estilos propios para el elemento dibujado, por ejemplo `max-width: 20rem`.
- `message` — `object`. Mensaje: propiedad o isla de JSON; el texto se muestra como texto, HTML se limpia. Entre personas (1.4.0): reacciones, reply_to; para el autor del documento — asked_by.
- `display` — `object`, por defecto `{}`. Lo que sabe la aplicación pero no el servidor (versión 0.3): wait, busy, feedback, retried, note, code, sources_open, steps_open, brief, brief_draft; para person: own, first, last, showName, editing, askDelete, conflict (1.2.0); divider (1.2.0); day, editLimit (1.3.0). Entre personas (1.4.0): canReact, canReply, reacting, picker, replyLoaded, replyDeleted; document, showAuthor, canStop, askDelete, fold_open.
- `features` — `object`, por defecto `{"feedback":true,"proposals":true,"memory":true,"brief":false}`. ¿Qué ofrece la superficie: evaluación, sugerencias de cambios, notas de memoria, aclaración de la tarea.

### Métodos

- `focus(options?: object)` — devuelve `null`. Enfoca al elemento base.
- `focusField(blockId: string, key?: string)` — devuelve `boolean`. Muestra el campo de la tarjeta y traslada el foco a él (`x-blocks`, 1.7.0): lo que falta en el documento se le llama por el `id` bloque de la tarjeta y la clave del campo. Responde si hay una tarjeta en este mensaje.
- `settleBlock(blockId: string, result: object)` — devuelve `null`. Respuesta dla aplicación al envío de la tarjeta (`x-blocks`, 1.6.0): aplicado `{block}`, conflicto o rechazado con errores por campos, causa cerrada (la tarjeta pierde los botones) o mensaje dla aplicación. Abre una ventana; la tarjeta muestra la respuesta.

### Eventos

Todos los eventos llegan al elemento mismo y luego se propagan. El verbo en el nombre del evento lo explica el diccionario general: [Nombres y palabras comunes](/es/guide/smart-components/names/). Los eventos básicos del componente se enumeran en el capítulo [Modelo de componente → Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

- `sf-chat-message-retry` — `detail`: `{ id?: any, key?: string, kind?: string }`. «Repetir»: respuesta fallida `{id}`; mensaje no enviado del usuario `{key}` (su código del cliente); archivo fallido del usuario `{id, key, kind: file}`.
- `sf-chat-message-check` — `detail`: `{ id: any }`. Al pulsar «Actualizar» cuando una respuesta se retrasa o la espera se ha interrumpido, se pregunta a la aplicación si ya ha llegado. Corresponde al verbo `check` del chat.
- `sf-chat-message-rate` — `detail`: `{ id: any, value: string, reason?: string|null, note?: string }`. «Útil» o «No útil» `{id, value: up|down}`; «Enviar» en la tarjeta «¿Qué no funciona?» `{id, value: down, reason, note}`. Los botones muestran la evaluación inmediatamente; la aplicación la mantiene en `display.feedback`.
- `sf-chat-message-cancel` — `detail`: `{ id: any, kind: string }`. «No ahora» o Escape en la tarjeta «¿Qué no funciona?» `{id, kind: rate}`: un simple «no útil» permanece.
- `sf-chat-message-drafted` — `detail`: `{ id: any, reason: string|null, note: string }`. En la tarjeta «¿Qué no está bien?» cambió la selección o comentario `{id, reason, note}` (hecho; boceto, la aplicación mantiene y en `display.feedback.draft`).
- `sf-chat-message-toggle` — `detail`: `{ id: any, kind: string, open: boolean, quiet?: boolean }`. Se abrió o cerró la parte local: lista de fuentes {kind: sources} (la aplicación la almacena como display.sources_open), pasos de respuesta {kind: steps} (display.steps_open, 1.1.0); en el modelo person — editor {kind: edit} y pregunta de eliminación {kind: delete}, que la aplicación mantiene como display.editing y display.askDelete. Entre personas (1.4.0): selección de reacción {kind: react} y doblado de texto largo {kind: fold}.
- `sf-chat-message-open` — `detail`: `{ id: any, kind: "preview" | "quote" | "thread" | "document", source?: object, target?: any, document?: object }`. La fuente o el archivo de respuesta pide una vista previa: {id, kind: preview, source}. La aplicación que la muestra cancela el evento; de lo contrario, la anotación abre la lista de fuentes (archivo — pestaña nueva). Al hacer clic en la cita: {id, kind: quote, target}. Se solicita un debate sobre el mensaje: {id, kind: thread}. «Abrir» en el documento: {id, kind: document, document}.
- `sf-chat-message-copied` — `detail`: `{ id: any, done: boolean }`. La respuesta se copió junto con la lista de fuentes `{id, done}`; la línea de acciones lo indica de forma amable.
- `sf-chat-message-submit` — `detail`: `{ id: any, text: string, kind: string, block_id: any, action: string, revision: string, values: object }`. La respuesta a la aclaración del problema llega mediante mensaje (API.md v1.2): versión, en palabras propias de un humano, varias respuestas separadas por «; » con «—» para campos omitidos o «Sí» en la tarjeta. O bien, guardado o cancelación de la tarjeta (1.6.0, `x-blocks`): `{id, kind: block, block_id, action, revision, values}`, en `values` — solo los campos modificados, el valor del campo numérico como cadena; la ventana responde a través de `settleBlock`.
- `sf-chat-message-save` — `detail`: `{ id: any, values: object }`. Plantilla `person`: mensaje modificado `{id, values: {body}}` (puerto `message.edit`). Texto no modificado o vacío da como resultado `toggle {kind: edit, open: false}`.
- `sf-chat-message-delete` — `detail`: `{ ids: array }`. Plantilla `person`: «Eliminar» confirmado `{ids: [id]}` (puerto `message.delete`).
- `sf-chat-message-react` — `detail`: `{ id: any, emoji: string, on: boolean }`. Etiqueta de reacción o selección de reacción: {id, emoji, on}. El contador controla la aplicación; display.reacting indica que la reacción está en curso.
- `sf-chat-message-reply` — `detail`: `{ id: any }`. «Responder»: {id}. La aplicación determina para qué campo corresponde la respuesta.
- `sf-chat-message-stop` — `detail`: `{ id: any }`. Parada en espera de documento, donde se permite display.canStop: {id}.

### Accesibilidad

- Rol: artículo (`article`).
- Nombre accesible: interno.
- Teclas: `Tab`, `Enter`, `Escape`, `Shift+Enter`.
- Foco: Mensaje — `article` con el nombre «Asistente» o «Usted» (en el modelo `person` — autor o «Usted»); el que espera una respuesta lleva `aria-busy`. Copiar, evaluar, fuentes y citas — botones normales con nombres; la cita abre la lista de fuentes en su fuente y cambia el foco a ella; el resultado de copiar y evaluar se informa en la zona amable de acciones; error y pérdida de conexión — `role=alert`. En la tarjeta «¿Qué no funciona?» Enter envía, Escape elimina; en la aclaración de la tarea, Enter en «Mi versión» responde; en el editor de plantilla `person` Enter guarda, Shift+Enter realiza un salto de línea, Escape cancela; la pregunta de eliminación coloca el foco en «Cancelar».

### Marcado mínimo

```html
<sf-chat-message></sf-chat-message> with element.message = {id: 'msg_03', role: 'assistant', status: 'completed', text: 'Licencia anual — 28 días calendarios.'}
```

### Código fuente

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-message`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-message/rule.js#name=cl-chat-message`

## Véase también

- [Cronología](/es/smart/content/list-feed/): lista en la que se inserta el mensaje.
- [Campo de chat](/es/sets/chat/chat-composer/) — campo de pregunta y archivos.
- [Confirmación de cambio](/es/smart/actions/confirm-change/) — tarjeta de propuesta dentro de la respuesta.
