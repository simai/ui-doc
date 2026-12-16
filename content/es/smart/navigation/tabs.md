---
title: "Pestañas"
description: "Alterna entre paneles de contenido relacionados en el mismo espacio de la página."
profile: reference
---

# Pestañas

:badge[sf-tabs]{value=1.7.3 variant=outline scheme=on-surface size=1/2}

Las pestañas alternan entre paneles del mismo nivel en un espacio común. Puedes proporcionar una cadena abreviada, elementos hijos en el marcado o datos estructurados. Admiten navegación con teclado y lectores de pantalla.

Para las clases y el HTML estático sin JavaScript, consulta [Pestañas](/es/components/navigation/tabs/).

## Ejemplo

:::example {id="components/tabs/smart-overview" label="Resultado" preview=sandbox log="sf-tabs-change sf-tabs-settings-change sf-tabs-settings-reset" log_console=true log_open=false}
:::

## Marcado

Asigna un nombre al grupo y añade sus pestañas y paneles.

```html
<sf-tabs aria-label="Recursos del proyecto" items="Resumen|Equipo">
  <p slot="panel-0">Resumen del proyecto.</p>
  <p slot="panel-1">Miembros del equipo y sus funciones.</p>
</sf-tabs>
```

Proporciona `items` como cadena separada por `|` o llama a `setData()`. Asocia el contenido a cada pestaña con las ranuras `panel-0`, `panel-1` y las siguientes. El número del panel corresponde a su posición en la lista original, incluso si el usuario cambia el orden u oculta pestañas. El componente establece `role`, `aria-selected` y `aria-controls`, mantiene una única parada de `Tab` y gestiona la navegación con las flechas. Asigna a `active-index` el índice original de la pestaña inicial, independientemente de su posición en pantalla.

Después de `::`, especifica campos separados por comas. Usa `icon-start` y `icon-end` para iconos.

```html
<sf-tabs items="Resumen::icon-start=home|Ajustes::icon-start=settings"></sf-tabs>
```

