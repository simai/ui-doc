---
title: "Tablero"
description: "sf-view-board agrupa los registros del conjunto view en columnas según un campo. Mover una tarjeta cambia su valor. La cabecera muestra el recuento y las sumas."
---

# Tablero

:badge[sf-view-board]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

El tablero distribuye los registros en columnas según el valor de un campo, como el estado de un pedido, una opción, la persona responsable o un valor de sí o no. Cada tarjeta representa un registro. Al moverla a otra columna, cambia el valor del campo y la aplicación guarda el cambio. La cabecera de cada columna muestra su nombre, el número de registros y los importes totales. Este modo se llama «Kanban» en la interfaz. Úsalo si los registros pasan por distintas etapas.

**Componente preliminar del conjunto `view`.** Se distribuye con [SIMAI View](/es/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) bajo la licencia [Pro](/es/sets/licence/). Consulta la versión del componente en [Vistas de datos](/es/sets/view/#versión-del-conjunto).

## Ejemplo

Las tarjetas representan pedidos y las columnas, sus estados. Mueve una tarjeta con el ratón, con el dedo o con el teclado (Intro para tomarla y las flechas para moverla). El tablero muestra la nueva posición mientras la aplicación decide si guarda el cambio. En este ejemplo, no se permite enviar un pedido sin pagar. La tarjeta vuelve a su sitio y debajo del ejemplo aparece el motivo.

:::example {id="smart-components/view-board/overview" label="Pedidos por estado" preview=sandbox}
:::

## Marcado

Normalmente, la [vista de datos](/es/sets/view/view/) con `layout="board"` presenta el tablero. Solicita a la aplicación los registros de las columnas, pasa la respuesta al tablero y atiende sus eventos.

```html
<sf-view layout="board" aria-label="Pedidos" preferences-key="shop.orders"></sf-view>
```

Puedes colocar el conjunto y responder a sus eventos con código de la página.

## Ventana de datos por columna

La vista solicita las columnas con la misma intención `query.change` que utiliza la tabla e indica `window`: `{lanes: "status", per_lane: 20, totals: ["count", {sum: "amount"}]}`. En una sola respuesta, la aplicación devuelve las primeras tarjetas de cada columna, el número total de registros y sus importes.

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* campos de registro, como en una tabla */],
    records: [],
    total: 40,
    lanes: [
      {value: 'new', total: 12, records: [/* primeros 20 */], cursor: 'new:20',
       totals: {amount: {RUB: '418000.00'}}},
      {value: 'paid', total: 3, records: [/* … */], cursor: null,
       totals: {amount: {RUB: '214500.00'}}},
    ],
    view_config: {layouts: {board: {/* configuración del tablero */}}},
  },
}
```

`cursor` indica desde dónde continuar al pulsar «Mostrar más» en una columna. Si vale `null`, ya no quedan tarjetas. «Mostrar más» repite la consulta con `lane` y `cursor` en la ventana solicitada.

## Configuración del tablero

Las configuraciones llegan en la respuesta de la aplicación, en `view_config.layouts.board`:

| Clave | Qué controla |
| :--- | :--- |
| `lane_field` | Campo que define las columnas. Sus opciones determinan el nombre, el orden y el color de cada columna. |
| `lanes` | Orden de las columnas y cuáles están ocultas o contraídas. |
| `empty_lanes` | Indica si se muestran las columnas sin tarjetas. |
| `card_fields` | Hasta cuatro campos debajo del título de cada tarjeta. Se muestran con los componentes de campo comunes de SIMAI Framework. |
| `totals` | Número de registros y sumas de importes que aparecen en la cabecera de cada columna. |
| `limits` | Límite orientativo de tarjetas por columna. Si se supera, la cabecera resalta el recuento, por ejemplo «5 / 4», pero se permite mover la tarjeta. |
| `order` | `sort` respeta la ordenación de la vista. `manual` permite ordenar las tarjetas a mano si el origen tiene un campo de orden y no se ha elegido otra ordenación. |
| `per_lane` | Número de tarjetas de cada columna que se incluyen en la primera carga. |

## Mover una tarjeta

`board.moves` define las reglas de movimiento. Al arrastrar una tarjeta, las columnas que no la admiten se atenúan y explican el motivo. También quedan deshabilitadas en el menú «Mover a». Sin una vista de datos, el tablero comunica el movimiento mediante un evento. Pasa la respuesta de la aplicación a `settleMove()`:

```js
board.moves = {sent: {from: ['paid'], reason: 'En «Enviado» — solo desde «Pagado»»'}};
board.addEventListener('sf-view-board-move', async (event) => {
  const {id, field, to, revision} = event.detail;
  const answer = await save(id, field, to, revision);
  board.settleMove(id, answer.ok ? {answer: 'applied'} : {answer: 'refused', reason: answer.reason});
});
```

Si la aplicación rechaza el cambio, la tarjeta vuelve a su posición. Un mensaje visible y una región dinámica explican el motivo. El foco permanece en la tarjeta.

## Accesibilidad

El tablero tiene una sola parada de tabulación. Las flechas izquierda y derecha cambian de columna. Las flechas arriba y abajo, Inicio y Fin recorren la columna. Espacio selecciona la tarjeta. Intro permite moverla con las flechas. Mayús+F10 abre su menú y Escape quita la selección. En pantallas de menos de 600 px, se muestra una columna bajo un selector que indica los totales de cada una.

## Véase también

- [Presentación de datos](/es/sets/view/view/) `layout="board"` y puerto de datos.
- [Tarjetas](/es/sets/view/cards/) — registros en red sin columnas.

## Referencia de la API

Esta referencia se genera a partir del manifiesto del componente del paquete `view` en la versión `view-b3726e054f88`, que usa SIMAI Framework `ui-22467e65a6a9`. Se actualiza con cada versión. Para corregir una descripción, modifica el manifiesto.

Cada atributo tiene una propiedad equivalente en camelCase. Por ejemplo, `search-placeholder` corresponde a `searchPlaceholder`. La propiedad de `template` se llama `templateName`.

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-view-board>` |
| Finalidad | Tablero del conjunto `view`. Agrupa las columnas por un campo y muestra hasta cuatro campos en el resumen de cada tarjeta. Mover una tarjeta cambia el valor del campo de agrupación, sujeto a confirmación de la aplicación. `<sf-view layout="board">` genera el tablero a partir de la ventana de columnas. |
| Contrato | `smart.view-board`, versión `1.5.2` |
| Distribución | conjunto `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Ciclo de vida](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | experimental: la API puede cambiar entre versiones |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | `host-required` |
| Conjunto antes de la carga del código | el servidor escribe `data-sf-skeleton="block"`; no hay el esqueleto propio al cargar los datos ([Caja hasta el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código)) |

### Atributos

- `template` — `string`, por defecto `default`, valores: `default`. Nombre del conjunto de marcado; `default` — incorporado.
- `root-class` — `string`, por defecto vacío. Clases CSS propias para el elemento dibujado.
- `root-style` — `string`, por defecto vacío. Estilos propios para el elemento dibujado, por ejemplo `max-width: 20rem`.
- `size` — `string`, por defecto `1/2`, valores: `1/2`, `1`. Nivel de tamaño de los encabezados de columnas, tarjetas y sus elementos.
- `title-field` — `string`, por defecto `title`. Clave de registro de donde se obtiene el nombre (de lo contrario `title`, `name`, `id`).
- `order-field` — `string`, por defecto vacío. Campo de orden manual de la fuente (`describe().order_field`). Sin él, la columna se ordenará según el tipo.
- `sort-active` — `boolean`, por defecto `false`. En forma de inclusión se activa el ordenamiento: el orden manual dentro de la columna está desactivado.
- `selectable` — `boolean`, por defecto `true`. Las tarjetas tienen un marcado de selección; el espacio marca la tarjeta.
- `creatable` es de tipo `boolean` y su valor predeterminado es `false`. El botón «+» de la cabecera y «Nuevo registro» en el menú de columna emiten `create` con el valor de la columna.
- `movable` — `boolean`, por defecto `true`. Se propone el salto; `false` niega cada palabra con la frase «no tiene derecho a modificar».
- `sums-pending` es de tipo `boolean` y su valor predeterminado es `false`. Deja en blanco los importes de la cabecera hasta recibirlos mediante `setLaneTotals`. Úsalo si los importes se calculan después de obtener las tarjetas. `sf-view` recibe las tarjetas y sus importes juntos y omite el atributo.
- `aria-label` es de tipo `string`. Su valor predeterminado está vacío.
- `lanes` es de tipo `array` y su valor predeterminado es `[]`. Ventana de columnas devuelta por la aplicación: los primeros `per_lane` registros de cada columna, su total de registros filtrados, sus importes y el cursor de «Mostrar más».
- `fields` es de tipo `array` y su valor predeterminado es `[]`. Descripciones de los campos (columnas de `sf-view`). Las opciones del campo de agrupación determinan el orden, los nombres y los colores de las columnas. Los campos de las tarjetas utilizan los renderizadores comunes de SIMAI Framework.
- `options` es de tipo `object` y su valor predeterminado es `{}`. Opciones de `layouts.board` en `simai.view-config/1`: `lane_field`, `lanes {order, hidden, collapsed}`, `empty_lanes` `show|hide`, `card_fields` (hasta cuatro), `totals` (`count`, `{sum: key}`), `limits {lane: n}` (límites flexibles), `order` `sort|manual`, `per_lane` (20) y `swimlane_field` (reservado).
- `moves` es de tipo `object` y su valor predeterminado es `{}`. Reglas de movimiento de la aplicación: `{<destino>: {from: [...], reason}}`. Las columnas que rechazan la tarjeta aparecen atenuadas e indican el motivo. Tampoco se pueden elegir en «Mover a».
- `actions` — `array`, por defecto `[]`. Acciones del host para los marcados, después de «Mover a…».
- `selected` — `array`, por defecto `[]`. Marcado `id`.

### Métodos

- `settleMove(args: object)` devuelve `object`. Comunica la respuesta de la aplicación al movimiento. Con `{answer: applied, record?}`, la tarjeta conserva la nueva posición. Con `refused` o `conflict` (`{reason, message}`), vuelve a su lugar y se anuncia el motivo.
- `appendLane(args: object)` — devuelve `object`. Las siguientes entradas del host en una misma columna (respuesta a `more`).
- `setLaneTotals(args: object)` devuelve `object`. Actualiza los totales de columna que la aplicación ha calculado después de cargar las tarjetas (`[{value, totals}]`, importes por moneda). Conserva las tarjetas y los cursores.

### Eventos

Todos los eventos llegan al elemento mismo y luego se propagan. El verbo en el nombre del evento lo explica el diccionario general: [Nombres y palabras comunes](/es/guide/smart-components/names/). Los eventos básicos del componente se enumeran en el capítulo [Modelo de componente → Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

- `sf-view-board-move` — `detail`: `{ id: any, field: string, from: string, to: string, before: any, revision: string|null, how: string }`. Se ha movido una tarjeta al arrastrarla, usar el teclado, elegir un elemento de su menú o utilizar la barra de acciones. El cambio aparece enseguida, atenuado hasta que la aplicación responde mediante `settleMove`. Cancelar el evento rechaza el cambio inmediatamente.
- `sf-view-board-open` — `detail`: `{ id: any }`. Nombre de la tarjeta o «Abrir» en su menú (diccionario: `open`): el host carga la tarjeta de registro (`sf-view-properties`).
- `sf-view-board-create` — `detail`: `{ field: string, value: string }`. Al pulsar «+» en una columna, la aplicación abre un registro nuevo con el valor de esa columna.
- `sf-view-board-more` — `detail`: `{ lane: string, cursor: string|null, offset: number }`. «Mostrar más» en la columna: el host responde con `appendLane` incluyendo las siguientes entradas de esta columna.
- `sf-view-board-select` — `detail`: `{ ids: array }`. El seleccionado cambió (diccionario: `select`).
- `sf-view-board-save` — `detail`: `{ collapsed: array, hidden: array, order: array }`. Se dobló, se desdobló o se ocultó la columna: las configuraciones de la tabla que ve (`layouts.board.lanes`).
- `sf-view-board-apply` — `detail`: `{ action: any, ids: array, scope: string }`. Acción de la aplicación elegida en la barra de acciones para los elementos seleccionados.

### Accesibilidad

- Rol: región (`region`).
- Nombre accesible: interno.
- Teclas: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`, `Escape`.
- Foco: la región toma el nombre de `aria-label` y usa «Kanban» de forma predeterminada. Tab accede al tablero. Las flechas izquierda y derecha cambian de columna. Arriba y abajo recorren la cabecera, las tarjetas y «Mostrar más». Una región dinámica de prioridad baja anuncia cada movimiento o rechazo. Tras un movimiento aceptado, el foco permanece en la tarjeta.

### Código fuente

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-board`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-board/rule.js#name=cl-view-board`
