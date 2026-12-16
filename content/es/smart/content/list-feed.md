---
title: "Secuencia de publicaciones"
description: "Muestra una columna desplazable con las entradas recientes abajo, como en un chat, los comentarios, un historial de actividad o un registro."
---

# Secuencia de publicaciones

:badge[sf-list-feed]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

El feed es una columna desplazable que muestra las entradas más recientes al final. Sirve para conversaciones, comentarios de tareas, historiales, registros de actividad o mensajes de progreso. Al cargar entradas anteriores por arriba, conserva la posición de lectura. Una entrada nueva desplaza la columna hasta el final solo si el lector ya estaba allí o si se trata de una entrada suya.

Lista con la que se realizan acciones (abrir, renombrar, acciones de fila): [Lista](/es/smart/content/list/). La cinta no realiza ninguna carga ni resolución: cada solicitud se va como evento, y lo que es una entrada y cómo se ve, lo decide el anfitrión.

## Ejemplo

:::example {id="smart-components/list-feed/overview" label="Comentarios" preview=sandbox log="sf-list-feed-load-more sf-list-feed-completed sf-list-feed-failed sf-list-feed-cancelled" log_console=true log_open=false}
:::

## Marcado

En el marcado: etiqueta con nombre accesible; la altura de la cinta la proporciona el contenedor. La cinta ocupa toda la altura del contenedor y se desplaza dentro de él:

```html
<div style="display: flex; flex-direction: column; block-size: 32rem">
  <sf-list-feed label="Comentarios">
    <div slot="empty">Aún no hay comentarios</div>
  </sf-list-feed>
</div>
```

```js
const feed = document.querySelector('sf-list-feed');
feed.setItems({items: await api.comments(taskId), options: {hasMore: true}});
```

Grabado — datos normales. La bandeja lee `id` (clave obligatorio y permanente), `author`, `own`, `growing`, `revision`, `wait` (`delayed`, `stopped`, `network`, `none`), `error` (`{reason, message}`), y para la renderización y el aviso por defecto — `author-name` y `text`. Los demás campos — para la función de renderización del anfitrión.

El slot `empty` se muestra en lugar de la columna mientras no haya registros.

## Estados

### Vacio

Mientras no haya registros, en lugar de la columna aparece un slot `empty`.

:::example {id="smart-components/list-feed/state-empty" label="Vacio"}
:::

### La entrada se escribe

La respuesta que llega en partes es un flujo: en el registro `growing: true`, mientras que el otro lado lo escribe, y cada parte es un nuevo `upsert()` con un texto más largo. Mientras el registro crece, tiene `aria-busy`, y no se declara.

:::example {id="smart-components/list-feed/state-growing" label="La entrada se escribe"}
:::

## Comportamiento

### Datos desde un origen

`data-sf-source` • `data-sf-fields`

