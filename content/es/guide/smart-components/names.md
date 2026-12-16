---
title: "Nombres y vocabulario común"
description: "Reglas para etiquetas y familias, registro de nombres y vocabulario simai.smart-vocabulary: roles, claves, verbos, términos de datos, nombres de eventos y alias con fecha de retirada."
---

# Nombres y vocabulario común

Los nombres de componentes y eventos siguen reglas comunes. Los verbos, las claves y los términos de datos proceden de `simai.smart-vocabulary` 1.1.5. Así, una misma acción recibe el mismo nombre en todos los componentes y tanto Studio como los puertos del anfitrión utilizan el mismo vocabulario.

## Qué indica el nombre de una etiqueta

- Una etiqueta avanza del general al específico: `sf-[set]-<family>[-<variant>]`. **Coloca la familia antes de la variante**, como en `sf-button-icon`, `sf-input-date`, `sf-menu-context`, `sf-header-page`, y `sf-view-table`.
- La **familia** identifica el tipo de parte, como `button`, `input`, `menu`, `header`, `view`, o `slider`. El miembro principal toma el nombre de familia solo, como en `sf-button`, `sf-input`, `sf-menu`, y `sf-view`. Los demás miembros añaden una variante. Por ejemplo, la familia de botones incluye `sf-button`, `sf-button-icon`, `sf-button-copy`, y `sf-button-close`.
- Agrega el **set** antes de la familia solo cuando el componente pertenece exclusivamente a ese conjunto, como en `sf-admin-menu`, `sf-chat-threads`, y `sf-chat-composer`. Las piezas compartidas omiten el nombre del set.
- Una pieza independiente puede formar una familia de una sola palabra, como `sf-modal` o `sf-tabs`. Piezas con un rol similar, como breadcrumbs, pasos y paginación, pueden pertenecer a diferentes familias.
- Usa las configuraciones para cambiar el aspecto de una pieza. Una tabla con un aspecto diferente sigue siendo `sf-view-table`.
- Utiliza como máximo tres palabras después del prefijo.

## Qué se excluye del nombre

| Omitir | Razón | Usar en su lugar |
|:---|:---|:---|
| Términos de apariencia o disposición como compacto, horizontal, oscuro o grande | Las configuraciones y plantillas controlan estas características. | Utiliza `sf-admin-menu` con `compact` en lugar de `sf-admin-menu-compact`. |
| Locaciones o nombres de productos como `larena`, `bitrix`, `simai`, o nombres de pantalla | Un componente puede moverse entre pantallas y productos. | Asigna un nombre al componente según su función. |
| `--`, `__` o `.` | En el marcado con clases, esos signos identifican modificadores y elementos, como `.sf-menu--compact`. | Separa las palabras con un solo guion. |
| Números de versión | El manifiesto registra la versión. | Utiliza el campo `version`. |

## Familias, prefijos y registro

- El manifiesto nombra a la familia de componente, por ejemplo `"family": "menu"`. El catálogo, la documentación y el Studio agrupan los componentes por familia, de modo que todos los menús aparecen juntos independientemente de sus nombres de etiqueta.
- **SIMAI Framework y todos los conjuntos de componentes [component sets](/es/sets/) comparten el prefijo `sf-`.**
- **Cada familia tiene un dueño.** Un conjunto declara sus familias, como `admin`, `chat`, `mail` o `view`, en su descriptor de conjunto. El registro compartido rechaza reclamaciones duplicadas de familia y nombres ya asignados. Véase [Nombres en conjuntos de componentes](/es/sets/names/).
- **Las partes compartidas deben ir en SIMAI Framework.** Una pieza necesaria por más de un conjunto se traslada al Framework como un componente smart compartido. Los conjuntos pueden utilizarla para construir sus pantallas.
- Un componente desarrollado inicialmente para un producto puede pasar a un conjunto o SIMAI Framework bajo un nombre `sf-`, manteniendo su nombre anterior como un alias obsoleto. Por ejemplo, `sf-chat-composer` surgió en UI Chat y se trasladó al conjunto `chat`.
- Un [partner o paquete de proyecto](/es/guide/smart-components/packages/) utiliza su propio prefijo. El prefijo `sf-` está reservado.
- El chequeo de nombres utiliza `naming-words.json`, que viene incluido en el estándar, para identificar términos prohibidos de producto, ubicación y apariencia.
- Dentro de una composición, las piezas se identifican mediante **roles**, como `search`, `list`, y `source`. Los nombres de roles son locales dentro de la composición y no dependen de los nombres de etiquetas.

## Roles en una pantalla de registros

Una pantalla de registro puede ser una sección de administrador de Larena, una ventana de chat o una bandeja de correo. Cada producto utiliza los roles que necesita.

| Rol | Responsabilidad | Ejemplos actuales |
|:---|:---|:---|
| `source` | Solicita datos del anfitrión a través de un puerto utilizando `collection`, `query`, `filters`, `sort`, y `page`. Aplica solo la respuesta más reciente (`concurrency: latest`), calcula el estado de los datos, y emite eventos para actualizaciones no solicitadas y flujos. | Puertos de vista de datos, vista de propiedades y puertos de chat |
| `search` | Proporciona la consulta de texto. | Búsqueda en tabla y menú de administración |
| `filter` | Establece condiciones en registros. | Filtros de tabla |
| `list` | Muestra registros, abre un registro individual y selecciona múltiples registros. | `sf-view-table`, `sf-view`, `sf-chat-threads` |
| `pagination` | Proporciona la página, el tamaño de página y la barra de acción en bloque. | `sf-pagination` |
| `feed` | Muestra nuevos elementos al fondo y carga los anteriores cuando se solicita. | `sf-list-feed` |
| `record` | Muestra y edita un registro. | `sf-view-properties` |
| `actions` | Proporciona comandos para elementos seleccionados o para un registro individual. | Barra de herramientas y acciones de fila |
| `composer` | Crea un nuevo registro. | Entrada en la interfaz de chat |
| `confirm` | Pide confirmación antes de realizar un cambio y responde con un resumen. | `sf-confirm-change` |
| `navigation` | Muestra la ubicación actual y permite al usuario cambiar de sección. | `sf-admin-menu` |

## Claves de datos de la pantalla

