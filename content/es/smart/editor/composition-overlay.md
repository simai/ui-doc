---
title: "Capa del editor"
description: "Superpone a la página los contornos, etiquetas, acciones, puntos de inserción y árbol de estructura que usa el editor."
---

# Capa del editor

:badge[sf-editor-overlay]{variant=outline scheme=on-surface size=1/2} :badge[1.12.12]{variant=outline scheme=on-surface size=1/2}

La capa del editor permite editar una página en contexto. Sobre la página generada a partir de un Composition Document, dibuja un marco al pasar el puntero o seleccionar un bloque, muestra su etiqueta e iconos, la barra de acciones y el punto de inserción entre bloques. Un árbol de estructura permite navegar con el teclado. La capa no modifica la página subyacente. El contenido publicado es el mismo con el editor abierto o cerrado.

## Ejemplo

:::example {id="smart-components/composition-overlay/overview" label="Selección de bloque"}
:::

## Marcado

Coloca la capa antes del lienzo e identifícalo mediante el atributo `for`:

```html
<sf-editor-overlay for="canvas" label="Estructura de la página"></sf-editor-overlay>
<div id="canvas">
  <section data-sf-composition-id="page">
    <h3 data-sf-composition-id="title">Sobre la empresa</h3>
  </section>
</div>
```

El borde de la liga es un elemento con HTML de `SF.Composition.render`; cada uno de los nodos Document se define como un atributos `data-sf-composition-id`Atributo `for` lo llama `id` lienzo, método `attach({canvas})` El código de la descarga envolvió el cargador SIMAI Framework sólo en la página de la etiqueta `sf-editor-overlay`, así que, antes de desafiar los métodos, `customElements.whenDefined('sf-editor-overlay')`.

Los Overleigh son colocados frente a la lienzo, dentro de la misma zona en movimiento: el árbol va primero en orden `Tab`, y el marco y el panel están en el contenido que se mueve y se dirigen con él `gap` (flex, grid) agregará uno `gap`, así que es mejor que el padre haga un bloque normal.

`setDocument({document, options: {describe}})` transmite Document. `describe(node)` devuelve la etiqueta y los iconos del nodo: `{label, badges}`, por ejemplo, `{label: 'Cabeza', badges: ['General']}`, para un bloque que se utiliza en varias páginas. Sin la etiqueta de los objetos, se muestra `id` en un nodo; los iconos de ° no son más de cuatro.

## Comportamiento

### Acciones

`setActions({actions})` define los actos del nodo seleccionado, no más de 16. Solo se requiere `id` en la plantilla `^[a-z][a-z0-9-]{0,63}$` y `label`.

La barra empieza con el icono y el nombre del bloque seleccionado, que proporciona `describe(node)` (`{label, icon}`). Los nombres largos se truncan con puntos suspensivos. No se añade una etiqueta sobre el marco. La aplicación abre los parámetros del bloque en una barra lateral mediante una acción como «Configuración». A continuación se agrupan las acciones con icono: las acciones contiguas con el mismo `priority` comparten grupo y el asa `drag_indicator` ocupa uno propio. Los botones tienen una separación de 4 y los grupos, un separador de 1 px. En la fila caben hasta cinco acciones con icono. Las demás y las acciones sin icono aparecen en «⋯ Más». La aplicación decide cuáles son frecuentes, les asigna un icono y las coloca primero.

- `icon` es el nombre del icono: el botón `sf-icon-button` es del tamaño de `1/2` (32 px, en el teléfono 44), `label` es su nombre disponible, la pista muestra `label` y una combinación. Sin icono, la acción de la línea de menús es otra.
- `priority`, cuando la línea no tiene espacio, los grupos se retiran en su totalidad: primero con el mayor número, y el grupo sin el número ~ antes que cualquiera con el número; `"pin"` nunca se va, y el bolígrafo tampoco;
- `shortcut` indica el atajo tal como aparece en la ayuda: `⌥↑`, `⌥↓`, `⌘D`, `⌫` o `Enter`. Si el foco está en el árbol, en la barra o dentro del marco, el atajo ejecuta la misma acción que el botón para el nodo seleccionado. `⌘` representa Comando o Control y `⌫`, Retroceso o Supr.
- `disabled` apaga el botón en su lugar, los vecinos no se mueven, la combinación no funciona;
- `tone: 'danger'` colorea solo el pasador;
- :: El icono `drag_indicator` es una pluma a la que el bloque está arrastrando (véase el recuadro y el arrastre).

En el teléfono (ahora `sm`, 32rem) la barra de barras de abajo de la pantalla con los botones 44 px y ++, que añade un bloque después de la selección; no hay bolígrafo.

