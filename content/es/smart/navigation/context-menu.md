---
title: "Menú contextual"
description: "Ofrece una lista breve de acciones sobre un elemento con la navegación por teclado propia de un menú."
---

# Menú contextual

:badge[sf-menu-context]{value=1.29.1 variant=outline scheme=on-surface size=1/2}

El menú contextual ofrece una lista breve de acciones sobre una página, una fila de tabla, un archivo o un perfil. Sus elementos se pueden recorrer con el teclado. Pasa las entradas como datos y llama a `openFor` para abrir junto a un botón un menú que gestione sus propias interacciones. Para elegir valores de formulario, usa [Lista desplegable](/es/smart/navigation/dropdown/). Para un panel dedicado a la configuración, usa [Ajustes](/es/smart/navigation/settings/).

Si necesitas el mismo aspecto con marcado estático y sin JavaScript, consulta [menús contextuales basados en clases](/es/components/navigation/context-menu/).

## Ejemplo

:::example {id="smart-components/context-menu/overview" label="Menú de acciones de un archivo"}
:::

## Marcado

Dale un nombre accesible al menú y a sus elementos. Usa `popup` para ocultarlo hasta que se abra.

```html
<sf-menu-context popup aria-label="Acciones de la página"></sf-menu-context>
```

Todos los menús de acción siguen el mismo patrón. Proporciona `entries`, establece `popup` y llama a `toggleFor({anchor: button})` para abrirlo al lado de un botón o para cerrarlo si ya está abierto allí. Seleccionar un elemento emite `sf-menu-context-select`.

:::example {id="smart-components/context-menu/standard" label="Menú de acciones"}
:::

### Elementos definidos mediante datos

Coloca `entries` como un array como propiedad o atributo JSON. Sustituye a `items` y al markup hijo. Un registro sin `type` es un elemento de menú.

- `id` identifica el elemento en los eventos de selección, y `text` es la etiqueta.
- `icon` coloca un ícono de Material Symbols antes de la etiqueta. `caption` proporciona una segunda línea.
- `value` muestra el valor actual, como el idioma seleccionado, y `shortcut` muestra una tecla de atajo. Ambos son de solo visualización al final de la fila.
- `kind: 'check'` o `kind: 'radio'` hace que el elemento sea seleccionable. `checked` marca su estado. Un elemento seleccionable muestra una marca de verificación al principio en la columna de iconos. Un elemento de radio seleccionado utiliza un relleno de fila.
- `submenu` es una matriz de entradas que se abre junto al elemento.
- `danger` marca una acción destructiva, `disabled` una que no está disponible y `current` la ubicación actual.
- `href` convierte el elemento en un enlace. `lang` identifica el idioma del etiquetado.
- `avatar` muestra una imagen, como un logo o una foto, en lugar del ícono principal. Sin imagen, `initials` proporciona iniciales como sustituto.

Usa `{type: 'separator'}` para un divisor y `{type: 'heading', text}` para un encabezado de grupo. Si algun elemento tiene un ícono, reserva la columna del ícono para mantener las etiquetas alineadas.

### Elementos definidos en el marcado

Sin `entries`, el menú muestra hijos en `slot="content"`, incluyendo `<sf-button>`, nativo `<button>` y `<a href>`. Una entrada típica utiliza `<sf-button>` con `ghost`, `on-surface` y tamaño `1/2`. Usa un tamaño de elemento consistente en todo el menú. Las etiquetas se alinean al inicio en línea.

Alternativamente, establece `items` en un array de objetos `{component, props}`. Para `component: 'sf-button'`, los valores soportados `props` incluyen `text`, `type` (apariencia de botón), `scheme`, `size`, `iconLeft`, `iconRight`, `ariaLabel`, `disabled`, y el manejo `'@click'`. Configura `text` sin elementos para mostrar texto plano.

## Variantes

### Tamaño de los elementos