Con el atributo `data-sf-source`, el feed lee por sí mismo un origen en el servidor. Mientras llega la primera página, en lugar del estado vacío se ve una fila con spinner «Cargando entradas». Si la lectura falla, se muestra «No se pudieron cargar las entradas» con «Reintentar» (evento `sf-list-feed-retry`), «Acceso denegado» o el mensaje del servidor; una respuesta sin registros muestra el estado vacío habitual. Sin origen, lo mismo se activa con el ajuste `loading` y el método `loadFailed()`. Más información en [Datos de la página](/es/guide/smart-components/data/#datos-de-la-página-data-sf-source).

```html
<sf-list-feed label="Historial del pedido" data-sf-source="order-events" data-sf-endpoint="/data"></sf-list-feed>
```

### Historia temprana

En `has-more`, al principio, se ve el botón «Mostrar registros anteriores», y la parte superior de la columna pide una vez los registros anteriores: llega `sf-list-feed-load-more` con `{direction: 'before', before}`, donde `before` es `id` del registro mostrado primero. Responda `prependItems({items, options: {hasMore}})`: los registros se colocan arriba, mientras que el contenido no se desplaza. Si la carga no se logra, invoque `earlierFailed()`, y el botón se presiona nuevamente.

```js
feed.addEventListener('sf-list-feed-load-more', async (event) => {
  const page = await api.comments(taskId, {before: event.detail.before});
  feed.prependItems({items: page.items, options: {hasMore: page.hasMore}});
});
```

### Nuevas y modificadas entradas

`upsert({item})` agrega un registro al final o lo re-dibuja en el lugar: el elemento del registro permanece igual, y el foco en el botón dentro del registro en crecimiento no se pierde. `upsert({item: saved, options: {replaces: localKey}})` reemplaza el registro con un clave local mediante la respuesta del servidor, sin cambiar su posición. `changes` define cómo comparar dos registros del mismo `id`: `content` (por defecto, los campos y `view`) o `revision` (el host eleva esta valor con cada cambio).

El botón «A la última entrada» desplaza hacia abajo y traslada el foco; lo mismo hace `scrollToLatest({options: {instant, focus}})`. `isAtLatest()` determina si está visible el final de la lista.

### Dibujo propio del registro

La propiedad `renderItem(entry, context)` devuelve un nodo, una cadena (se muestra como texto) o `null`. En `context` — `view`, `previous`, `next`, `first`, `last` (inicio y fin de una serie de un autor), `own`, `growing`, `index`, `document` y `feed`. Sin función, la pista muestra el nombre del autor encima de la primera entrada de la serie y el texto — solo texto, nunca marcado: el host que tiene HTML dibuja y limpia él mismo.

:::example {id="smart-components/list-feed/custom-render" label="Entradas"}
:::

El dibujante puede basarse en clases `.sf-list-feed__item` con modificadores `--own`, `--first`, `--last` (series) y `--end` (última entrada).

### Eventos de flujo

El registro en crecimiento informa mediante eventos: `sf-list-feed-begun` — llegó, `sf-list-feed-chunk` — cambió y se rehizo, luego exactamente uno de `sf-list-feed-completed`, `sf-list-feed-failed` (`{id, reason, message}`) y `sf-list-feed-cancelled`. `cancel(id)` deja de dibujar el crecimiento inmediatamente; avisar a otro lado para que se detenga es responsabilidad del anfitrión.

### Métodos

Cada método, excepto `isAtLatest()`, devuelve un resultado: `{outcome: 'applied'}` o `{outcome: 'refused', reason}`.

| Método | Función |
| :--- | :--- |
| `setItems({items, options: {hasMore}})` | Reemplazar la cinta y mostrar su final; nada de ella se declara. |
| `prependItems({items, options: {hasMore}})` | Historia temprana desde arriba, sin desplazar el contenido; finaliza la solicitud. |
| `upsert({item, view?, options: {replaces?}})` | Agregar al final o redraw en el lugar. |
| `setView({id, view})` | Añadir en `view` la entrada mostrada. |
| `detach(id)` | Eliminar un registro; su flujo termina `cancelled`. |
| `cancel(id)` | Dejar de dibujar la entrada creciente. |
| `redraw(id?)` | Dibujar de nuevo un registro o todos. |
| `requestEarlier()` | Pide los registros tempranos como un botón. Rechazo `loading`, `no-more`, `prevented`. |
| `earlierFailed()` | El host no pudo cargar: el botón se presiona de nuevo. |
| `scrollToLatest({options: {instant, focus}})` | Al último registro; con `focus` el foco pasa a ella. |
| `announce(text)` | Decir una vez a través de la zona amable (hasta 240 caracteres). |

## Accesibilidad

- La zona desplazable — una detención `Tab` con nombre de `label` (por defecto «Pestaña» en la página rusa y «Feed» en las demás).
- Dentro — un diario (`role="log"`) con el `aria-live` desactivado; lo nuevo lo dice una región amable y activa. Al `live="polite"` (por defecto), un registro ajeno completado se informa una vez; `live="off"` deja que el anuncio se propague al host — el método `announce()`. La propiedad `announceItem(entry, context)` define qué decir sobre el registro.
- De la entrada en foco `↑` y `↓` se dirigen al vecino, `Home` y `End` — a la primera y última cargada; `↑` en la primera pide registros anteriores. Las teclas en los botones propios de la entrada permanecen como los suyos.
- Scroll suave debe `prefers-reduced-motion`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `changes` | cadena | `content` | `content`, `revision` | ¿Cómo se comparan dos registros con un `id`? |
| `has-more` | sí/no | ninguno | — | Hay una historia antigua: se ve el botón «Antes», y alcanzar su cima lo pide. |
| `loading` | sí/no | no | — | Primera página en camino: en lugar del estado vacío, sf-empty-state processing inline, spinner y «Cargando entradas» (`loading-text`), y nunca «Aún no hay entradas». Lo terminan `set-items` y `load-failed`. |
| `label` | cadena | — | — | Nombre accesible del área; vacío — «Pista» en el idioma de la página. |
| `live` | cadena | `polite` | `polite`, `off` | polite — la grabación ajena completa se indica una vez. off — indica la aplicación mediante `announce()` o nadie. |
| `items` | lista: objeto | `[]` | — | Registros en orden de presentación, primero los antiguos; datos normales, cada uno tiene `id`. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | `default` | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `setItems(args: object)` | objeto | Reemplaza toda la cinta y muestra su final. Su contenido no se declara. |
| `prependItems(args: object)` | objeto | Historia temprana desde arriba, sin desplazamiento del texto lectura; finaliza la solicitud de la historia temprana. |
| `upsert(args: object)` | objeto | Agrega un registro al final o actualiza su contenido en el lugar; actualiza el renderizado solo si cambió lo que muestra. |
| `setView(args: object)` | objeto | Añade en `view` la entrada ya mostrada. |
| `detach(args: object\|string)` | objeto | Elimina un registro; su flujo finaliza como cancelado. `remove()` permanece en el navegador. |
| `cancel(args: object\|string)` | objeto | De inmediato deja de dibujar la entrada en crecimiento; el flujo finaliza como cancelado. |
| `redraw(args?: object\|string)` | objeto | Dibuja de nuevo un registro o todos los registros cuando cambian los datos propios de la función de dibujo. |
| `requestEarlier()` | objeto | Pide una historia temprana, como un botón y el logro del tope; mientras el pedido no se complete, nada. |
| `earlierFailed()` | objeto | La aplicación no pudo cargar la historia anterior: se puede presionar nuevamente el botón. |
| `loadFailed(args: object)` | objeto | La primera lectura falló y no hay nada que mostrar: en lugar del estado vacío, un error como en sf-search (sf-empty-state). `error`: origen no disponible, «Reintentar» envía `retry`; `no-access`: sin acceso; `refused`: mensaje del anfitrión (`text`), sin nada que pulsar. El siguiente `set-items` lo quita. El origen sf.data (`data-sf-source`) lo llama por sí mismo. |
| `scrollToLatest(args?: object)` | objeto | Scrolla hasta el último registro; con `focus` el foco se traslada a él. |
| `announce(args: object\|string)` | objeto | Habla una vez a través de la área amable de la cinta (se recorta hasta 240 caracteres). |
| `isAtLatest()` | sí/no | ¿Se ve el final de la cinta? |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-list-feed-load-more` | `{ direction?: any, before: any }` | Se solicitó una historia anterior: `{direction: before, before}`. Anulación del evento — lo mismo que `earlierFailed()`. |
| `sf-list-feed-retry` | objeto vacío | «Reintentar» en el error (`load-failed error`; vocabulario §5, `retry`): el componente muestra el indicador de carga y el anfitrión repite la misma petición (el origen sf.data lo hace por sí mismo). Cancelar el evento deja el error. |
| `sf-list-feed-begun` | `{ id: any }` | Llegó un registro creciente. |
| `sf-list-feed-chunk` | `{ id: any, revision?: string }` | La entrada creciente cambió y se rehacerá en el lugar. |
| `sf-list-feed-completed` | `{ id: any }` | El mensaje dejó de crecer enteramente. |
| `sf-list-feed-failed` | `{ id: any, reason: string, message: string }` | El mensaje dejó de crecer con error: `{id, reason, message}`. |
| `sf-list-feed-cancelled` | `{ id: any }` | Flujo detenido: `cancel`, espera detenida, registro eliminado o sustitución de la cinta. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-list-feed>`, contrato `smart.list-feed` versión `1.6.0` |
| Distribución | Lanzamiento de Framework `ui-87018fb0417e` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | De prueba: puede cambiar en las siguientes versiones; funciona solo con la aplicación conectada a través del puerto. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como una región de la página; el nombre del componente lo establece él mismo; desde el teclado: `Tab`, `Enter`, `Barra espaciadora`, `↑`, `↓`, `Home`, `End`. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-feed` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-feed` |

## Véase también

- [Lista](/es/smart/content/list/) — lista con la que se realizan acciones.
- [Posición de lectura](/es/guide/functions/screen/reading-position/) — `SF.readingPosition`, regla en la que se basa la cinta.
- Recetas: [Lista de mensajes y conversaciones](/es/recipes/find/mail-chat-list/)
