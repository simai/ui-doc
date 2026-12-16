---
title: "Lista"
description: "Crea filas a partir de datos y las agrupa por día o clave. Permite abrir filas, ejecutar acciones, renombrarlas en el sitio y cargar otra página."
---

# Lista

:badge[sf-list]{value=1.27.0 variant=outline scheme=on-surface size=1/2}

Usa la lista para objetos sobre los que el lector puede actuar, como conversaciones, mensajes, plantillas, archivos, participantes o versiones. El componente genera cada fila a partir de los datos, con un título y una segunda línea de texto secundario. Indica qué fila está abierta, reúne sus acciones en un menú, permite cambiar el nombre en la propia fila y solicita la siguiente página. El sitio carga y ordena los datos. La lista respeta ese orden y emite un evento con cada solicitud.

Cada fila utiliza el componente [Fila de lista](/es/smart/content/list-item/) (`sf-list-item`). Para una columna de entradas que se lee desde la más reciente al final, utiliza el [feed](/es/smart/content/list-feed/).

## Ejemplo

:::example {id="smart-components/list/overview" label="Cartas" preview=sandbox log="sf-list-open sf-list-apply sf-list-rename" log_console=true log_open=false}
:::

## Marcado

En el marcado: etiqueta con nombre accesible; las filas las transmite el script:

```html
<sf-list label="Cartas" renamable></sf-list>
```

```js
const list = document.querySelector('sf-list');
list.actions = [
  {id: 'copy', text: 'Copiar', icon: 'content_copy'},
  {id: 'delete', text: 'Eliminar', icon: 'delete', destructive: true},
];
list.setItems({items: await api.letters(), options: {hasMore: true}});
```

Fila — datos normales `{id, text, supporting?, icon?, date?, group?, disabled?, actions?}`: `text` — nombre, `supporting` — segunda fila, `date` — fecha de registro para grupos por día, `group` — clave del grupo. El campo `actions` de la fila reduce las acciones generales mediante una lista `id` o las elimina mediante el valor `false`.

El slot `empty` reemplaza el estado vacío por completo.

## Variantes

### Agrupar por días