Elige `size="1/2"` (predeterminado) o `size="1"`. Las filas coinciden con un campo de tamaño igual. Texto, iconos, padding, búsqueda y pie de página se escalan juntos. Submenús heredan el tamaño del menú padre.

:::example {id="smart-components/context-menu/sizes" label="Menús de tamaño 1/2 y 1"}
:::

### Densidad

`data-sf-density` • [densidad](/es/guide/size-and-type/density/)

Con densidad compacta (`data-sf-density="compact"` en la raíz de la pantalla o
del panel), las filas del menú bajan un nivel junto con los botones y los campos. No hay un
atributo de densidad propio; un `size` explícito prevalece sobre la densidad. En el
móvil ambas muestras son iguales: allí la densidad no tiene efecto.

:::example {id="smart-components/context-menu/density" label="Normal y compacta" preview=inline}
:::

## Estados

### Desactivado

Coloca `disabled` en un elemento para evitar su selección y omitirlo durante la navegación con flechas. Usa `danger` para una acción destructiva y `current` para la ubicación actual.

:::example {id="smart-components/context-menu/state-disabled" label="Desactivado"}
:::

### Marcado

Usa `kind: 'check'` para checkboxes independientes y `checked` para su estado. Aparece un signo de verificación en la columna del ícono principal. Cuando cualquier fila en ese nivel es checkable, todas las filas reservan ese espacio para alinear las etiquetas. Una fila no marcada puede mostrar su propio ícono allí. La aplicación almacena los estados de verificación (véase [Seleccionar un elemento](#seleccionar-un-elemento)).

:::example {id="smart-components/context-menu/state-checked" label="Marcado"}
:::

### Fila seleccionada

Para una selección única (`kind: 'radio'` o una lista de despliegue), un relleno suave marca la fila seleccionada. No hay un signo de verificación al final ni espacio reservado, por lo que `value` alinea con el relleno final del panel. Los rellenos de hover neutro y los contornos de foco por teclado distinguen estos estados de la selección. El relleno seleccionado proviene de `.sf-context-menu-item--chosen`.

:::example {id="smart-components/context-menu/state-chosen" label="Fila seleccionada"}
:::

## Comportamiento

### Abrir junto a un botón

`openFor({anchor: button, options})` abre el menú en la capa superior de la página, libre de corte por contenedores de desplazamiento y superposiciones de tablas. Se alinea debajo del botón en su posición inicial y se invierte o desplaza cerca de un borde del viewport. Si el menú es más alto que el viewport, sus filas se desplazan. Se abre un submenú al lado, con su primer elemento alineado al elemento padre. El ancho del menú se ajusta al elemento más largo entre `--sf-e8` y `--sf-g2`. Establece `--sf-context-menu--min-inline-size` para un ancho mínimo mayor.

Usa `options` para establecer `side` (`block-end` por defecto, `block-start`, `inline-start`, o `inline-end`), `align` (`start` por defecto, `center`, o `end`), y `focus` (`first` por defecto, `last`, o `none`). `toggleFor({anchor: button, options})` cierra el menú si ya está abierto y lo abre en caso contrario. `close()` cierra el menú y sus submenús.

Con `openFor`, `Escape` cierra un nivel, mientras que `Tab`, un clic fuera o seleccionar un elemento cierra el menú completo y restaura el foco anterior, retrocediendo al control de apertura. `sf-menu-context-open` y `sf-menu-context-close` informan del apertura y cierre. Ambos `openFor` y `toggleFor` devuelven una promesa. Su resultado es `{outcome: 'applied', value}` con el estado abierto resultante, `refused` con `prevented` (apertura cancelada) o `invalid` (el argumento no es un elemento), o `unavailable` si no existe ubicación para abrir. Espera el resultado cuando el paso siguiente dependa de él.

Cada botón abre el mismo menú de ejemplo desde un lado distinto. El registro muestra el abrir y cerrar.

:::example {id="smart-components/context-menu/open-side" label="Menú a cada lado del botón" preview=sandbox log="sf-menu-context-open sf-menu-context-close" log_console=true log_open=false}
:::

### Seleccionar un elemento

La selección en cualquier profundidad emite un evento `sf-menu-context-select` en el menú. Su `event.detail` contiene el `id` y el `entry` seleccionado. Para un elemento verificable, `checked` es el estado solicitado. De lo contrario, es `null`. El menú se cierra después de la selección. Para mantenerlo abierto para múltiples verificaciones, llama a `preventDefault()` en el evento o establece `keepOpen: true` en el elemento.

La aplicación controla los estados `check` y `radio`. Al seleccionar, escribe el nuevo `checked` y `value` en `entries`, como en el ejemplo anterior.

El checklist de columna utiliza `keepOpen: true` para que los usuarios puedan habilitar varias columnas sin tener que volver a abrir el menú.

:::example {id="smart-components/context-menu/select" label="Casillas para las columnas de una tabla" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### Anchura y pie

Establecer el atributo `width` o pasar `openFor({anchor: button, options: {width}})`.

- `content` (predeterminado) ajusta al largo fila dentro de `--sf-context-menu--min-inline-size` y `--sf-context-menu--max-inline-size`.
- `trigger` coincide con el ancho del botón que activa, como en un selector de sitio o un menú de perfil. El texto largo se trunca con tres puntos.
- Suministrar una longitud CSS como `16rem` para un ancho específico.

Usa los mismos elementos en un panel personalizado con `slot="content"`: `.sf-context-menu-top` para búsqueda o encabezado, `.sf-context-menu-body` para filas desplazables, y `slot="footer"` para acciones como Reset y Apply. El footer permanece en su lugar debajo de las filas desplazables. Sus botones ocupan ancho igual.

```html
<sf-menu-context popup size="1/2" aria-label="Ajustes">
  <div slot="content" class="sf-context-menu-body">…</div>
  <sf-button slot="footer" size="1/2" appearance="outline" scheme="on-surface" text="Restablecer"></sf-button>
  <sf-button slot="footer" size="1/2" text="Aplicar"></sf-button>
</sf-menu-context>
```

El menú del sitio se ajusta al ancho del control de apertura y recorta filas largas. El panel de filtros tiene botones en el pie con el mismo ancho.

:::example {id="smart-components/context-menu/width-footer" label="Ajustar la anchura al botón y añadir acciones en el pie"}
:::

### Menú controlado por la página

Sin `popup`, el menú se muestra en el lugar. La página lo muestra en respuesta a un botón o clic de contexto, luego llama a `focus()` después de renderizar. Al hacer clic en `Escape` o seleccionar, oculta el menú y restaura el foco en su control de apertura. Cada botón realiza una acción ordinaria `click`. Oculta el envoltorio: `<sf-menu-context>` mismo no ocupa espacio de diseño, por lo que `hidden` en el elemento no tiene efecto.

```js
const layer = document.querySelector('#file-menu-layer');
const menu = layer.querySelector('sf-menu-context');
const opener = document.querySelector('#file-menu-button');

opener.addEventListener('click', async () => {
  layer.hidden = false;
  opener.setAttribute('aria-expanded', 'true');
  await menu.whenRendered();
  menu.focus();
});

layer.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  layer.hidden = true;
  opener.setAttribute('aria-expanded', 'false');
  opener.focus();
});
```

El botón Archivo muestra y oculta el menú de ejemplo. `Escape` o seleccionar un elemento lo oculta y vuelve a colocar el foco en el botón.

:::example {id="smart-components/context-menu/page-owned" label="Menú que muestra la página"}
:::

### Un solo menú para la página

Llama a `SF.menu.open()` para un menú de acción estándar sin marcado personalizado. Anclálo a un botón o colócalo en una esquina con las coordenadas del viewport. Se comparte un menú por página. Al primer uso, Loader carga `<sf-menu-context>`. Dentro de un diálogo abierto, el menú se abre dentro de ese diálogo. La promesa devuelta se resuelve en `{id, entry}` o `null` si se cierra sin selección. No se rechaza.

```js
const choice = await SF.menu.open({
  anchor: button,                       // o las coordenadas x e y en el área visible
  label: 'Acciones del archivo',            // nombre del menú para los lectores de pantalla
  entries: [{id: 'rename', text: 'Cambiar nombre'}, {id: 'delete', text: 'Eliminar', danger: true}],
  returnTo: row,                        // adónde devolver el foco
});
if (choice?.id === 'delete') remove(row);
```

Presionar el mismo control de apertura nuevamente cierra su menú. Al abrir otro menú, se cierra el anterior y se resuelve su solicitud a `null`. Pasa el mismo `entries` que se usó para `<sf-menu-context>`. Especifica `size` o hereda el tamaño del tirador. El foco vuelve a `returnTo` o al elemento anteriormente enfocado. El punto elíptico de la fila, el botón "Más" de la barra de herramientas, el clic de contexto y la tecla de menú pueden abrir las mismas acciones.

:::example {id="smart-components/context-menu/page-menu" label="Menú de acciones de una fila" preview=sandbox log_console=true log_open=false}
:::

### Submenús

Los submenús se abren al lado de su padre por defecto (`submenu="flyout"`). Establece `submenu="drill"` para reemplazar las filas dentro de un panel, añadiendo una flecha hacia atrás y el título del elemento padre al encabezado. El ancho del panel permanece constante en cada nivel.

```html
<sf-menu-context id="menu" popup submenu="drill" width="280px" aria-label="Ver"></sf-menu-context>
```

En modo de exploración, el elemento `value` de un ítem de submenú aparece debajo del título. Valores largos se recortan con un ellipsis y un tooltip, sin mover el tirador. Los títulos largos pueden pasarse a una segunda línea dentro del ancho fijo del panel.

`Escape` y `←` suben un nivel y devuelven el foco al elemento que lo abrió. Solo el nivel raíz cierra el menú. `→` y `Enter` ingresan a un submenú. La activación con ratón también mueve el foco sin anillo de foco, por lo que la entrada por teclado sigue funcionando. Al volver a abrirlo, comienza desde el nivel raíz. Usa `drillInto(path)` y `drillBack()` desde el código.

Un menú controlado por página sin `popup` también usa `Escape` y `←` para subir. En niveles anidados, maneja Escape por sí mismo, permitiendo que la página oculte el menú solo en el nivel raíz.

Abre el ordenamiento para ver su submenú dentro del mismo panel. El valor largo se trunca debajo del título, y la flecha del encabezado vuelve al padre.

:::example {id="smart-components/context-menu/drill" label="Submenús en un panel" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### Menú de perfil

Un menú de perfil agrega tres tipos de fila. Con `{type: 'header'}`, usa `text` para un nombre, `caption` para una o más líneas, y `avatar` para una foto. Sin foto, las iniciales provienen del nombre o `initials`. Con `{type: 'choice'}`, muestra varios `options` lado a lado, por ejemplo temas. Al seleccionar, se resalta la opción inmediatamente y se emite su `id` y la fila’s `id` como `group`. El menú permanece abierto a menos que la fila de opción establezca `keepOpen: false`. Usa `{type: 'note'}` para texto explicativo pequeño.

Da un elemento de menú secundario `search: {placeholder, empty}` para un campo de búsqueda que filtra etiquetas, títulos y `keywords`. El texto `empty` aparece cuando no hay coincidencias. Al abrirlo con el ratón o teclado, se enfoca el campo.

:::example {id="smart-components/context-menu/profile" label="Menú de perfil"}
:::

### Filas con valores

Filas de `type` `switch`, `choice` o `range` muestran y cambian valores. Úsalos para una o dos configuraciones junto con comandos, como en el ejemplo del tema del perfil. `sf-menu-context-change` se dispara antes de escribir y puede cancelarse. `sf-menu-context-changed` se dispara después. Métodos programáticos incluyen `setValue`, `setAll`, `show` y `reset` (véase la referencia). Para un panel dedicado, usa [Ajustes](/es/smart/navigation/settings/) (`<sf-settings>`), con tres diseños, colocación en control o en línea, y persistencia de preferencias.

El ejemplo combina dos comandos con un interruptor y un deslizador de zoom. El registro muestra `sf-menu-context-changed` con los valores anteriores y nuevos.

:::example {id="smart-components/context-menu/value-rows" label="Comandos y ajustes en un menú" preview=sandbox log="sf-menu-context-changed" log_console=true log_open=false}
:::

### Búsqueda

Coloca la propiedad `search: {placeholder, empty}` del menú en un campo de búsqueda encima de sus filas, o agrégalo a un elemento de submenú. Los resultados de búsqueda coinciden con etiquetas, títulos y `keywords`. Usa `empty` para el mensaje sin coincidencias. Al abrirse, el campo recibe el foco. Presiona `↓` para pasar a las filas.

El campo permanece fijo sobre las filas que se desplazan. Su margen de 8 px coincide con el reborde del panel en ambos tamaños de menú. Las posiciones de las filas coinciden con un menú sin búsqueda. Este diseño se aplica en el nivel superior, en submenús y en paneles de despliegue.

:::example {id="smart-components/context-menu/search" label="Búsqueda" preview=sandbox log_console=true log_open=false}
:::

### Búsqueda gestionada por la aplicación

Por demasiados elementos para cargarse al mismo tiempo, deja que el anfitrión realice la búsqueda. Asigna la propiedad `search` del menú para añadir el campo y utiliza `search: {remote: true}` para deshabilitar el filtrado local. Cada consulta emite `sf-menu-context-search` con `detail.query`. El anfitrión escribe los resultados en `entries`. Utiliza el mismo `search: {remote: true}` en un elemento para la búsqueda remota del submenú. Cerrar el menú no emite solicitud de búsqueda.

```js
menu.search = {placeholder: 'Buscar un sitio', empty: 'No se han encontrado resultados', remote: true};
menu.addEventListener('sf-menu-context-search', async (event) => {
  menu.entries = await findSites(event.detail.query);
});
```

El anfitrión decide cuántas filas devolver y cómo manejar solicitudes obsoletas. El ejemplo simula un servidor retrasado, devuelve los primeros seis sitios y descarta una respuesta antigua que llega después de una más reciente.

:::example {id="smart-components/context-menu/host-search" label="Búsqueda en el sitio" preview=sandbox log_console=true log_open=false}
:::

### Panel de ajustes de la lista

Para la presentación de listas, columnas y filtros en secciones o pestañas, usa [Ajustes](/es/smart/navigation/settings/) con `look="panel"`.

## Uso

### Selector de idioma en la cabecera

Un botón con un icono `translate` abre el menú del idioma. Etiquete cada entrada en su propio idioma y establezca su `lang`. La entrada `radio` seleccionada tiene una fila llena. La página llama a `SF.language.use(code)` y establece el documento `lang` y `dir`. En el ejemplo, el árabe utiliza la dirección right-to-left. El nombre accesible del botón identifica el idioma actual (“Idioma: inglés”), mientras que su icono permanece igual. Vea [Idioma de la interfaz](/es/guide/size-and-type/language/).

:::example {id="smart-components/context-menu/language" label="Menú de idiomas"}
:::

## Accesibilidad

- En pantallas táctiles, los comandos, casillas de verificación y opciones tienen una altura mínima de fila de 44 px. Con un ratón, las filas siguen la escala de tamaños.
- Da `<sf-menu-context>` un `aria-label`. Los submenús toman su nombre del etiquete del elemento padre.
- Los elementos usan `menuitem`, `menuitemcheckbox` o `menuitemradio` con `aria-checked` cuando sea apropiado. Los padres de submenús exponen `aria-haspopup` y `aria-expanded`. Los títulos y notas del perfil son texto plano. Las opciones de selección están agrupadas en elementos `menuitemradio`.
- Un elemento queda en el orden `Tab`. Usa las teclas de flecha Arriba y Abajo para navegar entre elementos. `Home` y `End` van al primero y al último. `Enter` y `Space` seleccionan. Los elementos deshabilitados y ocultos se saltean.
- Con `openFor`, `→` abre un submenú, `←` y `Escape` cierran el nivel actual, y `Tab` cierra el menú. Escribe letras para enfocar el siguiente elemento cuyo etiqueta empiece con esas letras. Izquierda y Derecha recorren las opciones en una fila de opciones.
- En menús y submenús buscables, el campo mantiene el foco para escribir y para usar las flechas horizontales. Presiona `↓` para llegar a los elementos.
- Una fila seleccionada `radio` muestra `aria-checked="true"` junto con su relleno visual.
- El control de apertura de un menú tiene `aria-haspopup="menu"` y `aria-expanded`. Para menús controlados por la página, la página actualiza `aria-expanded` en el control de apertura.
- O `role` distinto de `menu` desactiva el comportamiento de teclado del menú estándar. Sólo sobrescribilo para elementos que no sean comandos.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `text` | string | vacío | — | — |
| `content-class` | string | vacío | — | — |
| `popup` | boolean | false | — | No se dibuja hasta que se abre a través de openFor(). Un menú sin él se muestra en el lugar, como antes, y permanece mostrado después de que openFor() lo cierre; ya que 1.25.5, un openFor() avisa una vez en el consola. |
| `submenu` | string | `flyout` | `flyout`, `drill` | Con flyout (predeterminado), el submenú se abre en un segundo panel junto a la fila. Con drill, el panel actual muestra las filas del submenú. Su cabecera incluye el nombre de la opción superior y un control para volver. La anchura del panel se mantiene al pasar de un nivel a otro. |
| `size` | string | `1/2` | `1/2`, `1` | El tamaño del menú, un paso en la escalera de la región: filas tan altas como un campo de ese tamaño y su texto, márgenes, búsqueda y pie de página. 1/2, el valor predeterminado, es 32px de filas y 14px de texto en una página, 28 y 12 en una región compacta, filas de al menos 44 cuando se usa con un dedo en un teléfono; 1 es un paso superior (40/16, compacto 32/14). La densidad es la del control que abre el menú, o del elemento que está debajo del punto donde se abre. Un submenú adopta el tamaño de su padre. |
| `width` | string | `content` | — | Anchura del menú que abre openFor(). Los tamaños proceden de --sf-popup-*-width del núcleo y se ajustan con la densidad compacta. content se adapta a la línea más larga entre --sf-popup-menu-min-width y --sf-popup-menu-max-width (10–18rem o 9–16rem en modo compacto). list usa al menos la anchura del botón y hasta --sf-popup-list-max-width, o la del botón si es mayor. panel usa una anchura fija, el mayor valor entre --sf-popup-panel-width y la del botón. form y form-wide usan --sf-popup-form-width o --sf-popup-form-wide-width. Por debajo de 44rem, el formulario se abre en un panel inferior a todo el ancho, sobre el fondo atenuado; el primer campo recibe el foco y Escape cierra el panel. trigger iguala la anchura del control y trunca las líneas largas con puntos suspensivos. También se admite una longitud CSS. El menú cabe siempre en pantalla. Mientras está abierto, expone la anchura del control en --sf-context-menu-trigger-inline-size. openFor(anchor, {width}) permite sobrescribirla. |
| `active-tab` | string | vacío | — | El id o índice de la pestaña seleccionada; el anfitrión renderiza las filas de esa pestaña en el slot de contenido. |
| `closable` | boolean | false | — | Un botón de cierre al final de la cabeza del panel. |
| `for` | cadena o matriz | vacío | — | Identifique una o más regiones de la lista, tabla o árbol por IDs separados por espacio. Haga clic en el contexto, la tecla de menú (Mayús+F10), o una pulsación larga abre el menú del objeto. El objeto es la fila original del cuerpo de la tabla, elemento con rol de fila/opción/área/lista, elemento de lista, o la región misma. openFor() identifica el mismo objeto, por lo que un controlador abierto suministra acciones para todos los disparadores. En una fila con aria-seleccionada=" true ", actuar en todas las filas seleccionadas y anunciar su cuenta. Una fila seleccionable no seleccionada se selecciona por primera vez solo. Enlaces, entradas de texto, áreas de texto, texto editable, texto de entrada de texto textbox/searchbox/combobox controles, texto seleccionado, y Shift + clic derecho mantener el menú del navegador. 1.27.3, una casilla de selección, radio, cambiar, seleccionar, o botón puede abrir el menú de la fila. Los teléfonos utilizan una hoja inferior. Un área puede estar dentro de una raíz de sombra. Busque su ID en la raíz del menú, la raíz del disparador, a continuación, el documento. Cuando un ID no puede llegar a él, asignar elementos o ID directamente utilizando `menu.for = [table, ...]`. La asignación dura hasta que una cadena la reemplaza. 1.27.0, los eventos de sombra utilizan el primer elemento de la ruta compuesta. |
| `aria-label` | string | vacío | — | — |
| `role` | string | `menu` | — | — |
| `items` | array de objetos | `[]` | — | — |
| `entries` | array de objetos | `[]` | — | El menú como datos (establecido como una propiedad, o JSON en el atributo). Consulta item_contract. Cuando está presente, reemplaza los elementos y el slot de contenido. |
| `search` | object | — | — | {placeholder, empty, remote}: un campo de búsqueda encima de las filas (configurado como propiedad). Por defecto local; con remoto: true el menú eleva sf-menu-context-search {query} y muestra los elementos que establece el anfitrión. Un elemento del submenú lo transmite con `search`. |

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
| `openFor(args: object)` | `Promise<object>` | Abre al lado de un elemento: capa superior, anclada por SF.Position con giro y desplazamiento, enfoca en el primer elemento (o 'último', o 'ninguno'). Luego, el menú toma su propio ciclo de vida: Escape, Tab, un clic fuera y una selección lo cierran y devuelven el foco —hacia donde estaba, o hacia el control del ancla si éste no tenía foco. |
| `toggleFor(args: object)` | `Promise<object>` | Cierre cuando ya esté abierto para este ancla, de lo contrario openFor(). |
| `openAt(args: object)` | `Promise<object>` | Abre con el borde del menú exactamente en un punto de la pantalla — el del puntero — sin espacio, girando y desplazándose en los bordes de la pantalla. Luego, el menú toma su ciclo de vida como con openFor(); el foco vuelve al elemento objetivo dado, o al lugar desde donde estaba. |
| `close(args: object)` | boolean | Cierra este menú y todos sus submenús. |
| `chooseTab(args: object)` | object | Elija una pestaña por índice y emita sf-menu-context-tab. |
| `requestClose()` | boolean | Cierra un menú que tienes propiedad; para un menú cuyo anfitrión está ubicado, emite sf-menu-context-close al anfitrión para que lo cierre. |
| `setValue(args: object)` | object | Coloca el valor en su propio elemento: la respuesta del anfitrión al cambiarlo, o un valor restaurado al cargar. El valor reside en el elemento y en ningún otro lugar, así que no hay un segundo mapa para discutirlo; el menú no genera nada. Se rechaza cuando ningún elemento lleva ese id. |
| `setAll(args: object)` | object | Escribe toda la configuración de ajustes de una vez -- {id: value} -- en los elementos que tengan esos ids: un panel recuperado del almacenamiento en una sola llamada en lugar de un valor por fila. El menú no muestra nada. Se rechaza cuando ningún id en el mapa corresponde a un elemento. |
| `show(args: object\|string)` | object | Ve directo a una configuración: en un menú de perforación, el panel abre los niveles hasta él (su propio submenú si tiene uno, de lo contrario el nivel en el que se encuentra la fila) y el foco se dirige a la fila. Se rechaza cuando ningún elemento lleva ese id; no disponible en un menú desplegable, que no tiene un nivel al que ir. |
| `reset()` | object | Pon los valores declarados de nuevo —los valores que tenían los elementos cuando el anfitrión los estableció— y activa el reset. Un oyente que anula el reset mantiene los valores actuales. |
| `focus(options?: object)` | vacío | Enfoca el elemento disponible actual. Un anfitrión que renderice el menú mismo espera hasta que se renderiza y tiene el control de abrir y cerrar. |

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres siguen el [vocabulario compartido](/es/guide/smart-components/names/). Para los eventos del elemento base, consulta [Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

| Event | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-menu-context-select` | `{ id: string\|null, entry: object, checked: boolean\|null, group: string\|null }` | Se seleccionó un elemento, en cualquier nivel. Cancela la selección para mantener el menú abierto. |
| `sf-menu-context-change` | `{ id: string\|null, value: any, previous: any, entry: object }` | Una persona pide cambiar el valor de una fila: la solicitud, enviada antes de que se escriba el valor. Se eleva después de seleccionar y solo cuando la selección no fue cancelada; una fila de comando eleva la selección por sí sola. Si se cancela, no cambia nada y la fila mantiene el valor que tenía — la vista nunca muestra un valor que no haya sido tomado por el host. |
| `sf-menu-context-changed` | `{ id: string\|null, value: any, previous: any, entry: object }` | El hecho de cambiar: el valor se escribe en su entrada y la fila lo muestra. Un host que solo mantiene lo que una persona hizo escucha a este y nada más. reset lo activa una vez por cada fila que se mueve; set-value y set-all no lo hacen, ya que un valor establecido desde fuera no se envía de vuelta (estándar §8). |
| `sf-menu-context-reset` | objeto vacío | La persona pidió los valores declarados de nuevo: la solicitud. Cancelada, los valores actuales permanecen; de lo contrario, el menú muestra los declarados, indica cambiado una vez por cada fila que se movió, y espera que el anfitrión los guarde, como sf-tabs-settings-reset lo hace. |
| `sf-menu-context-open` | `{ target: object\|null, targets: array }` | Abre a través de openFor() o openAt(), o por un objeto de una zona nombrada por for: la solicitud, cancelable. Se propaga y está compuesto; lleva el objeto y los objetos sobre los que actúa el menú, así que el anfitrión establece las entradas para ellos en su oyente. |
| `sf-menu-context-opened` | objeto vacío | — |
| `sf-menu-context-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | Un menú abierto a través de openFor() fue cerrado. El evento se propaga y está compuesto; no lleva detalle. |
| `sf-menu-context-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |
| `sf-menu-context-search` | `{ query: string }` | La consulta de una búsqueda de las respuestas del host (search.remote). |
| `sf-menu-context-tab` | `{ id: string, index: number }` | Se eligió una pestaña del panel; el host muestra sus filas. |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-menu-context>`, contrato `smart.menu-context` versión `1.29.1` |
| Distribución | Versión del framework `ui-87018fb0417e` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | Sin bloque provisional. Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Menú nombrado. Proporciona una etiqueta o `aria-label`. Soporta `↓`, `↑`, `Home`, `End`, `→`, `←`, `Enter`, `Space`, `Esc`, `Tab` y typeahead. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu-context` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu-context` |

## Véase también

- [Panel emergente](/es/smart/overlays/popover/) se abre al lado de un botón y maneja la cierre y el restablecimiento del foco.
- [Lista desplegable](/es/smart/navigation/dropdown/) selecciona los valores de una lista.
- [Menús contextuales basados en clases](/es/components/navigation/context-menu/) usar marcado estático.
- Receta: [Tarjeta de registro](/es/recipes/edit/record-card/)