| Clave | Tipo | Etiqueta | Propietario habitual |
|:---|:---|:---|:---|
| `query` | cadena | Texto de búsqueda | search |
| `filters` | objeto | Filtro | filtro |
| `sort` | Lista de `[{key, direction}]`. La dirección es `asc` o `desc`, con la columna principal primero. | Orden de lista | lista. Un cambio del usuario es una solicitud. El anfitrión escribe el orden. |
| `sort-hint` | objeto | pista de orden | fuente |
| `page` | número, empezando por 1 | Página | paginación. Una nueva consulta conserva la página a menos que una regla en `data.query` la restablezca a la primera página. La navegación basada en cursor lee la clave `cursor` del registro. |
| `page-size` | número | registros por página | paginación |
| `items` | lista | Registros | fuente |
| `total` | número o nulo | conteo de registros | fuente |
| `total-exact` | boolean | Cantidad exacta | fuente |
| `has-more` | boolean | Más disponible | source |
| `state` | estado | Estado | fuente |
| `capabilities` | lista | Capacidad | fuente. Un control aparece solo cuando el anfitrión declara la capacidad. |
| `selected` | cadena | ID de registro | lista |
| `selection` | lista de cadenas | IDs de registros | lista |
| `record` | objeto | Registro | fuente |
| `address` | cadena | Dirección | fuente |
| `saved-view` | `{id, layer, target}` | Vista guardada | lista. Los niveles son `package`, `shared`, y `personal`. El estándar reserva el nombre `view`. |
| `settings` | `{layer, …}` | Ajustes | lista |
| `draft` | objeto | Borrador | compositor o registro |
| `unread` | número | No leído | fuente |
| `caption` | cadena | Caption | source |
| `message` | cadena | Mensaje del servidor | fuente |
| `reason` | cadena | Razón | fuente |

Para las claves en un registro individual, consulta [Entradas: Filas y nodos](/es/guide/smart-components/entries/).

## Nombres de eventos

- Los requests usan `<tag>-<verb>`. Los eventos que informan de una acción completada usan `<tag>-<verb>ed`. Incluye el **etiqueta de componente**, como en `sf-view-properties-close`, `sf-view-table-apply`, `sf-chat-threads-open`, `sf-view-properties-saved`. Cuando cambia una etiqueta, sus eventos se renombran con ella. El componente también dispara los nombres antiguos después de los nuevos hasta que expire la fecha de la etiqueta antigua. Los componentes de partners usan sus propias etiquetas, como en `acme-map-pick`.
- Declara el verbo en el manifiesto, por ejemplo `close` o `saved`. La compilación deriva el nombre del DOM.
- Los eventos de flujo mantienen sus nombres. Por ejemplo, `chunk` informa de algo que ha ocurrido, aunque el verbo no esté en forma pasiva (`sf-message-log-chunk`).
- Nombres de roles como `list` y `record` son locales para el manifiesto y Studio. Los nombres de eventos DOM utilizan etiquetas para que el desarrollador del anfitrión pueda localizar el componente buscando el código.
- Omite el colon y el sufijo `-intent`.
- Los eventos proporcionados por un trait compartido toman el nombre del trait, como en `sf-field-reset` con `tag` en `detail`.
- Los componentes que utilizan un puerto del anfitrión reciben resultados en la respuesta del anfitrión. Dispara un evento adicional que informe sobre el resultado solo cuando un script de página lo requiera.

## Verbos

Una solicitud utiliza un verbo como “eliminar”. Un evento completado informa de algo que ya ha ocurrido. El vocabulario compartido define los siguientes nombres:

| Verbo | Carga | Etiqueta | Intención de puerto |
|:---|:---|:---|:---|
| `open` | `{id}` | Abierto | `record.open`, `conversation.open`, `view.open` |
| `open-full` | `{id}` | Ver vista completa | `list.open`; sin puerto — usando `address` |
| `close` | `{reason, unsaved}`, cancelable | Cerrar | — |
| `cancel` | — o `{id}` para un flujo | Cancelar | —. En un panel, usa `close {reason: cancelled}`; para un flujo, pide al anfitrión que deje de escribir (`reply-cancel` en el puerto de chat) |
| `toggle` | `{id?}` | Alternar | — |
| `expand` | `{id}` | Ampliar | `tree.expand` |
| `select` | `{ids}` | Seleccionar | — |
| `refresh` | — | Actualizar | `query.change` |
| `count` | — | Cantidad | `query.count` |
| `load-more` | `{direction: after or before, parent?}` | Mostrar más | `query.change`, `tree.expand {cursor}`, `history.older` |
| `save` | `{id?, values, revision}` | Guardar | `record.mutate {action_id: edit}`, `group.save`, `record.save` y otros |
| `delete` | `{ids, revisions}` | Eliminar | `record.mutate {action_id: delete}`, `record.delete` y otros |
| `targets` | `{id}` | Obtiene los destinos del movimiento | `node.targets` |
| `create` | `{kind?, parent?}` | Crear | `view.create_record`, `record.create`, `conversation.create` |
| `rename` | `{id, title}` | Renombrar | `conversation.rename` |
| `archive` | `{ids}` | Archivo | `conversation.archive` |
| `restore` | `{ids}` | Restablecer | `conversation.archive` (apagar) |
| `move` | `{ids, parent, before, revisions}` | Mover | `tree.move_targets` |
| `apply` | `{action, scope: entry, selection or filter, ids?, revisions?}` | Aplicar | `bulk.apply_selected`, `bulk.apply_under_filter` |
| `reset` | — | Reset | — |
| `query` | `{query}` — la consulta completa: filtros, búsqueda, ordenación y página | Cambiar consulta | `query.change` |
| `navigate` | `{id, href}` | Navegar | navegación mediante `admin-navigation-port` |
| `download` | `{id}` | Descargar | descarga de archivo |
| `rejected` (evento completado) | `{files, reason}` | Rechazado | —. El componente rechazó el archivo antes de escribirlo. |
| `submit` | `{values, client-key}` | Envíar | `message.send` |
| `retry` | `{key}` | Reintentar | `message.retry`, `file.retry` |
| `read` | `{id}` | Marca como leído | `message.read` |
| `rate` | `{id, value, reason?}` | Tasa | `message.rate` |
| `attach` | `{files}` | Conectar | subida de archivo |
| `detach` | `{id or key}` | Desconectar | eliminación de archivo |
| `answer` | `{accepted, digest?}` | Respuesta | `proposal.decide` |
| `settle` | `{id, answer, record?}` | Registro de establecimiento | —. La respuesta del anfitrión a un cambio en el registro. |
| `minimize` | — | Minimizar | — |
| `reset` en un campo | `{tag, value, inherited-value, name}`, evento `sf-field-reset`, cancelable | Resetear al valor heredado | — |