`items` permite iconos y `disabled`. Usa `setItems()` para `key`, `count`, `href` y `pinned` (véase [Icono, contador y enlace](#icono-contador-y-enlace)).

Antes de que el componente dibuje la fila, los paneles asignados a las ranuras son elementos normales de la página. En la carga inicial, la capa de carga cubre la página (consulta [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código)). Si insertas pestañas después de la carga inicial, oculta los paneles hasta que el elemento esté definido con `sf-tabs:not(:defined) > [slot] { display: none; }` en `@layer project`. El manifiesto declara un esqueleto `block`. Para reservar el espacio de la fila, establece `data-sf-skeleton="block"` en el `<sf-tabs>` generado en el servidor. Ajusta la altura con `--sf-skeleton-block-size`. De forma predeterminada se usa la de un control de tamaño 1.

## Variantes

### Apariencia

`type` • subrayado por defecto • [referencia de atributos](#atributos)

Elige entre dos estilos.

- **Subrayado** es el predeterminado cuando `type` no se especifica. Las etiquetas usan el color del texto. Una línea primaria de 2 px se sitúa directamente debajo del etiquetado seleccionado. Se reserva espacio para su peso semipropio, así que las pestañas vecinas no se desplazan. Las pestañas tocan entre sí, haciendo que toda la fila sea clickeable.
- **Pills** (`type="pills"`) dan un relleno en tono claro al tab seleccionado. Los demás etiquetas no tienen relleno ni borde.

:::example {id="components/tabs/smart-appearance" label="Subrayado y pestañas redondeadas"}
:::

### Tamaño

`size`, `type` • [referencia de atributos](#atributos)

Usa `size` de `1/2`, `1` (predeterminado), o `2`. Con `type="underline"`, la etiqueta tiene un subrayado y no hay padding lateral. Los espacios son de 20, 24 y 32 px respectivamente. La altura total del control de 32, 40 o 48 px es clickeable, y el subrayado tiene 2, 2 o 3 px de grosor.

:::example {id="smart-components/tabs/sizes" label="Tamaño"}
:::

### Densidad

`data-sf-density` • [densidad](/es/guide/size-and-type/density/)

Con densidad compacta (`data-sf-density="compact"` en la raíz de la pantalla o
del panel), las pestañas bajan un nivel junto con los botones y los campos. No hay un
atributo de densidad propio; un `size` explícito prevalece sobre la densidad. En el
móvil ambas muestras son iguales: allí la densidad no tiene efecto.

:::example {id="smart-components/tabs/density" label="Normal y compacta" preview=inline}
:::

### Orientación

`type` • [referencia de atributos](#atributos)

Con `type="vertical"`, las pestañas forman una columna tipo menú. Las etiquetas se alinean al inicio, y la pestaña activa utiliza el relleno del elemento del menú actual. Navega con Flecha Arriba y Flecha Abajo. En móviles, la columna se convierte en una fila con Más.

:::example {id="smart-components/tabs/vertical" label="Pestañas verticales"}
:::

### Solo iconos

`variant`, `items` • [referencia de atributos](#atributos)

Usa `variant="icons"` para tabs sin icono. Cada etiqueta en `items` permanece como nombre accesible del elemento.

:::example {id="smart-components/tabs/icons" label="Elementos con solo un icono"}
:::

## Estados

### Seleccionado

`active-index` • `0` predeterminado • [referencia de atributos](#atributos)

Coloca `active-index` en el índice cero basado en la posición de la pestaña inicial en la lista declarada.

:::example {id="smart-components/tabs/active" label="Segunda pestaña seleccionada"}
:::

### Desactivado

Añade `disabled` a la entrada resumida de un elemento para excluirlo de la navegación.

:::example {id="smart-components/tabs/disabled" label="Pestaña desactivada"}
:::

## Comportamiento

### Teclado

Usa las teclas de flecha hacia arriba y abajo dentro del eje del grupo para cambiar entre pestañas y saltar las deshabilitadas. Los grupos verticales usan las teclas de flecha hacia arriba y abajo. Consulta Accesibilidad más abajo para conocer el comportamiento completo con teclado.

:::example {id="components/tabs/smart-keyboard" label="Resultado"}
:::

### Selector con dos opciones

Usa pestañas si cada opción muestra su propio panel. Para dos o tres opciones sin paneles, usa `<sf-segmented appearance="track">`.

```html
<sf-segmented appearance="track" aria-label="Ver" value="edit"
  items='[{"value":"edit","label":"Editor"},{"value":"code","label":"Código"}]'></sf-segmented>
```

Este `radiogroup` soporta un `Tab` parada, las teclas de flecha, `Home` y `End`. Su trayectoria es tan alta como un `sf-button` de la misma `size`, por lo que se alinea con botones en una fila. Las pestañas en forma de boli se ajustan a una escala de altura diferente. Consulta [Control por segmentos](/es/smart/actions/segmented/).

### Cuando las pestañas no caben

Con `overflow="more"` (predeterminado), las pestañas que no caben pasan a un menú «Más (n)» al final de la fila. Usa `overflow="scroll"` para desplazar la fila o `overflow="wrap"` para distribuirla en varias líneas. «Más» abre un menú estándar; elegir una de sus pestañas la activa. La pestaña activa y las fijadas conservan su espacio, incluso juntas en pantallas estrechas. Las demás ceden su sitio. La flecha de avance lleva de la última pestaña visible a «Más» y, desde ahí, a la primera. La flecha de retroceso lleva de «Más» a la última pestaña visible.

### Icono, contador y enlace

Un elemento pasado a `setItems` puede tener un `icon`, una etiqueta con `count` en su label, y un `href`. Elige el nombre del ícono del [lista de iconos](/es/components/content/icons/).

Si cada pestaña tiene `href`, la fila se convierte en un `<nav>` de enlaces ordinarios, con estilo idéntico y sin paneles. Usa esto para secciones de registros con URLs separadas. El enlace actual tiene `aria-current="page"`. `Cmd` o `Ctrl` junto con un clic abre una pestaña nueva del navegador. Usa un `key` estable para configuraciones. Sin uno, el componente utiliza el índice.

```js
tabs.setItems([
  {key: 'all', label: 'Todos', count: 128},
  {key: 'mine', label: 'Míos', count: 7, icon: 'person'},
  {key: 'archive', label: 'Archivo'},
]);
```

:::example {id="smart-components/tabs/links" label="Barra de enlaces"}
:::

### Pestaña en la URL

`hash` • [referencia de atributos](#atributos)

Tú puedes `hash` para agregar `#<key>` a la URL en un nuevo registro de historia. Atrás restaura el tab anterior, un enlace directo selecciona el tab objetivo y recargar conserva la selección. Un enlace a un elemento dentro de un panel también abre su tab.

### Fila fija y paneles bajo demanda

`sticky`, `lazy` • [referencia de atributos](#atributos)

Usa `sticky` para mantener la fila de pestañas visible mientras se desplaza por un registro largo o un panel de configuración. Establece el desplazamiento superior con `--sf-tabs-sticky-top`. Activa `lazy` para renderizar cada panel al abrirlo por primera vez y conservarlo después, retrasando los paneles costosos hasta que sean necesarios.

:::example {id="smart-components/tabs/sticky" label="URL de la pestaña y fila fija" preview=sandbox}
:::

### Configuración de las pestañas

Con `configurable`, el botón «Configurar pestañas», con icono de engranaje, abre un menú que permite reordenarlas con el ratón, el tacto o el teclado. Las casillas controlan la visibilidad. Una pestaña fijada (`pinned: true`) muestra una chincheta en lugar de la casilla y del tirador. Las pestañas fijadas siempre aparecen primero en su orden original. Ninguna otra puede precederlas: `order` de `sf-tabs-settings-change` empieza por sus claves y `setSettings()` las mueve al inicio aunque estén guardadas en otro orden. Nunca pasan al menú «Más». Los cambios se aplican de inmediato y el pie solo muestra el botón de restablecimiento.

:::example {id="smart-components/tabs/configurable" label="Más"}
:::

El componente no persiste las preferencias. Emite `sf-tabs-settings-change` con `{order, hidden}` y `sf-tabs-settings-reset`. La aplicación restaura las preferencias guardadas con `setSettings({order, hidden})`.

- Se ignoran las claves desconocidas.
- Un tab faltante en el orden guardado aparece en su posición declarada y es visible.
- Los tabs ocultos no aparecen en Más y pueden recuperarse en las configuraciones. Si se abren por enlace o desde el código, un tab oculto aparece en su posición mientras está activo.
- Después del reset, se muestra el orden declarado hasta que el anfitrión realiza `setSettings`. El anfitrión puede realizar `setSettings({order: [], hidden: []})` o dejar el orden por defecto.
- El evento `reason` es `order` tras un reordenamiento o `visibility` tras mostrar u ocultar una pestaña.
- Cuando `sf-tabs-settings-change` se active, el cambio ya está visible. Guárdalo sin llamar nuevamente a `setSettings()`.

Para que la primera renderización refleje el pedido del usuario, llama `setSettings()` inmediatamente después de `setItems()` en la misma tarea después de `customElements.whenDefined('sf-tabs')`. Para almacenar un [vista personal](/es/guide/smart-components/view-preferences/), escribe `{v: 1, order, hidden}` mediante `SF.Preferences.write('sf-tabs/<key>', …)` y léelo con `SF.Preferences.read()`.

### Pestañas anidadas

Cada `<sf-tabs>` gestiona solo sus elementos inmediatos. Los grupos anidados mantienen su propia selección, foco y paneles.

:::example {id="components/tabs/smart-nested" label="Resultado"}
:::

### Datos y presentación personalizada de los elementos

`setData({data})` toma los arrays `tabs` y `panels` en `data`. Proporciona un descriptor de componente inteligente para el contenido de pestañas personalizado. El contenedor de pestañas proporciona solamente el nombre accesible y maneja el foco. La presentación anidada es decorativa.

:::example {id="components/tabs/smart-data" label="Resultado"}
:::

### Cambiar de pestaña desde código

`goTo(index)` abre la pestaña por su índice original, que empieza en cero, incluso después de reordenar la lista. No puede activar una pestaña deshabilitada. Devuelve `{outcome: 'applied'}` o `{outcome: 'refused', reason}` sin emitir eventos. Cuando el usuario selecciona una pestaña, se emite `sf-tabs-change`, que se propaga e incluye `detail.previous`, `detail.current`, `detail.item` y `detail.items`. Los índices anterior y actual corresponden al orden original. El objeto `item` completo incluye `key`, `label` y `count`. Usa `onTabChange(handler)` para recibir el nuevo índice como primer argumento.

En el ejemplo, el botón llama a `goTo(2)` y muestra el resultado. Al hacer clic en una pestaña se activa el manejo `onTabChange`.

:::example {id="components/tabs/smart-go-to" label="Seleccionar una pestaña desde código" preview=sandbox log="sf-tabs-change" log_open=true}
:::

Para almacenar la selección en un parámetro de consulta en lugar del hash, escribe el `key` de la pestaña en la URL y léelo de nuevo. Usa `replaceState` para las teclas de flecha, que cambian de pestaña con cada presión, y `pushState` para los clics.

```js
const keys = tabs.getData().tabs.map((item) => item.key);
const fromAddress = () => Math.max(0, keys.indexOf(new URL(location.href).searchParams.get('tab')));
tabs.goTo(fromAddress());
let byKeyboard = false;
tabs.addEventListener('keydown', () => { byKeyboard = true; });
tabs.addEventListener('pointerdown', () => { byKeyboard = false; });
tabs.addEventListener('sf-tabs-change', ({detail}) => {
  const url = new URL(location.href);
  if (url.searchParams.get('tab') === detail.item.key) return;
  url.searchParams.set('tab', detail.item.key);
  history[byKeyboard ? 'replaceState' : 'pushState'](null, '', url);
});
window.addEventListener('popstate', () => tabs.goTo(fromAddress()));
```

Si el servidor sabe la URL, establece `active-index` en el servidor para que el primer render muestre la pestaña correcta.

## Accesibilidad

- Da a cada grupo `<sf-tabs>` un nombre accesible con `aria-label` o `aria-labelledby`.
- Las pestañas comparten un `Tab` parada. Los flechas a lo largo del eje del grupo recorren las pestañas visibles y habilitadas, moviendo el foco y abriendo cada una. Después de la última pestaña, la flecha hacia adelante llega a Más si está presente. Más y el engranaje son paradas separadas `Tab`. Las flechas horizontales se invierten en diseños right-to-left. `Home` y `End` van al primer y último pestañas disponibles.
- Proporciona una etiqueta en `items` aunque sea para `variant="icons"`. Proporciona el nombre accesible del tab sin ícono.
- `count` se incluye en el nombre accesible. Un tab etiquetado “Disks” con un contador de 3 se anuncia como “Disks 3”.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `type` | string | vacío | `underline`, `pills`, `full`, `vertical` | Por defecto y con subrayado se usa una línea primaria de 2 px bajo la etiqueta seleccionada con texto de fondo. Los elementos en forma de pastilla rellenan el tab seleccionado con primary-container. En formato vertical se muestra como una columna de menú con etiquetas iniciales y el relleno del elemento seleccionado, y se dobla en una fila en dispositivos móviles. El estilo anterior completo utiliza subrayado con ajuste siempre. El uso se reporta en SF.deprecations hasta 2027-01-01 (entrada en el journal value-tabs-full-to-underline). |
| `size` | string | `1` | `1/2`, `1`, `2` | — |
| `variant` | string | `buttons` | — | — |
| `top-position` | string | `start` | — | — |
| `active-index` | integer | `0` | 0 o superior | — |
| `top-class` | string | vacío | — | — |
| `panel-class` | string | vacío | — | — |
| `overflow` | string | `more` | `scroll`, `wrap`, `more` | Con more, las pestañas que no caben pasan enteras al menú «Más (n)» y la pestaña activa permanece en la fila. Con scroll, la fila se desplaza horizontalmente. Con wrap, las pestañas ocupan varias líneas. |
| `fit` | string | `auto` | `auto`, `always`, `never` | Comparte el ancho disponible de forma equitativa cuando las pestañas caben, con cada una al menos su ancho intrínseco. Se aplica automáticamente para dos a cuatro pestañas cuando el ancho del contenedor es de 44rem o menos (paso del contenedor h1). Los elementos que sobrepasan aún se mueven a "Más". Se aplica solo a pestañas horizontales. |
| `fold` | string | `auto` | `auto`, `never` | En las pestañas verticales, auto convierte la columna en una fila con el menú «Más» cuando el contenedor mide menos de 44rem. Usa never para mantener la columna a cualquier anchura si el anfitrión controla su tamaño. |
| `configurable` | boolean | false | — | Añade un icono de ajustes con una lista ordenable, casillas de visibilidad para pestañas no fijas y un botón Reset. El anfitrión persiste las configuraciones mediante sf-tabs-settings-change, sf-tabs-settings-reset y setSettings ({order, hidden}). |
| `lazy` | boolean | false | — | Renderizar un panel en la primera selección y mantener su estado después. Hasta entonces, el panel vacío oculto sigue siendo un objetivo para aria-controles. El primer evento de cambio se dispara después de la renderización. Los paneles `<div role="tabpanel">` de página existentes no se ven afectados. |
| `hash` | boolean | false | — | Añade el ID del elemento seleccionado como hash en la URL en un nuevo registro de historia, preservando la ruta y la consulta. Cargar la URL, hacer clic en Atrás, Forward o en un enlace a un elemento o a uno de sus descendientes selecciona su pestaña. Asigna un ID a cada elemento. Activa solo un sf-tabs por página. No se aplica a las barras de enlaces. |
| `sticky` | boolean | false | — | La fila de pestañas permanece visible mientras sus paneles se despliegan (posición fija en --sf-tabs-sticky-top, 0 por defecto), sobre la superficie de la página. Para vistas largas de registros y configuraciones. |
| `selected` | string | vacío | — | el id de la entrada de la pestaña seleccionada (su clave, si no su lugar) |
| `aria-label` | string | vacío | — | — |
| `items` | array | `[]` | — | Los elementos que se pasan a setItems admiten key (identificador estable para los ajustes; por defecto, el índice), icon, count, href y pinned. Con href en todos los elementos se crea una región de navegación con enlaces normales. El enlace actual lleva aria-current="page". Tab y Enter conservan su comportamiento nativo, sin tablist ni navegación con flechas. Si solo una pestaña tiene href, se navega al elegirla. Las pestañas fijadas permanecen visibles. Las deshabilitadas pueden conservar el foco, pero exponen aria-disabled y no se pueden seleccionar. hint proporciona un texto de ayuda y una descripción accesible, por ejemplo el motivo por el que se ha deshabilitado una pestaña. errors añade un contador que se anuncia junto al nombre, por ejemplo «Acceso, 2 errores». Usa setErrors({id: n}) para asignar contadores por identificador. El atributo admite `label::flags\|label` o un array JSON. Si una etiqueta incluye una barra vertical o dos signos de dos puntos consecutivos, usa JSON. |
| `settings` | object | — | — | — |

#### Común a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nombre de la variante de plantilla. |
| `root-class` | string | vacío | — | Clases que se añaden al elemento raíz renderizado por el componente. |
| `root-style` | string | vacío | — | Estilos en línea del elemento raíz renderizado por el componente, incluidas las propiedades personalizadas. |

Cada atributo tiene una propiedad en camelCase en el elemento. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` es `templateName`.

### Métodos

| Método | Devuelve | Descripción |
|:---|:---|:---|
| `setData(args: object)` | object | Mezcla los datos con los datos actuales (una función recibe los datos actuales y devuelve los siguientes) y vuelve a renderizar. Las pestañas o elementos se convierten en ítems de pestañas; los paneles o contenido se convierten en paneles. Un valor no objeto se ignora. |
| `setPanels(args: object)` | object | Reemplaza los paneles en los datos (una función recibe los paneles actuales) y vuelve a renderizar. |
| `goTo(args: object\|number)` | object | Activa la pestaña en el índice (un índice fuera de rango significa 0); no hace nada para una deshabilitada o la pestaña activa. Establece active-index y emite sf-tabs-change. |
| `goToError()` | object | Abre la primera pestaña, en el orden en que están las pestañas, cuyo elemento tenga errores y enfoca el primer campo incorrecto dentro de su panel ([aria-invalid= true ], [invalid] o:invalid), como hace el botón de Guardar de un formulario tras una comprobación fallida; lo rechaza si no hay errores. No se reporta como un cambio. |
| `getData()` | object | Devuelve el conjunto de datos con setData: {tabs, panels, ...}; {tabs: [], panels: []} cuando no había ninguno establecido. |
| `setItems(items: array\|function, reason?: string)` | object | Reemplaza las pestañas en los datos (una función recibe las pestañas actuales) y vuelve a renderizar. |
| `setState(nextState: object)` | object | Escribe cada clave como un atributo en kebab-case. Serializa los elementos como etiqueta:banderas separados por una tubería. Falso, null, undefined o un valor vacío elimina el atributo. Verdadero establece un atributo vacío. |
| `onTabChange(handler: function, options?: object\|boolean)` | object | Agrega un listener para sf-tabs-change; el manejador se llama con (current, detail, event). Ignora un manejador que no sea una función. |
| `setSettings(settings: object)` | object | Aplica el arreglo guardado de la persona: {order: [keys], hidden: [keys]}. Un elemento que ya no tiene se ignora; un elemento cuyo orden no lo menciona sigue en su lugar declarado, visible; una pestaña fijada nunca se oculta; la pestaña activa se muestra en su lugar incluso cuando está oculta. |
| `setErrors(errors: object)` | object | Muestra los errores de cada panel por id de entrada ({profile: 0, access: 2}); las pestañas muestran el conteo y lo indican con el nombre de la pestaña. Un id no proporcionado mantiene los errores del elemento en cuestión. |

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres siguen el [vocabulario compartido](/es/guide/smart-components/names/). Para los eventos del elemento base, consulta [Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

| Event | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-tabs-change` | `{ selected: any, previous: number, current: number, item: object, items: array }` | — |
| `sf-tabs-settings-change` | `{ order: array, hidden: array, reason?: "order" \| "visibility" }` | La persona ordenó o mostró/ocultó una pestaña en los ajustes; se aplica de inmediato. El anfitrión la mantiene y la vuelve a dar con setSettings. |
| `sf-tabs-settings-reset` | objeto vacío | El usuario solicitó el orden declarado. El componente lo muestra hasta que el anfitrión responde con setSettings. |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-tabs>`, contrato `smart.tabs` versión `1.7.3` |
| Distribución | Versión del framework `ui-87018fb0417e` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | El servidor reserva espacio mediante un bloque provisional (`data-sf-skeleton="block"`). Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Exposto como pestañas. Proporciona una etiqueta o `aria-label`. Soporta `Tab`, `←`, `→`, `↑`, `↓`, `Home`, `End`, `Enter` y `Space`. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tabs` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tabs` |

## Véase también

- [Pestañas basadas en clases](/es/components/navigation/tabs/) usa el marcado estático sin el elemento inteligente.
- [Control por segmentos](/es/smart/actions/segmented/) cambia entre dos o tres opciones sin paneles.
- [Lista desplegable](/es/smart/navigation/dropdown/) ofrece una lista plegable para muchas opciones.
- Receta: [Guardar un formulario y gestionar los errores](/es/recipes/edit/save-and-errors/)