El botón envía `sf-editor-overlay-apply` desde `{action, scope: 'entry', ids}`; la aplicación decide qué hacer con un nodo. La barra de herramientas actualiza los botones en el lugar a `id`: el nuevo `setActions` no desvirtúa el foco ni la pista, por lo que puede ser activado cada vez que cambia.

`placement` elige la posición de la barra. `top` (predeterminada) la alinea con el borde derecho por encima del bloque. Funciona con cualquier anchura y deja el bloque a la vista. Para dejar espacio sobre el primer bloque, añade a la zona de desplazamiento un margen interior superior de al menos la altura de la barra (40 px más la separación). Si no cabe arriba, aparecerá debajo del bloque. `side` coloca la barra al lado, para aplicaciones con espacio lateral disponible. Si no cabe, vuelve a situarse arriba. Cuando un bloque es más alto que la pantalla, la barra permanece junto al borde del área visible mientras se vea el bloque.

Seleccione el párrafo: Los botones de los paneles se mueven, se duplican y se eliminan, mientras que los teclados hacen lo mismo con `⌥↑`, `⌥↓`, `⌘D` y `⌫`. Los botones laterales se bajan cuando no se mueven.

:::example {id="smart-components/composition-overlay/actions" label="Panel de acciones del bloque seleccionado" preview=sandbox log="sf-editor-overlay-apply" log_console=true log_open=false}
:::

### Selección de nodo

Selección de ratón, tecla o método `select({id})` envia `sf-editor-overlay-select` c `{ids, id}`, y para la sala de compostura ~ con `node_id`; `null` Significa que la elección está fuera de lugar. `select({id, options: {emit: false}})` Elija un nodo sin evento, por ejemplo, cuando la selección haya llegado desde la barra lateral de la aplicación. La orientación muestra el marco 1 px, seleccione el recuadro 2 px, sin relleno y sin tono: el contenido se ve como se publicará.

Segundo clic en el nodo seleccionado, doble clic o `Enter` en el nodo seleccionado en un árbol `sf-editor-overlay-open` c `trigger` — `click`, `dblclick` o `enter`es la aplicación que abre las propiedades de un nodo o su corrección.