`refresh` vuelve a leer los datos. `retry` reintenta un único cambio con la misma clave. En [Cambios y conflictos](/es/guide/smart-components/data/#cambios-y-conflictos) se indican los verbos que modifican los datos del anfitrión y el contenido que acompaña a cada cambio.

Las respuestas de IA, las cargas de archivos y las tareas de larga duración utilizan los mismos eventos de flujo: `begun`, `chunk`, `completed`, `failed` y `cancelled`. Consulta su orden en [Flujos de datos](/es/guide/smart-components/data/#flujos-de-datos).

## Verbos específicos de un componente

Un componente puede declarar su propio verbo de evento cuando el vocabulario compartido no incluye uno con el significado requerido. Debe declarar el verbo en el manifiesto y proporcionar su etiqueta. La validación rechaza sinónimos de verbos ya existentes. Para eventos completados, use el pretérito (`-ed`), y para solicitudes, use el verbo base. Notificaciones del ciclo de renderizado, como `ready` y `update`, están fuera de la interfaz del componente.

| Nombre anterior | Nombre nuevo |
|:---|:---|
| `sf-table-query-intent` | `sf-view-table-query` |
| `sf-table-tree-toggle`, `sf-table-tree-more` | `sf-view-table-expand`, `sf-view-table-load-more` |
| `sf-table-tree-intent` | `sf-view-tree` |
| `sf-table:column-settings-change` | `sf-view-table-save {kind: columns}` |
| `sf-sortable-intent` | `sf-sortable-move` |
| `sf-tree:activate`, `sf-tree:selection-change` | `sf-tree-open`, `sf-tree-select` |
| `sf-menu:navigate` | `sf-menu-navigate` |
| `sf-download-file:click` | `sf-file-download-download` |
| `sf-file-upload:select`, `:remove`, `:reject` | `sf-file-upload-attach`, `-detach`, `-rejected` |
| `sf-file-upload:file-complete`, `:file-error`, `:complete` | `sf-file-upload-completed {id}` (fin de flujo), `-failed {id, reason}`, `-finished` |
| `sf-image-field:reject`, `:remove` | `sf-input-image-rejected`, `-detach` |
| `sf-code-input:complete` | `sf-input-code-completed` |
| `sf-hide-show:change`, `sf-theme-change` | `change` |
| `drawer:snap` | `sf-drawer-snapped {point}` |
| `drawer:ready`, `drawer:update` | eliminado sin reemplazo |
| `sf-admin-menu-intent` | `sf-admin-menu-<verb>` basado en `detail.intent` |
| `sf-chat-send`, `sf-chat-stop` | `sf-chat-composer-submit`, `sf-chat-composer-stop` — nombradas en honor al etiquetado del compositor |

Chat utiliza los verbos adicionales `check` y `stop`, y el campo de registro `wait`. Estos siguen `simai.chat-port` 1.0.0. La solicitud `stop {conversation, id?}` significa “detener la espera”. Los valores permitidos de `wait` son `delayed`, `stopped`, `network` y `none`.

## Vocabulario de datos

Los campos del payload de evento y los parámetros de acción utilizan términos del glossario compartido como etiquetas. Studio utiliza estos términos para asociar campos a parámetros:

Texto, búsqueda de texto, número, conteo de registros, conteo exacto, sí/no, fecha, valor, ID de registro, IDs de registros, registro, registros, estado, página, orden de clasificación, pista de orden, filtro, vista, configuraciones, capacidades, dirección, mensaje, mensajes, mensaje del servidor, razón, conversación, conversaciones, archivo, archivos, usuario, borrador, clave de registro, versión, envío, eliminado, no leído, subtítulo, padre, posición, tiene hijos, expandido, más disponibles, marcado, nombre del formulario, valor heredado, heredado, origen del cambio, deshabilitado, de solo lectura, error de campo, registro actual, elementos seleccionados, acciones permitidas, editable, nivel, ruta, cursor, registro consolidado, razón de cierre, cambios no guardados, respuesta del usuario, vista guardada, código de mensaje, dirección, registros por página.

## Alias de nombres anteriores

**Etiquetas.** El [guía de actualización](/es/guide/connection/updating/) muestra los cambios de nombre de las etiquetas de noviembre de 2026, incluidos `sf-table` a `sf-view-table` y `sf-datepicker` a `sf-input-date`. Una etiqueta anterior funciona hasta **2027-01-01** y registra su reemplazo en la consola.

**Claves de idioma.** Utiliza claves hyphenated como `pages-label` y `show-more-text` en los archivos de idioma y en `SF.language.register()`. Hasta **2026-12-01**, `sf-pagination` también acepta claves anteriores en camelCase como `pagesLabel`. En otros componentes, una clave anterior no tiene efecto sobre el texto.

**Sombra.** Los nombres de sombra describen la elevación, como en `shadow-raised` y `--sf-shadow-overlay`. Los nombres numerados anteriores son válidos hasta **2027-01-01**. Consulta [Nombres de sombra nuevos](/es/guide/connection/updating/#nuevos-nombres-de-sombras)] para la asignación.

**Eventos y claves en la primera migración (octubre de 2026).** Cuando una familia de componentes adopta los nuevos nombres, la capa de compatibilidad envía el nuevo evento primero, seguido de sus alias fechados. Comparten un objeto `detail` y una sola cancelación. Cada alias tiene una fecha `since` y una fecha `remove_after`. Después de esta última fecha, el alias se considera `expired`.

| Elemento | Detalles |
|:---|:---|
| Renombres totales | 72: 52 resueltos, 10 ya en SIMAI Framework, 8 fuera de los planes originales y resueltos a través del vocabulario, y 2 eliminados sin sustitución |
| Mismo `detail` | 61 conservan el contenido del evento. Otros 8 añaden campos y 3 dividen un nombre anterior en varios eventos. |
| Cancelable | 12. Cancelar cualquiera de los nombres cancela ambos. |
| `since` | 2026-10-26 |
| `remove_after` | 2026-12-01. Permitir al menos 30 días y eliminar alias el primer día del mes. |

ui-admin, bx-simai.main, bx-simai.property y Larena actúan como anfitriones que utilizan, entre todos, 16 nombres anteriores. Notifica a los anfitriones antes de que caduquen los alias. `populated` permanece como alias para `ready`.

Los eventos de teclas y flujos también tienen alias con fechas (`since` 2026-10-27, `remove_after` 2026-12-01). Fuente y tabla leen cualquiera de los dos formatos. Utiliza el nuevo formato en los manifiestos.

| Forma anterior | Forma nueva |
|:---|:---|
| `view` clave | `saved-view` |
| Entrada de orden `{field, dir}` | `{key, direction}` |
| `page` objeto `{number, size}` | Numérico `page` y `page-size` |
| `page` objeto `{cursor}` | Clave del registro `cursor` |
| Evento de flujo `started` | `begun` |

Nombres fuera del vocabulario de la pantalla de registro incluyen `sf-updated`, `sf-after-render`, `sf-region-load`, `sf-props-change`, y `sf-notification`. Indicadores de escritura, presencia, confirmaciones de lectura y reacciones están reservados. Una tarea prolongada informa sobre su progreso a través de su flujo como `chunk {id, done, total}`. No existe el evento `progress`.

**Dimensiones del spinner en píxeles.** Hasta 2026-12-01, `<sf-spinner>` lee `width`, `height`, `stroke-width`, y `dot-radius`. El spinner basado en clases lee `data-width`, `data-height`, `data-stroke-width`, y `data-dot-radius`. Los parámetros de constructor correspondientes son `width`, `height`, `strokeWidth`, y `dotRadius`. Un spinner que utilice cualquiera de estos se renderiza en píxeles y aparece en `SF.deprecations.list()`. Utiliza un paso de tamaño con `size` o la clase `sf-loader--size-…`.

**Nombres fuera de los manifiestos.** En `<sf-admin-menu>`, `setHostPort` es un alias de `connectPort`. El evento anterior `sf-host-port-request`, al que la página respondió con un puerto, y el campo `base_revision` para `baseRevision` en los eventos de configuración del menú permanecen disponibles hasta 2026-12-01. Hasta esa fecha, `data-sf-drawer-container` se lee como `data-sf-overlay-container` (entrada en el historial de cambios `attribute-overlay-container`).

**Jubilación del componente.** `<sf-theme-generator>` funciona hasta **2027-01-01**. Utiliza el [entrada de color](/es/smart/forms/color/#color-de-la-marca) con `<sf-input-color variant="brand">` en la pantalla Apariencia o `variant="theme"` en el encabezado del sitio. Su evento `change` lleva el mismo `theme`, `variables`, y `css` como los eventos del generador. En el propio generador, `sf-theme-generator-change` y `sf-theme-change` son nombres anteriores para `change`. Los nombres `sf-theme-generator-apply` y `sf-theme-apply` identifican `sf-theme-generator-committed`. Estos alias de evento permanecen disponibles hasta 2026-12-01.

### Secuencia de mensajes: `sf-message-log`

El `<sf-message-log>` del paquete `pro` es el nombre anterior del [piensos](/es/smart/content/list-feed/), `<sf-list-feed>`. Los siguientes alias funcionan hasta 2027-01-01 y se registran en `SF.deprecations`. La consola informa de los primeros `<sf-message-log>` en la página una vez.

| Nombre anterior | Nombre del feed |
|:---|:---|
| `<sf-message-log>` | `<sf-list-feed>` |
| `messages` | `items` |
| `setMessages(messages, {hasMore})` | `setItems(items, {hasMore})` |
| `prependMessages(messages, {hasMore})` | `prependItems(items, {hasMore})` |
| `renderMessage(message, context)` | `renderItem(entry, context)`; en `context`, usa `feed` en lugar de `log` |
| `announceMessage(message, context)` | `announceItem(entry, context)` |
| `sf-message-log-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` | `sf-list-feed-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` |
| `setHasMore(value)` | configuración `has-more` (`hasMore`) |
| `isNearBottom()` | `isAtLatest()` |
| `cl-message-log` | `cl-list-feed` |
| `--sf-message-log-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` | `--sf-list-feed-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` |

El feed también dispara cada evento bajo su nombre anterior con el mismo `detail`. Una llamada a `preventDefault()` cancela ambos. Los alias anteriores permanecen disponibles hasta 2026-12-01: `sf-message-log-load-earlier` se mapea a `-load-more`, los campos de mensaje `pending` y `author_name` se mapean a `growing` y `author-name`, y `remove(id)` se mapea a `detach(id)`. Actualiza los estilos de página que apunten a `.sf-message-log`, `.sf-message-log__*` y `--sf-message-log--*` para usar `.sf-list-feed`, `.sf-list-feed__*` y `--sf-list-feed--*`.

### Nombres anteriores por componente

Las tablas a continuación provienen de los manifiestos de la versión `ui-22467e65a6a9` y de sus paquetes, y han sido actualizadas con esos manifiestos. La última columna indica la fecha de corte para el nombre anterior, cuando este se especifique. La columna de estado describe el nivel de compatibilidad y el informe de desprecación. Se utiliza la primera columna en la marcaje nuevo.

#### `<sf-accordion>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-accordion-toggle` | `sf-accordion:toggle` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-admin-menu>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-admin-menu-refresh` | `sf-admin-menu-intent` | Se admite como alias | — |

#### `<sf-alert>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `appearance` | `variant` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status` | `type` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="clear"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `sf-alert--error` | `sf-alert--danger` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `sf-alert--neutral` | `sf-alert--clear` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| método `dismiss()` | `close()` | Se admite como alias | — |

#### `<sf-alert-bar>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `items.level="error"` | `items.level="danger"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `sf-alert-bar--error` | `sf-alert-bar--danger` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `--sf-alert-bar-error-background-color` | `--sf-alert-bar-danger-background` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-avatar>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `hue` | `tone` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `tone="pink"` | `tone="rose"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `hue="pink"` | `hue="rose"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `tone="purple"` | `tone="violet"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `--sf-avatar-offline-background-color="var(--sf-on-surface-variant)"` | `--sf-avatar-offline-background-color="var(--sf-surface-place)"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `--sf-avatar-offline-overlay="none"` | `--sf-avatar-offline-overlay="linear-gradient(var(--sf-on-surface-disabled) 0 0)"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `heading` | `title` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-avatar-group>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `sf-avatar-group--size-1/4` | `sf-avatar-group--size-xs` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `sf-avatar-group--size-1/3` | `sf-avatar-group--size-sm` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `sf-avatar-group--size-1/2` | `sf-avatar-group--size-md` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `fields` | `data` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-badge>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `appearance` | `type` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status` | `scheme` — solo los valores `info`, `success`, `warning`, `error` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `icon-start` | `icon-left` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `icon-end` | `icon-right` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `sf-badge--error` | `sf-badge--danger` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `icon-only` | `compact` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `sf-badge--icon-only` | `sf-badge--compact` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `appearance="tonal"`, o bien omitir el atributo (es el valor predeterminado) | `appearance="main"` con un color distinto de `error` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-breadcrumbs>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-breadcrumbs-press` | `sf-breadcrumb-click` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-button>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `appearance` | `type` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `icon-start` | `icon-left` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `icon-end` | `icon-right` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `sf-button--link` | `sf-button--ghost` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `appearance="link"` | `appearance="ghost"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="danger"` | `status="error"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `status="danger"` | `status="critical"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `height` | `spacing` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface"` | `scheme="on-surface-variant"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `sf-button--danger` | `sf-button--error` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `sf-button--ghost` | `sf-button--link` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface"` | `scheme="secondary"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `sf-button--on-surface` | `sf-button--secondary` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `sf-button--tonal sf-button--on-surface` | `sf-button--surface` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-button-copy>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `appearance="ghost"` | `appearance="link"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-button-copy-copied` | `sf-copy` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-button-copy-copy-failed` | `sf-copy-error` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-button-copy-copied` | `sf-copy-button-copied` | Se admite como alias | — |
| evento `sf-button-copy-copy-failed` | `sf-copy-button-copy-failed` | Se admite como alias | — |

#### `<sf-button-icon>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `appearance` | `type` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `kind` | `variant` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="danger"` | `status="error"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface-variant"` | `scheme="secondary"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-chat-composer>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-chat-composer-submit` | `sf-chat-send` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-composer-stop` | `sf-chat-stop` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-composer-attach` | `sf-chat-files` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-composer-detach` | `sf-chat-action` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-chat-interlocutor>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-chat-interlocutor-select` | `sf-chat-interlocutor` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-chat-message>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-chat-message-retry` | `sf-chat-action` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `display` | `view` | Se admite como alias | 2026-12-01 |

#### `<sf-chat-threads>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-threads-open` | `sf-thread-list-select` | Se admite como alias | — |
| evento `sf-chat-threads-restore` | `sf-thread-list-unarchive` | Se admite como alias | — |
| evento `sf-chat-threads-apply` | `sf-thread-list-action` | Se admite como alias | — |
| evento `sf-chat-threads-toggle` | `sf-thread-list-view` | Se admite como alias | — |
| evento `sf-chat-threads-create` | `sf-thread-list-create` | Se admite como alias | — |
| evento `sf-chat-threads-open` | `sf-thread-list-open` | Se admite como alias | — |
| evento `sf-chat-threads-rename` | `sf-thread-list-rename` | Se admite como alias | — |
| evento `sf-chat-threads-archive` | `sf-thread-list-archive` | Se admite como alias | — |
| evento `sf-chat-threads-restore` | `sf-thread-list-restore` | Se admite como alias | — |
| evento `sf-chat-threads-apply` | `sf-thread-list-apply` | Se admite como alias | — |
| evento `sf-chat-threads-load-more` | `sf-thread-list-load-more` | Se admite como alias | — |
| evento `sf-chat-threads-toggle` | `sf-thread-list-toggle` | Se admite como alias | — |

#### `<sf-chat-window>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-chat-window-open` | `chat-port:open` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-load-more` | `chat-port:older` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-submit` | `chat-port:send` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-retry` | `chat-port:retry` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-save` | `chat-port:edit` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-delete` | `chat-port:delete` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-read` | `chat-port:read` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-rate` | `chat-port:rate` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-retry` | `chat-port:file-retry` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-answer` | `chat-port:decide` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-check` | `chat-port:check` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-stop` | `chat-port:stop` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-create` | `chat-port:create` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-rename` | `chat-port:rename` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-archive` | `chat-port:archive` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-select` | `chat-port:interlocutor` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-open` | `chat-window:view` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-load-more` | `chat-window:more` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-query` | `chat-window:search` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-pin` | `chat-window:pin` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-attach` | `chat-window:attach` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-detach` | `chat-window:detach` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-open` | `chat-window:files` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-chat-window-delete` | `chat-window:file-remove` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-checkbox>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `invalid` | `error` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-confirm>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status` | `destructive` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| Se añaden `state="waiting"` y el atributo `waiting-text` | Estados existentes: `open`, `pending`, `accepted`, `declined`, `expired` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-confirm-change>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| Se añaden `state="waiting"` y el atributo `waiting-text` | Estados existentes: `open`, `pending`, `accepted`, `declined`, `expired` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-confirm-change-answer` | `sf-change-confirm-accept` | Se admite como alias | — |
| evento `sf-confirm-change-answer` | `sf-change-confirm-decline` | Se admite como alias | — |
| evento `sf-confirm-change-expired` | `sf-change-confirm-expire` | Se admite como alias | — |
| evento `sf-confirm-change-answer` | `sf-change-confirm-answer` | Se admite como alias | — |
| evento `sf-confirm-change-expired` | `sf-change-confirm-expired` | Se admite como alias | — |

#### `<sf-contents>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `layout="sheet"` | `layout="compact"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-drawer>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `size="1/2"` | `size="small"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `size="1"` | `size="medium"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="large"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `placement="inline-start"` | `placement="left"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `placement="inline-end"` | `placement="right"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-drawer-open` | `drawer:before-open` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-drawer-opened` | `drawer:after-open` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-drawer-close` | `drawer:before-close` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-drawer-closed` | `drawer:after-close` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-drawer-snapped` | `drawer:snap` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-dropdown>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `appearance` | `type` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `appearance="bordered"` | `appearance="outlined"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `appearance=band fill="--sf-surface-container-low (8)"` | `appearance=band fill="--sf-surface-container (12)"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `change` | `sf-dropdown:change` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-field-reset` | `sf-field:reset` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-editor-inline>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-editor-inline-input` | `sf-inline-edit-input` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-editor-inline-change` | `sf-inline-edit-commit` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-editor-inline-cancel` | `sf-inline-edit-cancel` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-editor-inline-input` | `sf-inline-editor-input` | Se admite como alias | — |
| evento `sf-editor-inline-change` | `sf-inline-editor-change` | Se admite como alias | — |
| evento `sf-editor-inline-cancel` | `sf-inline-editor-cancel` | Se admite como alias | — |

#### `<sf-editor-overlay>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-editor-overlay-apply` | `sf-composition-overlay-action` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-editor-overlay-change` | `sf-composition-overlay-edit` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-editor-overlay-select` | `sf-composition-overlay-select` | Se admite como alias | — |
| evento `sf-editor-overlay-apply` | `sf-composition-overlay-apply` | Se admite como alias | — |
| evento `sf-editor-overlay-insert` | `sf-composition-overlay-insert` | Se admite como alias | — |
| evento `sf-editor-overlay-move` | `sf-composition-overlay-move` | Se admite como alias | — |
| evento `sf-editor-overlay-change` | `sf-composition-overlay-change` | Se admite como alias | — |
| evento `sf-editor-overlay-open` | `sf-composition-overlay-open` | Se admite como alias | — |

#### `<sf-empty-state>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `heading` | `title` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-file-download>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `file-type` | `icon` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-file-download-request` | `sf-download-file:click` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-file-download-request` | `sf-download-file-download` | Se admite como alias | — |
| evento `sf-file-download-retry` | `sf-download-file-retry` | Se admite como alias | — |
| evento `sf-file-download-request` | `sf-file-download-download` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-file-download-request` | `sf-download-file-request` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-file-download-cancel` | `sf-download-file-cancel` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-file-preview>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `kind` | `type` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `file-size` | `size` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `kind="auto"` | `kind="default"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `target=""` (predeterminado, misma pestaña) | `target="_blank"` de forma predeterminada | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-file-preview-download` | `sf-file-preview:download` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-file-preview-detach` | `sf-file-preview:remove` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `file-name` | `name` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-file-upload>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `size="1/2"` | `size="1/3"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-finished` | `sf-file-upload:complete` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-attached` | `sf-file-upload:file-add` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-completed` | `sf-file-upload:file-complete` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-failed` | `sf-file-upload:file-error` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-rejected` | `sf-file-upload:reject` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-detach` | `sf-file-upload:remove` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-retry` | `sf-file-upload:retry` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-file-upload-attach` | `sf-file-upload:select` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-form>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `fields[].width="short"` | `fields[].width="s"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `fields[].width="medium"` | `fields[].width="m"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-gallery>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `lightbox-class` | `root-class` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `dots-type="primary-container"` | `dots-type="primary-dark"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `change` | `sf-change` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-gallery-closed` | `sf-close` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-gallery-opened` | `sf-open` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `backdrop-blur` | `blur` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| — | `modal-id` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `text` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `arrows` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `dots` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `thumbs` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `space-between` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `speed` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `button-type` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `button-size` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `dots-type` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `dots-size` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `thumbs-class` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `thumb-class` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `slide-class` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `inline-class` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `overlay` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `show-header` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `show-close` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `close-on-esc` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `close-on-overlay` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `preserve-scroll-gap` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `position` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `fullscreen` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `width` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `height` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `blur-type` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `overlay-class` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `close-class` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `surface-class` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `surface-padding` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `panel-class` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `header-class` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `body-class` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `content-class` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `footer-class` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `getModal()` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2026-12-01 |
| — | `getInlineSlider()` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2026-12-01 |
| — | `getLightboxSlider()` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-header-page>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-header-page-toggle` | `sf-page-header-star` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-header-page-toggle` | `sf-page-header-toggle` | Se admite como alias | — |

#### `<sf-header-site>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `collapse <step> fit`: desde ese punto, la barra se adapta a la fila en el orden definido en C372 | `collapse <step>`: el `sf-menu` de navegación mueve secciones al menú «Más» y mantiene intactas las herramientas | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-header-site-open` | `sf-site-header-open` | Se admite como alias | — |
| evento `sf-header-site-opened` | `sf-site-header-opened` | Se admite como alias | — |
| evento `sf-header-site-close` | `sf-site-header-close` | Se admite como alias | — |
| evento `sf-header-site-closed` | `sf-site-header-closed` | Se admite como alias | — |

#### `<sf-help-mark>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-help-mark-opened` | `sf-help-mark-open` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-help-mark-closed` | `sf-help-mark-close` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-icon>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `type="outlined"` | `type="rounded"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `type="outlined"` | `type="sharp"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `type="outlined"` | `type="shape"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `data-sf-icon-scale="ladder" size="1/3"` | `size="1"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `data-sf-icon-scale="ladder" size="1/2"` | `size="2"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `data-sf-icon-scale="ladder" size="1"` | `size="3"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `data-sf-icon-scale="ladder" size="1/3"` (14 px no tiene grado propio; el mínimo aplicable es 16 px) | `size="1/2"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `data-sf-icon-scale="ladder" size="1/3"` (12 px no tiene grado equivalente en esta migración; se usan 16 px) | `size="1/3"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `data-sf-icon-scale="ladder" size="1/4"` (se conservan los 12 px) | `size="1/4"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-input>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `appearance` | `type` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-field-reset` | `sf-field:reset` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `invalid` | `error` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `icon-start` | `left-icon` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `text-end` | `right-text` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-input-code>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-input-code-completed` | `sf-code-input:complete` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-input-code-completed` | `sf-code-input-completed` | Se admite como alias | — |
| `invalid` | `error` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-input-color>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-field-reset` | `sf-field:reset` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-input-country>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `fixed-country` | `multi-country="false"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `fixed-mask` | `use-country-masks="false"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `hide-code` | `show-code="false"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `eager-flags` | `lazy-flags="false"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-input-date>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `icon-start` | `left-icon` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `size` | `input-size` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `appearance` | `input-type` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `change` | `sf-datepicker-change` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `change` | `sf-change` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-input-image>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-input-image-attach` | `sf-image-field:select` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-input-image-detach` | `sf-image-field:remove` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-input-image-rejected` | `sf-image-field:reject` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-input-image-attach` | `sf-image-field-attach` | Se admite como alias | — |
| evento `sf-input-image-detach` | `sf-image-field-detach` | Se admite como alias | — |
| evento `sf-input-image-library` | `sf-image-field-library` | Se admite como alias | — |
| evento `sf-input-image-rejected` | `sf-image-field-rejected` | Se admite como alias | — |
| `invalid` | `error` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-input-lookup>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-input-lookup-create` | `sf-lookup-create` | Se admite como alias | — |

#### `<sf-input-quantity>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-field-reset` | `sf-field:reset` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-input-quantity-remove` | `sf-quantity-remove` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `invalid` | `error` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-input-textarea>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `appearance` | `type` | Se admite por compatibilidad | — |
| evento `sf-field-reset` | `sf-field:reset` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `spell-check` | `spellcheck` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `invalid` | `error` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-language>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `labels="code"` | `compact` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `shrink="code"`: muestra el código y la flecha mientras está activo `data-shrunk` | el botón que muestra el código nunca se contrae | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-list>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `sf-pagination appearance="more"` | `has-more` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `requestMore()` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `moreFailed()` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `sf-list-load-more` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-list-attention>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `data-sf-density` | `size` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-list-description>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `.sf-list-description-empty` usa `--sf-on-surface-not-set` | `.sf-list-description-empty` usa el color de la etiqueta | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-list-item>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `kind` | `type` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-list-item-open` | `sf-list-item-activate` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-list-timeline>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `data-sf-density` | `density` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-mail-library>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-menu>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `appearance="rail"` | `appearance="compact"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `sf-menu--rail` | `sf-menu--compact` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `first-level="rail"` | `appearance="rail"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-menu-navigate` | `sf-menu:navigate` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-menu-toggle` | `sf-menu:toggle` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-menu-context>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `entries.status="danger"` | `entries.status="error"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-menu-context-select` | `sf-context-menu-select` | Se admite como alias | — |
| evento `sf-menu-context-change` | `sf-context-menu-change` | Se admite como alias | — |
| evento `sf-menu-context-changed` | `sf-context-menu-changed` | Se admite como alias | — |
| evento `sf-menu-context-reset` | `sf-context-menu-reset` | Se admite como alias | — |
| evento `sf-menu-context-open` | `sf-context-menu-open` | Se admite como alias | — |
| evento `sf-menu-context-opened` | `sf-context-menu-opened` | Se admite como alias | — |
| evento `sf-menu-context-close` | `sf-context-menu-close` | Se admite como alias | — |
| evento `sf-menu-context-closed` | `sf-context-menu-closed` | Se admite como alias | — |
| evento `sf-menu-context-search` | `sf-context-menu-search` | Se admite como alias | — |
| evento `sf-menu-context-tab` | `sf-context-menu-tab` | Se admite como alias | — |
| — | `position` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | — |
| — | `tooltip` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | — |
| — | `tabs` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-modal>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `sf-modal--position-center` | `sf-modal--positon-center` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-left` | `sf-modal--positon-left` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-right` | `sf-modal--positon-right` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-inline-start` | `sf-modal--positon-inline-start` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-inline-end` | `sf-modal--positon-inline-end` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-top` | `sf-modal--positon-top` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-bottom` | `sf-modal--positon-bottom` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-closed` | `modal:after-close` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-minimized` | `modal:after-hide` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-opened` | `modal:after-open` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-expanded` | `modal:after-show` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-close` | `modal:before-close` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-minimize` | `modal:before-hide` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-open` | `modal:before-open` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-expand` | `modal:before-show` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-content-upload` | `modal:before-content-upload` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-modal-content-uploaded` | `modal:after-content-upload` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `backdrop-blur` | `blur` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `minimizable` | `hide` | Se admite como alias | 2026-12-01 |
| `dismissible` | `unclose` | Se admite como alias | 2026-12-01 |

#### `<sf-pager>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `appearance="sf-wizard"` | `appearance="steps"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-pagination>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `appearance="field"` | `appearance="(none)"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `appearance="more"` | `top` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-pagination-apply` | `sf-action-apply` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-pagination-action-change` | `sf-action-change` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-pagination-action-for-all-change` | `sf-action-for-all-change` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-pagination-count` | `sf-count-request` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-pagination-change` | `sf-page-change` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-pagination-size-change` | `sf-page-size-change` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-pagination-selection-clear` | `sf-selection-clear` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-pagination-load-more` | `sf-show-more` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| — | `bottom` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `top-class` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `bottom-class` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `pages-label` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `total-label` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `selected-label` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `selected-count` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `page-sizes` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `show-page-size` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `show-actions` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `actions` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `action` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `action-apply-text` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `show-action-for-all` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `action-for-all` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `action-for-all-label` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `actions-label` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `action-choose-label` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `actions-region-label` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `clear-selection-label` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-size-change` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-selection-clear` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-action-change` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-action-for-all-change` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-apply` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-popover>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `surface-role` | `role` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-profile-picker>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-profile-picker-select` | `sf-profile-select` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-profile-picker-create` | `sf-profile-create` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-profile-picker-rename` | `sf-profile-rename` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-profile-picker-delete` | `sf-profile-delete` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-profile-picker-reset` | `sf-profile-reset` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-progress-bar>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `status` | `tone` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="primary"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `text-position="top"` | `text-position="bottom"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `text-position="inline-end"` | `text-position="right"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-ring>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="(no status)"` | `status="primary"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-run>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `look="row"` | `look="compact"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-scale>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `status` | `tone` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="primary"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-radio>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `invalid` | `error` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-resizer>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-resizer-resize` | `sf-resize` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-segmented>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `appearance="track"` | `appearance="segmented"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `appearance="buttons"` | `appearance="default"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `height` | `spacing` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `change` | `sf-button-group-change` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | Se admite como alias | — |

#### `<sf-settings>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| la cabecera mide lo mismo que el campo de búsqueda (48 / 40 / 40) y el botón de cierre se alinea con las casillas | cabecera de 45 / 41 / 37 y botón de cierre desplazado 8 px respecto a las casillas | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-skeleton>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `kind` | `variant` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-slider>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `dots-type="primary-container"` | `dots-type="primary-dark"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `change` | `sf-slide-change` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-slider-range>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `value-display` | `label="none\|text\|tooltip"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `precision` | `decimals` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `change` | `sf-range-slider-change` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `change` | `onSliderChange` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `prefix-text` | `prefix` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| — | `text-position` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | — |

#### `<sf-sortable>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-sortable-move` | `sf-sortable-intent` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-spinner>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `kind` | `variant` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `size` | `width` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `size` | `height` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `size` | `stroke-width` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `size` | `dot-radius` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `kind="arc"` | `kind="breathing"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `kind="arc"` | `kind="comet"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `kind="arc"` | `kind="dots"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-steps>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `items.state="done"` | `items.state="completed"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `items.state="ahead"` | `items.state="default"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `items="items as JSON [{label, state}]"` | `items="label::flag\|label"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `items[i].state = "error"` | `error-step` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-steps-change` | `sf-step-change` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| — | `separator-icon` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | — |

#### `<sf-switch>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-field-reset` | `sf-field:reset` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-tabs>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `type="underline"` | `type="full"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `scheme="(none)"` | `scheme="outline"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `scheme="(none)"` | `scheme="link"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-tabs-change` | `sf-tab-change` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| — | `scheme` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-tag>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `kind` | `type` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status` | `type` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `kind="default"` | `kind="quantity"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `height` | `spacing` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `sf-tag--appearance-outline` | `sf-tag--appearance-surface` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| `kind="checkbox"` | `kind="(none) as a toggle"` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-tag-close` | `close` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-tile-metric>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-toast>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `status` | `type` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="default"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `status="info"` | `status="primary"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `sf-toast--neutral` | `sf-toast--default` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `sf-toast--info` | `sf-toast--primary` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-tooltip>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `appearance` | `type` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-tree>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `selection="one"` | `selection="single"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `selection="many"` | `selection="multiple"` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-tree-select` | `sf-tree-selection-change` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-tree-move` | `sf-tree-records-drop` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-tree-attach` | `sf-tree-files-drop` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-tree-open` | `sf-tree-item-click` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-tree-toggle` | `sf-tree-item-toggle` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-tree-item>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `kind` | `type` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| evento `sf-tree-item-open` | `sf-tree-item-click` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |
| `label` | `text` | Se admite y su uso se registra en `SF.deprecations` | 2026-12-01 |

#### `<sf-view>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| `columns[].list` | `list-roles` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-view-tree` | `sf-table-tree-intent` | Se admite como alias | — |
| evento `sf-view-open` | `sf-data-view-open` | Se admite como alias | — |
| evento `sf-view-deleted` | `sf-data-view-deleted` | Se admite como alias | — |
| evento `sf-view-answer` | `sf-data-view-answer` | Se admite como alias | — |
| evento `sf-view-state` | `sf-data-view-state` | Se admite como alias | — |
| evento `sf-view-tree` | `sf-data-view-tree` | Se admite como alias | — |
| evento `sf-view-files-drop` | `sf-data-view-files-drop` | Se admite como alias | — |
| evento `sf-view-save` | `sf-data-view-saved-view-intent` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-view-save` | `sf-view-saved-view-intent` | Se admite y su uso se registra en `SF.deprecations` | 2027-01-01 |
| evento `sf-view-list-open` | `sf-data-view-list-open` | Se admite como alias | — |

#### `<sf-view-properties>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-view-properties-delete` | `sf-property-view-delete-record` | Se admite como alias | — |
| evento `sf-view-properties-open` | `sf-property-view-open-record` | Se admite como alias | — |
| evento `sf-view-properties-close` | `sf-property-view-close` | Se admite como alias | — |
| evento `sf-view-properties-open-full` | `sf-property-view-open-full` | Se admite como alias | — |
| evento `sf-view-properties-saved` | `sf-property-view-saved` | Se admite como alias | — |
| evento `sf-view-properties-failed` | `sf-property-view-failed` | Se admite como alias | — |
| evento `sf-view-properties-open` | `sf-property-view-open` | Se admite como alias | — |
| evento `sf-view-properties-delete` | `sf-property-view-delete` | Se admite como alias | — |
| evento `sf-view-properties-created` | `sf-property-view-created` | Se admite como alias | — |
| evento `sf-view-properties-cancel` | `sf-property-view-cancel` | Se admite como alias | — |
| evento `sf-view-properties-state` | `sf-property-view-state` | Se admite como alias | — |
| evento `sf-view-properties-address-copy` | `sf-property-view-address-copy` | Se admite como alias | — |
| evento `sf-view-properties-favourite` | `sf-property-view-favourite` | Se admite como alias | — |
| — | `unplaced-hint-text` | Retirado: no tiene efecto y su uso se registra en `SF.deprecations` | — |
| — | `panel-width` | Se lee por compatibilidad y su uso se registra en `SF.deprecations` | 2027-01-01 |

#### `<sf-view-table>`

| Nombre | Nombre anterior | Estado | Se retirará después del |
|:---|:---|:---|:---|
| evento `sf-view-table-select` | `sf-port-output` | Se admite como alias | — |
| evento `sf-view-table-apply` | `sf-table-action-intent` | Se admite como alias | — |
| evento `sf-view-table-save` | `sf-table-column-settings-change` | Se admite como alias | — |
| evento `sf-view-table-create` | `sf-table-create-intent` | Se admite como alias | — |
| evento `sf-view-table-query` | `sf-table-query-intent` | Se admite como alias | — |
| evento `sf-view-table-refresh` | `sf-table-retry` | Se admite como alias | — |
| evento `sf-view-table-expand` | `sf-table-tree-toggle` | Se admite como alias | — |
| evento `sf-view-table-load-more` | `sf-table-tree-more` | Se admite como alias | — |
| evento `sf-view-table-move` | `sf-table-rows-reorder` | Se admite como alias | — |
| evento `sf-view-table-save` | `sf-table:column-settings-change` | Se admite como alias | — |
| evento `sf-view-table-save` | `onColumnSettingsChange` | Se admite como alias | — |
| evento `sf-view-table-search-change` | `onSearchEnd` | Se admite como alias | — |
| evento `sf-view-table-template-save` | `onTemplateSave` | Se admite como alias | — |
| evento `sf-view-table-filter-change` | `onFilterUpdate` | Se admite como alias | — |
| evento `sf-view-table-select` | `sf-table-select` | Se admite como alias | — |
| evento `sf-view-table-apply` | `sf-table-apply` | Se admite como alias | — |
| evento `sf-view-table-save` | `sf-table-save` | Se admite como alias | — |
| evento `sf-view-table-column-settings-reset` | `sf-table-column-settings-reset` | Se admite como alias | — |
| evento `sf-view-table-create` | `sf-table-create` | Se admite como alias | — |
| evento `sf-view-table-filter-change` | `sf-table-filter-change` | Se admite como alias | — |
| evento `sf-view-table-query` | `sf-table-query` | Se admite como alias | — |
| evento `sf-view-table-refresh` | `sf-table-refresh` | Se admite como alias | — |
| evento `sf-view-table-search-change` | `sf-table-search-change` | Se admite como alias | — |
| evento `sf-view-table-sort-change` | `sf-table-sort-change` | Se admite como alias | — |
| evento `sf-view-table-template-delete` | `sf-table-template-delete` | Se admite como alias | — |
| evento `sf-view-table-template-save` | `sf-table-template-save` | Se admite como alias | — |
| evento `sf-view-table-template-select` | `sf-table-template-select` | Se admite como alias | — |
| evento `sf-view-table-toolbar-action` | `sf-table-toolbar-action` | Se admite como alias | — |
| evento `sf-view-table-reference-open` | `sf-table-reference-open` | Se admite como alias | — |
| evento `sf-view-table-expand` | `sf-table-expand` | Se admite como alias | — |
| evento `sf-view-table-load-more` | `sf-table-load-more` | Se admite como alias | — |
| evento `sf-view-table-rows-drag` | `sf-table-rows-drag` | Se admite como alias | — |
| evento `sf-view-table-move` | `sf-table-move` | Se admite como alias | — |
| evento `sf-view-table-cell-set` | `sf-table-cell-set` | Se admite como alias | — |
| evento `sf-view-table-view-change` | `sf-table-view-change` | Se admite como alias | — |
| evento `sf-view-table-window` | `sf-table-window` | Se admite como alias | — |

## Véase también

- [En la página ](/es/guide/smart-components/page/) se explica cómo escuchar eventos en el elemento.
- [Datos del servidor ](/es/guide/smart-components/data/) describen las respuestas del anfitrión y los estados de los datos.
- [Checks](/es/guide/smart-components/quality/) cubren la validación del nombre.
