---
title: "Ventana de chat"
description: "Chat completo conectado al puerto del host: lista de conversaciones, conversación abierta, cuadro de entrada, selector de interlocutor y «Mis archivos»."
---

# Ventana de chat

:badge[sf-chat-window]{variant=outline scheme=on-surface size=1/2} :badge[1.15.0]{variant=outline scheme=on-surface size=1/2}

La ventana de chat reúne la lista de conversaciones, la conversación abierta, el cuadro de entrada, el selector de interlocutor y «Mis archivos». El cargador trae sus componentes de forma automática: [Lista de conversaciones](/es/sets/chat/chat-threads/), [Lista de mensajes](/es/smart/content/list-feed/), [Cuadro de entrada](/es/sets/chat/chat-composer/), [Selector de interlocutor](/es/sets/chat/chat-interlocutor/) y [Mensaje de chat](/es/sets/chat/chat-message/). Úsala si necesitas un chat completo.

La ventana recibe los datos de la aplicación y le envía las solicitudes mediante el puerto, sin hacer llamadas de red. La aplicación gestiona los permisos, los cobros, la persistencia y la entrega de mensajes. La ventana conserva el estado de la página: el borrador de cada conversación, las respuestas fallidas que ya se han vuelto a solicitar y el destino del foco.

**Componente del conjunto `chat`.** Se distribuye con [SIMAI Chat](/es/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`) bajo la licencia [Pro](/es/sets/licence/). El conjunto tiene su propio ciclo de versiones. El ejemplo y la referencia corresponden a la versión del conjunto que carga este sitio. La insignia muestra la versión del componente. Consulta las versiones de todos sus componentes en [Chat](/es/sets/chat/#versión-del-conjunto).

## Ejemplo

:::example {id="smart-components/chat-window/overview" label="Conversación, lista y cuadro de entrada" preview=sandbox}
:::

## Marcado

En el marcado — el etiquete con la lista de funciones: `<sf-chat-window capabilities="…">`. La página transmite el puerto y los datos (véase [Puerto y intenciones](#puerto-y-solicitudes-de-acción)).

- `capabilities` — partes del puerto que soporta el host (`assistant`, `people`, `files`, `edit`, `delete`, `feedback`, `proposals`, `conversation-create`, `conversation-manage`, `interlocutors`, `read`), y sus posibilidades de ventana, separadas por espacios. Lo que no está presente, no lo ofrece la ventana y responde «no hay posibilidad» a su solicitud.
- `landmark` y `heading-level` colocan la ventana en una página ajena: `section` y el nivel de encabezados `2`.
- Los datos del puerto también son configuraciones: `me`, `conversations`, `conversation`, `messages`, `history`, `feed-state`, `limits`, `interlocutors`, `notice`. Varios a la vez — acción `set-data {data}`.

## Variantes

### Ventana integrada

`embedded` incorpora una ventana en la página: la altura se toma del contenedor, la ventana tiene su propia barra de marco. En el ejemplo, la ventana está colocada debajo del encabezado de la página. `landmark="section"` convierte la ventana en un apartado de la página, y `heading-level="2"` coloca su encabezado más abajo que el encabezado de la página, para que el corrector de pantalla los lea en orden.

Sin `embedded`, la ventana ocupa toda la altura de la pantalla: así se coloca en una página separada. Los ejemplos en esta página están integrados porque el marco de ejemplo se ajusta su altura al contenido.

:::example {id="smart-components/chat-window/embedded" label="Chat dentro de la página" preview=sandbox}
:::

## Estados

### Sin conversación abierta

Mientras no esté abierto el diálogo, en el centro aparece un saludo y el campo de entrada espera la primera pregunta. Si el host no ha declarado a los interlocutores (`interlocutors`), saluda a nadie: se elimina el campo de entrada y aparece en su lugar la línea «Elige un diálogo desde la izquierda o comienza uno nuevo».

:::example {id="smart-components/chat-window/greeting" label="Saludo sin conversación abierta" preview=sandbox}
:::

## Uso

### Puerto y solicitudes de acción

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create"></sf-chat-window>
<script type="module">
  const chat = document.querySelector('sf-chat-window');
  chat.connectPort({
    port: 'simai.chat-port', version: '1.0.0', capabilities: ['conversation-manage'],
    raise: (intent, payload) => host.answer(intent, payload), // {answer, reason, data}
  });
  chat.setData({me, conversations, conversation: null, messages: [], history: {has_older: false}, feed_state: 'ready'});
</script>
```

El puerto se transmite como acción básica `connect-port {port}`. El puerto es un objeto `{port, version, capabilities, raise}`, donde `raise` responde a la intención `{answer, reason, text, data}`; `answer` es `applied`, `conflict`, `refused` o `unavailable`. Los datos del respuesta aplicada se aplican como datos.

Cada intención llega primero como un evento de ventana `sf-chat-window-<verbo>` con `detail` `{request-id, intent, kind, payload}`. El evento es cancelable: la página que lo cancela niega la intención, y el puerto no es consultado. El host sin puerto escucha estos eventos y responde con la acción `settle {request-id, result}`.

```js
chat.addEventListener('sf-chat-window-open', (event) => {
  if (event.detail.kind === 'conversation') history.pushState({}, '', `/chat/${event.detail.payload.conversation_id}`);
});
```

### Capacidades propias de la ventana

El conjunto de la ventana supera la funcionalidad del puerto y el host lo declara en `capabilities`: `x-archive-view` — archivo como lista separada, `x-conversations-paging` — página siguiente de la lista, `x-conversations-search` — búsqueda por encabezado, `x-conversation-pin` — «Fijar», `x-early-upload` — carga del archivo inmediatamente al seleccionarlo, `x-my-files` — «Mis archivos» en el lugar de la conversación, `x-brief` — aclaración de la tarea en la respuesta, `x-conversation-start` — «Nuevo diálogo» y «Nueva grupo», `x-members` — «Participantes» de un grupo abierto, `x-members-manage` — gestión de su composición, `x-reactions` — reacciones al mensaje, `x-reply` — respuesta al mensaje.

### Distribución y elementos de la página

SIMAI Framework divide las áreas: la ventana — el entorno de trabajo `.sf-workspace` del núcleo. Donde se coloca cada elemento, depende del ancho del contenedor, no del navegador. Si el ancho es mayor a 72rem, la lista, el hilo de conversación y la vista de origen se organizan en columnas. Ya se puede ver una sola área a la vez: «En conversaciones» en la cabecera del hilo de conversación devuelve a la lista, mientras que la vista de origen se despliega como una pestaña sobre el hilo, con sombreado. La ventana muestra los nodos de su propio contenido: búsqueda encima de la lista, encabezado, campo en la parte inferior en la columna de lectura, «Mis archivos» en lugar del hilo. La mobiliario de la página — enlace de salto, botones, consumo, ventana de sesión expirada — permanece en la página: sus nodos se añaden a la página en `parts` antes de la conexión de la ventana. El riel de la página se coloca en `parts.shell` primero, con la clase `.sf-workspace-rail`. La página puede ocultar la lista mediante el atributo `data-sf-workspace-list="hidden"` en la capa. Las clases `chat-shell--side-hidden`, `chat-shell--side-open`, `chat-shell--preview` y `chat-shell--preview-sheet` ya no existen. Variables abiertas: `--sf-chat-window-side-width`, `--sf-chat-window-side-color`, `--sf-chat-window-width`, `--sf-chat-window-text-color`, `--sf-chat-window-muted-color` y `--sf-chat-window-border-color`.

### Conversaciones entre personas

Con la posibilidad de `people`, la ventana lleva a cabo una conversación entre personas. Estas partes se incluyen junto con `people`, reacciones y respuestas — y también con sus propias posibilidades.

**Quién habla.** El tipo de mensaje sigue al autor. `author.kind`: `person` (por defecto), `assistant`, `agent`, `bot`; campo no procedente del puerto 1.0, se lee solo desde `people`, `kind: assistant`, sin él es `assistant`. Persona — burbuja y `sf-avatar` (`author.avatar_url` o `author.avatar`, en caso contrario, iniciales). Los demás — documento sin burbuja en toda la columna, texto al nivel de texto de personas: signo neutro (no rostro), nombre, palabra «IA», «Agente» o «Bot» (color no es el único diferenciador), «a solicitud de…» de `asked_by: {name}` (el nombre se dibuja tal como está: el host lo proporciona en el caso necesario, «de Anna»). El documento incluye todas las partes de la respuesta: pasos, fuentes, archivos, espera; copia y evaluación siempre visibles, la evaluación solo para quien la realiza. Si el ejemplo es más largo de aproximadamente 14 líneas de texto, se dobla a «Mostrar completo»; la tabla y la propuesta no se doblan. Encontrar en el diálogo solo muestra el contenido doblado después de desplegarlo. En el diálogo personal (`conversation.type: private`) no hay símbolo ni nombre en la lista: lo dijo la cabecera. No hay correcciones en el documento; la eliminación ocurre en `can_delete`.

**Campo de mensaje disponible.** Mientras se genera una respuesta de IA, las personas pueden seguir escribiendo sin entrar en una cola. Al terminar, la respuesta no toma el foco. El botón para detener la respuesta aparece en el propio mensaje si el host lo permite (`can_stop`) y existe `assistant`. Al pulsarlo se envía `wait.stop {conversation_id}`: el puerto no ofrece una operación para detener un solo mensaje. Mientras se envía el mensaje propio, el campo espera como de costumbre, sin botón de parada.

**Cabecera.** Con `people`, la cabecera identifica al interlocutor mediante el avatar de la fila (`avatar`), el nombre y un subtítulo (`subtitle` de la fila o de la conversación, por ejemplo «12 participantes» o «En línea»). Si falta `interlocutors`, se oculta el selector vacío de asistentes. Sin `people`, se conserva la cabecera habitual.

#### Reacciones

Debajo del mensaje, `message.reactions: [{emoji, count, mine}]` muestra cada reacción como un botón redondeado con estado de pulsación y un nombre accesible, por ejemplo «Reacción 👍, 3, tuya». Al pasar el puntero por el mensaje o darle el foco, aparecen hasta tres botones: «Responder» (con `x-reply`), «Reacción» y «⋯». Este último ofrece «Editar» y «Eliminar» según los permisos. En pantallas táctiles los botones siempre están visibles y miden al menos 44 px. Sin `x-reactions` ni `x-reply`, se mantienen los dos botones anteriores. El selector ofrece seis emojis. Las flechas recorren las opciones y Escape cierra el selector y devuelve el foco al botón.

El evento `react` comunica la intención `message.react {conversation_id, message_id, emoji, on}`. El contador solo cambia cuando responde el host. Mientras tanto, el botón indica que está ocupado (`aria-busy`) e ignora una segunda pulsación. Con `applied` y `data: {message}`, se incorpora el mensaje si su revisión es igual o posterior a la actual: una reacción no siempre incrementa la revisión. Se descartan las revisiones anteriores. Si el host rechaza la operación, aparece un aviso discreto sobre el campo y los contadores conservan sus valores. Las reacciones no están disponibles en mensajes eliminados ni en mensajes propios pendientes de envío.

#### Responder a un mensaje

La cita de `message.reply_to: {id, author: {name}, text}` aparece en la parte superior de la burbuja o del documento. Muestra el nombre del autor y una línea del mensaje, con una línea vertical a la izquierda. «Responder» coloca la cita sobre el campo de mensaje, añade un botón para quitarla y lleva el foco al campo. Al pulsar Escape en el campo, primero se quita la cita. Al pulsar la cita, la conversación se desplaza hasta el mensaje original y lo resalta brevemente. Con `prefers-reduced-motion`, se omiten la animación y el desplazamiento suave. Si el original aún no se ha cargado, la vista permanece en su sitio y aparece el aviso «El mensaje no está cargado». Si se ha eliminado, la cita muestra «Mensaje eliminado» (cuando `reply_to.is_deleted` está activo o el original figura como eliminado en la conversación).

**Envío.** El puerto 1.0 impide campos innecesarios en `message.send` (`additionalProperties: false`), por lo que la respuesta se envía con la intención `message.reply`, el mismo evento `submit` con `kind: reply` y los mismos campos más `reply_to_id`: `{conversation_id, body, files, client_key, interlocutor, reply_to_id}`. Sin citas — caso normal `message.send`. Al host le basta un caso en el adaptador; repetición — `message.retry` por el mismo `client_key`.

La barra de la cita desaparece cuando se envía la respuesta. Si el envío falla, se conservan la cita y el texto. Al cambiar de conversación, la barra se oculta. La página guarda la cita y el borrador por conversación y los recupera al volver.

### Nueva conversación y nuevo grupo

Con `x-conversation-start`, la cabecera de la lista ofrece dos acciones: «Nueva conversación» y «Nuevo grupo». El formulario ocupa el lugar de la conversación y, en el teléfono, toda la pantalla. Para buscar personas, `sf-input-lookup` envía al host la intención `recipients.search {query}` (evento `query` con `kind: recipients`). El host responde con `data: {items: [{id, name}]}`. No se puede seleccionar al propio usuario.

Al seleccionar a una persona se inicia una conversación privada mediante `conversation.start {kind: 'private', user_id}`. Para un grupo, «Crear» envía `conversation.start {kind: 'group', title, member_ids, client_key}`. Ambas acciones emiten el evento `create`. El host responde con `applied` y `data: {conversation}` y entrega la lista actualizada de `conversations`. La ventana cierra el formulario, abre la conversación y lleva el foco al campo de mensaje. Por defecto, `limits.group` permite nombres de hasta 120 caracteres y seleccionar hasta 49 personas. La búsqueda empieza al introducir dos caracteres y devuelve hasta 20 resultados. Si esta capacidad no está disponible, la ventana conserva su comportamiento anterior. El contrato del puerto sigue en la versión 1.0.

### Participantes del grupo

En el conjunto `x-members` de grupo abierto (`conversation.type` — `group` o `channel`) en la cabecera hay un comando «Participantes». Al abrirse, la vista se muestra en el lugar de la conversación, con un encabezado y «Atrás»; Escape lo cierra y vuelve el foco a la comando. Al abrirse, la ventana de composición pregunta: `members.list {conversation_id}`, evento `open`, `kind: members`; la respuesta es `data: {participants: [{id, name, role}]}`, hasta 500 personas. Roles: «Dueño», «Jefe», «Participante», «Observador». Sin `x-members-manage` la vista es solo de lectura.

El conjunto `x-members-manage` controla un grupo. En la parte superior aparecen «Agregar» (si el diálogo `can_manage`) y «Salir» (si `can_leave`). En la línea aparece «⋯» con «Rol», «Excluir» y «Transferir control», pero solo aquellos que el host haya habilitado mediante los flags de la línea `canChangeRole`, `canRemove`, `canTransfer`. Sin flag, no hay botón: quién puede hacer qué, lo decide el host. «Excluir», «Transferir control» y «Salir» solicitan confirmación en el lugar; el rol cambia inmediatamente. «Agregar» abre la misma selección de personas que la nueva grupo, y advierte que el nuevo participante verá toda la conversación.

Las intenciones — `member.add`, `member.remove`, `member.role`, `member.transfer` y `member.leave`, todos los eventos `apply` con `kind: member`. Además, el papel y la transferencia del host se encargan de un nuevo conjunto `{participants}`, mientras que en el caso de excluirse se asigna `{removed_user_id}`. Después de salir, la ventana cierra la vista y vuelve a abrir la conversación. `can_manage` y `can_leave` en la respuesta con el conjunto tienen prioridad sobre los flags de la conversación: la transferencia de posesión cambia el papel del lector mismo.

## Accesibilidad

- Los elementos mantienen su teclado: en la lista, el uso de flechas para navegar, en el campo, la tecla Enter.
- El foco se mueve al campo tras una nueva conversación, el cambio de interlocutor o el último mensaje recibido; si lo que mantenía el foco desaparece, el usuario debe hacer clic en «Volver» dentro del campo, no en la página.
- «Mis archivos»: al abrir, el foco se coloca en el encabezado del tipo, «Atrás» y Escape devuelven al campo; «Eliminar» pregunta en la línea y coloca el foco en «Cancelar», y después de la eliminación, en la línea que aparece en el lugar de la eliminada.
- La línea encima del campo — una zona amigable y activa que permanece bajo el cursor o en foco; error — `role="alert"` con «Repetir».
- Un contenedor estrecho muestra una zona a la vez. Cuando la zona con enfoque se oculta, el enfoque pasa: al listado — a la fila abierta (`aria-current`), al chat — al «Habla de conversaciones». Esto lo hace el SIMAI Framework.

## Referencia de la API

Esta referencia se genera a partir del manifiesto del componente del paquete `chat` en la versión `chat-1b76c55e12c8`, que usa SIMAI Framework `ui-22467e65a6a9`. Se actualiza con cada versión. Para corregir una descripción, modifica el manifiesto.

Cada atributo tiene una propiedad equivalente en camelCase. Por ejemplo, `search-placeholder` corresponde a `searchPlaceholder`. La propiedad de `template` se llama `templateName`.

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-chat-window>` |
| Finalidad | La ventana del chat está completamente en el puerto de la aplicación `simai.chat-port` 1.0.0: conversaciones (archivo, carga página por página, búsqueda, fijación), conversación abierta con mensajes, sugerencias, evaluaciones y descripciones de tareas, campo de entrada con archivos y preguntas en cola, mientras espera una respuesta, búsqueda dentro de la conversación, interlocutor y «Mis archivos». No comunica con el servidor: los datos los proporciona la aplicación, ésta misma responde a cada intención — a través del puerto o la acción `settle`. |
| Contrato | `smart.chat-window`, versión `1.15.0` |
| Distribución | conjunto `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [Ciclo de vida](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | experimental: la API puede cambiar entre versiones |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | `host-required` |

### Atributos

- `template` — `string`, por defecto `default`. Nombre del conjunto de marcado; `default` — incorporado.
- `root-class` — `string`, por defecto vacío. Clases CSS propias para el elemento dibujado.
- `root-style` — `string`, por defecto vacío. Estilos propios para el elemento dibujado, por ejemplo `max-width: 20rem`.
- `capabilities` — `string`, por defecto vacío. Opciones del puerto que ofrece la aplicación, separadas por espacios (`assistant`, `people`, `files`, `edit`, `delete`, `feedback`, `proposals`, `conversation-create`, `conversation-manage`, `interlocutors`, `read`), y extensiones de ventana (`x-archive-view`, `x-conversations-paging`, `x-conversations-search`, `x-conversation-pin`, `x-early-upload`, `x-my-files`, `x-brief`, `x-conversation-start`, `x-members`, `x-members-manage`, `x-reactions`, `x-reply`, `x-threads`, `x-blocks`). Lo que no se declara no se propone: en este caso, la respuesta es «no disponible» sin evento. La propiedad acepta un array.
- `landmark` — `string`, por defecto `main`, valores: `main`, `section`. `main`, cuando la ventana y hay una página; `section` dentro de la página con su propio `main`.
- `heading-level` — `integer`, por defecto `1`, valores: desde 1; hasta 2. Nivel de encabezados propios de la ventana (charla, saludo): `2` dentro de una página ajena.
- `embedded` — `boolean`, por defecto `false`. Integrado en la página de la aplicación: la ventana toma la altura del contenedor y dibuja su borde.
- `no-queue` — `boolean`, por defecto `false`. Desactiva la cola: mientras espera una respuesta, el campo no envía nada y explica el motivo.
- `feed-state` — `string`, por defecto `ready`, valores: `ready`, `loading`, `revoked`. Datos del puerto `feed_state`: `loading` dibuja la columna de nuevo, `revoked` limpia la cronología, el borrador y todo lo no enviado; se establece mediante la propiedad (`feedState` o `feed_state` del puerto).
- `me` — `object`. Datos del puerto `me {id, name}`: quién los lee.
- `conversations` — `array`, por defecto `[]`. Los datos del puerto `conversations` `[{id, title, type, interlocutor, unread_count, updated_at, archived, pinned}]`, nuevos desde arriba; `pinned` — desde `x-conversation-pin`.
- `conversation` — `object`. datos del puerto `conversation`: conversación abierta `{id, title, interlocutor, can_send, archived, revoked}`, `null`, si no hay ninguna abierta.
- `messages` — `array`, por defecto `[]`. Datos del puerto `messages` — mensajes de conversación abierta, antiguos arriba (`kind person|assistant`, `body`, `html`, `files`, `status`, `stage`, `wait`, `sources`, `verification`, `notices`, `proposal`, `feedback`, `summary`, `limit_resets_at`, `brief`, `local`).
- `history` — `object`, por defecto `{"has_older":false}`. Datos del puerto `history {has_older}`.
- `limits` — `object`, por defecto `{}`. los límites del puerto limits {body_chars, files_per_message, file_bytes, file_types}; con x-conversation-start ventanas grupales propias {title_chars, members_max, search_min, search_max, query_chars?}, por defecto 120, 49, 2, 20, 80. Entre personas (1.5.0) limits.message_chars — este módulo se llama así — se lee antes que body_chars; el campo y el editor usan el mismo límite, 4000, si no se ha especificado ni uno ni otro.
- `interlocutors` — `array`, por defecto `[]`. Datos del puerto `interlocutors` `[{id, title, greeting, suggestions, capabilities {attachments, proposals, memory}}]`: el primero — normal.
- `notice` — `object`. Datos del puerto `notice {kind: info|error, text, retry}`: etiqueta encima del campo, error con «Repetir» cuando `retry` — función.
- `conversation-list` — `object`, por defecto `{"archived":false,"has_more":false,"loading":false}`. Datos del marco (`x-archive-view`, `x-conversations-paging`, `x-conversations-search`) `{archived, has_more, loading, query}`: ¿qué lista se muestra, ¿hay una página siguiente, está cargando y qué se buscó.
- `composer-files` — `array`, por defecto `[]`. Datos del marco (`x-early-upload`): chips de campo en forma de archivo del puerto `{key, id, name, size, state: uploading|ready|failed, progress, reason}`.
- `my-files` — `object`. datos del marco (`x-my-files`) `{files [{id, name, size, type, created_at, saved_to_base, download_url}], used_bytes, quota_bytes}`; `download_url` — dirección de la aplicación, el marco no lo compone.

### Propiedades en el documento de diseño

Un nodo de tipo `smart.chat-window` en el [documento de diseño](/es/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) admite los siguientes valores:

- Propiedades: `template`, `capabilities`, `landmark`, `heading-level`, `embedded`, `no-queue`, `feed-state`.

Los valores de las propiedades son los mismos que los de los atributos correspondientes y del mismo tipo, tal como se especifica en la lista de atributos: un valor de cadena se escribe como cadena (`"size": "1"`, en lugar de `1` — un número se rechaza con diagnóstico `schema_enum` o `schema_type`), lógico — `true` o `false`.

### Métodos

- `setData(args: object)` — devuelve `object`. varios datos del puerto a la vez, por nombres de puerto o por nombres de configuraciones; las claves desconocidas se omiten (método 0.3 `applyData(partial)` conservado) (acción `set-data`; responde al resultado).
- `settle(args: object)` — devuelve `object`. La aplicación sin puerto responde a la intención: `result {answer, reason, text, data, current}`; rechazo `unknown-request` si no espera nada bajo este código (método 0.3 `answer(request_id, result)` conservado) (acción `settle`; responde con el resultado).
- `startConversation()` — devuelve `object`. «Nueva conversación» con el botón propio de la página (puerto `conversation.create`); responde cuando la aplicación ha respondido (acción `start-conversation`; responde por el resultado).
- `openConversation(args: object|string)` — devuelve `object`. Abrir conversación (puerto `conversation.open`) (acción `open-conversation`; responde con el resultado).
- `focusComposer()` — devuelve `object`. campo (referencia de página de salto); desde «Mis archivos» — ruta de regreso (acción `focus-composer`; responde al resultado).
- `openFiles()` — devuelve `object`. «Mis archivos» en el lugar de conversación (`x-my-files`); sin esta posibilidad — rechazo `capability-not-provided` (acción `open-files`; responde al resultado).
- `closeFiles(args?: object)` — devuelve `object`. Vuelve a la conversación; `focus` falso mantiene el foco en el lugar (acción `close-files`; responde al resultado).
- `setListFooter(args: object)` — devuelve `object`. muestra la página bajo la lista de conversaciones, después de «Mis archivos» (en Mirai24 — gasto); `null` elimina esto (acción `set-list-footer`; devuelve el resultado).
- `openFind(args?: object)` — devuelve `object`. Abre la búsqueda por conversación con enfoque en su campo; la consulta inicia la búsqueda inmediatamente (acción open-find; responde con el resultado).
- `closeFind(args?: object)` — devuelve `object`. Cerrar búsqueda en conversación; el foco vuelve al lugar desde donde se abrió la búsqueda (acción close-find; responde al resultado).
- `openPreview(args: object)` devuelve `object`. Abre la vista previa de la fuente junto a la conversación y devuelve el resultado de la acción `open-preview`.
- `closePreview(args?: object)` devuelve `object`. Cierra la vista previa y devuelve el foco al control que la abrió. Devuelve el resultado de la acción `close-preview`.
- `openStart(args?: object|string)` devuelve `object`. Abre el formulario de conversación nueva en lugar de la conversación actual. Requiere `x-conversation-start`. El valor de `kind` puede ser `private` (predeterminado) o `group`. Si falta la capacidad, devuelve `capability-not-provided` como resultado de `open-start`.
- `closeStart(args?: object)` devuelve `object`. Cierra el formulario. Con `focus` en falso conserva el foco actual; en los demás casos lo devuelve al control que abrió el formulario. Devuelve el resultado de `close-start`.
- `openMembers()` devuelve `object`. Muestra los participantes en lugar de la conversación. Requiere `x-members`. La acción `open-members` devuelve `capability-not-provided` si falta la capacidad, o `no-members` si la conversación abierta no es de grupo.
- `closeMembers(args?: object)` devuelve `object`. Cierra la lista de participantes. Con `focus` en falso conserva el foco actual; en los demás casos lo devuelve al control que abrió la lista. Devuelve el resultado de `close-members`.
- `focus(options?: object)` — devuelve `null`. Enfoca al elemento base.
- `applyData(partial: object)` devuelve `object`. Asigna varios datos del puerto y de la ventana a la vez. Omite las claves desconocidas. Cada dato también se puede asignar como propiedad con el mismo nombre. Se conserva desde la versión 0.3 y corresponde a la acción `set-data` del manifiesto.
- `answer(request_id: string, result: object)` devuelve `boolean`. Permite a la aplicación responder con `{answer, reason, text, data, current}`. Si la respuesta es `applied`, se incorporan sus datos. Devuelve `false` si no reconoce el `request_id`. Se conserva desde la versión 0.3 para aplicaciones sin puerto y corresponde a la acción `settle` del manifiesto.
- `request(intent: string, payload?: object)` devuelve `object`. Solicita una acción por su nombre en el puerto. Primero emite `sf-chat-window-<verbo>`; después llama a `raise` del puerto o espera `settle` de la aplicación. Se resuelve con la respuesta. Si la capacidad no está declarada, devuelve `unavailable` sin emitir el evento. Si este se cancela, devuelve `refused` con el motivo `prevented`.
- `connectPort(port: object)` — devuelve `object`. Acción básica `connect-port {port}` (hace lo mismo que `setHostPort`): adaptador `{port: 'simai.chat-port', version, capabilities, raise(intent, payload)}`, que responde a cada intención.

### Eventos

Todos los eventos llegan al elemento mismo y luego se propagan. El verbo en el nombre del evento lo explica el diccionario general: [Nombres y palabras comunes](/es/guide/smart-components/names/). Los eventos básicos del componente se enumeran en el capítulo [Modelo de componente → Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

- `sf-chat-window-open` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. La conversación se ha abierto desde la lista (puerto `conversation.open {conversation_id}`, tipo `conversation`), se muestra el archivo o la lista actual (`x-archive-view`, `conversations.view {archived}`, tipo `list`), se han solicitado «Mis archivos» (`x-my-files`, `files.list`, tipo `files`) o, junto a la conversación, pronto se abrirá una vista previa del origen (1.2.0: tipo `preview`, intención `preview.open`, carga `{source}`; esta acción corresponde al propio marco, no se envía nada al aplicativo; anule el evento para que la vista previa no se abra, de lo contrario, la anotación abre la lista de fuentes). O se han solicitado participantes de un grupo (1.4.0, `x-members`, `members.list {conversation_id}`, tipo `members`). O se ha solicitado el debate sobre un mensaje (`x-threads`, `thread.open`, tipo `thread`). O en la misma pestaña pronto se abrirá un documento (1.12.0, `x-blocks`): tipo `document`, intención `document.open`, carga `{document}`.
- `sf-chat-window-load-more` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Mensajes anteriores (puerto `history.older {conversation_id, before_id}`, kind `history`) o la siguiente página de la lista (`x-conversations-paging`, `conversations.more {archived}`, kind `conversations`).
- `sf-chat-window-submit` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. El mensaje se ha enviado (puerto message.send {conversation_id, body, files, client_key, interlocutor}): desde un campo, sugerencia, respuesta a un briefing o pregunta repetida. Envío en respuesta a un mensaje (x-reply) — esto es message.reply, tipo de respuesta, los mismos datos más reply_to_id. Guardado o cancelación de la tarjeta (1.11.0, x-blocks) — esto es block.submit, tipo block {conversation_id, message_id, block_id, action, revision, values}.
- `sf-chat-window-retry` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. El mismo mensaje se carga nuevamente según su `client_key` (puerto `message.retry`, kind `message`) o el archivo del mensaje que no se cargó (puerto `file.retry {conversation_id, message_id, file_key}`, kind `file`).
- `sf-chat-window-save` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. El mensaje ha sido modificado teniendo en cuenta la revisión (comando message.edit); 1.3.0: desde el editor de mensaje humano, después de un conflicto — nuevamente con la revisión actual («Reemplazar por la actual»).
- `sf-chat-window-delete` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. El mensaje fue eliminado teniendo en cuenta la revisión (evento message.delete, tipo message; 1.3.0: después de la pregunta sobre el lugar del mensaje) o el archivo guardado fue eliminado (x-my-files files.remove {file_id}, tipo archivo).
- `sf-chat-window-read` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. El último mensaje realmente leído (puerto message.read); 1.3.0: cuando se ve el final de la conversación, no más de una vez cada 2 segundos y solo para un mensaje posterior.
- `sf-chat-window-rate` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Se ha valorado la respuesta (puerto `message.rate {message_id, value, reason, note}`).
- `sf-chat-window-answer` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Respuesta a la solicitud de cambio: la aplicación envía exactamente su comando (puerto `proposal.decide {message_id, code, decision: confirm|cancel}`).
- `sf-chat-window-check` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Llegó una respuesta suspendida o retrasada (puerto `wait.check {message_id}`).
- `sf-chat-window-stop` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Detener el esperar respuesta (puerto `wait.stop {conversation_id}`).
- `sf-chat-window-create` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Solicita crear una conversación mediante `conversation.create {interlocutor}`. Desde la versión 1.4.0, si se declara `x-conversation-start`, también se puede iniciar una conversación mediante `conversation.start`: con `kind` igual a `private` se envía `{kind, user_id}`; con `group`, `{kind, title, member_ids, client_key}`.
- `sf-chat-window-rename` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Se ha cambiado el nombre de la conversación (puerto `conversation.rename {conversation_id, title}`).
- `sf-chat-window-archive` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Se ha archivado la conversación (puerto `conversation.archive {conversation_id, archived: true}`).
- `sf-chat-window-restore` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Se ha recuperado la conversación del archivo (puerto `conversation.archive {conversation_id, archived: false}`).
- `sf-chat-window-select` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Se ha seleccionado otro interlocutor; la selección inicia una conversación nueva (puerto `interlocutor.choose {interlocutor}`).
- `sf-chat-window-query` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. La lista se encontró por el encabezado (`x-conversations-search`, `conversations.search {query}`) — después de una pausa en el conjunto, pulsando Enter o presionando Escape para borrar. O bien, se detectaron personas para una nueva conversación (1.4.0, `x-conversation-start`, `recipients.search {query}`, tipo `recipients`).
- `sf-chat-window-pin` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. La conversación se ha fijado o desfijado a partir de las acciones de la fila (`x-conversation-pin`, `conversation.pin {conversation_id, pinned}`); verbo propio del chat, su palabra es `events.pin.label`.
- `sf-chat-window-attach` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Los archivos seleccionados, arrastrados o pegados se cargan inmediatamente (`x-early-upload`, `file.attach {files, conversation_id, interlocutor}`).
- `sf-chat-window-detach` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. El chip se retiró del campo (`x-early-upload`, `file.detach {key}`).
- `sf-chat-window-settled` — `detail`: `{ requestId: string, intent: string, payload: object, answer: "applied" | "conflict" | "refused" | "unavailable", reason?: string|null }`. Notifica que la aplicación ha respondido por el puerto o mediante `settle`, con `{request-id, intent, payload, answer, reason}`. Se emite después de incorporar los datos de la respuesta y antes de que la ventana reaccione, por ejemplo al mover el foco.
- `sf-chat-window-toggle` — `detail`: `{ kind: "find" | "preview" | "start" | "members", open: boolean, form?: "private" | "group" }`. Búsqueda por conversación, previsualización de origen, forma de nueva conversación o participantes del grupo abiertos o cerrados: `{kind: find|preview|start|members, open, form?}`. Los mismos estados indican el estado de la aplicación `data-find-open`, `data-preview-open`, `data-start-open` y `data-members-open`.
- `sf-chat-window-react` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Con la capacidad `x-reactions`, solicita una reacción mediante `message.react {conversation_id, message_id, emoji, on}`. Si la respuesta es `applied`, se incorpora el mensaje de `{message}` según su revisión.
- `sf-chat-window-apply` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Gestión de los participantes del grupo (`x-members-manage`): `member.add`, `member.remove`, `member.role`, `member.transfer`, `member.leave`, tipo `member`; los botones siguen los flags de la aplicación (`canRemove`, `canChangeRole`, `canTransfer`; `can_manage`, `can_leave`).

### Accesibilidad

- Rol: región (`region`).
- Nombre accesible: interno.
- Teclas: `Tab`, `Enter`, `Shift+Enter`, `Escape`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `F2`, `Shift+F10`, `Mod+F`.
- Foco: Los elementos mantienen su teclado (enfocar el foco en la lista, tecla Enter en el campo). Después de un nuevo diálogo o otro interlocutor, el foco se traslada al campo; cuando finaliza la última respuesta esperada del diálogo, se vuelve al campo sin desplazamiento. Si el elemento que tenía el foco desaparece (la fila se mueve al archivo), el foco toma el camino de regreso por encima del campo, pero nunca a la página. La fila que pasa se va solo cuando no tiene ni puntero ni foco, y devuelve el foco al campo. «Modificar» en cola vuelve la pregunta al campo junto con el foco; «Eliminar» traslada el foco a la tarjeta en su lugar, de lo contrario al campo. La búsqueda en diálogo al abrirlo toma el foco y al cerrarlo lo devuelve al lugar desde donde fue abierto.

### Marcado mínimo

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create conversation-manage"></sf-chat-window> with element.connectPort({port: 'simai.chat-port', version: '1.0.0', capabilities: [], raise: (intent, payload) => host.answer(intent, payload)}) and element.setData({me, conversations, conversation: null, messages: []})
```

### Código fuente

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window/rule.js#name=cl-chat-window`

## Véase también

- [Lista de conversaciones](/es/sets/chat/chat-threads/) — parte de la ventana de la izquierda.
- [Cronología](/es/smart/content/list-feed/): lista de mensajes de la conversación.
- [Campo de chat](/es/sets/chat/chat-composer/) — campo de pregunta y archivos.
