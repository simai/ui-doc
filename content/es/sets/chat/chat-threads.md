---
title: "Lista de conversaciones"
description: "Conversaciones del usuario, con las más recientes primero: agrupación por días, conversación activa, cambio de nombre, archivo y carga de más resultados."
---

# Lista de conversaciones

:badge[sf-chat-threads]{variant=outline scheme=on-surface size=1/2} :badge[2.0.5]{variant=outline scheme=on-surface size=1/2}

`<sf-chat-threads>` — conversaciones de personas, nuevas desde arriba: con asistente o entre personas. Agrupa estas conversaciones por el día de la última modificación, marca las abiertas, permite renombrar la conversación en el lugar, enviarla al archivo y pide la siguiente página cuando aparece el final de la lista. El propio listado no se carga: las conversaciones las transmite la aplicación.

**Componente del conjunto `chat`.** Se distribuye con [SIMAI Chat](/es/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`) bajo la licencia [Pro](/es/sets/licence/). El conjunto tiene su propio ciclo de versiones. El ejemplo y la referencia corresponden a la versión del conjunto que carga este sitio. La insignia muestra la versión del componente. Consulta las versiones de todos sus componentes en [Chat](/es/sets/chat/#versión-del-conjunto).

## Ejemplo

:::example {id="smart-components/thread-list/overview" label="Conversaciones agrupadas por día con la segunda abierta"}
:::

## Marcado

En el marcado — solo el etiquete; los diálogos se transmiten mediante el script usando el método `setThreads()`.

- Chatear — `{id, title, updated_at, archived, caption, unread, avatar}`: `caption` — línea con el nombre (con quién habla o último mensaje), `unread` — número de no leídos, `avatar` — `{image_url, text}`.
- `selected` llama a una conversación abierta. La lista no lo modifica: después de `sf-chat-threads-open` la aplicación abre la conversación y establece `selected`.
- El slot `footer` — lugar para una lista.

## Variantes

### Sin grupos

`group-by="none"` muestra una lista sin «Hoy», «Ayer» ni «Antes» — para chats de personas, donde lo más importante es el último mensaje. `no-archive` elimina el archivo, `no-create` la opción de nuevo chat, `no-manage` las acciones de la fila.

:::example {id="smart-components/thread-list/ungrouped" label="Conversaciones en una lista sin archivo"}
:::

## Estados

### Carga

Mientras se carga la primera página, `setLoading(true)` muestra la forma de lista y la marca como ocupada.

:::example {id="smart-components/thread-list/state-loading" label="Cargando la primera página"}
:::

### Estado vacío

Si no hay conversaciones, el conjunto indica esto y sugiere comenzar una nueva.

:::example {id="smart-components/thread-list/state-empty" label="Todavía no hay conversaciones"}
:::

## Uso

### Datos y eventos

Los métodos `setThreads()`, `appendThreads()`, `upsert()` y `removeThread()` modifican la lista; `setStatus()` muestra la frase en lugar de la lista, por ejemplo, un error. Todo lo que hace una persona llega como eventos:

- `sf-chat-threads-open` — `{id}`, la persona inicia la conversación;
- `sf-chat-threads-create` solicita una conversación nueva.
- `sf-chat-threads-rename` envía `{id, title}` al cambiar el nombre de una conversación desde la lista.
- `sf-chat-threads-archive` y `sf-chat-threads-restore` — `{ids, id}`;
- `sf-chat-threads-apply` — `{action, id}`, una de las acciones dla aplicación desde la propiedad `actions`;
- `sf-chat-threads-load-more` — mostró el final de la lista al `has-more`; si la página no se cargó, invoque `moreFailed()`;
- `sf-chat-threads-toggle` — `{archived}`, transición al archivo y de regreso.

```js
const list = document.querySelector('sf-chat-threads');
list.setThreads(await api.threads(), {hasMore: true});
list.addEventListener('sf-chat-threads-open', (event) => {
  openConversation(event.detail.id);
  list.selected = event.detail.id;
});
list.addEventListener('sf-chat-threads-load-more', async () => {
  try {
    const page = await api.threads({after: cursor});
    list.appendThreads(page.items, {hasMore: page.hasMore});
  } catch {
    list.moreFailed();
  }
});
```

### Avatar de la fila

`avatar`: `shape` — `circle` (por defecto, una persona) o `square` (grupo, canal); `icon` — símbolo en lugar de las iniciales (canal, agente, bot; nombre del símbolo Framework), la imagen `image-url` es más importante que el símbolo. Sin `avatar` — sin columna correspondiente: en la lista, al lado vacío no queda. Las iniciales se dibujan en color desvanecido según el nombre del chat (`sf-avatar` `hue="auto"`, véase [Colores de las iniciales](/es/smart/content/avatar/#color-de-las-iniciales)): siempre el mismo color para un mismo nombre. `activity` (`running`, `waiting`, `done`, `stopped`, `failed`) — dónde se está trabajando actualmente en el chat: un pequeño `sf-badge` en la línea, su palabra es el nombre accesible. El chat fijado (`pinned: true`) aparece primero bajo su encabezado «Fijado» (`pinned`) y lleva una línea silenciosa «Fijado» (`pinned-text`); sin grupos (`group-by="none"`), los fijados simplemente aparecen primero. La aplicación fija y desfija el chat mediante sus acciones: propone estas acciones en `actions` (`{id: "pin", text: "Fijar"}`), recibe `sf-chat-threads-apply` y transmite a la lista el registro con el `pinned` modificado. La lista mantiene solo chats en el tipo mostrado: con `archived` — archivados, sin él — los demás. El nombre se recorta al máximo de 120 caracteres al renombrar.

## Accesibilidad

- Lista — navegación con una parada `Tab`: `↑`, `↓`, `Home` y `End` cambian entre conversaciones, `Enter` y `Space` se abren.
- El diálogo abierto está marcado `aria-current="page"`.
- `F2` renombra (`Enter` mantiene, `Escape` cancela), `Shift+F10` o la tecla de menú abre las acciones de la barra.

## Referencia de la API

Esta referencia se genera a partir del manifiesto del componente del paquete `chat` en la versión `chat-781e310b0302`, que usa SIMAI Framework `ui-da57c86bfa12`. Se actualiza con cada versión. Para corregir una descripción, modifica el manifiesto.

Cada atributo tiene una propiedad equivalente en camelCase. Por ejemplo, `search-placeholder` corresponde a `searchPlaceholder`. La propiedad de `template` se llama `templateName`.

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-chat-threads>` |
| Finalidad | Conversaciones de personas, nuevas desde arriba: por días, marcadas como abiertas, renombrado en el lugar, archivo y acciones a través del menú Framework, una detención en la pestaña, la siguiente página — al alcanzar el final. |
| Contrato | `smart.chat-threads`, versión `2.0.5` |
| Distribución | conjunto `chat` (`SF_BOOT_CONFIG.packages.chat`) |
| [Ciclo de vida](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | experimental: la API puede cambiar entre versiones |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | `host-required` |
| Conjunto antes de la carga del código | el servidor escribe `data-sf-skeleton="rows"`; mientras espera datos, dibuja su esqueleto ([Caja hasta el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código)) |

### Atributos

- `template` — `string`, por defecto `default`, valores: `default`. Nombre del conjunto de marcado; `default` — incorporado.
- `root-class` — `string`, por defecto vacío. Clases CSS propias para el elemento dibujado.
- `root-style` — `string`, por defecto vacío. Estilos propios para el elemento dibujado, por ejemplo `max-width: 20rem`.
- `has-more` — `boolean`, por defecto `false`. Hay la siguiente página: cuando aparece el final, pide la lista.
- `archived` — `boolean`, por defecto `false`. Muestra el archivo: regresa, «Volver» en lugar de «En archivo», sin nuevo diálogo.
- `no-create` — `boolean`, por defecto `false`. Sin botón «Nueva conversación».
- `no-manage` — `boolean`, por defecto `false`. Sin acciones en las filas: no hay menú ni F2.
- `no-archive` — `boolean`, por defecto `false`. Sin archivo: no hay transición hacia él y no aparece «En archivo» entre las acciones de la línea.
- `group-by` es de tipo `string`. Su valor predeterminado es `day` y admite `day` y `none`. Con `day`, agrupa por «Hoy», «Ayer», día de la semana o fecha a partir de `updated-at`, según la zona horaria del lector, igual que en `sf-list`. Con `none`, muestra una sola lista.
- `label` — `string`. Nombre accesible de navegación; vacío — «Conversaciones» o «Archivo» en el idioma de la página.
- `loading` — `boolean`, por defecto `false`. Forma de lista, mientras se carga la primera página.
- `status` — `string`, por defecto vacío. Frase en lugar de lista (error); una cadena vacía la elimina.
- `selected` es de tipo `string` y empieza vacío. Identifica la conversación abierta. Al pulsar una fila, el componente envía open {id} y la aplicación asigna el valor.
- `threads` — `array` de `object`, por defecto `[]`.
- `create-commands` es de tipo `array` de `object` y su valor predeterminado es `[]`. Esta propiedad define comandos de cabecera con el formato [{id, text, icon?}]. Al elegir uno, se emite create {kind: id}. Si la lista está vacía, solo se muestra «Nueva conversación». La opción no-create y la vista de archivo también ocultan los comandos.
- `actions` — `array`, por defecto `[]`.

### Métodos

- `setThreads(args: object|list)` devuelve `object`. Sustituye la lista y conserva únicamente las conversaciones que corresponden a la vista actual, archivadas o activas.
- `appendThreads(args: object|list)` devuelve `object`. Añade la página siguiente y omite las conversaciones que ya figuran en la lista.
- `upsert(args: object)` — devuelve `object`. Nuevo o modificado diálogo; se coloca en su lugar según la fecha.
- `removeThread(args: object|string)` — devuelve `object`. Elimina una conversación del listado.
- `moreFailed()` devuelve `object`. Indica que no se pudo cargar la página siguiente. Al llegar al final de la lista, se vuelve a solicitar.
- `rename(args: object|string)` — devuelve `object`. Inicia la reasignación de nombre de la conversación en el lugar, como F2.
- `openMenu(args: object|string)` — devuelve `object`. Abre las acciones del diálogo, como «⋯» en la línea y Shift+F10.
- `setLoading(loading: boolean)` devuelve `null`. Muestra la estructura de la lista y la marca como ocupada mientras se carga la primera página.
- `setStatus(message: string)` — devuelve `null`. Frase en lugar de lista (error); vacío — la elimina.

### Eventos

Todos los eventos llegan al elemento mismo y luego se propagan. El verbo en el nombre del evento lo explica el diccionario general: [Nombres y palabras comunes](/es/guide/smart-components/names/). Los eventos básicos del componente se enumeran en el capítulo [Modelo de componente → Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

- `sf-chat-threads-create` — `detail`: `{ kind?: string }`. Presionaron «Nuevo chat» o el comando de creación (`kind` — su `id`).
- `sf-chat-threads-open` — `detail`: `{ id: any }`. La persona pide abrir la conversación; la aplicación registra `selected` de nuevo.
- `sf-chat-threads-rename` — `detail`: `{ id: any, title: string }`. El nuevo nombre de la conversación aparece en cuanto se edita. Si la aplicación no puede guardarlo, puede restaurar el nombre anterior mediante upsert.
- `sf-chat-threads-archive` — `detail`: `{ ids?: array, id: any }`. Archivar `{ids, id}` (el ID permanece para los oyentes de la versión 1.0).
- `sf-chat-threads-restore` — `detail`: `{ ids?: array, id: any }`. Restablecer `{ids, id}`.
- `sf-chat-threads-apply` — `detail`: `{ action: string, scope?: any, ids?: array, id: any }`. Una de las acciones dla aplicación sobre la cadena: `{action, scope: entry, ids, id}`.
- `sf-chat-threads-load-more` — `detail`: `{ direction: any }`. El fin de la lista se mostró en la pantalla mientras `has-more`: `{direction: after}`.
- `sf-chat-threads-toggle` — `detail`: `{ archived: boolean }`. Archivo o ruta de regreso.

### Accesibilidad

- Rol: navegación (`navigation`).
- Nombre accesible: interno.
- Teclas: `Tab`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`, `F2`, `Shift+F10`, `ContextMenu`, `Escape`.
- Foco: la lista tiene una sola parada de tabulación. El tabindex móvil da prioridad a la última fila visitada, luego a la conversación abierta y, por último, a la primera fila. La fila actual lleva aria-current=page y usa un peso de fuente medio o el resaltado del sistema en modo de colores forzados. F2 permite cambiar el nombre. Intro o salir del campo guarda los cambios. Escape cancela sin propagarse al panel. El foco vuelve a la fila. Mayús+F10 o la tecla de menú abre sus acciones. El botón «⋯» queda fuera del recorrido de tabulación.

### Marcado mínimo

```html
<sf-chat-threads selected="t1"></sf-chat-threads>
```

### Código fuente

- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-threads`
- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-threads/rule.js#name=cl-chat-threads`