`group-by` • por defecto `none` • [guía](#atributos)

`group-by="day"` divide las filas según el día calendario `date` en el huso horario del lector: «Hoy», «Ayer», día de la semana, fecha. Al medianoche del grupo del lector se recargan.

:::example {id="smart-components/list/group-day" label="Charlas por días"}
:::

### Grupos por clave

`group-by`, `groups`, `heading-level` · [Referencia](#atributos)

`group-by="key"` divide las filas según el campo `group` en orden `groups` (`[{key, text}]`). La clave que no está en `groups` va al final, su encabezado es la propia clave. `heading-level` define el nivel de encabezados de grupos en la estructura de la página (por defecto `3`).

:::example {id="smart-components/list/group-key" label="Archivos por grupos"}
:::

### Título del grupo

`sf-group-heading` • clases, sin script

El encabezado del grupo lo dibujan la lista, la cronología, el panel de notificaciones y la bandeja de mensajes. No tiene página propia: existe únicamente dentro de la lista. En su marcado sin script, utilice las clases:

- `sf-group-heading` — palabras del grupo de tamaño de texto de líneas, en negrita, puede estar junto a una fecha silenciosa `sf-group-heading-date`; antes del título, margen, antes del primero — no;
- `sf-group-heading--size-1/2` y `sf-group-heading--size-2` — para la lista de otro nivel: palabras con tamaño de sus filas, fecha en nivel menor.
- `sf-group-heading--sticky` — el encabezado permanece visible mientras se desplaza la lista;
- `sf-group-heading--divider` — separador de días en la correspondencia: palabras al centro entre dos líneas delgadas, según el marcado `role="separator"`.

Asigne `role="heading"` y `aria-level` al título según su posición en la página.

:::example {id="smart-components/list/group-heading" label="Título del grupo en clases"}
:::

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

`size` — nivel de filas en la escalera de tamaños: `1/2`, `1` (por defecto) o `2`, como en `sf-list-item`. El botón «⋯» y el campo de reasignación adoptan el mismo nivel.

:::example {id="smart-components/list/sizes" label="Niveles 1/2, 1 y 2"}
:::

## Estados

### Carga

`loading` · [Referencia](#atributos)

`loading` — primera página del recorrido: en lugar de texto, se muestra el formato de líneas.

:::example {id="smart-components/list/state-loading" label="Lista durante la carga"}
:::

### Vacio

`empty-text` · [Referencia](#atributos)

Sin líneas, la lista muestra [estado vacío](/es/smart/feedback/empty-state/); su encabezado define `empty-text` (por defecto «Aquí todavía está vacío»).

:::example {id="smart-components/list/state-empty" label="Aún no hay correos."}
:::

### Error de carga

`loadFailed()` • `sf-list-retry` • [Referencia](#métodos)

Si la primera página no llega, la lista no muestra el estado vacío, sino un
error: «No se pudo cargar la lista» con el botón «Reintentar» (`kind: 'error'`),
«Acceso denegado» sin reintento (`no-access`) o el mensaje del anfitrión
(`refused`). «Reintentar» vuelve a mostrar la carga y envía `sf-list-retry`;
el siguiente `setItems` quita el error.

:::example {id="smart-components/list/state-failed" label="Error con reintento y sin acceso"}
:::

## Comportamiento

### Datos desde un origen

`data-sf-source` • `data-sf-fields`

Con el atributo `data-sf-source`, la lista lee por sí misma un origen en el
servidor: muestra la carga, las filas, el estado vacío o un error con
«Reintentar», y repite la lectura por sí misma. Qué campo del registro será el
nombre, la dirección y la imagen lo deciden los roles del origen, y
`data-sf-fields` los redefine. `sf-pagination` con `data-sf-for` al lado pasa
las páginas del mismo origen. Más información en
[Datos de la página](/es/guide/smart-components/data/#datos-de-la-página-data-sf-source).

El servidor puede imprimir la primera respuesta directamente en la lista con
un islote `data-sf-data`: entonces la lista muestra las filas de inmediato y no
envía la primera petición.

```html
<sf-list label="Correos" data-sf-source="letters" data-sf-endpoint="/data">
  <script type="application/json" data-sf-data>
    {"request_key": "sq1:…", "request": {"format": "sf.data/1.0", "op": "read", "source": "letters"},
     "response": {"format": "sf.data/1.0", "answer": "applied", "locale": "ru",
       "records": [{"id": "m1", "subject": "Factura de diciembre", "from": "Contabilidad"}],
       "schema": {"revision": "s1", "fields": {"subject": {"type": "string"}, "from": {"type": "string"}}},
       "view": {"title_field": "subject", "columns": [{"field": "from", "role": "caption"}]},
       "page": {"size": 20, "has_more": false}, "echo": {"page": {"size": 20}},
       "cache": {"key": "sd1:…", "tags": ["src:letters"], "scope": "public"}}}
  </script>
</sf-list>
```

### Fila abierta

Al hacer clic o `Enter` en la fila envía `sf-list-open` con `{id, trigger}`, donde `trigger` — `pointer` o `keyboard`. ¿Cuál fila está abierta depende del host: él la registra `id` en `selected`. La fila abierta recibe `aria-current` y un tono.

```js
list.addEventListener('sf-list-open', (event) => {
  openLetter(event.detail.id);
  list.selected = event.detail.id;
});
```

Abra el correo con un clic o con las flechas y `Enter`: el journal mostrará `sf-list-open`, y la fila se abrirá.

:::example {id="smart-components/list/open" label="Carta abierta" preview=sandbox log="sf-list-open" log_console=true log_open=false}
:::

### Acciones de la fila

`actions` — las acciones de la fila en un menú se aplican al conjunto completo, `[{id, text, icon?, destructive?}]`; cuando `renamable`, el primer elemento del menú es «Renombrar». La acción seleccionada llega como evento `sf-list-apply` con `{action, scope: 'entry', ids}`. Eliminar la fila después de la eliminación — `detach(id)`: el foco se traslada a la vecina.

Abra «⋯» en la línea o haga clic en `Shift+F10` y elija «Eliminar»: la página eliminará la línea.

:::example {id="smart-components/list/actions" label="Acciones con archivos" preview=sandbox log="sf-list-apply" log_console=true log_open=false}
:::

### Reasignación

En la línea `renamable` se renombra en el lugar: `F2` o se abre el campo desde el menú, `Enter` lo guarda, `Escape` lo cancela. El nuevo nombre se ve inmediatamente y llega como evento `sf-list-rename` desde `{id, text}`; la cancelación del evento devuelve el nombre anterior. Si no se pudo guardar, devuelva el nombre anterior mediante `upsert()`.

Elige una carpeta y haz clic en `F2`: en el ejemplo, un nombre vacío no se guarda y vuelve al anterior.

:::example {id="smart-components/list/rename" label="Renombrar carpeta" preview=sandbox log="sf-list-rename" log_console=true log_open=false}
:::

### Página siguiente

Fin de la lista — [página](/es/smart/navigation/pagination/#cargar-más) `sf-pagination` con `appearance="more"` inmediatamente después: botón «Mostrar más», línea «Mostrado X de Y», carga al hacer clic en el botón o automáticamente al desplazarse (`load="button"` o `load="auto"`). Al hacer clic, se envía `sf-pagination-load-more`; la siguiente porción se envía al listado `appendItems({items})`, y a la paginación se le asigna un nuevo `current`.

:::example {id="smart-components/list/more" label="Versiones" log="sf-pagination-load-more" log_open=false}
:::

### Métodos

Cada método devuelve un resultado: `{outcome: 'applied'}` o `{outcome: 'refused', reason}`.

| Método | Función |
| :--- | :--- |
| `setItems({items, options: {hasMore}})` | La lista completa y si hay una continuación; finaliza la solicitud de la página. |
| `appendItems({items, options: {hasMore}})` | La página siguiente después de las líneas mostradas. |
| `upsert({item})` | Nueva línea al principio o modificada en su posición. |
| `detach(id)` | Quitar la línea. |
| `rename(id)` | Comenzar el cambio de nombre, como `F2`. Rechazo `not-renamable`, `unknown`, `disabled`. |
| `openMenu(id)` | Abrir las acciones de la fila, como «⋯» y `Shift+F10`. Rechazo `no-actions`, `unknown`. |

## Accesibilidad

- La lista entera — una detención `Tab`: fila en la que fue la última, de lo contrario abierta, de lo contrario la primera. Las flechas, `Home` y `End`, navegan entre filas a través de todos los grupos, `Enter` abre la fila.
- `Shift+F10` o la tecla del menú contextual activa las acciones de la fila. El botón «⋯» no es una detención independiente `Tab`: desde teclado llegan a las acciones a través de `Shift+F10`, por ratón mediante clic.
- `F2` abre el campo de renombrado y traslada el foco a él; después de `Enter` o `Escape`, el foco vuelve a la línea.
- Sin grupos, la lista se llama `label` (por defecto «Lista» en la página rusa y «List» en las demás). Con grupos, toda la cabecera es un grupo con el nombre `label`, y cada fila de grupo es una lista nombrada con su encabezado.
- La línea abierta está marcada `aria-current`, y no solo por el tono.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `selected` | cadena | vacío | — | `id` línea abierta: `aria-current` y tono de línea abierta. Controlado por la aplicación: al presionar pide abrir `{id}`, la aplicación registra el valor. |
| `group-by` | cadena | `none` | `none`, `day`, `key` | ninguno — una lista. día — según el día calendárico de la fecha de cada fila en el horario del lector («Hoy», «Ayer», día de la semana, fecha). clave — según el grupo de cada fila en orden `groups`. |
| `selection` | cadena | `none` | `none`, `many` | Selección múltiple. `many` añade una casilla al principio de cada fila. La casilla aparece al pasar el puntero o recibir el foco. En cuanto se selecciona algo, se muestran todas las casillas. A partir de ese momento, pulsar una fila la selecciona e Intro sigue abriéndola. Mayús selecciona un intervalo y espacio selecciona la fila enfocada. En móvil, una pulsación prolongada inicia la selección y «⋯» sigue abriendo el menú de la fila. La barra de selección `sf-bulk-actions` aparece al pie de la lista con las acciones de `selection-actions`. Su botón × y Escape borran la selección. `value-chosen` contiene los valores seleccionados y `select` comunica los cambios. |
| `renamable` | sí/no | ninguno | — | Las filas se renombran en el lugar: F2 y el punto "Reiniciar" en el menú; el evento rename `{id, text}` informa el nuevo nombre. |
| `loading` | sí/no | ninguno | — | Carga de la primera página. Se muestran tres filas de esqueleto del tamaño de la lista, cada una con el alto de la fila que la sustituirá. Si aún no se han mostrado filas, se reserva una línea de texto. En otro caso, se reproduce la estructura anterior, incluido el espacio del icono o avatar al principio, para alinear el título con su posición definitiva. El texto se representa mediante las barras animadas de la primera visualización de Core (C130, C136, C148 (1)). |
| `leading` | cadena | `auto` | `auto`, `none`, `icon`, `avatar` | La posición inicial que mantiene la cadena-esqueleto al cargar desde el primer cuadro: `auto` toma la forma de las líneas que la lista ya ha mostrado (hasta que no muestra nada); `icon` mantiene la posición del icono (cuadrón de línea, redondeo del control); `avatar` mantiene su propio bloque sf-avatar de la lista (altura del control mientras las líneas tienen una segunda línea, de otro modo, una línea de línea), el círculo (cuadrón si las líneas son así); `none` no tiene espacio. Así pues, la lista, cuyas líneas van con los iconos o los avatares, comienza con el primer cuadro de la barra de título, donde habrá un título. Sólo afecta al esqueletón: las filas dibujan lo que llevan sus puntos (C130, C148 (1)). |
| `lines` | cadena | `auto` | `auto`, `1`, `2` | El número de filas de las líneas de las líneas-esqueletones al cargar, desde el primer cuadro: `auto` toma las líneas que la lista ya ha mostrado (hasta ahora no ha mostrado la línea de firma); `1` mantiene líneas de una línea (altura de línea, avatar a la línea de línea); `2` mantiene líneas de la segunda línea (ficha de firma, avatar del control). Así que la primera línea-esqueletón de la lista de una línea de altura de la línea, y la barra de título de la línea Å donde haya un título, sea cual fuere el título que diga `leading`. Sólo afecta al esqueletón: las filas dibujan lo que llevan sus puntos (C130). |
| `size` | cadena | `1` | `1/2`, `1`, `2` | Tamaño de las filas, como en `sf-list-item`; «⋯» y el campo de renombrado del mismo tamaño. |
| `no-wrap` | sí/no | ninguno | — | El texto completo de cada fila — su sugerencia al pasar el cursor (`title`) — está recortado o no. El encabezado de la fila y su segunda línea ocupan una línea cada uno y se recortan al final con el punto y coma, según esta configuración y sin ella (C148 (5)); la línea recortada muestra el texto completo en la sugerencia, mientras que para el hablante de pantalla el texto completo permanece en la línea. Reservado para listas que la definen. |
| `divided` | sí/no | ninguno | — | Línea con margen desde el texto de cada línea hasta el borde del listado bajo «⋯» (`divided` de sf-list-item, C148 (4)); sin ella, las líneas no tienen líneas, y los grupos se diferencian por sus títulos (C40). |
| `time-format` | cadena | `none` | `none`, `auto`, `relative`, `exact` | sf-time (C40) toma la fecha del elemento y muestra la hora al final de la fila sin ayuda propia ni parada de Tab: la fila conserva la única parada de la lista. En una fila de dos líneas, la hora se alinea con el título y queda sobre el contador y el icono (columna final sf-list-item, C148 (2)). Usa la tipografía y el color secundario de las etiquetas, o el color principal del texto si está sin leer. `none` (predeterminado): sin hora. Con `auto`, bajo un encabezado de día (`group-by` `day`), se muestra la hora («11:20»). En los demás casos, incluso en los grupos fijados o agrupados por clave, se usa `auto` de sf-time («hace 28 minutos», «11:20», «ayer, 19:40», «5 de noviembre»). `relative`: siempre relativo. `exact`: hora bajo un encabezado de día o fecha y hora en los demás casos. Los valores corresponden a `time-format` de sf-list-timeline, además de `none`. |
| `label` | cadena | — | — | Nombre accesible de la lista; vacío — «Lista» en el idioma de la página. |
| `heading-level` | entero | `3` | de 2; a 6 | Nivel de encabezados de grupos en la estructura de la página. |
| `sticky-headings` | sí/no | ninguno | — | Los títulos de los grupos permanecen visibles durante el desplazamiento en la lista, con un fondo continuo del espacio debajo. |
| `rows-window` | cadena | `auto` | `auto`, `off` | `auto`: hasta el umbral de 1 000 entradas (filas y encabezados), todas las filas permanecen en el documento. A partir de 100 se renderizan con `content-visibility` para que la búsqueda en la página y la impresión del navegador las encuentren. Desde 1 000 entradas (o desde `rows-window-from`) solo se renderizan las visibles, con dos espaciadores para el resto. `off` conserva todas las filas en el documento independientemente de la longitud. |
| `rows-window-from` | número | `1000` | — | Longitud a partir de la cual `rows-window="auto"` dibuja solo registros visibles: por defecto 1 000; la lista establece su propia — número entero mayor que 0. |
| `accept-files` | sí/no | ninguno | — | La lista completa acepta archivos arrastrados desde el ordenador: carpeta, chat, adjuntos. Mientras los archivos se mantienen sobre él, el fondo general de la página indica «Suelta para cargar en «{label}»»; el lanzamiento pide al aplicativo realizar la acción `attach`. Desactivado por defecto. |
| `empty-text` | cadena | — | — | Título del estado vacío (`sf-empty-state` sin datos); el slot `empty` reemplaza el estado por completo. |
| `items` | lista: objeto | `[]` | — | Filas del aplicativo: `{id, text, supporting?, icon?, avatar?, date?, group?, count?, badge?, pinned?, disabled?, actions?}`. |
| `groups` | lista | `[]` | — | Para la clave `group-by`: grupos en orden, `[{key, text}]`; la clave que no está en la lista va al final, su encabezado es la propia clave. |
| `actions` | lista | `[]` | — | Acciones de la fila en el menú general después de "Renombrar": `[{id, text, icon?, destructive?}]`. La acción seleccionada se transmite mediante el evento apply `{action, scope: entry, ids}`. |
| `selection-actions` | lista | `[]` | — | En `selection` `many` — acciones de el panel de selección en el formulario `sf-bulk-actions` `[{id, text, icon?, status?, confirm?, undo?}]`: hasta tres botones, los demás en «⋯», peligroso — último y con pregunta. La acción seleccionada se va como `apply` con `{action, scope: selection, ids}`. |
| `chosen` | lista | `[]` | — | En `selection` `many` — identificadores de las filas seleccionadas en orden de lista. La página puede almacenarlos (como lista de IDs) para seleccionar filas; una fila que se retira de la lista también se retira de la selección. Esto no es `selected` — se llama así una fila abierta. |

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
| `setItems(args: object)` | objeto | La lista completa y si hay una continuación, juntos; finaliza la solicitud de la página. |
| `appendItems(args: object)` | objeto | La página siguiente después de las filas mostradas; finaliza la solicitud de la página. |
| `upsert(args: object)` | objeto | Nueva línea al principio o modificada en su posición. |
| `detach(args: object\|string)` | objeto | Elimina una línea; el foco se traslada a la vecina. |
| `rename(args: object\|string)` | objeto | Comienza a renombrar la cadena en el lugar, como F2. |
| `openMenu(args: object\|string)` | objeto | Abre las acciones de la línea, como su «⋯» y Shift+F10. |
| `loadFailed(args: object)` | objeto | La primera lectura falló y no hay nada que mostrar: en lugar del estado vacío, un error como en sf-search (sf-empty-state). `error`: origen no disponible, «Reintentar» envía `retry`; `no-access`: sin acceso; `refused`: mensaje del anfitrión (`text`), sin nada que pulsar. El siguiente `set-items` lo quita. El origen sf.data (`data-sf-source`) lo llama por sí mismo. |
| `clearSelection()` | objeto | Quita la selección de todas las filas (`selection` `many`) y envía `select`. Rechazo (`empty`) si nada se ha seleccionado. |
| `toggleChosen(args: object)` | objeto | Selecciona o quita la selección de una fila, como un clic, cuando ya esté seleccionada; `range` selecciona todas las filas desde la última pulsada (Shift). Rechazo si `selection` no `many`, la fila es desconocida o no accesible. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-list-open` | `{ id: any, trigger: "pointer" \| "keyboard" }` | Solicitado el despliegue de la línea: presionar o Enter; la aplicación la despliega y registra `selected`. |
| `sf-list-apply` | `{ action: string, scope: "entry" \| "selection", ids: array }` | Se ha seleccionado una de las acciones de la fila: `{action, scope: entry, ids}`; o una acción del panel de selección (`selection` `many`): `{action, scope: selection, ids}` con filas seleccionadas. |
| `sf-list-rename` | `{ id: any, text: string }` | La fila se renombró en el lugar; el nuevo nombre es visible inmediatamente. Anule el evento para restaurar el anterior. |
| `sf-list-retry` | objeto vacío | «Reintentar» en el error (`load-failed error`; vocabulario §5, `retry`): el componente muestra el indicador de carga y el anfitrión repite la misma petición (el origen sf.data lo hace por sí mismo). Cancelar el evento deja el error. |
| `sf-list-attach` | `{ files: array, skipped: array }` | Se arrastraron archivos al lista (`accept-files`): se pide adjuntarlos aquí; `skipped` indica las carpetas omitidas. La lista misma no realiza la carga. |
| `sf-list-select` | `{ chosen: array, count: number, total: number }` | El selector cambió (`selection` `many`): identificadores de las filas seleccionadas, su cantidad y el número de filas. El nombre del evento en el DOM — `sf-list-select`. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-list>`, contrato `smart.list` versión `1.27.0` |
| Distribución | Lanzamiento de Framework `ui-87018fb0417e` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | De prueba: puede cambiar en las siguientes versiones; funciona solo con la aplicación conectada a través del puerto. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente aparece una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`); mientras espera datos, el componente muestra su apariencia. Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como una lista; el nombre del componente lo establece él mismo; desde teclado: `Tab`, `↑`, `↓`, `Home`, `End`, `Enter`, `F2`, `Shift+F10`, `Tecla de menú`. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list` |

## Véase también

- [Fila de lista](/es/smart/content/list-item/) — fila a partir de la cual se construye la lista.
- [Bandera](/es/smart/content/list-feed/) — columna de registros que se leen.
- [Estado vacío](/es/smart/feedback/empty-state/) — lo que mostrar cuando no hay filas.
- Recetas: [Primeros pasos](/es/recipes/progress/onboarding-checklist/), [Primera vista de la página](/es/recipes/progress/first-paint/), [Estado vacío y primera acción](/es/recipes/progress/empty-state/), [Lista de registros](/es/recipes/find/resource-list/), [Lista de mensajes y conversaciones](/es/recipes/find/mail-chat-list/), [Lista de notificaciones](/es/recipes/notify/notifications/), [Eliminar un elemento](/es/recipes/remove/delete/)
