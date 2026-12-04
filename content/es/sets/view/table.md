---
title: "Tabla"
description: "Colección del servidor en forma de tabla con búsqueda, filtros, selección de filas, acciones, configuración de columnas y paginación."
---

# Tabla

:badge[sf-view]{variant=outline scheme=on-surface size=1/2} :badge[1.41.1]{variant=outline scheme=on-surface size=1/2} :badge[sf-view-table]{variant=outline scheme=on-surface size=1/2} :badge[1.40.1]{variant=outline scheme=on-surface size=1/2}

La vista de datos muestra registros como productos, pedidos o usuarios en una tabla. Sobre ella aparecen la búsqueda y los filtros. Cada fila ofrece selección y acciones, y debajo están los controles de paginación. El usuario puede personalizar las columnas. Es adecuada para listas administrativas en las que se comparan muchos registros por sus campos. La aplicación gestiona los datos, los permisos y las acciones. `<sf-view-table>` presenta los datos que recibe y comunica las intenciones del usuario mediante eventos. `<sf-view>` envuelve la tabla y la conecta a la aplicación mediante un puerto. Ambos componentes forman parte del conjunto `view`.

**Componente del conjunto `view`.** Se distribuye con [SIMAI View](/es/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) bajo la licencia [Pro](/es/sets/licence/). Consulta las versiones de sus componentes en [Vistas de datos](/es/sets/view/#versión-del-conjunto).

## Ejemplo

:::example {id="smart-components/table/overview" label="Colección de proyectos"}
:::

## Uso

### Conectar un conjunto

Los elementos `<sf-view-table>` y `<sf-view>` se distribuyen con el conjunto `view` bajo licencia Pro (PolyForm Small Business 1.0.0 o PolyForm Noncommercial 1.0.0, con licencia comercial de SIMAI disponible bajo solicitud). Para cargarlos, añade una línea al script del núcleo:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

El conjunto también incluye [`<sf-view-properties>`](/es/sets/view/properties/), el tablero, las tarjetas y el calendario. Consulta [Conectar un conjunto](/es/sets/connect/). Si tu proyecto utiliza una versión fijada del paquete anterior `pro`, sigue las instrucciones de [Pro](/es/pro/) para conectar tu copia.

### Nombre y clave de configuración

`aria-label` proporciona el nombre accesible obligatorio de la región de tabla. `table-settings-key` indica la clave para guardar las preferencias de columnas del usuario. Si se omite, se usa `id` del elemento y, en ausencia de `id`, el número de la instancia en la página. Asigna una clave explícita si la tabla aparece en varias páginas.

### Columnas y filas

Pasa los datos mediante los métodos: `setColumns(columns)` define las columnas autorizadas, `setRows(rows)` los registros actuales, `setTableData(patch)` actualiza varias partes a la vez y `addRows(rows)` añade otra página en el modo «Mostrar más». Cada columna necesita un `key` estable y cada fila un `id` estable.

La columna de `sortable: true` se ordena pulsando en el título. La tabla de fila no puede mover: envía `sf-view-table-sort-change` desde `{key, direction}` (`asc`, `desc` o `null`), la aplicación carga los datos clasificados y muestra la clasificación actual a través de `setSort(key, direction)`.

### Estado de los datos

`data-state` o `setDataState(state)` indica el estado de los datos: `loading`, `populated`, `empty` o `error`. El valor predeterminado es `auto`. Con filas se muestra la tabla y sin ellas aparece el estado vacío. Durante una recarga, las filas existentes siguen visibles y se atenúan. En el estado `error`, el botón para reintentar emite `sf-view-table-refresh`. Personaliza los textos con `loading-text`, `empty-text`, `error-text` y `retry-text`. Por defecto se usa el idioma de la página. `loading-text` se anuncia al lector de pantalla mientras se muestra el esqueleto de carga.

### Partes de la vista

Los atributos booleanos controlan las partes de la vista: `toolbar` la barra de herramientas, `selectable` la selección de filas y las acciones colectivas, `settings` las opciones de columna, `actions` las acciones de fila y el botón «Crear», y `row-actions` únicamente la columna de acciones, manteniendo el botón «Crear». Activa la paginación integrada con `pagin`. `pagination-total`, `pagination-page-size` y `page-sizes` definen el total de registros, el tamaño de página y los tamaños disponibles. Sus eventos `sf-pagination-change`, `sf-pagination-size-change` y `sf-pagination-load-more` proceden de [Paginación](/es/smart/navigation/pagination/). Usa `vertical-scroll="page"` para que se desplace toda la página. `context-menu-columns` distribuye las opciones del menú en entre una y cuatro columnas.

El atributo `chrome` de `<sf-view>` enumera sus partes: `toolbar`, `pagination`, `select` y `settings`. Si se omite, todas están activas. `toolbar` proporciona una barra de búsqueda de reserva. Si colocas una `<sf-view-table>` con su propia barra de herramientas en la ranura `content`, se oculta la barra de reserva. Si falta `toolbar` en `chrome`, la vista asigna `layout="table"` a la tabla. En pantallas estrechas, la lista conserva el `layout="auto"` indicado directamente en la tabla.

El área de presentación se denomina `aria-label` mismo `<sf-view>`; sin él, la presentación general de datos. La cadena de páginas de & Todo lo; aparece después de la primera respuesta de la aplicación y está oculta hasta que la lista se carga, cuando se ha fallado y se ha denegado el acceso.

### Búsqueda y filtros

La búsqueda espera una pausa en la escritura y emite `sf-view-table-search-change` con el texto de consulta en `event.detail.search`. `setFilterFields(fields)` proporciona los campos y operadores permitidos. Al aplicar un filtro se emite `sf-view-table-filter-change`. El campo `event.detail` contiene la plantilla (`templateKey`, `templateLabel`), los valores `values` y las etiquetas `tags`. `getFilterPayload()` permite recuperar el mismo objeto en cualquier momento.

Las opciones de los campos `multi-select` y `single-select` pueden mostrarse con etiquetas de color como las de las celdas: `templateParams: {badge: true}`, el color de x en `option.color` (esquema Framework o hexa), el icono de `option.icon`.

El filtro de archivo ofrece imágenes, documentos, archivos comprimidos y otros tipos. El filtro de color muestra las opciones de la paleta como muestras. Ambos envían los valores seleccionados con el operador `in`. La aplicación define qué archivos pertenecen a cada tipo. Si el campo no incluye una paleta, se busca el color como texto. El filtro de texto lleva la etiqueta «Contiene…».

Las celdas de columna y los elementos de filtro por tipo de propiedades dibujan el conjunto general descrito en el capítulo [Paul por tipo de propiedades](/es/guide/smart-components/field-renderers/).

### Acciones y creación de registros

Las acciones sobre una o varias filas emiten `sf-view-table-apply` con `{action, scope, ids, revisions}`. El valor de `scope` es `entry` para una fila o `selection` para las seleccionadas. `revisions` indica las revisiones por identificador de registro. La vista toma las acciones integradas `view` (ojo), `edit` (lápiz) y `delete` del catálogo de la tabla. «Eliminar» usa el color de error incluso si la aplicación no define esa acción en su catálogo. `setBulkActions(actions)` define las acciones colectivas, que permanecen deshabilitadas sin selección. `getSelectedRecordIds()` devuelve los identificadores seleccionados.

El botón Crear lo envía `sf-view-table-create` desde `{item: null}`; `setCreateItems([{id, name}])` le añade un menú, y la selección de un párrafo aparece como `{item: id}`. `setToolbarActions(items)` añade sus propias acciones en el menú de la barra de herramientas; la selección envía el `sf-view-table-toolbar-action` cancelado desde `{action, href}`, y sin `preventDefault()` el componente pasa a `href` del mismo sitio.

En `<sf-view>`, la capacidad `create-record` del adaptador habilita la acción «Crear». El puerto no transmite un permiso de creación independiente. La aplicación anuncia `create-record` en el adaptador que prepara para ese usuario y responde a `view.create_record` con `refused` si carece de permiso.

### Tabla o lista

`layout` controla la presentación. `table` muestra una tabla (opción predeterminada), `list` una lista compacta y `auto` cambia de tabla a lista cuando el contenedor queda por debajo de `list-below`. Una tabla junto a un panel abierto también puede pasar a lista. Cuando `<sf-view>` muestra la barra de herramientas, asigna `auto` a su tabla. La lista integrada sin barra conserva la presentación de tabla. Si la aplicación ya indicó `layout` directamente en `<sf-view-table>`, se respeta ese valor.

En la lista compacta, cada registro muestra una casilla de selección si tiene `selectable`, un título, varios campos con sus etiquetas y el menú de la fila. El título procede de la columna con `role: 'title'` o, en su defecto, de la primera columna de datos. `priority` determina la prioridad: los valores más bajos aparecen primero. Las columnas sin `priority` se añaden después en su orden original. `list-fields` define el número de campos, tres por defecto. Abre el registro para consultar el resto, igual que en la tabla.

:::example {id="smart-components/table/list" label="Lista compacta con dos campos prioritarios"}
:::

La barra de la lista ocupa una fila con el buscador y los botones de filtro, orden (si hay columnas ordenables) y creación. El botón de filtro indica el número de condiciones activas. Estas aparecen debajo como etiquetas que se pueden quitar en una fila con desplazamiento horizontal. El filtro se abre en un panel de pantalla completa.

### Árbol

Un adaptador con `tree` puede responder con un árbol y `<sf-view>` presenta los registros por niveles. La respuesta inicial contiene `tree: {mode: 'tree', parent: null}` y las raíces. Cada registro incluye `has_children`. Expandir un nodo genera la intención `tree.expand` con el `id` del nodo. El adaptador devuelve los hijos con `tree.parent` igual a ese `id`. Los niveles largos se paginan: `tree.has_next` y `tree.cursor` añaden «Mostrar más» al final de ese nivel para pedir la página siguiente. El árbol usa esta navegación en lugar de la paginación general. El modo `flat` es una lista ordinaria. El modo `flattened` muestra los resultados de buscar o filtrar el árbol. Cada registro incluye `path`, la ruta desde la raíz, que la lista compacta muestra bajo el título.

El árbol aparece en la columna de título (`role: 'title'`) o en la primera columna de datos. La sangría indica el nivel de la fila. Los nodos con hijos tienen un botón de expansión. El icono utiliza `icon` y `icon_expanded` del registro. Por defecto se muestra una carpeta para los nodos con hijos y un documento para las hojas. Los campos `icon` y `icon_expanded` están disponibles desde la versión 1.9.0 del puerto.

La capacidad `tree-move` permite mover nodos. La acción `move` de `actions` abre el selector de destino. La vista pregunta al adaptador mediante `node.targets` qué nodos pueden ser el padre y muestra las opciones permitidas, incluida la raíz si se admite. A continuación envía `node.move` con el nuevo `parent`, la posición `index` si se admite reordenar, y la revisión del registro. La acción `create` crea un registro dentro del nodo y envía `view.create_record` con `parent`. Las acciones solo aparecen en registros que las incluyan en `actions`.

`<sf-view-table>` presenta el árbol. `<sf-view>` proporciona las filas con `__tree`. El botón de un nodo emite `sf-view-table-expand` con `{id, expanded}` y «Mostrar más» emite `sf-view-table-load-more` con `{direction, parent, cursor}`. La vista responde a ambos. Las intenciones del árbol se comunican mediante `sf-data-view-tree` con `{intent, payload}`. Los métodos `expandNode(id)`, `collapseNode(id)`, `loadMoreNodes(parent, cursor)` y `openMoveDialog(record)` permiten realizar las mismas operaciones desde el código.

### Ancho y orden de las columnas

**Anchura.** Arrastra la divisoria entre encabezados. Una zona de agarre invisible facilita seleccionarla. El cursor cambia a `col-resize` y una línea sobre las filas indica el borde de la columna al pasar el puntero o arrastrar. El control tiene el nombre accesible «Cambiar la anchura de la columna: …». Accede con `Tab` y cambia la anchura con `ArrowLeft` y `ArrowRight`. `minWidth` y `maxWidth` de la columna fijan los límites.

**Orden.** Arrastra el encabezado para mover la columna. La columna se atenúa y un contorno discontinuo indica el destino a lo largo de toda la tabla. Una columna fijada solo se puede mover entre las fijadas, y las demás entre las que no lo están. Soltar el encabezado no activa la ordenación de datos. Con el teclado, cambia el orden en la lista de columnas de la configuración. La columna de acciones tiene una posición y una anchura fijas.

Los encabezados se arrastran mediante `SF.Sortable.attach` (consulta [Columnas de la tabla](/es/smart/editor/sortable/#columnas-de-la-tabla-sf-sortable-attach)). La tabla carga `sf-sortable` al iniciar el primer arrastre. Cada cambio de anchura u orden se comunica mediante `sf-view-table-save` con `kind: 'columns'`, como se describe a continuación.

### Arrastrar filas y archivos

- `drag-rows` es una línea que puede sacar de la tabla como una entrada: una entrada de fila o todas las entradas seleccionadas, si la cadena está entre ellas. El inicio de arrastrar indica `sf-view-table-rows-drag` con `{ids, source}`. Por ejemplo, [el árbol](/es/smart/navigation/tree/) con `accept-records` Ö así se colocan en las carpetas.
- `row-reorder` permite reordenar filas arrastrándolas dentro de la lista. Una marca indica el destino. Al soltar, se emite `sf-view-table-move` con `{ids, before, order}`: identificadores movidos, fila ante la que se han colocado (`null` para el final) y orden completo resultante. Si el orden no cambia, no se emite ningún evento. La aplicación guarda el orden. En `<sf-view>`, lo hace a través del puerto. Consulta [Reordenar filas y editar celdas](#reordenar-filas-y-editar-el-contenido-de-una-celda).
- Con `accept-files` en `<sf-view>`, puedes arrastrar archivos desde el equipo hasta la vista. Aparece una zona de destino y, al soltarlos, se emite `sf-data-view-files-drop` con `{files}`. La aplicación carga los archivos.

### Casillas de las celdas

Con `inline-edit`, la celda lógica de la columna de `type: 'boolean'` se convierte en una casilla si la entrada llama el campo de la columna en su lista de `editable`. Así que la aplicación decide por cada entrada que una persona puede cambiar:

```js
table.setColumns([
  {key: 'title', label: 'Nombre'},
  {key: 'published', label: 'Publicado', type: 'boolean'}
]);
table.setRows([
  {id: 7, title: 'Informe trimestral', published: true, editable: ['published'], revision: 'r12'},
  {id: 8, title: 'Borrador', published: false, editable: []}
]);
```

El botón de la casilla envía `sf-view-table-cell-set` desde `{id, key, value, revision}`; mientras la aplicación responde, la opción está desactivada. La tabla no guarda el valor: la línea reescribirá lo que la aplicación ha respondido. En `<sf-view>`, la entrada de la celda pasa por el puerto de la sala ([Cambiar filas y escribir en la celda ](#reordenar-filas-y-editar-el-contenido-de-una-celda)).

Los botones de acción de línea predeterminados se pueden ver en la línea debajo del índice, en el foco o en la línea actual (`row-actions-visible="hover"`); `always` los muestra en todas las líneas.

### Estados vacíos

Si la respuesta no contiene filas, la tabla muestra un [estado vacío](/es/smart/feedback/empty-state/) de su propio tamaño. Distingue entre acceso denegado (`refused`), error con «Reintentar», búsqueda sin coincidencias con la opción de quitar la búsqueda o los filtros activos, y ausencia de registros con «Crear» si se permite crear. Mientras la petición sigue en curso, se muestra el esqueleto de carga. `empty-text` y `error-text` personalizan los títulos para la ausencia de registros y los errores. La ranura `empty` sustituye el bloque entero para cualquier motivo, incluido el error, y por tanto también el botón «Reintentar» y los textos predeterminados.

En la primera actualización, la tabla retira del documento el elemento de la ranura. Buscarlo con `id` devolverá `null`, incluso después de `customElements.whenDefined('sf-view')`. Guarda la referencia al bloque en el nivel superior del script al final de `body`, antes de que llegue el código del paquete. Actualiza el bloque al recibir `sf-data-view-state`. La tabla asigna el motivo a `emptyContext` antes de que la vista emita el evento:

| `detail.state` | Contenido de `table.emptyContext` |
| :--- | :--- |
| `empty` | `{kind, reset}`: `kind` admite `no-access`, `nothing-found` o `no-data`. Para `nothing-found`, `reset` admite `search`, `filters` o `both`. |
| `error` | `{caused}`: `true` si el error causó la búsqueda o el filtro de una persona |

La tabla gestiona las acciones del bloque de la ranura con `id` `retry`, `create` y `reset-query`: repite la consulta, solicita crear un registro (con la misma comprobación de capacidad `create-record` que el botón de la barra) o borra lo indicado en `reset`. Evita repetir la petición desde el código de la página.

```html
<sf-view id="solutions" preferences-key="cms.solutions" aria-label="Soluciones">
  <sf-view-table slot="content" aria-label="Soluciones">
    <sf-empty-state slot="empty" id="solutions-empty" heading-level="2"></sf-empty-state>
  </sf-view-table>
</sf-view>
<script>
  const view = document.getElementById('solutions');
  const empty = document.getElementById('solutions-empty'); // de inmediato, antes de cargar el código
  const words = {
    'no-data': ['Todavía no hay soluciones', [{id: 'create', text: 'Crear'}]],
    'nothing-found': ['No se han encontrado soluciones', [{id: 'reset-query', text: 'Limpiar búsqueda', appearance: 'outline'}]],
    'no-access': ['No tienes acceso a las soluciones', []],
    error: ['Fallo al cargar las decisiones', [{id: 'retry', text: 'Reintentar', appearance: 'outline'}]],
  };
  view.addEventListener('sf-data-view-state', ({detail}) => {
    if (detail.state !== 'empty' && detail.state !== 'error') return;
    const context = view.querySelector('sf-view-table').emptyContext ?? {};
    const kind = detail.state === 'error' ? 'error' : context.kind;
    const [heading, actions] = words[kind] ?? words['no-data'];
    empty.setAttribute('kind', kind);
    empty.setAttribute('title', heading);
    empty.setAttribute('live', context.caused ? 'alert' : 'auto');
    empty.actions = actions;
  });
</script>
```

Una tabla independiente sin `<sf-view>` puede mostrar los estados de lista vacía y error. Consulta [Estado vacío](/es/guide/smart-components/data/#estado-vacío).

### Desplazamiento en la página de lista

En `<sf-view-table>`, `vertical-scroll` controla el desplazamiento vertical. Con `self` se desplaza la tabla dentro de su marco. Con `page` se desplaza la página. La vista aplica `page` a su tabla salvo que la aplicación indique otro valor. Así, la tabla crece hasta abarcar sus filas y solo la página se desplaza verticalmente. El desplazamiento horizontal permanece dentro de la tabla, con una guía fijada al borde inferior de la ventana. La barra de herramientas queda arriba y el encabezado debajo. En «Vista», la opción «Fijar el filtro y el encabezado» permite cambiar este comportamiento, activado por defecto.

### Vista personal

Al asignar `preferences-key` a `<sf-view>`, normalmente con el nombre de la colección, se guardan la disposición de columnas, el orden y el tamaño de página como [vista personal](/es/guide/smart-components/view-preferences/) bajo la clave `sf-table/<preferences-key>`. Las preferencias se aplican antes de la primera consulta: esta ya incluye el orden y el tamaño del usuario y las columnas aparecen desde el primer momento en su posición. El esqueleto de carga no muestra columnas de datos. Sin clave, no se guardan las preferencias. El manifiesto (`persistence.view_preference`) declara `columnSettings`, `widths`, `view`, `sort` y `pageSize`. El servidor puede incluir los cinco campos en la página inicial. Consulta la referencia de `<sf-view-table>` y [Vista personal: campos del valor](/es/guide/smart-components/view-preferences/#campos-del-valor).

### Plantillas y configuración de columnas

La anchura, el orden, la visibilidad y la fijación de las columnas forman parte de la configuración de la vista. Cada cambio emite `sf-view-table-save` con `kind: 'columns'`, `reason`, `tableSettingsKey` y la configuración completa `columnSettings`. Una tabla independiente los entrega a la aplicación, que puede restaurarlos con `setTableSettings(settings)` en la siguiente carga. En `<sf-view>`, el cambio se guarda siempre en la capa personal mediante `settings.save_personal` con `base_revision`, la revisión de `data.column_settings.layers.personal`. Si la aplicación aún no ha enviado la capa, se toma la revisión de `data.column_settings.target`. Si faltan ambas, la vista devuelve `unavailable` sin enviar la intención. Incluye en tu respuesta la capa personal con su revisión o el campo `target` con esa revisión.

Junto a `answer`, la respuesta `conflict` contiene la revisión actual de la capa en `current_revision` y la configuración resultante de las columnas en `columns`. La vista muestra `message` como aviso y actualiza la revisión que utilizará al guardar. Toma las opciones de `data.column_settings` cuando están presentes y, en su defecto, de `current_revision` y `columns`. Si faltan, vuelve a pedir la lista para obtener la capa y su revisión actual. El siguiente guardado desde ese dispositivo ya usará la nueva revisión.

`saveColumnSettings(columnSettings, {shared, base_revision})` guarda la disposición desde el código. Con `shared: true`, usa la capa compartida mediante `settings.save_shared` (capacidad `shared-column-settings`). Sin esa opción, usa la personal. La interfaz de la tabla no ofrece seleccionar la capa. Solo el código de la página puede escribir en la compartida con esta llamada. `base_revision` sustituye la revisión obtenida de la capa. `resetColumnSettings()` equivale a «Restablecer»: guarda la disposición vacía `{}` en la capa personal con su revisión. La aplicación define los valores predeterminados. Consulta [Vista personal: disposición de la tabla](/es/guide/smart-components/view-preferences/#disposición-de-la-tabla-y-capa-de-puertos). `setTemplates(templates)` proporciona las vistas guardadas. Los cambios en «Plantillas» emiten `sf-view-table-template-save`, `sf-view-table-template-select` (`{key}`) y `sf-view-table-template-delete` (`{key}`, uno por plantilla). `sf-view-table-template-save` contiene una plantilla del formulario o un array cuando «Aplicar» modifica varias (orden, fijación o selección predeterminada). `<sf-view>` guarda cada plantilla con `key` mediante una intención `view.save` independiente.

Para guardar una vista compartida, el código de la página emite en `<sf-view>` el evento `sf-data-view-saved-view-intent` con `{key, label, revision, roles}`. `revision` y `roles` son opcionales. La vista envía `view.save_shared` a la aplicación con la consulta actual, sus columnas y opciones. Se requiere la capacidad `shared-saved-views` y la versión 1.1.0 o posterior del puerto. En la versión 1.0.0, la vista devuelve `unavailable`. El método `saveView({key, label, level: 'shared'})` realiza la misma operación.

```js
view.dispatchEvent(new CustomEvent('sf-data-view-saved-view-intent', {
  detail: {key: 'overdue', label: 'Vencidos'},
}));
```

### Puerto del host

`<sf-view-table>` recibe datos mediante métodos y comunica las intenciones mediante eventos. Conecta el adaptador a `<sf-view>`, ya que la tabla no dispone de `setHostPort()`. El método `setHostPort(host)` acepta un objeto con `version`, `capabilities` y el método `raise(intent, payload, {signal})`, cuya respuesta es `{answer: 'applied' | 'conflict' | 'refused' | 'unavailable', …}`. `<sf-view>` utiliza el puerto `simai.dataview-port` en su versión 1.16.0 y admite adaptadores de 1.0.0 a 1.16.0. El manifiesto `<sf-view-table>` declara la versión 1.0.0 del puerto. Si no se proporciona un adaptador, `<sf-view>` lo solicita una vez mediante `sf-host-port-request`.

La aplicación declara en `capabilities` las capacidades que quiere ofrecer. Crear registros (`create-record`) y guardar la configuración personal de columnas (`personal-column-settings`) son capacidades explícitas desde el puerto 1.10.0. Si la aplicación usa esa versión y omite las capacidades, se ocultan el botón de creación y la configuración de columnas. Las versiones anteriores reciben ambas implícitamente. Desde 1.11.0, editar un campo booleano en la celda (`inline-edit`) y reordenar filas (`row-reorder`) requieren una declaración explícita. La versión 1.12.0 precisa el formato de respuesta (`sequence`, el contenido de los conflictos y los motivos conocidos). Exige `column_settings` únicamente a las aplicaciones que anuncian `personal-column-settings` o `shared-column-settings`. Las demás pueden omitir `column_settings` y las columnas se muestran tal como se reciben. La versión 1.16.0 añade niveles a las vistas guardadas: `system` (del producto), `shared` (compartida) y `personal` (personal). El menú las agrupa por nivel. Los cambios del usuario sobre una vista del sistema se guardan como una nueva vista personal. Si se anuncia `personal-preferences`, la primera respuesta a `query.change` incluye `data.preferences` con el número de filas por página, la apertura del área de vista, la última vista abierta y la revisión. `preferences.save` solo transmite los cambios. Para invitados sin esta capacidad, la vista guarda el estado en el navegador. Las ampliaciones son opcionales. En la propia tabla, `creatable`, `settings-menu` y `filter-templates` controlan las mismas partes.

El adaptador devuelve una respuesta estructurada que guarda los datos en `data`. El puerto describe tanto la envoltura (`answer`) como los datos que corresponden a cada intención (`answer_data`). El adaptador reenvía la intención al servidor y devuelve su respuesta sin modificarla. El servidor elige entre `applied`, `conflict` y `refused`. El adaptador convierte los errores HTTP en `unavailable`. Si la aplicación carece de una capacidad, el servidor devuelve `unavailable` con el motivo `capability-not-provided`:

```js
const host = {
  version: '1.12.0',
  capabilities: ['row-actions', 'create-record'],
  async raise(intent, payload, {signal}) {
    const response = await fetch('/api/projects/port', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({intent, payload}),
      signal,
    });
    if (!response.ok) {
      return {answer: 'unavailable', reason: `http-${response.status}`, sequence: payload.sequence};
    }
    return response.json();   // {answer, reason?, message?, sequence?, data?}
  },
};
document.querySelector('sf-view').setHostPort(host);
```

La aplicación gestiona el transporte, la sesión y la protección CSRF. El puerto describe la intención, su `payload` y el formato de la respuesta.

- `answer` admite `applied`, `conflict`, `refused` o `unavailable`. `message` proporciona el texto para el usuario. Si la lista se rechaza (`refused`) o no está disponible (`unavailable`) y la respuesta a `query.change` incluye `message`, ese texto aparece como título del estado vacío («Sin acceso») o de error. La región de estado anuncia el mismo texto. Se muestra como texto plano. Con `unavailable` y `message` se omite el aviso de error adicional, ya que el estado explica el motivo, por ejemplo «Preparando la lista…». Si falta `message`, la vista usa su propio texto («Datos no disponibles temporalmente») y muestra un aviso.

  Un rechazo (`refused`) indica falta de permisos cuando falta `reason`, cuando vale `forbidden`, `access_denied` o `scope_denied`, o cuando su nombre en la aplicación termina en `_access_denied` o `_scope_denied`. En esos casos se ocultan las filas, la barra de herramientas, la selección y «Crear». Los demás motivos afectan a la consulta. Por ejemplo, `query_invalid` puede indicar una búsqueda demasiado larga o un filtro no válido. La lista muestra el estado de error con `message` o, en su defecto, «No se pudo ejecutar la consulta». Mantiene la barra, el texto de búsqueda y los filtros para que se pueda corregir la consulta. Se omite el aviso superpuesto.
- `reason` identifica mediante un código la causa de un rechazo o de la falta de disponibilidad. La aplicación puede añadir sus propios códigos. Si falta `message`, la vista muestra los mensajes de su diccionario en el idioma de la página para los motivos conocidos. El valor de `message` de la aplicación tiene prioridad:

  | `reason` | Texto de la vista |
  |:---|:---|
  | `capability-not-provided` | La aplicación no admite esta acción. |
  | `confirm_required` | Primero debes confirmar la acción. |
  | `not-confirmed` | Se ha cancelado la acción. |
  | `port-not-connected` | No hay una fuente de datos conectada. |
  | `no-base-revision` | Todavía no se pueden guardar las opciones porque falta su versión actual. Actualiza la vista. |
  | `record_invalid` | No se ha encontrado el registro. |
  | `forbidden` | No tienes permiso para realizar esta acción. |
  | `stale-revision` | Los datos han cambiado. Actualiza la vista y vuelve a intentarlo. |

  Para otros motivos, la vista muestra un mensaje genérico según el tipo de respuesta. Por ejemplo, «Acción rechazada» para `refused`.
- En las respuestas a `query.change` y `query.count`, `sequence` repite el número de la solicitud. La vista descarta las respuestas a solicitudes anteriores. El caso `query-answer-names-its-sequence` comprueba este comportamiento.
- En caso de conflicto, la revisión con la que se debía guardar se entrega en `current_revision`, junto a `answer` y fuera de `data`. Para cambios de columnas se añade `columns` con la configuración actual de la capa. Para acciones colectivas se añade `conflicts` con una entrada `{id, current_revision}` por cada registro desactualizado. Si se omite `current_revision`, la vista vuelve a consultar la lista.
- `data` contiene los datos del puerto: `columns`, `records`, `total`, `has_next`, `echo`, `column_settings` (obligatorio solo si la aplicación admite preferencias personales o compartidas de columnas) y los demás campos del contrato. La vista trata como error una respuesta de consulta (`query.change`) sin `data`. Cada respuesta a una consulta requiere `records` y `echo`. La primera debe incluir `columns` para definir las columnas. Se conservan hasta que llegue otra definición. `total` es obligatorio si la aplicación no anuncia `count-on-request`. Con esa capacidad, puede omitir el recuento y devolver `has_next` en lugar de `total`. Tras modificar registros, la respuesta puede incluir solo los registros modificados en `data.records` u omitir `data` para que se vuelva a consultar la lista.
- La denegación de la causa `confirm_required` lleva `data.confirm` con `digest` y `summary`: la presentación pregunta a la persona y reitera la intención con confirmación.

La primera consulta `query.change` se realiza al proporcionar el adaptador a `setHostPort()`, con `reason: 'host-connected'`. Su `payload` es `{sequence, query, reason}`. La vista siempre incluye cinco campos en `query`. Los casos de prueba proporcionan solo los campos que utilizan (por ejemplo `page` y `per_page`), por lo que la aplicación debe completar los demás con los valores predeterminados de la tabla:

| Campo `query` | Contenido |
| :--- | :--- |
| `search` | filas de búsqueda, predeterminadamente vacía |
| `filters` | objeto del filtro predeterminado `{}` |
| `sort` | Matriz `[{key, direction}]` o matriz vacía sin clasificar |
| `page` | número de página a partir de 1 |
| `per_page` | tamaño de página predeterminado 25 |

La paginación ofrece los tamaños de `page-sizes`: 10, 20, 30 y 40 por defecto. La vista añade también el tamaño actual, de modo que una página de 25 filas permite elegir 25. Para configurar la lista, proporciona tu propia paginación en la ranura: `<sf-pagination slot="pagination" page-sizes="25,50,100">`. Dentro de la vista, `page-sizes` en `<sf-view-table>` no modifica esos valores.

La búsqueda, el filtro y la clasificación devuelven `page` a 1. `reason` indica el motivo de la consulta: `search`, `filter`, `sort`, `page-change`, `page-size-change`, `show-more`, `retry`, `after-write` (reinscripción después de cambiar la entrada).

La acción por encima de la línea se convierte en la intención:

| Selección del usuario | Intención |
| :--- | :--- |
| acción `view` en una sola entrada | `record.open` |
| otra acción en una sola entrada | `record.mutate` con una revisión de la entrada en `revisions`, un objeto donde la clave de la entrada es el identificador de la entrada: `{"1": "r1"}` |
| de la barra de selección o de más de una vez | `bulk.apply_selected` |
| Botón de creación | `view.create_record` |
| La opción de celda (opción `inline-edit`) | `record.set` |
| Arrastrar líneas dentro de la lista plana (posibilidad `row-reorder`) | `record.reorder` |

Si una acción de fila (`sf-view-table-apply`) no figura en `actions` del registro, la vista devuelve `action-not-allowed` sin enviarla a la aplicación. Una acción colectiva (`sf-pagination-apply` en la barra de selección) utiliza siempre `bulk.apply_selected`, incluso con un único registro. Puede tener un identificador propio, como `bulk_delete`, ausente de `actions` de cada registro. La aplicación comprueba los permisos. La vista comprueba que los registros estén en la respuesta actual, adjunta sus revisiones y rechaza los que falten. Solo `view`, `edit` y `delete` tienen etiquetas integradas. Para otras acciones, proporciona el nombre y el icono en `data.row_actions: [{id, label, icon}]` de la respuesta. Si falta la entrada, aparece «Acción» y se indica su identificador en la consola. La aplicación gestiona la navegación posterior a `record.open` y `view.create_record`.

Los campos de filtro se configuran en la página. El botón «Filtro» aparece cuando hay campos definidos, plantillas guardadas o filtros activos. Inserta una `<sf-view-table>` en la ranura `content` de la vista y llama a su método `setFilterFields(fields)`. Consulta [Búsqueda y filtros](#búsqueda-y-filtros). La vista envía el filtro aplicado a la aplicación en `query.filters`.

Volver a llamar a `setHostPort()` sustituye el adaptador y solicita otra vez la lista. Si `raise` lanza una excepción o se cancela la consulta mediante `signal`, aparece un error. Las respuestas a solicitudes anteriores se descartan. Un rechazo `refused` a `query.change` por falta de acceso elimina las filas y la paginación y oculta la barra (buscador, filtro y «Crear») y la selección. El texto de `message` se muestra como aviso independiente del bloque «Sin acceso». La siguiente respuesta `applied` restaura las opciones configuradas por el autor. Con `unavailable`, la vista muestra su error sin leer `message`. Las respuestas deben identificar su `sequence`, también con `refused` y `unavailable`. Si se omite, se consideran respuestas a la consulta actual.

El puerto de la tarjeta de registro (`<sf-view-properties>`) tiene su propio formato: la entrada aparece en la respuesta, sin `data`.

El puerto describe la conexión por separado del componente:

| Parte del puerto | Contenido |
| :--- | :--- |
| Datos | columnas, registros con su revisión, acciones permitidas y campos editables en línea (`editable`), total, eco de la consulta y configuración de columnas por capa |
| Eco de la consulta | selección del usuario, cambios aplicados o rechazados por la aplicación, búsqueda, ordenación, ventana y datos descartados al cambiar de vista |
| Intenciones | consultas, acciones sobre registros, edición en celdas, reordenación de filas, acciones colectivas por selección o filtro, preferencias personales y compartidas, plantillas y creación |
| Funciones | La aplicación anuncia las capacidades disponibles: vistas guardadas, opciones compartidas o personales de columnas, acciones sobre los resultados filtrados, acciones sobre registros, creación, edición en celdas y reordenación de filas. |
| Configuraciones | capas `package`, `shared` y `personal`. El guardado siempre indica la revisión de la capa. Restablecer guarda una disposición vacía `{}` con esa revisión. |
| Diccionario de la columna | Visibilidad, orden, ancho, ancho mínimo, prioridad en caso de falta de espacio, consolidación |

Cada registro incluye las acciones que permite la aplicación y la vista ofrece únicamente esas acciones. Consulta el [puerto 1.12.0](/ai/ports/simai.dataview-port/1.12.0/port.json) y su [conjunto de pruebas](/ai/ports/simai.dataview-port/1.12.0/kit/manifest.json). Las versiones anteriores se publican en el mismo lugar. La aplicación puede declarar compatibilidad con una versión tras superar todos sus casos de prueba. Consulta las reglas de integración en el [estándar del puerto de la aplicación](/es/guide/standards/map/#puerto-del-anfitrión-simai-composite-host-port).

### Consultas y eventos en el código de la página

`changeQuery(patch, reason)` combina `patch` con la consulta actual y solicita la lista. `patch` contiene los campos de `query`: `search`, `filters`, `sort`, `page` y `per_page`. La aplicación recibe `reason` en `payload.reason`, con `query-change` por defecto. Solo los motivos `page-change`, `page-size-change` y `show-more` conservan `page`. Los demás la restablecen a 1. `search` y `filter` identifican acciones del usuario y sus errores se anuncian de inmediato. El buscador muestra el texto de la consulta con independencia del origen. Por ejemplo, tras `changeQuery({search: 'contrato'})` muestra «contrato». `refresh(reason)` repite la consulta actual.

| Evento | `detail` |
| :--- | :--- |
| `sf-data-view-state` | `{state, message, instance_id}`: `state` admite `loading`, `populated`, `empty` o `error`. `message` contiene el texto que anuncia el lector de pantalla durante la carga, al producirse un error o al recibirse una notificación. |
| `sf-data-view-answer` | Respuesta a cualquier intención: No hay campos `{intent, answer, reason, message, data, sequence, effects, instance_id}` que no se hayan respondido |
| `sf-view-table-column-settings-reset` | `{target: 'personal', tableSettingsKey}`; la presentación responde a `resetColumnSettings()` |

### Ejemplo de integración con la aplicación

El ejemplo conecta `<sf-view>` a la aplicación mediante su puerto. Unas líneas de JavaScript simulan una lista de registros y un retraso en la respuesta. En tu página, `raise()` envía esas mismas intenciones al servidor y devuelve su respuesta con la misma estructura. El selector sobre la tabla alterna entre datos, acceso denegado y error del servidor. Al denegarse el acceso, se retiran las filas, la paginación y la barra, aparece «Sin acceso» y se muestra `message` como aviso. En caso de error se ofrece «Reintentar».

:::example {id="smart-components/table/application" label="Vista de datos conectada a la aplicación"}
:::

Lo que hace el adaptador en un ejemplo:

- Declara la versión del puerto `1.12.0` y la capacidad `row-actions` y `personal-column-settings`; sin la capacidad declarada, la intención no llega a la aplicación y no se muestra parte de la interfaz;
- La intención que la aplicación no apoya responde a `unavailable` con la causa `capability-not-provided`, y las respuestas a la solicitud, incluidas la denegación y el fallo, se denominan `sequence`;
- a `query.change` responde `applied` con `data`: columnas, registros de página, `total`, eco de consulta, directorio de acciones de `row_actions` y configuración de columnas con una capa personal;
- Pone los valores de la entrada justo debajo de las llaves de las columnas: `{id, revision, actions, name, owner, status, updated_at}`;
- En `record.mutate` sólo devuelve las entradas modificadas de la presentación de texto de la lista de reproducción de las líneas;
- `settings.save_personal` coteja `base_revision` con una auditoría de la capa personal y responde a `conflict` cuando se disuelve;
- Las fechas de las celdas son las mismas que las de `formatFieldValue(field, value)` (véase [Paul según el tipo de propiedades](/es/guide/smart-components/field-renderers/)); sin ellas, el valor original de `2026-10-01T09:00:00Z` queda en la celda.

Campos del registro y de la respuesta:

| Campo | Contenido |
| :--- | :--- |
| `id`, `revision` | El identificador de entrada y su comprobación; la comprobación de cuentas se lleva a `revisions` la intención `record.mutate` |
| `actions` | actos que el anexo permite para esta entrada |
| `<clave de columna>` | valor de celda;tipo especificar `property_type` columnas |
| `echo.search`, `echo.sort`, `echo.page`, `echo.per_page` | que la aplicación fue aplicada de la solicitud |
| `echo.filters_chosen`, `echo.filters`, `echo.filters_rejected` | filtro seleccionado, filtro usado y campos rechazados |

### Reordenar filas y editar el contenido de una celda

Ambas posibilidades describen la versión menor del puerto 1.11.0, que sólo añade: el vehículo que declaró 1.10.0 sigue funcionando, y la presentación no le ofrece ninguna. El puente 1.11.0 sólo lo recibe si lo anuncia en `capabilities`.

**Editar una celda (`inline-edit`).** Cada registro puede indicar en `editable` los campos que el usuario tiene permiso para editar en la tabla. Si se omite la lista, ninguno se puede editar en línea. La vista asigna `inline-edit` a la tabla y cada campo booleano de `editable` aparece como una casilla. Al pulsarla, se emite la intención `record.set`:

| Campo | Contenido |
| :--- | :--- |
| `record_id` | ID de entrada, cadena o número entero |
| `key` | clave de campo |
| `value` | nuevo valor, sólo `true` o `false` |
| `revision` | Última comprobación de cuentas del registro |
| `confirm` | El registro de confirmación, si el vehículo lo solicita. |

La aplicación vuelve a leer el valor guardado y compara la revisión. Una respuesta `applied` puede incluir en `data.records` el registro actualizado. En ese caso solo se actualiza esa fila. Si falta, se vuelve a solicitar la lista. Si un cambio afecta a otros registros, por ejemplo al marcar un campo como obligatorio, la aplicación puede rechazarlo inicialmente con `confirm_required` y `data.confirm`. La vista pide confirmación y repite la intención con `confirm`. Cualquier respuesta distinta de `applied` (`conflict`, `refused`, `unavailable`) conserva en la celda el valor guardado.

** Reordenar filas (`row-reorder`).** Sólo para la lista plana: en modo árbol, el arrastre sigue en `node.move`. La vista muestra la tabla `row-reorder`, muestra inmediatamente el nuevo orden y levanta `record.reorder`:

| Campo | Contenido |
| :--- | :--- |
| `record_ids` | registros arrastrados, en el orden de arrastre, al menos uno y sin duplicados |
| `before` | registro ante el que se insertan, o `null` para colocarlos al final |
| `revision` | Comprobación de la primera entrada de transferencia |
| `confirm` | El registro de confirmación, si el vehículo lo solicita. |

La respuesta `applied` puede llevar los registros de transferencia a `data.records`, de lo contrario se vuelve a solicitar la lista. Cualquier otra respuesta, como `conflict` con la auditoría actual, devuelve el orden anterior.

La versión 1.12.0 del puerto incluye 44 casos de prueba. Tres cubren la edición de celda con el registro en la respuesta, la edición con confirmación y la reordenación con una revisión desactualizada. `query-answer-names-its-sequence` comprueba que la respuesta a la consulta indique su `sequence`.

### Validación en el servidor

El identificador de entrada, acción, clasificación, filtro y límites no puede considerarse de confianza sólo porque haya enviado el componente: la aplicación lo ha vuelto a comprobar en el servidor.

```js
const table = document.querySelector('sf-view-table');
table.setDataState('loading');
const page = await api.listProjects({sort: table.getSort()});
table.setTableData({columns: page.columns, rows: page.rows});
table.setDataState('auto');

table.addEventListener('sf-view-table-apply', async (event) => {
  const {action, ids, revisions} = event.detail;
  await api.runAction(action, ids, revisions);
});
```

## Accesibilidad

- El área conocida (`role="region"`) es la siguiente: "`aria-label`," que llama colección. `<sf-view>` tiene su nombre obligatorio.
- Todas las acciones con un icono y todos los menús tienen nombres disponibles. El menú, los filtros y las ventanas de configuración se cierran por `Escape` y devuelven el foco al botón que los abrió.
- La cirujía de la columna del teclado cambia `ArrowLeft` y `ArrowRight` en su botón del ancho; el foco permanece en el botón.
- Árbol de la tabla `treegrid`: Las líneas informan el nivel, la posición entre los vecinos y si están abiertos. `ArrowRight` en la línea abre el nudo cerrado, `ArrowLeft` cierra la tabla abierta. El botón de la barra de herramientas llama a acción: " Desactivar " o " Cortar.
- La lista de datos de la tabla con el nombre de la tabla; los botones de la barra tienen nombres disponibles, el botón de filtro también identifica el número de condiciones activas.
- Actualizar los datos conserva el foco. La carga se anuncia como estado y los errores como avisos de alta prioridad.
- Para las pantallas estrechas, afina la visibilidad y la prioridad de las columnas, en lugar de reducir el texto y los objetivos interactivos.

## Referencia de la API

La sección se ha recogido de un manifiesto de componentes de `view` de `view-576ff3348e33` sobre la edición de Framework `ui-da57c86bfa12` y se actualiza con la edición. Para corregir la descripción, rectifique el manifiesto.

Cada atributo tiene una propiedad equivalente en camelCase. Por ejemplo, `search-placeholder` corresponde a `searchPlaceholder`. La propiedad de `template` se llama `templateName`.

### `<sf-view>`

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-view>` |
| Finalidad | Presentación de datos bajo control: barra de herramientas, contenido y paginación alrededor de un puerto de datos separado. |
| Contrato | `smart.view`, versión `1.41.1` |
| Distribución | conjunto `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Ciclo de vida](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | experimental: la API puede cambiar entre versiones |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | `host-required` |
| Conjunto antes de la carga del código | el servidor escribe `data-sf-skeleton="rows"`; mientras espera datos, dibuja su esqueleto ([Caja hasta el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código)) |

#### Atributos

- `template` — `string`, por defecto `default`. Nombre del conjunto de marcado; `default` — incorporado.
- `root-class` — `string`, por defecto vacío. Clases CSS propias para el elemento dibujado.
- `root-style` — `string`, por defecto vacío. Estilos propios para el elemento dibujado, por ejemplo `max-width: 20rem`.
- `chrome` es de tipo `string` y su valor predeterminado es `toolbar pagination select settings`. Enumera las partes visibles de la lista separadas por espacios. `toolbar` y `pagination` pertenecen a la vista. `select` y `settings` identifican las columnas auxiliares de la tabla: las casillas alimentan la barra de acciones colectivas y el engranaje abre la configuración de columnas. Una lista integrada puede omitir ambas. Un valor vacío oculta todas las partes, por ejemplo si el contenedor ya tiene encabezado. También puedes pedir solo la selección. `status` queda siempre disponible para que un fallo de carga no parezca una lista vacía. Desde `sf-view` 1.32.0, se pueden elegir los controles internos `search`, `filter` (marcador y campos) y `look` («Vista» y «Columnas» para la tabla) dentro de `toolbar`, y `page-size` («10 por página ▾») dentro de `pagination`. Si no se indica ninguno de estos controles internos, se conservan todos por compatibilidad. Si se indica alguno, solo se muestran los enumerados. Por ejemplo, `chrome="toolbar search pagination"` deja únicamente el buscador en la cabecera y omite el selector de tamaño en el pie. La misma lista se pasa en el documento de vista mediante `head.chrome` (solo partes) o con `view.chrome = [...]` o `view.setChrome([...])`. El filtro también se oculta si la aplicación no ha descrito ningún campo filtrable.
- `head` es de tipo `string` y empieza vacío. Admite un valor vacío o `list`. Por defecto se utiliza la barra propia de la tabla. Con `list`, la cabecera de lista incluye una fila de título con nombre, menú de vistas, modo de presentación mediante `sf-segmented`, opciones «Columnas» y «Vista», y menú ⋯ si `describe().permissions` lo permite. Una segunda fila contiene el filtro con marcador, los campos de filtro, «Limpiar», una búsqueda de hasta 20rem y «Crear» con menú. En teléfonos, el modo de presentación se elige desde un botón de icono. La cabecera muestra «Filtro», búsqueda y «+». Los campos de filtro se desplazan horizontalmente y los diálogos se abren como paneles inferiores. Esta cabecera aparece si `chrome` incluye `toolbar`. En ese caso se omiten la barra y el engranaje propios de la tabla y se conserva el menú de fila.
- `heading` es de tipo `string` y empieza vacío. Título de la lista que aparece en su cabecera (`head="list"`). Si se omite, se utiliza `aria-label` de la vista.
- `row-cap` es de tipo `integer`, su valor predeterminado es `0` y admite valores desde 0. Limita las filas visibles de la lista integrada. Si quedan filas ocultas, se ofrece «Mostrar todas». El valor 0 muestra todas las filas, igual que en la página de lista. Este límite se aplica sobre la página ya recibida y es independiente de la paginación `page-size` de la aplicación.
- `expected-columns` es de tipo `integer`, su valor predeterminado es `4` y admite valores desde 1. Número de columnas del esqueleto antes de recibir la primera respuesta. La respuesta proporciona las columnas reales, independientemente de este número. Indica el número que prevé la página o el servidor para evitar desplazamientos al llegar los datos.
- `list-shape` es de tipo `string` y empieza vacío. Indica la forma de una fila compacta en teléfonos mediante el número de líneas de cada parte, empezando por el título y separando las cifras con espacios o comas. Por ejemplo, «1 1 2 1» reserva una línea para el título, una para el primer campo, dos para el siguiente y una para el último. El esqueleto reproduce esa distribución para evitar saltos al cargar los datos. Si se omite, reserva una línea para el título y una para cada uno de los `list-fields` campos. La lista puede colocar dos o tres valores cortos en una misma línea. Si muestra estado, importe y ciudad junto al título, «1 1 1» puede reducir la altura prevista de 109 a 85 px en una pantalla de 390 px. Se admiten hasta doce partes de una a ocho líneas. `resource` indica una fila de recurso con título y subtítulo. Los demás valores se ignoran. Se busca primero en la vista y después en su `sf-view-table`.
- `port-owner` es de tipo `string` y empieza vacío. Identifica el componente compuesto que contiene la lista. Se envía junto con la solicitud del puerto para identificar el intercambio. Al referirse al componente compuesto, una misma lista se puede usar en otros lugares.
- `port-record` es de tipo `string` y empieza vacío. Identifica el registro que muestra el componente compuesto y se incluye en la solicitud al puerto de la aplicación.
- `port-group` es de tipo `string` y empieza vacío. Identifica el grupo del componente compuesto que muestra la lista y se incluye en la solicitud al puerto.
- `size` `string`, valores predeterminados `1`: `1/2`, `1`. Tamaño de los botones y campos; también se obtiene una tabla, una cadena de páginas y una banda de selección: `1` o `1/2` densa, como en el manual.
- `layout` es de tipo `string`, su valor predeterminado es `auto` y admite `auto`, `table`, `list`, `board`, `cards` y `calendar`. Los tres primeros modos se pasan a la tabla: `auto` cambia a lista cuando la anchura disponible baja de `list-below`, y también se ofrecen `table` y `list`. `board` utiliza las columnas de `sf-view-board` (`kanban` equivale a `board`). `cards` utiliza la cuadrícula de `sf-view-cards`. `calendar` utiliza el mes, la semana, el día o la lista de `sf-view-calendar`. Si la aplicación ha indicado `layout` directamente en la tabla, se conserva. Sin este atributo, una vista integrada sin barra conserva el modo tabla.
- `layout-switch` `boolean`, por defecto `false`. El interruptor de lista / tabla de la barra de herramientas de la tabla (`layout-switch` en `sf-view-table`): la selección de la persona se mantiene bajo `preferences-key` y en la configuración de la vista guardada (`settings.layout`) y la vista de la vista guardada la devuelve. Ya `list-below` sólo queda una lista sin interruptor; la vista no tiene barra de herramientas.
- `list-below` `number`, por defecto `600`. El ancho del contenedor de la tabla en píxeles, que ya `auto` dibuja una lista (`list-below` en `sf-view-table`); se transmite si está marcado.
- `quick-actions` es de tipo `string` y empieza vacío. Identificadores de hasta tres acciones de fila que se muestran como botones de icono (`quick-actions` en `sf-view-table`). El resto aparece en el menú «Más». Los identificadores proceden de las acciones de la aplicación y los iconos de la entrada `row_actions`.
- `row-open` `string`, por omisión `title`, valores: `title`, `row`. `row`: pulsando en cualquier lugar de línea, excepto sus controles, abre la entrada a través de `record.open` como enlace del título (`row-open` en `sf-view-table`).
- `column-search-placeholder` es de tipo `string` y empieza vacío. La vista pasa el valor a la tabla mediante column-search-placeholder. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `column-search-empty-text` es de tipo `string` y empieza vacío. La vista pasa el valor a la tabla mediante column-search-empty-text. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `column-move-label` es de tipo `string` y empieza vacío. La vista pasa el valor a la tabla mediante column-move-label. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `filter-apply-text` es de tipo `string` y empieza vacío. La vista pasa el valor a la tabla mediante filter-apply-text. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `show-more-text` es de tipo `string` y empieza vacío. La vista pasa el valor a la paginación mediante show-more-text. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `selected-label` es de tipo `string` y empieza vacío. La vista pasa el valor a la paginación mediante selected-label. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `total-label` es de tipo `string` y empieza vacío. La vista pasa el valor a la paginación mediante total-label. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `pages-label` es de tipo `string` y empieza vacío. La vista pasa el valor a la paginación mediante pages-label. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `first-label` es de tipo `string` y empieza vacío. La vista pasa el valor a la paginación mediante first-label. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `previous-label` es de tipo `string` y empieza vacío. La vista pasa el valor a la paginación mediante previous-label. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `page-label` es de tipo `string` y empieza vacío. La vista pasa el valor a la paginación mediante page-label. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `next-label` es de tipo `string` y empieza vacío. La vista pasa el valor a la paginación mediante next-label. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `last-label` es de tipo `string` y empieza vacío. La vista pasa el valor a la paginación mediante last-label. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `page-field-label` es de tipo `string` y empieza vacío. La vista pasa el valor a la paginación mediante page-field-label. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `action-choose-label` es de tipo `string` y empieza vacío. La vista pasa el valor a la paginación mediante action-choose-label. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `actions-label` es de tipo `string` y empieza vacío. La vista pasa el valor a la paginación mediante actions-label. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `actions-region-label` es de tipo `string` y empieza vacío. La vista pasa el valor a la paginación mediante actions-region-label. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `clear-selection-label` es de tipo `string` y empieza vacío. La vista pasa el valor a la paginación mediante clear-selection-label. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `page-size-label` es de tipo `string` y empieza vacío. La vista pasa el valor a la paginación mediante page-size-label. Si se omite, se usa la etiqueta predeterminada en el idioma de la página.
- `pagination-aria-label` `string` está vacío por defecto. Se transmite como aria-label a la pagina que dibuja la presentación (la propia aria-label de la presentación llama a la presentación misma).
- `paging` es de tipo `string`, su valor predeterminado es `both` y admite `pages`, `more`, `both` y `endless`. Los modos de paginación son `pages` (solo números), `more` («Mostrar más» a todo el ancho bajo la última fila), `both` (botón, números y contador como «1–20 de 48», predeterminado) y `endless` (carga automática al llegar al final, disponible aunque se desaconseja para tablas). La elección en «Vista» se guarda por cada vista. El valor `layouts.table.paging` de la vista tiene prioridad sobre el atributo.
- `preferences-key` `string` está vacío por defecto. La clave que contiene el carácter personal de la lista (SF.Preferences, `sf-table/<key>`): la tabla, la clasificación y el tamaño de la página; se aplica a la primera imagen y a la primera consulta.
- `accept-files` — `boolean`, por defecto `false`. Permite soltar archivos del equipo sobre la vista. Mientras se arrastran, aparece una zona de destino. Al soltarlos se emite `sf-data-view-files-drop {files}`; la aplicación se encarga de subirlos.
- `collection` es de tipo `string` y empieza vacío. Identificador de la colección en la aplicación. Por defecto, también se usa como clave de las preferencias de vista (component.json settings.collection).
- `current` es de tipo `string` y empieza vacío. Identificador del registro abierto en la página. Su fila lleva `aria-current`. Asignar el valor no emite eventos (component.json settings.current).
- `record-card` `string`, por defecto, está vacío. `id` de la barra `sf-view-properties` en la página: una entrada abierta de una lista o tabla se abre junto a la lista, sus pasos siguen el orden de la vista (`recordBeside`), el cierre devuelve el foco; la entrada está vacía `record.open`, como antes.
- `aria-label` — `string`, por defecto `Vista de datos`.
- `bulk-actions` — `array`.
- `first-answer` — `object`.

#### Propiedades en el documento de diseño

Un nodo de tipo `smart.view` en el [documento de diseño](/es/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) admite los siguientes valores:

- Propiedades: `template`, `chrome`, `head`, `heading`, `row-cap`, `expected-columns`, `list-shape`, `port-owner`, `port-record`, `port-group`, `size`, `layout`, `layout-switch`, `list-below`, `quick-actions`, `row-open`, `list-roles`, `column-search-placeholder`, `column-search-empty-text`, `column-move-label`, `filter-apply-text`, `show-more-text`, `selected-label`, `total-label`, `pages-label`, `first-label`, `previous-label`, `page-label`, `next-label`, `last-label`, `page-field-label`, `action-choose-label`, `actions-label`, `actions-region-label`, `clear-selection-label`, `page-size-label`, `pagination-aria-label`, `paging`, `preferences-key`, `accept-files`, `collection`, `current`, `record-card`, `aria-label`.

Los valores de las propiedades son los mismos que los de los atributos correspondientes y del mismo tipo, tal como se especifica en la lista de atributos: un valor de cadena se escribe como cadena (`"size": "1"`, en lugar de `1` — un número se rechaza con diagnóstico `schema_enum` o `schema_type`), lógico — `true` o `false`.

#### Métodos

- `refresh(args?: object|string)` devuelve `object`. Solicita una muestra actual con un nuevo número de secuencia.
- `changeQuery(args: object)` devolve `object`. Cambia la búsqueda, los filtros, la clasificación o la ventana.
- `openView(args: object|string)` devolve `object`. Abre la presentación guardada.
- `saveView(args: object)` devuelve `object`. Guarda una imagen personal o general: view.save o view.save_shared en el puerto 1.1.0 y nuevo. TipeError sin key y label o para otro nivel.
- `deleteView(args: object|string)` devolve `object`. Borra la vista guardada.
- `applyUnderFilter(args: object)` devuelve `object`. Ejecuta el efecto confirmado sobre todo el filtro (bulk.apply_under_filter) de los filtros actuales. Deja TypeError si el número total actual no es el mismo.
- `resetColumnSettings()` devuelve `object`. Desecha las columnas de una persona: la capa personal vacía que no está registrada en contra de su comprobación, es una descarga en el puerto (nota en lugar de borrar). Los valores predeterminados son una aplicación.
- `clearSelection()` devuelve `object`. Ejecuta la acción `clear-selection`.
- `notify(args: object)` devuelve `object`. Muestra una notificación sobre la tarjeta o la borra en un texto vacío. El fallo, el conflicto y la inaccesibilidad de la aplicación la sacan ellos mismos.
- `applyProjection(data: object)` es el que devuelve `null`. Muestra la respuesta de la aplicación en las tres capas.
- `saveColumnSettings(columnSettings: object, options?: object)` devuelve `object`. Guarda la configuración de columnas en la capa personal o compartida con su revisión: `settings.save_personal` o `settings.save_shared`. Se toma la revisión explícita, luego la de la capa y, en su defecto, la del destino del puerto. En un conflicto, la vista toma `current_revision` y las columnas de la capa junto a `answer`, tal como exige `simai.dataview-port` 1.12.0. También admite `data.current_revision` y `data.column_settings`. Si falta la revisión, vuelve a solicitar la lista.
- `setHostPort(host: object)` devuelve `object`. Asocia un adaptador concreto de la aplicación.
- `updateRecord(id: string|integer, patch?: object)` devuelve `boolean`. Graba una entrada in situ: la cadena se vuelve a grabar y no se pide nada en la aplicación. La entrada a la que sólo se ha recibido una respuesta con los registros pasa por su cuenta.
- `expandNode(id: string|integer)` devuelve `object`. Abre un nodo que, según la aplicación, tiene descendientes: de lo que ya tiene una presentación, o de la solicitud de aplicación a través de tree.expand.
- `collapseNode(id: string|integer)` devuelve `null`. Cierra el nudo abierto. Este es el caso de la presentación misma, la aplicación no es preguntada.
- `loadMoreNodes(parent: string|integer|null, cursor?: string|null)` es el que devuelve `object`. La siguiente página de un nivel es las raíces de la solicitud, los descendientes del nudo de la máquina de tree. Expand con su cursor.
- `openMoveDialog(record: object)` devuelve `object`. Consulta los destinos disponibles para el registro (node.targets), permite elegir uno y mueve allí el registro (node.move).

#### Eventos

Todos los eventos llegan al elemento mismo y luego se propagan. El verbo en el nombre del evento lo explica el diccionario general: [Nombres y palabras comunes](/es/guide/smart-components/names/). Los eventos básicos del componente se enumeran en el capítulo [Modelo de componente → Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

- `sf-view-open` `detail`: `{ id: any }`. La acción de vista de línea pide que se abra su entrada `{id}`: solicitud cancelada; seguida de `record.open` de las aplicaciones, si ningún procesador la rechaza.
- `sf-view-deleted` — `detail`: `{ ids: array }`. Notifica que la eliminación se ha aplicado: `{ids}`.
- `sf-view-answer` — `detail`: `{ intent: string, answer: string, reason?: string, message?: string, data?: object, sequence?: integer, effects?: array, instance_id: string }`. Se emite tras cada respuesta del puerto que atiende la vista. Incluye las respuestas generadas por la propia vista cuando falta el puerto, no se declaró una capacidad o se deniega una acción. La página puede observar los resultados sin envolver el puerto. El objeto de respuesta se entrega completo con sus campos adicionales.
- `sf-view-state` `detail`: `{ state: string, message: string, instance_id: string }`. Viene cada vez que cambia el estado de los datos de la presentación (loading, population, empty, error) junto con una línea que anuncia en su área de vida; para una página que muestra el estado en otra parte.
- `sf-view-tree` — `detail`: `{ intent: string, payload?: object }`. Comunica las solicitudes declaradas por el puerto del árbol mediante `{intent, payload}`. Hasta el 1 de enero de 2027 también se emite una vez el evento anterior `sf-table-tree-intent` (aliases.json).
- `sf-view-files-drop` — `detail`: `{ files: array }`. Se han soltado archivos del equipo sobre una vista con `accept-files`. La vista los entrega a la aplicación para que los suba. Los archivos no pasan por el puerto.
- `sf-pagination-count` `detail`: `{ component: object, tagName: string, template: string, reason: string, current: integer, pageSize: integer }`. Envia una paginación cuando una persona pide un número total, una página final o una acción sobre un filtro hasta que no se conozca el número. La presentación responde a la intención de query.count; la aplicación no necesita escucharla.
- `sf-view-save` `detail`: `{ kind?: any, key: string, label: string, revision?: string|integer, roles?: object }`. La página lo levanta en la presentación para mantener la vista general (escrito 1.1.5, §9 `save`, `kind: view`; puerto 1.1.0 y nuevo): La presentación envía `view.save_shared` con la clave y el nombre de este evento. Los datos de otro tipo no son tocados. El anterior nombre de `sf-view-saved-view-intent` (y `sf-data-view-saved-view-intent`) se oye hasta 2027-01-01 y se indica en `SF.deprecations`.
- `sf-table-action-intent` — `detail`: `{ action_id: string, record_ids: array }`. Evento que escucha la vista al elegir una acción de fila o colectiva en la tabla. Tras comprobar que la fila la admite, la vista envía record.open (view), record.mutate (una fila) o bulk.apply_selected con las revisiones de los registros. Las acciones de mover o crear en el árbol abren el selector de destino o generan view.create_record.
- `sf-table-column-settings-change` — `detail`: `{ reason: string, columnSettings: object, tableSettingsKey: string, target?: string, base_revision?: string|number }`. Evento que escucha la vista cuando cambia la anchura, el orden, la fijación o la visibilidad de una columna. La vista guarda los cambios en la capa personal mediante settings.save_personal. La tabla no ofrece elegir la capa ni pasa target cuando forma parte de la vista. El código de la página puede guardar la capa compartida con saveColumnSettings(settings, {shared: true}).
- `sf-table-column-settings-reset` — `detail`: `{ target: string, tableSettingsKey: string|null }`. Evento de tabla que solicita restaurar las columnas predeterminadas. La vista llama a resetColumnSettings y guarda una capa personal vacía con su revisión. La aplicación proporciona los valores predeterminados.
- `sf-table-create-intent` `detail`: `{ item: string|null }`. El resultado de la tabla que escucha la presentación es que pulsa el botón de creación o su elemento de menú. La presentación envía view.create_record con el detail tal como está.
- `sf-table-query-intent` `detail`: `{ reason: any, context: object, sequence: integer }`. El evento de la tabla que escucha la presentación: ha cambiado el portal de entrada del contexto de su tabla. La presentación no toma el número de secuencia de la tabla y relee la lista con su query. change.
- `sf-table-template-delete` `detail`: `{ key: string }`. El evento de la tabla que escucha la presentación es: en la pestaña Chablanes, se borra la plantilla guardada, uno por la plantilla. La presentación envía view.delete con la clave.
- `sf-table-template-save` `detail`: `{ templates: array }`. El evento de la tabla que escucha la presentación: plantillas de filtros guardados (detail {templates}). La presentación convierte cada patrón en saveView (view.save) con key, label, revision, level, roles, layout y settings ♫ cada uno de sus views.save; las entradas sin key se pasan.
- `sf-table-template-select` `detail`: `{ key: string }`. El evento de la tabla que escucha la presentación es: en la pestaña Chableras se ha usado otra plantilla guardada. La presentación envía view.open con la clave y recupera los campos de filtro con los que se ha guardado la presentación.
- `sf-host-port-request` — `detail`: `{ component?: object, context?: object }`. Solicita el puerto de la aplicación una vez por conexión, solo si el elemento aún no dispone de uno. Es la convención de los componentes que aceptan `setHostPort`, también cuando están anidados. Responde llamando a `setHostPort` en el destino del evento, de inmediato o más tarde.
- `sf-view-list-open` `detail`: `{ reason: "row-cap", query: object }`. El usuario pidió toda la lista, parte de la cual se muestra debido a la limitación del número de líneas. Transmite la solicitud para que la aplicación abra una presentación completa con las mismas entradas; el componente no construye su propia dirección.
- `sf-table-cell-set` `detail`: `{ id: string|integer, key: string, value: any, revision: string|integer|null }`. El evento de la tabla que escucha la presentación: pulsa la casilla de selección en la celda. La presentación envía el registro del puerto simai.dataview-port 1.11.0 (posibilidad inline-edit) con el registro_id, key, value y revision y devuelve la casilla si no se ha aplicado la respuesta.
- `sf-table-rows-reorder` `detail`: `{ ids: array, before: string|null, order: array }`. El evento de la tabla que escucha la presentación: las líneas arrastran a otro orden. La presentación muestra el nuevo orden y envía el registro del puerto simai.dataview-port 1.11.0 (posibilidad de row-reorder); la renuncia o el conflicto devuelve el orden anterior.
- `sf-view-display-change` — `detail`: `{ kind: "table" | "board" | "cards" | "calendar" | "list" | "tree", previous: string }`. El usuario ha elegido otro modo en la cabecera de lista (`head="list"`). Se puede cancelar el evento. De lo contrario, la vista asigna `data-display`, cambia la disposición (`switchLayout`: tabla ↔ tablero, conservando la selección y la ficha) y envía una sola consulta a la aplicación con la disposición y `query.view {id, type}`. Se deshabilitan los modos que no implementa ninguna disposición del conjunto.
- `sf-view-settings-open` — `detail`: `{ id: "rights" | "export" | "record-field-add" }`. El usuario ha elegido en la cabecera una operación que gestiona la aplicación: permisos o exportación en el menú ⋯, o «Añadir campo» en la configuración de campos. La aplicación decide qué pantalla abrir.

#### Accesibilidad

- Rol: región (`region`).
- Nombre accesible: obligatorio.
- Teclas: Elementos de forma normales y componentes insertados.
- Focus: El Focus no se mueve cuando se actualizan los datos

#### Marcado mínimo

```html
<sf-view aria-label="Registros"><sf-view-table slot="content" aria-label="Registros"></sf-view-table><sf-pagination slot="pagination"></sf-pagination></sf-view>
```

#### Código fuente

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view/rule.js#name=cl-view`

### `<sf-view-table>`

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-view-table>` |
| Finalidad | Vista de una colección con datos del servidor: búsqueda, filtros, configuración de la tabla, acciones por fila o colectivas y paginación. |
| Contrato | `smart.view-table`, versión `1.40.1` |
| Distribución | conjunto `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Ciclo de vida](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | experimental: la API puede cambiar entre versiones |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | `host-required` |
| Conjunto antes de la carga del código | el servidor escribe `data-sf-skeleton="rows"`; mientras espera datos, dibuja su esqueleto ([Caja hasta el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código)) |

#### Atributos

- `template` — `string`, por defecto `default`, valores: `default`. Nombre del conjunto de marcado; `default` — incorporado.
- `root-class` — `string`, por defecto vacío. Clases CSS propias para el elemento dibujado.
- `root-style` — `string`, por defecto vacío. Estilos propios para el elemento dibujado, por ejemplo `max-width: 20rem`.
- `selectable` — `boolean`, por defecto `true`.
- `settings` — `boolean`, por defecto `true`.
- `actions` — `boolean`, por defecto `true`.
- `row-actions` — `boolean`, por defecto `true`.
- `creatable` es de tipo `boolean` y su valor predeterminado es `true`. Muestra el botón «Crear» y su menú de tipos dentro de `actions`. La vista lo desactiva si la aplicación usa el puerto 1.10.0 sin anunciar `create-record`. Esta opción de la tabla se conserva hasta 2027-01-01. Ahora corresponde al contenedor mediante `sf-view`, `sf-pagination` y `sf-bulk-actions`. Una tabla independiente registra el uso una sola vez en `SF.deprecations`.
- `filter-templates` es de tipo `boolean` y su valor predeterminado es `true`. Muestra el botón que guarda un filtro como plantilla. Se oculta si la aplicación no almacena vistas guardadas. La opción se mantiene hasta 2027-01-01. Ahora la gestiona el contenedor mediante `sf-view`, `sf-pagination` y `sf-bulk-actions`. Una tabla independiente registra su uso una sola vez en `SF.deprecations`.
- `settings-menu` `boolean`, por omisión `true`. El sexto en el título de la columna de configuración que abre las opciones de las columnas. Sin él, la columna todavía lleva el menú de cada línea. La presentación de datos apaga la aplicación en el puerto 1.10.0 que no ha declarado `personal-column-settings`.
- `pagin` es de tipo `boolean` y su valor predeterminado es `false`. Esta opción de la tabla se conserva hasta 2027-01-01. Ahora corresponde al contenedor mediante `sf-view`, `sf-pagination` y `sf-bulk-actions`. Una tabla independiente registra su uso una sola vez en `SF.deprecations`.
- `filter-text` — `string`. Esta opción de la tabla se conserva hasta 2027-01-01. Ahora corresponde al contenedor mediante `sf-view`, `sf-pagination` y `sf-bulk-actions`. Una tabla independiente registra su uso una sola vez en `SF.deprecations`.
- `clear-text` — `string`. Esta opción de la tabla se conserva hasta 2027-01-01. Ahora corresponde al contenedor mediante `sf-view`, `sf-pagination` y `sf-bulk-actions`. Una tabla independiente registra su uso una sola vez en `SF.deprecations`.
- `search-placeholder` — `string`. Esta opción de la tabla se conserva hasta 2027-01-01. Ahora corresponde al contenedor mediante `sf-view`, `sf-pagination` y `sf-bulk-actions`. Una tabla independiente registra su uso una sola vez en `SF.deprecations`.
- `create-text` — `string`. Esta opción de la tabla se conserva hasta 2027-01-01. Ahora corresponde al contenedor mediante `sf-view`, `sf-pagination` y `sf-bulk-actions`. Una tabla independiente registra su uso una sola vez en `SF.deprecations`.
- `pagination-total` es de tipo `integer` y su valor predeterminado es `10`. Admite valores desde 0. Esta opción de la tabla se conserva hasta 2027-01-01. Ahora corresponde al contenedor mediante `sf-view`, `sf-pagination` y `sf-bulk-actions`. Una tabla independiente registra su uso una sola vez en `SF.deprecations`.
- `pagination-page-size` es de tipo `integer` y su valor predeterminado es `10`. Admite valores de 1 a 100. Esta opción de la tabla se conserva hasta 2027-01-01. Ahora corresponde al contenedor mediante `sf-view`, `sf-pagination` y `sf-bulk-actions`. Una tabla independiente registra su uso una sola vez en `SF.deprecations`.
- `page-sizes` es de tipo `string` y su valor predeterminado es `10,20,30,40`. Esta opción de la tabla se conserva hasta 2027-01-01. Ahora corresponde al contenedor mediante `sf-view`, `sf-pagination` y `sf-bulk-actions`. Una tabla independiente registra su uso una sola vez en `SF.deprecations`.
- `context-menu-columns` es de tipo `integer` y su valor predeterminado es `1`. Admite valores de 1 a 4 para distribuir el menú de configuración en columnas. Por defecto se usa una columna, salvo que la aplicación solicite más. En versiones anteriores, el menú leía directamente este valor y no recibía el valor declarado ni el proporcionado por la aplicación.
- `remember-widths` es de tipo `boolean` y su valor predeterminado es `false`. Guarda la anchura de las columnas como preferencia personal en SF.Preferences con la clave preferences-key o table-settings-key. Utilízalo si la aplicación no guarda la configuración de la tabla. Haz doble clic en el borde de una columna para descartar su anchura guardada.
- `table-settings-key` es de tipo `string` y empieza vacío. Una clave explícita debe contener al menos un carácter. Indica qué preferencias guardadas debe usar la tabla. Si se omite, se toma el id del elemento y, en su defecto, el de la instancia. Así cada tabla conserva sus propias preferencias y evita sobrescribir las de otra tabla en la misma página.
- `data-state` `string`, valores predeterminados `auto`, valores: `auto`, `loading`, `ready`, `populated`, `empty`, `error`.
- `loading-text` — `string`.
- `empty-text` — `string`.
- `empty-description` es de tipo `string`. Su valor predeterminado está vacío.
- `error-text` — `string`.
- `retry-text` — `string`.
- `toolbar` es de tipo `boolean` y su valor predeterminado es `true`. Muestra la barra de herramientas integrada. Un componente compuesto puede proporcionar su propia ranura. La opción se mantiene hasta 2027-01-01. Ahora la gestiona el contenedor mediante `sf-view`, `sf-pagination` y `sf-bulk-actions`. Una tabla independiente registra su uso una vez en `SF.deprecations`.
- `stripes` es de tipo `boolean` y su valor predeterminado es `false`. El autor de un informe puede aplicar franjas alternas para facilitar la lectura de tablas anchas. Esta opción ya no forma parte de las preferencias del usuario. La tabla conserva sus propios separadores y los fondos de las filas seleccionadas o bajo el puntero.
- `pin-column-label` `string`. Nombre y pista del botón que mantiene la columna.
- `unpin-column-label` — `string`. Nombre y texto de ayuda del botón que libera una columna fijada.
- `column-move-label` — `string`. Nombre accesible del asa para mover una columna en la lista de configuración. Se le añade la etiqueta de la columna.
- `column-search-placeholder` — `string`. Texto de ayuda y nombre accesible del campo de búsqueda situado encima de la lista de ajustes de columna.
- `column-search-empty-text` `string`. En vez de una lista de opciones de columnas, cuando la búsqueda no ha encontrado ningún campo.
- `vertical-scroll` es de tipo `string`, su valor predeterminado es `self` y admite `self` y `page`. Indica si se desplaza la tabla dentro de su marco o la página entera. Se declara como cadena con dos valores.
- `filter-apply-text` — `string`. Texto del botón para aplicar el filtro. Mientras haya un borrador, se añade el número de condiciones que cambiarán. La opción se mantiene hasta 2027-01-01. Ahora la gestiona el contenedor mediante `sf-view`, `sf-pagination` y `sf-bulk-actions`. Una tabla independiente registra su uso una vez en `SF.deprecations`.
- `layout` es de tipo `string`, su valor predeterminado es `auto` y admite `auto`, `table` y `list`. Muestra una tabla, una lista compacta o `auto` (predeterminado desde 1.19.0), que cambia a lista cuando la anchura del contenedor baja de `list-below` píxeles. `table` conserva siempre la tabla. En un marco estrecho se desplaza horizontalmente y la primera columna permanece fija. Con `layout-switch`, tiene prioridad la preferencia del usuario.
- `layout-switch` es de tipo `boolean` y su valor predeterminado es `false`. Añade el selector «Lista/Tabla» (`sf-segmented` con dos iconos) a la barra antes de «Crear». La preferencia del usuario se guarda junto con la configuración de la tabla (`preferences-key`, `table-settings-key` o `remember-widths`, o bien por página) y de la vista guardada. En ese caso, `layout="table"` se interpreta como `auto`. Por debajo de `list-below`, solo se ofrece la lista y se oculta el selector. Esta opción de la tabla se conserva hasta 2027-01-01. Ahora corresponde al contenedor mediante `sf-view`, `sf-pagination` y `sf-bulk-actions`. Una tabla independiente registra su uso una sola vez en `SF.deprecations`.
- `list-below` `number`, por defecto `600`. El ancho de un contenedor en píxeles, que ya está en modo auto dibujando una lista compacta.
- `list-fields` es de tipo `number` y su valor predeterminado es `3`. Número de campos que aparecen bajo el título del registro en la lista compacta. Se seleccionan según la prioridad de las columnas.
- `quick-actions` es de tipo `string` y empieza vacío. Identificadores de hasta tres acciones de fila, separados por comas, que la lista muestra como botones de acceso directo. Las demás quedan en el menú de la fila, que se abre con «Más» (`more_horiz`). Si la anchura baja de 37.5rem, también se trasladan al menú las acciones directas. Las acciones sin icono se muestran como botones de texto.
- `row-open` es de tipo `string`, su valor predeterminado es `title` y admite `title` y `row`. Con `title`, un registro se abre desde el título, con doble clic o con Intro. Con `row`, se puede pulsar cualquier punto de la fila excepto sus controles. En la tabla y en la lista se emite la misma intención de apertura (`sf-view-table-apply view`).
- `size` es de tipo `string` y su valor predeterminado es `1`. Admite `1/2` y `1`. Controla el tamaño de los botones y filas: `1` o la variante compacta `1/2`, con botones de 32 px y texto de 14/20. Un elemento de la tabla con `size="1"` adopta el tamaño de la tabla.
- `preferences-key` `string` está vacío por defecto. La clave bajo la cual se almacena la tabla de orden, visibilidad, consolidación, ancho de banda se almacena como una especie personal (SF.Preferences, `sf-table/<key>`); la presentación de datos transmite la misma. Sin ella, se utiliza una tabla-settings-key y sin ambas cosas no se almacena nada.
- `row-actions-visible` es de tipo `string`, su valor predeterminado es `hover` y admite `hover` y `always`. En modo hover (predeterminado), los botones de acción aparecen en la fila actual, enfocada o bajo el puntero. En modo always aparecen en todas las filas.
- `drag-rows` `boolean`, por defecto `false`. Las líneas pueden arrastrarse de la lista como entrada (application/x-sf-records+json): una entrada de fila o todas las entradas seleccionadas, si está entre ellas.
- `row-reorder` es de tipo `boolean` y su valor predeterminado es `false`. Permite arrastrar las filas dentro de la lista para reordenarlas. Al soltar se emite sf-table-rows-reorder {ids, before, order}. La vista de datos activa el atributo si la aplicación anuncia la capacidad row-reorder.
- `inline-edit` es de tipo `boolean` y su valor predeterminado es `false`. Permite editar los campos en sus celdas. Un campo booleano que el registro enumera en `editable` aparece como casilla. Un campo breve (opción, persona con candidatos, fecha, número o importe) se abre con doble clic o F2 en un menú o una ventana pequeña con el control de su tipo, «Guardar» y «Cancelar». Ambos modos emiten `sf-view-table-cell-set {id, key, value, revision}` y esperan la respuesta de la aplicación. Los campos largos se editan en la ficha. La vista de datos activa el atributo si se anuncia `inline-edit`.
- `total` `number`, por defecto `0`. ¿Cuántas entradas del filtro, como sabe el servidor `aria-rowcount`, llaman `total + 1` (con gorra), y el panel de acción ofrece
- `row-offset` es de tipo `number` y su valor predeterminado es `0`. Número de registros filtrados anteriores a la primera fila visible, por ejemplo en la segunda página y posteriores. Junto con `total`, determina `aria-rowindex` de cada fila. Con 0, las filas visibles son las primeras de la lista. `sf-view` lo asigna junto con `total`.
- `current` es de tipo `string` y empieza vacío. Identificador del registro abierto en la página. Su fila recibe `aria-current` y `data-current`. Asignar el valor marca la fila sin mover el foco ni emitir eventos (component.json settings.current).
- `aria-label` es de tipo `string`, su valor predeterminado es `Data table` y debe tener al menos un carácter. Nombre accesible de la tabla. Léelo del contexto props. El navegador refleja `aria-label` en element.ariaLabel y, si falta el atributo, devuelve null, lo que oculta el valor calculado por el componente.
- `active-filter-fields` `array` de `object`.
- `bulk-actions` — `array`. Acciones colectivas de una tabla independiente (`{id, name}`). Si la versión del Framework incluye `sf-bulk-actions`, la tabla muestra esa barra tras las filas, con el número de elementos seleccionados, la opción de quitar la selección y «Todos los N». En las demás versiones, se muestran botones de contorno sobre las filas. Dentro de `sf-view`, la vista dibuja la barra. `setBulkActions` es el nombre anterior de las acciones de barra, admitido hasta 2027-01-01.
- `columns` — `array`.
- `create-items` — `array`.
- `filter-fields` — `array`.
- `rows` `array` de `object`.
- `table-data` — `object`.
- `table-settings` — `object`.
- `templates` — `array`.
- `toolbar-actions` — `array`.
- `sort` — `array`.
- `totals` `object`.
- `selection` `array`, por defecto `[]`. ID de líneas marcadas en orden de cadena.

#### Propiedades en el documento de diseño

Un nodo de tipo `smart.view-table` en el [documento de diseño](/es/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) admite los siguientes valores:

- Propiedades: `template`, `selectable`, `settings`, `actions`, `row-actions`, `creatable`, `filter-templates`, `settings-menu`, `pagin`, `filter-text`, `clear-text`, `search-placeholder`, `create-text`, `pagination-total`, `pagination-page-size`, `page-sizes`, `context-menu-columns`, `remember-widths`, `table-settings-key`, `data-state`, `loading-text`, `empty-text`, `empty-description`, `error-text`, `retry-text`, `toolbar`, `stripes`, `pin-column-label`, `unpin-column-label`, `column-move-label`, `column-search-placeholder`, `column-search-empty-text`, `vertical-scroll`, `filter-apply-text`, `layout`, `layout-switch`, `list-below`, `list-fields`, `quick-actions`, `row-open`, `size`, `preferences-key`, `row-actions-visible`, `drag-rows`, `row-reorder`, `inline-edit`, `total`, `row-offset`, `current`, `aria-label`;
- Datos: `columns`, `rows`.

Los valores de las propiedades son los mismos que los de los atributos correspondientes y del mismo tipo, tal como se especifica en la lista de atributos: un valor de cadena se escribe como cadena (`"size": "1"`, en lugar de `1` — un número se rechaza con diagnóstico `schema_enum` o `schema_type`), lógico — `true` o `false`.

#### Métodos

- `addRows(args: object|list)` devuelve `object`. Añade otro lote de registros del servidor en el modo «Mostrar más».
- `applyQueryResult(args: object)` es el que devuelve `boolean`. Aplica las líneas que corresponden al último contexto pendiente. Para una secuencia obsoleta, repetida o desconocida devuelve `false` y no cambia nada.
- `clearSelection()` devuelve `object`. Borra la selección explícita de esta instancia. Si la selección cambia, se envía una sola notificación al puerto de selección.
- `requestActionIntent(args: object)` devuelve `object`. Envía una solicitud tipada para actuar sobre una fila o un conjunto de registros. La aplicación autoriza y ejecuta la acción. Si los argumentos no son válidos, se lanza `TypeError` antes del envío.
- `requestCreateIntent(args?: object|string)` devuelve `object`. Emite `sf-table-create-intent` para el botón principal (`null`) o para el identificador de una opción de creación declarada.
- `requestRetry()` devuelve `object`. Solicita que se repita una consulta de datos que ha fallado.
- `setSort(args: object)` devuelve `object`. Indica en los encabezados el orden aplicado por la aplicación, sin emitir eventos. Con `(null, null)` se borra la indicación de orden.
- `toggleTreeRow(args: object)` devuelve `object`. Comunica que una fila del árbol se ha expandido o contraído mediante `sf-table-tree-toggle`.
- `requestTreeMore(args: object)` devuelve `object`. Solicita la página siguiente del nivel actual del árbol mediante `sf-table-tree-more`.
- `focusRow(args: object|string)` devuelve `object`. Muestra la fila y le da el foco. La cuadrícula tiene una única parada de tabulación.
- `setLayout(args: object|string)` devuelve `object`. Cambia entre la tabla y la lista, igual que el selector de la interfaz. Guarda la elección en los ajustes de la tabla y la aplica de inmediato. Rechaza los demás valores. Si la disposición ya está activa, la conserva.
- `scrollToRow(args: object)` devuelve `object`. Desplaza la tabla internamente hasta la fila y la dibuja si estaba fuera de la ventana visible. Conserva el foco actual. Devuelve `applied` o, si se desconoce `id`, `rejected`.
- `getActiveFilterFieldKeys()` devuelve `array`. Devuelve las claves de los campos de filtro visibles en el orden definido por la aplicación.
- `getColumnSettings()` devuelve `object`. Lee los cambios actuales en la configuración de columnas.
- `getFilterPayload()` devuelve `object`. Lee el borrador del filtro para que la aplicación pueda validar la consulta.
- `getInstanceId()` devuelve `string`. Devuelve el identificador de la instancia: usa el `id` asignado por el autor o, en su ausencia, un contador interno. A partir de él se generan los identificadores, la clave de preferencias de reserva y el portal.
- `getQueryContext()` devuelve `object` o `null`. Lee el último contexto inmutable recibido por el puerto de entrada de contexto. Devuelve `null` si todavía no se ha recibido ninguno.
- `getSelectedRecordIds()` devuelve `array` de `string` o `integer`. Lee los identificadores de los registros seleccionados en este resultado sin consultar el DOM. Conserva el tipo de cada identificador.
- `getSort()` devuelve `object`. Lee el orden que indican los encabezados.
- `getToolbarActions()` devuelve `array`. Devuelve una copia de las acciones de la barra de herramientas tal como se declararon.
- `requestContextQuery(sequence: integer)` devuelve `object`. Método interno del puerto de contexto. Emite `sf-table-query-intent` con el contexto actual y un nuevo número de secuencia pendiente.
- `setActiveFilterFields(keys: array)` devuelve `object`. Muestra solo los campos indicados en la plantilla de filtro seleccionada. Al abrir una vista guardada, `settings.filter_fields` identifica los campos que estaban visibles.
- `setBulkActions(actions: array)` devuelve `object`. Define las acciones disponibles para las filas seleccionadas. Cada acción tiene una etiqueta y un código. Los botones permanecen deshabilitados mientras no haya selección.
- `setColumns(columns: array)` devuelve `object`. Sustituye las definiciones de columna por las que devuelve el servidor.
- `setCreateItems(items: array)` devuelve `object`. Define las opciones del menú del botón de creación dividido. Cada opción admite solo `{id, name}`. Si no hay opciones, el botón se muestra sin flecha.
- `setDataState(state: string)` devuelve `object`. Cambia el estado de los datos: automático, cargando, con resultados, sin resultados o error.
- `setFilterFields(fields: array)` devuelve `object`. Define los campos y botones de filtro admitidos por el servidor.
- `setRows(rows: array)` devuelve `object`. Sustituye las filas actuales por el resultado del servidor.
- `setTableData(patch: object)` devuelve `object`. Actualiza las columnas, filas o datos de estado que proporciona la aplicación.
- `setTableSettings(settings: object)` devuelve `object`. Aplica los cambios de configuración de columnas sin solicitar que se guarden.
- `setTemplates(templates: array)` devuelve `object`. Aplica las plantillas de filtros y vistas guardadas.
- `setToolbarActions(items: array)` devuelve `object`. Define las acciones del menú de herramientas como `{id, label, icon?, href?}`. La dirección `href` debe pertenecer al mismo sitio. Si no hay acciones, no se muestra el botón de menú.
- `sfPortInput(port: any, value: array, meta: object)` devuelve `null`. Recibe de `sf-composition-scope` los registros seleccionados (`record-ids.v1`). Si el puerto o el valor no es válido, lanza `TypeError` y conserva el estado.
- `isTree()` devuelve `boolean`. Indica si las filas forman un árbol. El resultado es verdadero si alguna fila tiene la propiedad `__tree`, que la vista de datos añade según los niveles indicados por la aplicación.
- `treeColumnKey(columns?: array)` devuelve `string` o `null`. Identifica la columna que muestra la jerarquía: la columna de título o, en su ausencia, la primera columna de datos.

#### Eventos

Todos los eventos llegan al elemento mismo y luego se propagan. El verbo en el nombre del evento lo explica el diccionario general: [Nombres y palabras comunes](/es/guide/smart-components/names/). Los eventos básicos del componente se enumeran en el capítulo [Modelo de componente → Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

- `sf-view-table-select` `detail`: `{ ids: array }`. Las líneas que se han seleccionado han cambiado, el diccionario §5 `select {ids}`: una vez por cada cambio de la opción visible, incluido el retiro. El anterior nombre `sf-port-output` aparece una vez con los datos anteriores hasta 2027-01-01 (aliases.json).
- `sf-view-table-apply` `detail`: `{ action: string, scope: "entry" | "selection" | "filter", ids: array, revisions?: object }`. El diccionario §5 `apply`: `{action, scope: entry | selection, ids, revisions}` decide el lugar; el evento no es un éxito. El antiguo nombre `sf-table-action-intent` aparece una vez con los datos anteriores hasta 2027-01-01 (aliases.json).
- `sf-view-table-save` — `detail`: `{ kind: any, reason: string, columnSettings: object, tableSettingsKey: string }`. Preferencias de columnas del usuario. Vocabulario §5: `save {kind: columns, reason, columnSettings, tableSettingsKey}`. Hasta 2027-01-01 también se emite una vez el evento anterior `sf-table-column-settings-change` con sus datos originales (aliases.json).
- `sf-view-table-column-settings-reset` — `detail`: `{ target: any, tableSettingsKey: string|null }`. Se ha solicitado restaurar las columnas predeterminadas. La tabla elimina su disposición guardada. La aplicación o la vista restablece la capa personal y proporciona los valores predeterminados.
- `sf-view-table-create` `detail`: `{ item?: string|null }`. El botón " Crear un " o uno de sus tipos ," diccionario §5 `create {item}`. El antiguo nombre `sf-table-create-intent` aparece una vez con los datos anteriores hasta 2027-01-01 (aliases.json).
- `sf-view-table-filter-change` — `detail`: `{ templateKey: string, templateLabel: string, values: object, tags: object }`. Solicita nuevos resultados al aplicar un filtro, quitar una etiqueta o restablecer el filtro. La vista de datos lo convierte en query.change con los filters de values. El objeto detail contiene el resultado de getFilterPayload(): los campos propios de la plantilla elegida y, a continuación, los cuatro campos que se enumeran aquí.
- `sf-view-table-query` — `detail`: `{ reason: string, context: object, sequence: integer }`. Solicitud del contexto de un puerto de entrada de composición, `query {reason, context, sequence}`. Hasta 2027-01-01 también se emite una vez el evento anterior `sf-table-query-intent` con sus datos originales (aliases.json).
- `sf-view-table-refresh` se emite sin datos al pulsar «Reintentar» en una lista que no pudo cargarse. Vocabulario §5: `refresh`. Hasta 2027-01-01 se emite también una vez el evento anterior `sf-table-retry` con sus datos originales (aliases.json).
- `sf-view-table-search-change` — `detail`: `{ search: string }`. Solicita a la aplicación resultados actualizados tras una pausa en la escritura del texto de búsqueda.
- `sf-view-table-sort-change` `detail`: `{ key: string, direction: "asc" | "desc" | null }`. El usuario activa el título seleccionado. La dirección cambia de forma cíclica: asc, desc, null (sin clasificación). Sólo la intención: la tabla señala el título, pero no ajusta las líneas; reordena o reinicia su aplicación.
- `sf-view-table-template-delete` — `detail`: `{ key: string }`. El usuario ha eliminado plantillas guardadas en «Plantillas» y ha pulsado «Aplicar». El evento comunica la intención y la aplicación se encarga de eliminar las vistas guardadas.
- `sf-view-table-template-save` — `detail`: `{ templates: array }`. Solicita guardar una o varias plantillas de filtros. Los cambios pueden afectar al orden, la fijación, la eliminación, los indicadores de plantilla predeterminada o seleccionada, o los datos. detail {templates} contiene una o varias entradas. sf-table-template-select comunica la carga de una vista guardada.
- `sf-view-table-template-select` — `detail`: `{ key: string }`. El usuario ha elegido otra plantilla en «Plantillas». La aplicación recibe la intención y carga la vista guardada.
- `sf-view-table-toolbar-action` `detail`: `{ action: string, href?: string|null }`. El usuario ha seleccionado una de sus propias acciones de presentación en el menú de la barra de herramientas. Sólo la intención, el evento puede cancelarse: el componente pasa a la misma página web si la aplicación no intercepta la transición por preventDefault.
- `sf-view-table-reference-open` — `detail`: `{ field: string, value: object, href: string }`.
- `sf-view-table-expand` — `detail`: `{ id: any, expanded?: boolean }`. Se ha expandido o contraído una fila del árbol. Vocabulario §5: `expand {id, expanded}`. Hasta 2027-01-01 se emite también una vez el evento anterior `sf-table-tree-toggle` con sus datos originales (aliases.json).
- `sf-view-table-load-more` — `detail`: `{ direction: any, parent: any, cursor: string|null }`. Solicitud de la página siguiente de un nivel del árbol. Vocabulario §5: `load-more {direction: after, parent, cursor}`. Hasta 2027-01-01 se emite también una vez el evento anterior `sf-table-tree-more` con sus datos originales (aliases.json).
- `sf-view-table-rows-drag` `detail`: `{ ids: array, source: string|null }`. Las líneas de drag-rows comenzaron a arrastrarse de la lista a un objetivo como un árbol; las mismas {ids, source} están en los datos de arrastre como aplicación/x-sf-records+json.
- `sf-view-table-move` — `detail`: `{ ids: array, before: any, order: array }`. Se han reordenado las filas. Vocabulario §5: `move {ids, before, order}`. Hasta 2027-01-01 se emite también una vez el evento anterior `sf-table-rows-reorder` con sus datos originales (aliases.json).
- `sf-view-table-cell-set` — `detail`: `{ id: object, key: string, value: object, revision: object }`. Se ha editado la celda mediante su casilla, el menú de un campo breve o la ventana de edición. Se envían el registro, el campo, el nuevo valor y la revisión.
- `sf-view-table-view-change` — `detail`: `{ view: object, everywhere: boolean }`. Ha cambiado el aspecto de la tabla (densidad, una sola línea o separadores). `view` contiene la vista completa. `everywhere` vale `true` si la preferencia se aplica a todas las listas de este tipo (opción predeterminada) o `false` si solo afecta a esta lista.
- `sf-view-table-window` `detail`: `{ first: integer, last: integer }`. Las líneas de la lista larga se han modificado: `{first, last}`, los números de fila de la lista.
- `sf-view-table-layout-change` — `detail`: `{ layout: "list" | "table" }`. El usuario ha cambiado entre lista y tabla con el selector o se ha llamado a `set-layout`. La elección ya está guardada. `sf-view` la conserva junto con la vista.
- `sf-view-table-open` — `detail`: `{ id: any, newTab: boolean }`. Se ha abierto un registro al pulsar su título, hacer doble clic en la fila o pulsar Intro (`newTab: false`). Si tiene dirección, también se puede pulsar el título con una tecla modificadora o el botón central (`newTab: true`). Este evento acompaña a la intención de la vista. La aplicación abre la ficha o navega a la dirección.

#### Vista personal

La clave de la instancia es `sf-table/<preferences-key>`. La clave compartida es `sf-table/*`. La versión del formato es `v: 1`. Un "Sí" en la columna de primer-render significa que el servidor puede incluir el campo en el bloque `data-sf-preferences` de la página.

| Campo | Tipo | Escribidor | Primer renderizado | Contenido |
| :--- | :--- | :--- | :--- | :--- |
| `columnSettings` | `object` | `sf-view-table` | Sí | Diseño de columna indexado por clave de columna: `visible` (Boolean), `width` (longitud CSS), `order` (número), y `pinned` (`start` o `end`). Estos valores sobrescriben las configuraciones de columna de la aplicación. Las columnas no listadas mantienen las configuraciones de la aplicación. |
| `widths` | `object` | `sf-view-table` | Sí | Los anchos se definen al arrastrar, indexados por la clave de columna y almacenados como `"<N>px"`. Con `preferences-key`, una tabla puede guardar anchos bajo su propia clave incluso sin `remember-widths`. |
| `view` | `object` | `sf-view-table` | Sí | Apariencia de la tabla: densidad (`normal` o `compact` para toda la lista), rayas, líneas, `spacious`, y `normal`. Un valor `singleLine` guardado antes de 1.30.0 se lee como `stickyHead`. Los valores bajo `sf-table/*` se aplican a todas las tablas del usuario, con valores específicos de instancia teniendo prioridad. |
| `sort` | `array` | `sf-view` | Sí | El orden de clasificación del usuario como `[{key, direction}]`. La vista de datos que lo contiene escribe y lee este campo, por lo que en su primera solicitud utiliza el orden guardado. |
| `pageSize` | `integer` | `sf-view` | Sí | El tamaño de página seleccionado por el usuario. La vista de datos lo escribe y lo lee, por lo que en su primera solicitud pide ese número de registros. |

#### Accesibilidad

- Rol: cuadrícula.
- Nombre accesible: obligatorio.
- Teclas: `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape` y flechas. `ArrowLeft` y `ArrowRight` cambian la anchura de la columna enfocada si es ajustable.
- Foco: cada botón de icono y panel emergente tiene un nombre accesible. Los paneles permanecen dentro de la pantalla, se cierran con Escape y devuelven el foco a su botón. Al cambiar la anchura de una columna, el foco permanece en el botón de esa columna.

#### Marcado mínimo

```html
<sf-view-table aria-label="Registros" table-settings-key="package.records"></sf-view-table>
```

#### Código fuente

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-table/rule.js#name=cl-view-table`

## Véase también

- Recepciones: [Selección de líneas y acción común de .](/es/recipes/remove/bulk-actions/), [Panel sobre la lista de .](/es/recipes/find/list-toolbar/)
