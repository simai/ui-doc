---
title: "Árbol"
description: "Muestra una jerarquía de carpetas o secciones con ramas expandibles, selección y navegación por teclado."
---

# Árbol

:badge[sf-tree]{value=2.7.0 variant=outline scheme=on-surface size=1/2} :badge[sf-tree-item]{value=1.4.0 variant=outline scheme=on-surface size=1/2}

El árbol muestra una jerarquía de carpetas y archivos, secciones del sitio o categorías de un catálogo. Se pueden expandir las ramas y seleccionar los elementos con el ratón o el teclado. Cada entrada es un [nodo de árbol](#nodo-del-árbol), `<sf-tree-item>`. Para una colección breve sin niveles, usa una lista. Para mostrar la ruta hasta la página actual, usa [Ruta de navegación](/es/smart/navigation/breadcrumbs/).

Para el marcado estático con el mismo aspecto y sin JavaScript, consulta [árboles basados en clases](/es/components/navigation/tree/).

## Ejemplo

:::example {id="smart-components/tree/overview" label="Resultado" preview=sandbox log="sf-tree-open sf-tree-select sf-tree-toggle sf-tree-move sf-tree-attach sf-tree-window" log_console=true log_open=false}
:::

## Marcado

Asigna un nombre al árbol y proporciona sus elementos.

```html
<sf-tree aria-label="Carpetas del proyecto">
  <sf-tree-item label="Documentos" open>
    <sf-tree-item label="Contratos"></sf-tree-item>
    <sf-tree-item label="Facturas"></sf-tree-item>
  </sf-tree-item>
  <sf-tree-item label="Archivo"></sf-tree-item>
</sf-tree>
```

Anida los elementos hijo `<sf-tree-item>` para reproducir la estructura del árbol. Al conectarse, el árbol lee sus datos una sola vez, retira los elementos originales y dibuja sus propias filas. Define los nombres, las URL, los tipos y los estados con los atributos de [Nodo del árbol](#nodo-del-árbol).

### Nodo del árbol

Un `<sf-tree-item>` es una entrada: un carpeta con hijos, un archivo o un enlace a una sección. Dentro de `<sf-tree>`, el árbol lee cada nodo una vez como datos, lo elimina y renderiza filas. Fuera de un árbol, el elemento renderiza su propia fila y, cuando está expandido, sus hijos.

Coloca `label` para nombrar el nodo o usa el texto dentro de `<sf-tree-item>`. El `value` es el código del nodo informado por los eventos del árbol. Consulta [atributos de nodo](#atributos-1) para el conjunto completo. Puedes proporcionarlos como campos de registro en [`items`](#elementos-definidos-mediante-datos).

:::example {id="smart-components/tree-item/overview" label="Secciones de la guía" preview=sandbox log="sf-tree-open sf-tree-toggle" log_console=true log_open=false}
:::

#### Carpeta o archivo

`kind` • `folder` predeterminado • [referencia de atributos](#atributos-1)

Los carpetas con hijos tienen una flecha de expansión y un ícono de carpeta abierta o cerrada. Los archivos usan un ícono de documento y nunca se expanden. Consulta [Iconos](#iconos) para otros tipos y iconos basados en extensiones.

:::example {id="smart-components/tree-item/kind" label="Carpeta y archivos"}
:::

#### Icono del nodo

`icon`, `open-icon`, `closed-icon` • [referencia de atributos](#atributos-1)

Usa `icon="false"` para un árbol de secciones sin iconos de archivo. Sustituye los iconos de carpeta por `open-icon` y `closed-icon`, y las flechas por `chevron-open-icon` y `chevron-closed-icon`.

:::example {id="smart-components/tree-item/icons" label="Nodos sin iconos y con iconos personalizados"}
:::

#### Rótulo con enlace

`href`, `target`, `rel` • [referencia de atributos](#atributos-1)

Coloca `href` y el etiquete se convierte en un enlace. El enlace recibe `target` y `rel`. Presiona `Enter` en el nodo para seguirlo.

:::example {id="smart-components/tree-item/link" label="Nodos con enlaces"}
:::

#### Estados del nodo

`open`, `selected`, `active`, `disabled` • [referencia de atributos](#atributos-1)

Usa `open` para expandir un nodo. Usa `selected` para marcar una selección cuando sea permitido por `selection`. Usa `active` para la página actual, que recibe `aria-current="page"`. Un nodo `disabled` no puede expandirse, navegar ni responder a la activación.

:::example {id="smart-components/tree-item/states" label="Expandido, seleccionado, página actual y desactivado"}
:::

#### Un nodo en el código

Las acciones de nodo devuelven `{outcome: "applied"}` o `{outcome: "refused"}`. Los motivos de rechazo incluyen `leaf` por un archivo o nodo sin hijos y `disabled` por un nodo no disponible.

| Acción | Descripción |
|:---|:---|
| `expand()` | Expande la rama. |
| `collapse()` | Contrae la rama. |
| `toggleOpen()` | Alterna entre expandir y contraer la rama. |
| `activate()` | Como con `Enter` en una hoja, siga su enlace o emitir `sf-tree-item-open`. |
| `focusItem()` | Lleva el foco a la fila del nodo. |

Dentro de `<sf-tree>`, escucha por `sf-tree-open` y `sf-tree-toggle` (ver [Eventos](#eventos)). El primer ejemplo los registra. Un nodo independiente emite `sf-tree-item-open` con `{id, value}` y `sf-tree-item-toggle` con `{id, open, value}`.

## Variantes

### Iconos

`icons`, `file-types` • `all` predeterminado • [referencia de atributos](#atributos)

Cada fila tiene una flecha de expansión y un icono de tipo. El componente consulta primero `icon` y después `kind`, que admite `folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio` o `link`. A continuación comprueba la extensión (por ejemplo, Presupuesto.xlsx se identifica como tabla) y, en último término, usa una carpeta o un archivo. Las ramas muestran una carpeta abierta o cerrada. Los nodos hoja muestran un archivo salvo que tengan `kind="folder"`.

Usa `icons="all"` (predeterminado) para iconos en cada fila, `icons="branches"` solo para carpetas o `icons="none"` para mantener solo la flecha. Coloca `file-types="none"` para ignorar las extensiones.

:::example {id="smart-components/tree/icons" label="Iconos según el tipo de registro"}
:::

### Tamaño y sangría por nivel

`size` • valor predeterminado `1` • [referencia de atributos](#atributos)

Usa `size` de `1/2`, `1` (predeterminado) o `2` para la altura de fila, texto, flechas e iconos. En cada nivel, la etiqueta del hijo se alinea con el ícono del padre. Un acento equivale al campo de la flecha más el espacio de fila. Los elementos hoja reservan espacio para la flecha para que las etiquetas queden alineadas.

:::example {id="smart-components/tree/sizes" label="Tres tamaños"}
:::

### Densidad

`data-sf-density` • [densidad](/es/guide/size-and-type/density/)

Con densidad compacta (`data-sf-density="compact"` en la raíz de la pantalla o
del panel), las filas del árbol bajan un nivel junto con los botones y los campos. No hay un
atributo de densidad propio; un `size` explícito prevalece sobre la densidad. En el
móvil ambas muestras son iguales: allí la densidad no tiene efecto.

:::example {id="smart-components/tree/density" label="Normal y compacta" preview=inline}
:::

### Árbol estático

`static` • [referencia de atributos](#atributos)

Usa `static` para una estructura de directorio en la documentación. Todos los niveles aparecen en una lista anidada sin flechas, puntos de tabulación ni efectos de hover. Las filas coinciden con la altura de línea de texto y los nombres usan una fuente monoespaciada. Cada nivel de indentación equivale al ancho del ícono más al espacio entre elementos.

:::example {id="smart-components/tree/static" label="Estructura de carpetas del proyecto"}
:::

## Comportamiento

### Datos desde un origen

`data-sf-source` • `data-sf-fields`

Con el atributo `data-sf-source`, el árbol lee por sí mismo un origen en el servidor y abre las ramas con nuevas lecturas. Mientras llega la primera porción, se ve una fila «Cargando…» y `aria-busy`. Si la lectura falla, se muestra «No se pudo cargar el árbol» con «Reintentar» (evento `sf-tree-retry` con `{id: null}`), «Acceso denegado» o el mensaje del servidor; una respuesta sin registros es un árbol vacío, no un error. Sin origen, lo mismo se activa con el ajuste `loading` y el método `loadFailed()`. Más información en [Datos de la página](/es/guide/smart-components/data/#datos-de-la-página-data-sf-source).

```html
<sf-tree aria-label="Secciones" data-sf-source="sections" data-sf-endpoint="/data"></sf-tree>
```

### Elementos definidos mediante datos

La propiedad `items` admite un array. Cada registro puede contener `id`, `label`, `value`, `href`, `target`, `rel`, `kind` (`folder` o `file`), `open`, `selected`, `active`, `disabled`, `icon`, `open-icon`, `closed-icon`, `chevron-open-icon`, `chevron-closed-icon`, `open-label`, `close-label`, `revision` y registros anidados en `children`. También se admiten campos en camelCase como `openIcon` y el alias `type` de `kind`. Para identificar el registro se usa `id`, en su defecto `value` y, si ambos faltan, su posición. Asigna `items` cuando se haya registrado el elemento.

:::example {id="smart-components/tree/files" label="Resultado"}
:::

### Filas basadas en clases y árboles largos

La lista renderiza registros como filas planas usando [árbol basado en clases](/es/components/navigation/tree/) (`.sf-tree-item[role=treeitem][data-value]`, `.sf-tree-item-container`, y `.sf-tree-item-name`) con `aria-level`, `aria-setsize`, y `aria-posinset`. No contiene elementos `<sf-tree-item>`. Los iconos usan glyphes de fuentes en lugar de `<sf-icon>`.

- Las filas se corresponden con registros mediante `id`. Si un registro en un nuevo array `items` cambia, solo su fila se actualiza en lugar. Las ramas mantienen su estado de expansión.
- A partir de 301 registros visibles, el árbol solo dibuja los que caben en el contenedor de desplazamiento más cercano y un margen adicional. El evento `sf-tree-window {first, last}` indica el intervalo dibujado. En las mediciones, los árboles de 10 000 y 2000 nodos tardaron un tiempo similar en aparecer: como máximo dos fotogramas. Expandir, seleccionar y navegar con las flechas también requirió como máximo dos fotogramas y solo se actualizaron una o dos filas.
- Actualiza el código que consulta elementos `sf-tree-item` dentro de un árbol para que consulte `.sf-tree-item[data-value]` filas.

### Selección

Utilice `selection` para definir qué hace la activación de un elemento.

| Valor | Activación |
|:---|:---|
| `none` (por defecto) | Abra el enlace del artículo o emitir `sf-tree-open`. |
| `one` | Selecciona un elemento. |
| `many` | Conmutar la selección de cada elemento de forma independiente. |

El valor `selected` es el código del elemento actual. Con `many`, `selected-ids` contiene todos los códigos seleccionados en orden de registro. Establece la selección inicial con el atributo `selected` del elemento o con `selected: true` en un registro.

:::example {id="smart-components/tree/selection" label="Resultado"}
:::

### Eventos

| Event | Cuándo se emite | `event.detail` |
|:---|:---|:---|
| `sf-tree-open` | El usuario activa una etiqueta o presiona `Enter` en una hoja sin URL. | `id`, `value` |
| `sf-tree-select` | La selección cambia. | `ids` (todos los códigos seleccionados), `id` (elemento activado), `selected` |
| `sf-tree-toggle` | Se expande o contrae una rama. | `id`, `open`, `value` |
| `sf-tree-move` | Los registros de una lista se dejan caer en un elemento (`accept-records`). | `ids`, `parent`, `before`, `source` |
| `sf-tree-attach` | Los archivos se dejan caer en un elemento (`accept-files`). | `files`, `parent` |
| `sf-tree-window` | La ventana renderizada de un árbol largo cambia. | `first`, `last` |

Los eventos se activan en `<sf-tree>`. El `detail` contiene datos y identifica los registros por código. El ayudante `onToggle(handler)` se suscribe a `sf-tree-toggle` y pasa el elemento de fila como su primer argumento.

```js
const tree = document.querySelector('sf-tree[selection="one"]');

tree.addEventListener('sf-tree-select', (event) => {
  saveTarget(event.detail.id);
});

tree.addEventListener('sf-tree-toggle', (event) => {
  if (event.detail.open) loadChildren(event.detail.id);
});

await customElements.whenDefined('sf-tree');
tree.items = await fetchFolders();
```

### Acciones

Usa `expand({id})` y `collapse({id})` para abrir o cerrar un nodo. `focusEntry({id})` pone el foco en un elemento, mostrándolo primero si está fuera de la ventana actual. Las acciones devuelven `{outcome: "applied"}` o `{outcome: "refused"}` en caso de código desconocido, nodo hoja o elemento deshabilitado.

### Arrastrar sobre un nodo

Activa los puntos de destino en los nodos del árbol para usos como un gestor de archivos. El árbol resalta el destino y informa sobre lo que se arrastró y dónde. La aplicación realiza el movimiento o la subida.

- Con `accept-records`, los nodos aceptan registros arrastrados desde una lista, como filas de un [tabla](/es/sets/view/table/) con `drag-rows`. El arrastrar emite `sf-tree-move` con `{ids, parent, before, source}`. Aquí `ids` identifica los registros, `parent` el destino y `source` la fuente. El anfitrión realiza el movimiento solicitado.
- Con `accept-files`, los nodos aceptan archivos locales y emiten `sf-tree-attach` con `{files, parent}` para solicitar adjuntos.

### Apariencia inicial

Mientras espera los registros, el componente muestra un esqueleto basado en su ejemplo de referencia. Unas barras sustituyen las etiquetas a la misma altura que las filas definitivas. El manifiesto declara que los datos llegan más tarde mediante `"presentation": {"skeleton": {"late": ["items"]}}`. Consulta [Primera visualización y carga diferida](/es/guide/smart-components/first-paint/).

## Accesibilidad

- Dale a `<sf-tree>` un nombre accesible con `aria-label` o `aria-labelledby` en el anfitrión. Su rol siempre es `tree`.
- El árbol tiene un `Tab` parada. Haz clic hacia arriba y abajo para moverse entre entradas visibles. `Home` y `End` van al primero y último. Derecha expande un nodo o accede al primer hijo si ya está abierto. Izquierda lo se contrae o mueve al nodo padre. Escribe letras para enfocar un elemento cuyo etiqueta comience con esas letras.
- `Enter` expandir un nodo o activar un enlace de hoja o `sf-tree-open` evento. `Space` selecciona cuando `selection="one"` o `many`. Mover el foco con las flechas deja la selección sin cambios.
- Cada `treeitem` obtiene su nombre accesible del etiquete. Los nodos deshabilitados tienen `aria-disabled="true"`, y la página actual tiene `aria-current="page"`.
- Los botones de cambio de rama usan etiquetas localizadas de Expandir y Contraer. Sustitúyalas con `open-label` y `close-label` en un elemento o registro, como lo hacen los ejemplos.
- Los elementos seleccionables exponen `aria-selected`. Con `selection="many"`, el árbol también expone `aria-multiselectable`.

## Referencia

### `<sf-tree>`

#### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `selection` | string | `none` | `none`, `one`, `many`, `check` | Acción al pulsar una entrada. Con none se abre el elemento o se sigue su enlace. Con one se selecciona un solo elemento. Con many se alterna la selección de cada elemento. Con check aparece una casilla en cada fila: marcar una rama marca todos sus descendientes y, si solo algunos están marcados, muestra un estado mixto (aria-checked con true, false o mixed). |
| `icons` | string | `all` | `all`, `branches`, `none` | Con all se muestran iconos de tipo en todas las filas. Con branches solo se muestran en las carpetas. Con none se ocultan todos los iconos de tipo, pero se conserva la flecha. |
| `file-types` | string | `name` | `name`, `none` | Con name se deduce el tipo de una hoja por la extensión cuando se omite kind (por ejemplo, Presupuesto.xlsx es una tabla). Con none se trata como un archivo sin comprobar su extensión. |
| `size` | string | `1` | `1/2`, `1`, `2` | El paso de las filas en la escalera de tamaño: la columna del chevron y el icono de tipo son el icono del paso, la fila su altura de control, el nombre su texto; el paso de nivel sigue (columna + espacio de fila) |
| `static` | boolean | false | — | Muestra la estructura como texto para documentación. Usa una lista anidada sin el rol tree y muestra todos los niveles. No hay flechas, paradas de tabulación ni efecto al pasar el puntero. Las filas ocupan una línea de texto, los nombres usan tipografía de código y las notas van a continuación. El marcado con clases utiliza .sf-tree--static. |
| `reorder` | boolean | false | — | Puedes arrastrar un elemento a otro lugar en el árbol: antes o después de una fila, o dentro de una carpeta o página; el árbol pide con mover {ids, parent, before} y no realiza el movimiento por sí mismo. |
| `loading` | sí/no | no | — | Primera lectura en camino: en lugar de un árbol vacío, una fila «Cargando…» (sf-empty-state processing inline, palabra `loading`) y `aria-busy`. La terminan `items` y `load-failed`; el origen sf.data (`data-sf-source`) la activa por sí mismo. |
| `accept-records` | boolean | false | — | Un elemento recibe registros arrastrados de una lista (aplicación/ x-sf-records +json) |
| `accept-files` | boolean | false | — | Una entrada toma archivos arrastrados desde el ordenador |
| `selected` | string | vacío | — | El id del elemento actual (§ 18.2); con selección múltiple, el último presionado |
| `aria-label` | string | vacío | — | — |
| `items` | array de objetos | `[]` | — | El árbol como datos: entradas con hijos; sf-tree-item los hijos escritos dentro se leen una vez, de lo contrario. El id de una entrada es id, de lo contrario valor, de lo contrario su posición. |
| `selected-ids` | array | `[]` | — | Los ids seleccionados en orden de entrada, con selección múltiple (§ 18.2) |

##### Común a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nombre de la variante de plantilla. |
| `root-class` | string | vacío | — | Clases que se añaden al elemento raíz renderizado por el componente. |
| `root-style` | string | vacío | — | Estilos en línea del elemento raíz renderizado por el componente, incluidas las propiedades personalizadas. |

Cada atributo tiene una propiedad en camelCase en el elemento. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` es `templateName`.

#### Métodos

| Método | Devuelve | Descripción |
|:---|:---|:---|
| `expand(args: object)` | object | Abre una rama; se rechaza para una identificación desconocida, una hoja o una entrada desactivada |
| `collapse(args: object)` | object | Acción de contraer. |
| `focusEntry(args: object)` | object | Mueve el foco a un elemento, dibujándolo primero cuando la ventana lo contenga |
| `expandAll()` | object | Abre cada rama que no esté desactivada; alterna para cada una que se haya abierto |
| `collapseAll()` | object | Cierra todas las ramas abiertas |
| `loadFailed(args: object)` | objeto | La primera lectura falló y no hay nada que mostrar: en lugar de un árbol vacío, un error como en sf-list (sf-empty-state). `error`: origen no disponible, «Reintentar» envía `retry {id: null}`; `no-access`: sin acceso; `refused`: mensaje del anfitrión (`text`), sin nada que pulsar. Los siguientes `items` lo quitan. El origen sf.data (`data-sf-source`) lo llama por sí mismo. |
| `onToggle(handler: function, options?: object\|boolean)` | object | Agrega un listener para sf-tree-toggle desde cualquier elemento del árbol; el manejador se llama con (item, detail, event). |

#### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres siguen el [vocabulario compartido](/es/guide/smart-components/names/). Para los eventos del elemento base, consulta [Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

| Event | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-tree-open` | `{ id: any, value: string }` | Al pulsar el nombre de un elemento o usar Enter en una hoja sin enlace (acción open del vocabulario 1.1.5, §5). |
| `sf-tree-select` | `{ ids: array, id: any, selected: boolean }` | Cambia la selección: ids contiene toda la selección, id identifica el elemento pulsado y selected indica si ahora está seleccionado (acción select del vocabulario, §5). |
| `sf-tree-toggle` | `{ id: any, open: boolean, value: string }` | Se abre o cierra una rama (acción toggle del vocabulario, §5). |
| `sf-tree-retry` | `{ id: any, value: string }` | «Reintentar» (vocabulario §5, `retry`): en la fila de error de una rama diferida, `{id, value}`; la rama vuelve a mostrar «Cargando…» y el anfitrión carga de nuevo sus hijos y pasa nuevos `items`; en el error de todo el árbol (`load-failed error`), `{id: null, value: null}`; el árbol muestra la fila de carga y el anfitrión lee el árbol de nuevo (el origen sf.data hace ambas cosas por sí mismo). Cancelar el evento deja la fila de error o el error. |
| `sf-tree-move` | `{ ids: array, parent: any, before: any, source: string }` | Solicita mover registros arrastrados desde una lista hasta un elemento del árbol, o reordenar un elemento del propio árbol. parent identifica el nuevo padre (null indica el nivel superior); before indica el elemento que debe seguir a los registros movidos (null indica el final). El árbol emite la solicitud y el consumidor aplica los cambios (acción move del vocabulario, §5). |
| `sf-tree-attach` | `{ files: array, parent: any }` | Al soltar archivos sobre un elemento, se solicita adjuntarlos allí. La aplicación realiza la carga (acción attach del vocabulario, §5). |
| `sf-tree-window` | `{ first: number, last: number }` | Con más de 300 entradas visibles, ¿cuáles de ellas están dibujadas (§ 18.4) |

#### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-tree>`, contrato `smart.tree` versión `2.7.0` |
| Distribución | Versión del framework `ui-87018fb0417e` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | El servidor reserva espacio con un esqueleto de menú (`data-sf-skeleton="menu"`). Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Árbol nombrado. Proporciona una etiqueta o `aria-label`. Soporta `Tab`, `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `Space` y sugerencias de texto. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree` |

### `<sf-tree-item>`

#### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `label` | string | vacío | — | Nombre del nodo; sin él el texto del nodo es |
| `href` | string | vacío | — | — |
| `target` | string | vacío | — | — |
| `rel` | string | vacío | — | — |
| `kind` | string | vacío | `folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio`, `link` | Tipo del nodo según los tipos de archivo del núcleo. Determina el icono. Si se omite, los nodos con hijos se muestran como carpetas (folder) y los que no tienen hijos como hojas (file), cuyo tipo puede deducirse de la extensión. Asigna folder para mostrar una carpeta vacía. |
| `value` | string | vacío | — | El id del nodo: valor de datos de su fila, el id que transporta sus eventos |
| `disabled` | boolean | false | — | — |
| `has-children` | boolean | false | — | Una rama cuyos hijos no están cargados todavía: el chevron muestra, la rama se abre y su evento de palanca es la señal para cargarlos |
| `open-icon` | string | `folder_open` | — | — |
| `closed-icon` | string | `folder` | — | — |
| `icon` | string | vacío | — | Un nombre de ícono para el nodo, o false en caso de que no haya; vacío: elegido por el tipo, la extensión del nombre y su posición |
| `chevron-open-icon` | string | `keyboard_arrow_down` | — | — |
| `chevron-closed-icon` | string | `chevron_right` | — | — |
| `open-label` | string | — | — | El nombre del chevron mientras la rama está cerrada |
| `close-label` | string | — | — | El nombre del chevron mientras la rama está abierta |
| `item-class` | string | vacío | — | Clases para la caja de la fila |
| `container-class` | string | vacío | — | Clases para la línea de la fila |
| `name-class` | string | vacío | — | Clases para el nombre de la fila |
| `open` | boolean | false | — | La rama está abierta |
| `selected` | boolean | false | — | — |
| `active` | boolean | false | — | El nodo es la página actual: aria-current |
| `items-data` | array de objetos | `[]` | — | Los hijos del nodo como datos (sf-tree's forma de entrada); los hijos escritos dentro se leen una vez, de lo contrario |

##### Común a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nombre de la variante de plantilla. |
| `root-class` | string | vacío | — | Clases que se añaden al elemento raíz renderizado por el componente. |
| `root-style` | string | vacío | — | Estilos en línea del elemento raíz renderizado por el componente, incluidas las propiedades personalizadas. |

Cada atributo tiene una propiedad en camelCase en el elemento. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` es `templateName`.

#### Métodos

| Método | Devuelve | Descripción |
|:---|:---|:---|
| `expand()` | object | Abre la rama; se niega a un archivo, una hoja o un nodo desactivado |
| `collapse()` | object | Cierra la rama |
| `toggleOpen()` | object | Abre la rama si está cerrada o la cierra si está abierta |
| `activate()` | object | Lo que Enter hace en una hoja: sigue su enlace, o envía abierto |
| `focusItem()` | object | Mueve el foco a la fila del nodo |
| `setOpen(open?: boolean)` | object | Abre o cierra un nodo y emite sf-tree-item-toggle, el código bajo las acciones de expandir, contraer y abrir, rechazado para un archivo, una hoja o un elemento deshabilitado, aplicado sin evento para un estado no cambiado. |
| `onToggle(handler: function, options?: object\|boolean)` | object | Agrega un listener para sf-tree-item-toggle; el manejador se llama con (abrir, detalle, evento). Ignora un manejador que no sea una función. |

#### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres siguen el [vocabulario compartido](/es/guide/smart-components/names/). Para los eventos del elemento base, consulta [Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

| Event | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-tree-item-open` | `{ id: string, value: string }` | Se pulsa el nombre o se usa Enter en una hoja sin enlace: acción open {id} del vocabulario 1.1.5, §5. |
| `sf-tree-item-toggle` | `{ id: string, open: boolean, value: string }` | Se abre o cierra la rama (acción toggle del vocabulario, §5). El evento del DOM conserva el nombre sf-tree-item-toggle. |

#### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-tree-item>`, contrato `smart.tree-item` versión `1.4.0` |
| Distribución | Versión del framework `ui-87018fb0417e` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | El servidor reserva espacio con un esqueleto de línea (`data-sf-skeleton="line"`). Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Elemento del árbol. Proporciona una etiqueta o `aria-label`. Soporta `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter` y `Space`. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree-item` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree-item` |

## Véase también

- [Árboles con clases CSS](/es/components/navigation/tree/) muestra el mismo árbol en marcado estático.
- [Ruta de navegación](/es/smart/navigation/breadcrumbs/) muestra la ruta a la página actual.
