---
title: "Vista"
description: "sf-view conecta los registros de la aplicación a un puerto de datos con búsqueda, filtros, ordenación, paginación y presentación como tabla, tablero, tarjetas o calendario."
---

# Vista

La vista de datos conecta una lista de registros con la aplicación. Cuando el usuario busca, filtra, ordena, cambia de página o elige una acción, la vista comunica la solicitud. La aplicación se encarga del almacenamiento y de las llamadas de red y devuelve los registros. La vista envía la respuesta a la tabla, el tablero, las tarjetas o el calendario y a los controles de paginación. Úsala para envolver cualquiera de estas formas de mostrar los registros.

**Componente del conjunto `view`.** Se distribuye con [SIMAI View](/es/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) bajo la licencia [Pro](/es/sets/licence/). Este ejemplo utiliza la tabla. Consulta los demás modos en [Tablero](/es/sets/view/board/), [Tarjetas](/es/sets/view/cards/) y [Calendario](/es/sets/view/calendar/). Encontrarás las versiones de los componentes en [Vistas de datos](/es/sets/view/#versión-del-conjunto).

## Ejemplo

Esta aplicación de ejemplo utiliza unas líneas de JavaScript y una lista de proyectos. Los botones sobre la tabla cambian la respuesta de la aplicación entre datos disponibles, acceso denegado y error del servidor.

:::example {id="smart-components/table/application" label="Vista de datos conectada a la aplicación"}
:::

## Marcado

```html
<sf-view aria-label="Pedidos" preferences-key="shop.orders">
  <sf-view-table slot="content" aria-label="Pedidos" layout="auto"></sf-view-table>
  <sf-pagination slot="pagination" page-sizes="10,20,50,100"></sf-pagination>
</sf-view>
```

Los eslogans de `toolbar`, `content` y `pagination` no son obligatorios: todos tienen una opción.

## Modo de presentación

El Atributo `layout` elige lo que la presentación dibuja:

| `layout` | ¿Qué dibuja? | Página |
| :--- | :--- | :--- |
| `auto`, `table`, `list` | la tabla `<sf-view-table>`. Con `auto`, se muestra la tabla cuando hay espacio y una lista en pantallas estrechas | [Tabla](/es/sets/view/table/) |
| `board` | tabla `<sf-view-board>`: columnas por valor de un campo | [Tablero](/es/sets/view/board/) |
| `cards` | la cuadrícula de tarjetas `<sf-view-cards>` | [Tarjetas](/es/sets/view/cards/) |
| `calendar` | Calendario `<sf-view-calendar>` | [Calendario](/es/sets/view/calendar/) |

El valor predeterminado es `layout="auto"`. Si el modo es desconocido, se muestra un aviso en la consola una sola vez y se presenta la tabla. El método `switchLayout(kind)` cambia el modo sin recargar la página. La selección y la ficha abierta junto a la lista se conservan.

Cada modo solicita con la intención `query.change` el subconjunto de registros que necesita: una página de la tabla, columnas del tablero, un lote de tarjetas o los días visibles del calendario. La aplicación incluye las opciones del modo en el campo `view_config.layouts.<método>` de su respuesta.

## Puerto de datos

Una vez definido el elemento, la aplicación vincula el adapte:

```js
const view = document.querySelector('sf-view');
await customElements.whenDefined('sf-view');
view.setHostPort({
  version: '1.1.0',
  capabilities: ['saved-views', 'row-actions'],
  raise(intent, payload, {signal}) {
    return appDataViewPort.raise(intent, payload, {signal});
  },
});
```

`raise` devuelve una respuesta de inmediato o mediante una promesa. Los resultados posibles son `applied`, `conflict`, `refused` y `unavailable`. Antes de guardar, la aplicación valida los permisos, los campos permitidos, las acciones y las revisiones. La presencia de un botón o el número de registros que comunica el navegador son insuficientes para autorizar una acción.

Con `query.change`, el componente envía `sequence` y la consulta actual. La respuesta `applied` contiene `records`, `columns`, `total` y `echo`. Cada registro incluye `id`, `revision` y `actions`. Solo se aplica la respuesta que corresponde al último `sequence`. Cuando el total es aproximado, la aplicación añade `total_exact: false`. La vista muestra «~N» y solicita el total exacto con `query.count` antes de ejecutar una acción sobre los resultados filtrados.

Los estados `loading`, `populated`, `empty` y `error` se reflejan en `data-state` y se comunican mediante el evento `sf-view-state`. Si hay un error, las filas anteriores siguen visibles y `sf-view-answer` explica el rechazo o el conflicto. Consulta [Tabla](/es/sets/view/table/#puerto-del-host) para conocer las intenciones, las respuestas, los modos y las preferencias personales.

## Accesibilidad

`aria-label` da un nombre accesible a la región de la vista. Su valor predeterminado es «Vista de datos». En la cuadrícula, `aria-rowcount` indica el número de registros y `aria-rowindex` refleja la posición de cada fila en la lista completa a partir de la segunda página. Al cerrar la ficha de un registro, la vista devuelve el foco a su fila. Las páginas del tablero, las tarjetas y el calendario describen sus métodos de navegación con el teclado.

## Véase también

- [Cuadro](/es/sets/view/table/), columna, fila, acción y directorio API `<sf-view>` y `<sf-view-table>`.
- [Ficha de registro](/es/sets/view/properties/): consulta y edición de un solo registro.
- [Conectar](/es/sets/connect/)            ! `data-sf-sets="view"`.