Seleccionar y quitar la selección muestra [ejemplo al principio de la página](#ejemplo).

### Insertar y traslado

Solo hay un punto de inserción. Una línea fina y un botón «+» de 24 px aparecen en la unión de los bloques bajo el puntero. Permanecen 140 ms después de salir para facilitar la pulsación. Solo el botón captura el puntero, por lo que puedes pulsar los bloques bajo la línea. Con el teclado, después de la barra de acciones hay un punto de inserción tras el bloque seleccionado. Elegir el punto emite `sf-editor-overlay-insert` con `{parent, slot, index}`. En un host de composición se conserva también `parent_id`. Al arrastrar desde la biblioteca, el evento incluye `{item, from, mode}`: elemento, lista de origen y modo. `accepts` enumera los grupos de [`sf-sortable`](/es/smart/editor/sortable/) cuyos elementos pueden soltarse sobre el lienzo. Arrastra un bloque desde la acción con el icono `drag_indicator`. El bloque se atenúa, una sola línea indica la posición final y el lienzo se desplaza al acercarse a sus bordes. `Escape` cancela el movimiento. Si falta esa acción, en un lienzo con `for` puedes usar como asa la etiqueta del nodo seleccionado. El movimiento emite `sf-editor-overlay-move` con `{ids, id, parent, position, slot}`. `position` indica la posición entre los demás nodos hermanos, excluido el propio bloque. En el host de composición se conservan `node_id`, `parent_id` y `index`. Un clic sin desplazamiento no emite el evento.

Cuando un nuevo documento o lista de nodos cambia el orden, añade o elimina un nodo, los bloques y marcos llegan a su lugar por 180 ms; no hay movimiento a `prefers-reduced-motion`.

`setDropFilter({filter: (place, item) => boolean})` oculta los lugares que la aplicación rechazará; la verificación final se realiza mediante Document. `setInsertionTarget({target: {parent_id, slot, index}})` indica el lugar en el que la aplicación inserta el bloque y `{target: null}` retira la marca.

Coloca el puntero entre dos párrafos y pulsa «+» para insertar uno nuevo. También puedes seleccionar un párrafo y arrastrarlo por el asa. El registro muestra el punto de inserción y el movimiento.

:::example {id="smart-components/composition-overlay/insert-move" label="Insertar y traslado de párrafos" preview=sandbox log="sf-editor-overlay-insert sf-editor-overlay-move" log_console=true log_open=false}
:::

### Fondo en el marco

Si el borde del editor es el marco de la misma fuente, indíquelo `id` en el atributos `frame` (en lugar de `for`) o llame a `attachFrame({iframe})`. El documento del marco no lee la capa: la aplicación transmite la lista plana de nodos de `setNodes({nodes, options: {describe}})`, donde `describe(node)` devuelve la etiqueta y el nodo. El marco, el panel de acción, los lugares de inserción y el árbol del teclado se dibujan sobre el marco de la misma forma que sobre el borde normal; en la lista de nivel superior `parent_id` en `sf-editor-overlay-insert` está vacío, y `slot` `default` está vacío.

El centro marcado como editado puede controlarse en el lugar: `Enter` en un árbol o en el método `edit({id})`. Esta corrección de la línea normal `Enter` guarda, `Escape` cancela. El valor guardado es el evento `sf-editor-overlay-change` con `id`, `value` y `previous`; si se cancela el evento, se devuelve el texto anterior. Si la aplicación cambia el texto del marco in situ en lugar de reiniciarlo, después de la modificación, se llama `setNodes`: los nodos se levantan suavemente hacia nuevos lugares, no se descarga el marco. El margen de transferencia no comienza a transportar la combinación de acciones que ha marcado la aplicación (`⌥↑`, `⌥↓`).

No hay un ejemplo vivo de marco en esta página: los ejemplos de documentación funcionan en un marco aislado y el marco interior no está disponible.

### Los cambios los realiza la aplicación.

Los eventos solo informan la intención. La aplicación cambia el documento, lo conserva con la auditoría prevista, verifica y recrea el lienzo, y luego vuelve a transmitir el documento a la memoria.

Una vez cargado, `SF.CompositionOverlay` expone `OVERLAY_EVENTS` con los nombres de eventos, `overlayNodes(document)` con los nodos de Document en el orden del documento y `checkOverlayActions(actions)` para validar las acciones antes de entregarlas a la capa.

### Etiquetas

Las firmas de un árbol, un panel y un anuncio de un overlay se llevan en el idioma de la página (ruso o inglés). `setMessages({messages})` las sustituye con las suyas.

```js
await customElements.whenDefined('sf-editor-overlay');
overlay.attach({canvas});
overlay.setDocument({document, options: {
  describe: (node) => ({label: titleOf(node), badges: node.shared ? ['General'] : []}),
}});
overlay.setActions({actions: [
  {id: 'move', label: 'Mover', icon: 'drag_indicator'},
  {id: 'move-up', label: 'Más arriba', icon: 'arrow_upward', shortcut: '⌥↑'},
  {id: 'remove', label: 'Eliminar', icon: 'delete', shortcut: '⌫', tone: 'danger'},
]});
overlay.setDropFilter({filter: (place, item) => place.slot === 'default'});
overlay.addEventListener('sf-editor-overlay-apply', (event) => {
  applyAction(event.detail.action, event.detail.ids[0]);
});
```

## Accesibilidad

- El árbol de la estructura (`role="tree"`) es una forma de trabajar con el borde del teclado. Pregúntele el nombre de `label`, por ejemplo, la estructura de la página.
- Las flechas hacia arriba y hacia abajo se mueven por el documento, a la izquierda del padre, a la derecha del primer nodo de entrada, `Home` y `End` a los bordes. `Enter` abre el panel de acción, `Escape` devuelve o quita la opción.
- `Space` comienza a mover el nodo seleccionado, las flechas seleccionan el lugar, `Enter` pone el botón `Escape` cancela. La selección y cada paso de transferencia se anuncia.
- La barra de acción `Tab` es una parada: `Tab` vuelve a la acción en la que el hombre estaba, `Home` y `End` conducen al extremo, las flechas van a lo largo del panel.
- Las combinaciones de acciones (`shortcut`) se verifican antes de estas teclas.
- La capa de envoltura está por debajo de las barras y ventanas, los colores son tomados de las toquenas del tema, y a `prefers-reduced-motion` se desactiva la animación.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `for` | cadena | vacío | — | id del elemento de fondo, sobre el cual se dibuja el capa. |
| `frame` | cadena | vacío | — | id lienzo en el iframe de la misma fuente (recortes en el marco, se alimenta de `setNodes`). |
| `accepts` | cadena | vacío | — | Los grupos `sf-sortable`, que pueden ser eliminados en el lienzo, a través de un espacio. |
| `label` | cadena | vacío | — | Nombre del árbol de estructura; en caso contrario — `runtime.tree` del archivo de idiomas. |
| `placement` | cadena | `top` | `top`, `side` | Donde está el panel de acción: `top` * Sobre el bloque a la derecha, por defecto; `side` - A un lado del bloque, si hay espacio cerca y si no hay espacio sobre el bloque. |
| `passive` | sí/no | ninguno | — | Hasta que esté activado, no recibirá la entrada en el borde: los clics, los clics dobles, las teclas, la orientación y el arrastre llegan a la página (hasta el editor que ha colocado la aplicación en el bloque seleccionado), se mantiene la opción, y el marco del bloque seleccionado se mantiene visible; la barra de herramientas, los puntos de inserción y el bolígrafo de movimiento se retiran y el árbol sale del orden de Tab. Una vez desactivada, la capa vuelve a ingresar. |
| `actions` | lista | `[]` | — | Acciones del nodo seleccionado: hasta 16 entradas `{id, label}` con `icon`, `shortcut`, `disabled`, `tone` y `priority` opcionales. Se validan igual que `setActions`. La barra agrupa hasta cinco acciones con icono: las contiguas con igual prioridad comparten grupo y el asa `drag_indicator` tiene el suyo. El resto y las acciones sin icono pasan al menú «⋯ Más». `priority` utiliza la prioridad de C155: un entero a partir de 1. Cuanto mayor sea, antes pasa la acción al menú. Las acciones sin prioridad se trasladan primero. El valor `"pin"` impide trasladarla. |
| `messages` | objeto | `{}` | — | Las palabras propias de la aplicación están sobre el archivo de idioma; se registran a través de `setMessages`. |
| `insertion-target` | objeto | `{}` | — | El lugar de inserción que la aplicación mantiene con `{parent_id, slot, index}` marcado; se graba a través de `setInsertionTarget`. |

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
| `attach(args: object)` | — | Dibuja sobre el elemento de fondo; el fondo nunca cambia. |
| `attachFrame(args: object)` | — | Dibuja sobre el lienzo en iframe la misma fuente que alimenta `set-nodes`. |
| `setDocument(args: object)` | — | Lee los bloques del documento de la página. |
| `setNodes(args: object)` | — | Lee una lista plana de nodos (modo en el marco). |
| `setDropFilter(args: object)` | — | `filter({parent_id, slot, index}, item)` oculta los lugares donde no se puede descartar. |
| `setActions(args: object)` | — | Registra las acciones del nodo seleccionado (configuración de acciones). |
| `setMessages(args: object)` | — | Registra las palabras propias de la aplicación (configuración de mensajes). |
| `setInsertionTarget(args: object)` | — | Graba el lugar de inserción marcado (insertion-target). |
| `select(args: object)` | — | Selecciona el nodo; `{focus, emit}`. |
| `edit(args: object)` | sí/no | Comienza a editar una cadena simple en un nodo editable. |
| `refresh()` | — | Mide nuevamente el lienzo. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-editor-overlay-select` | `{ ids: array, id: any, node_id: any }` | El nodo está seleccionado o la selección se ha eliminado; en `detail` hay `node_id`. |
| `sf-editor-overlay-apply` | `{ action: string, scope: any, ids: array }` | Para el nodo seleccionado, se ha seleccionado la acción de la barra de herramientas: el propio efecto de la entrada. |
| `sf-editor-overlay-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy", parent_id: any }` | Se ha seleccionado el lugar de inserción o se ha colocado un elemento de la biblioteca en el lienzo: `{parent, slot, index}` y un elemento si se ha arrastrado; `detail` tiene un `parent_id`. |
| `sf-editor-overlay-move` | `{ ids: array, id: any, parent: any, position: number, slot: string, node_id: any, parent_id: any, index: integer }` | El servidor se ha movido con un ratón o teclado: `{id, parent, position}`; `detail` tiene `node_id`, `parent_id` y `index`. |
| `sf-editor-overlay-change` | `{ id: any, value: string, previous: string }` | Editar línea simple aceptada; al cancelar, el texto muestra lo que había antes. |
| `sf-editor-overlay-open` | `{ ids: array, id: any, node: any, point: object\|null, trigger: "click" \| "dblclick" \| "enter" }` | El hombre pidió abrir un nodo: un segundo clic en el nodo seleccionado, un doble clic en el nodo o Enter en el nodo seleccionado en un árbol. Se envía una vez en un gesto y nunca en modo pasivo; el nodo de lienzo en el marco se abre con una línea simple de edición. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-editor-overlay>`, contrato `smart.editor-overlay` versión `1.12.12` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | De prueba: puede cambiar en las próximas versiones; funciona en la Estudio, no ha sido verificado en los productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como un árbol; se desea firmar o `aria-label`; del teclado: `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `Barra espaciadora`, `Esc`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/editor-overlay` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-editor-overlay` |

## Véase también

- [Arrastrar y soltar](/es/smart/editor/sortable/): biblioteca desde la que se incorporan bloques al lienzo.
- [Editor en línea](/es/smart/editor/inline-editor/) — edición de texto del nodo seleccionado.
- [Cómo funciona el editor de páginas](/es/guide/layouts/editor/overview/#el-editor-comunica-intenciones) - Como parte del editor, trabajan juntos.
