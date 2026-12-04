---
title: "Editor de páginas"
description: "Editor de bloques de página: el diseño y el texto forman un solo documento y se editan por niveles."
---

# Editor de páginas

:badge[sf-editor]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

`<sf-editor>` permite editar el texto y la disposición de los bloques de una página SIMAI en un mismo documento. Haz clic en el texto para escribir o en el espacio contiguo para seleccionar el bloque. Pulsa `Esc` para subir un nivel y `Enter` para bajar.

El editor emite `change` con el documento actualizado después de cada cambio. La aplicación se encarga de guardarlo. Usa `<sf-editor>` para las páginas nuevas: admite el texto y la disposición de los bloques y también abre los documentos de texto continuo del [editor de contenido anterior](/es/pro/editor/editor-content/). Se distribuye con el [conjunto editor](/es/sets/editor/). Para añadir bloques al catálogo, consulta [Bloques propios](/es/sets/editor/blocks/).

## Ejemplo

Haz clic en el texto para escribir o junto a él para seleccionar un bloque. Pulsa `Esc` para subir un nivel. El registro del ejemplo muestra el evento `change` después de cada modificación; corresponde a la página guardar el documento recibido.

:::example {id="smart-components/editor/overview" label="Página «Entrega y pago» en el editor" preview=sandbox log="change" log_console=true log_open=false}
:::

## Datos

```js
editor.document = doc;           // Composition Document, perfil ui-layout
editor.types = [cardsType];      // tipos de bloques propios de la aplicación
editor.renderers = {'site.cards': renderCards};
editor.editorManifests = [cardsEditor];
editor.siteBlocks = savedBlocks; // módulos del sitio desde el constructor
editor.words = {ru: {...}, en: {...}};
editor.rights = {layout: true, template: false, builder: true};
editor.theme = {name: 'brand', label: 'De marca', settings_url: '/admin/theme', defaults: {}};
editor.addEventListener('change', (event) => save(event.detail.document, event.detail.scope));
editor.addEventListener('sf-editor-block-save', (event) => keepBlock(event.detail.manifest, event.detail.words));
editor.connectPort({sources, fields, preview, saveBlock});
```

Página con plantilla de sitio — `layout.regions` con secciones `banner`, `main` y `contentinfo`. Encabezado y pie de página — plantilla: están desactivados con bloqueo y solo se modifican explícitamente mediante el botón «Cambiar plantilla» (`edit-template`). `change` con `scope: 'template'` — cambio del encabezado o pie de página de todas las páginas.

## Panel y puntos de inserción del host

Fila superior: cancelar y repetir, interruptor de pantallas en el centro, ayuda y resultado — botones con icono. El botón de tema aparece en esta fila solo si el host envía un tema (`theme`); en el ejemplo no hay tema, por lo tanto, tampoco hay botón. Los elementos del host (interruptor de lista de páginas, idioma) se colocan en esta misma fila mediante slots — el host no tiene una segunda fila:

```html
<sf-editor>
  <sf-button-icon slot="start" icon="menu" aria-label="Páginas"></sf-button-icon>
  <sf-dropdown slot="actions" size="1/2" aria-label="Idioma"></sf-dropdown>
</sf-editor>
```

- `start` sitúa el elemento al principio de la barra, antes de Deshacer y Rehacer.
- `actions` lo sitúa al final de la barra, antes de la ayuda, la vista de resultados y el control de tema.
- `page` añade ajustes de la página al panel derecho cuando no hay ningún bloque seleccionado. Consulta [Configuración de página](#configuración-de-página).

El editor recoge los elementos de estas ranuras al conectarse por primera vez, como `sf-header-page`. Para añadirlos después, utiliza `setSlot(name, element)`. Los controles de la barra usan el tamaño `1/2`.

La aplicación indica el título de la página y el texto que aparece debajo con `heading` y `caption`. Ambos aparecen al principio de la barra:

```html
<sf-editor heading="Inicio" caption="Página del sitio web · borrador"></sf-editor>
```

Junto al título aparece «Cambiar plantilla», un enlace de texto discreto sin icono.

La biblioteca de la izquierda muestra las secciones de SIMAI Framework, con un icono y el número de bloques de cada una. Arriba aparecen los favoritos y los bloques recientes. Si todavía no hay favoritos, se muestra una breve indicación. Las secciones se abren en el mismo panel con un botón «Atrás». Cada resultado de búsqueda indica su sección. Las variantes de un bloque se presentan como tarjetas con una imagen obtenida del árbol de la variante. La estrella «Añadir a favoritos» es un botón de dos estados. Cuando está activa, conserva el icono de contorno y muestra un fondo suave de color primario con un borde fino.

Página — hoja con sombra sobre un fondo tranquilo. El bloque seleccionado está encerrado, encima de él aparece una panel flotante: ruta, herramienta, arriba, abajo, copia, «Más». El panel de la derecha muestra un ícono, nombre y sección del bloque, pestañas «Configuración», «JSON», «HTML», campos en grupos «Contenido», «Ubicación», «Adicional»; cada campo incluye el punto de origen del valor, botón «Restablecer» y vinculación del SIMAI Framework en una fuente monoespaciada pequeña. «Restablecer» devuelve el valor del tipo si el bloque está insertado como tipo, luego de las temáticas y del tipo. Para el ejemplo del bloque del sitio — solo los parámetros abiertos por el constructor, sin «Clases adicionales».

## Configuración de página

Mientras no se seleccione ningún bloque, la panel de la derecha muestra las configuraciones de la propia página, si el host los ha transmitido a través de la propiedad `pageSettings` (atributo `page-settings`) o marcado en el lugar `page`:

```js
editor.pageSettings = {
  name: 'Inicio', address: '/', status: 'borrador · los cambios no se han publicado',
  template: {value: 'main', options: [{value: 'main', text: 'Principal: encabezado y pie de página'}, {value: 'none', text: 'Sin cabecera ni pie de página'}]},
  theme: {label: 'Normal', settings_url: '/admin/site'},
  publish: {note: 'Mientras la página no esté publicada, los visitantes ven la versión anterior.'},
  history: {count: 12},
};
editor.addEventListener('sf-editor-page-change', (event) => savePage(event.detail.key, event.detail.value));
editor.addEventListener('sf-editor-page-action', (event) => event.detail.action === 'publish' ? publish() : openHistory());
```

Todas las claves son opcionales. El panel muestra únicamente las opciones presentes. Una plantilla con `options` ofrece un desplegable. Sin esa lista, solo aparece su nombre. El tema muestra su nombre y un enlace a su configuración. Los cambios de nombre, URL o plantilla emiten `sf-editor-page-change` con `{key, value}` (`key` puede ser `name`, `address` o `template`). «Publicar» e «Historial» emiten `sf-editor-page-action` con `{action}` (`publish` o `history`). La aplicación guarda los cambios y vuelve a proporcionar `pageSettings`. Si faltan las opciones y la ranura `page` está vacía, el panel muestra una indicación breve.

```html
<sf-editor>
  <div slot="page">…tus ajustes de la página…</div>
</sf-editor>
```

## Permisos y tema

La aplicación proporciona los permisos. Con `layout: false`, el autor solo puede escribir en las áreas de texto (`layout.area`). El resto aparece atenuado, con un candado y una explicación. Usa `reasons` para sustituir los motivos por los textos de la aplicación.

El tema es de solo lectura. Sus valores predeterminados constituyen uno de los niveles de procedencia de las propiedades. Sus atributos se aplican a la página. El enlace `settings_url` lleva a la configuración del tema.

## Insertar, mover y crear columnas

Hay tres formas de abrir el catálogo: el botón «+» entre bloques, «/» en una línea vacía y la biblioteca de la izquierda mediante clic o arrastre. En los tres casos se muestran los mismos grupos con su icono y el número de bloques. Al abrir uno, «Volver» permite regresar a los grupos. También puedes usar `←` y `Backspace` si el buscador está vacío. Cada resultado indica su grupo. Al escribir «/» dentro del texto, se abre directamente «Texto». Los tipos con `catalogue.also_in`, como el botón, aparecen en su grupo y en los grupos indicados, pero solo una vez en las búsquedas. Se ocultan los grupos que no ofrecen bloques para esa posición.

Arrastra el bloque por su asa y usa la línea de inserción para colocarlo. Con el bloque seleccionado, también puedes usar Alt+↑/↓. Mientras escribes, utiliza Alt+Mayús+↑/↓. Al soltarlo en el borde lateral de otro bloque, el espacio se divide en columnas. «Dividir en columnas» también está disponible en el menú del asa y en el panel.

## Parámetros y datos

El panel derecho indica de dónde procede cada valor: tipo, tema, variante, bloque o pantalla. El selector de escritorio, tableta y teléfono determina tanto la vista previa como la pantalla para la que se guarda el valor. En «Datos» puedes conectar un bloque a una fuente de la aplicación mediante el puerto de fuentes. Elige la fuente, la correspondencia de campos, la cantidad de elementos, el texto para la lista vacía, el estado de la vista previa (datos, vacío, error o carga) y el vínculo con un bloque de la misma sección. La aplicación se encarga de obtener los datos.

## Creador de bloques

«Crear un bloque personalizado» y «Convertir en bloque del sitio» abren el constructor. Combina los mismos elementos, elige qué parámetros podrá editar el autor y guarda el bloque del sitio (`sf-editor-block-save`). Modificarlo genera una nueva versión. Se actualizan todas sus instancias en la página (`upgradeComposed`) y se conservan los textos y valores que haya escrito el autor.

## Resultado

«Resultado» muestra la página como JSON, como HTML con clases de utilidades y como Markdown en secciones de texto; el mismo resultado lo proporciona la acción `output`.

## Teclas

Las combinaciones utilizan la misma notación que el atributo `data-sf-shortcut` de [Teclas](/es/components/content/kbd/#atajo-dentro-del-texto): `mod` corresponde a `⌘` en Mac y a `Ctrl` en los demás sistemas. `alt` corresponde a `⌥` en Mac y a `Alt` en el resto. El editor reconoce ambas notaciones.

| Dónde se usa | Tecla | Función |
| :--- | :--- | :--- |
| Página | `enter` / `escape` | hacia abajo / hacia arriba por la profundidad |
| Página | `up`, `down` | bloque adyacente |
| Página | `alt+up`, `alt+down` | mover el bloque |
| Página | `backspace` o `delete`, `mod+d` | borrar, duplicar |
| Texto | `enter`, `backspace` al principio | dividir, unir |
| Texto | `/` | catálogo |
| Texto | `alt+shift+up`, `alt+shift+down` | Mover el bloque sin interrumpir el conjunto |
| en todas partes | `mod+z`, `mod+shift+z` | un conjunto para el texto y la estructura |

## Referencia de la API

Esta referencia se genera a partir del manifiesto del componente del paquete `editor` en la versión `editor-bf638d73f3ea`, que usa SIMAI Framework `ui-da57c86bfa12`. Se actualiza con cada versión. Para corregir una descripción, modifica el manifiesto.

Cada atributo tiene una propiedad equivalente en camelCase. Por ejemplo, `search-placeholder` corresponde a `searchPlaceholder`. La propiedad de `template` se llama `templateName`.

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-editor>` |
| Finalidad | Editor de bloques de páginas SIMAI. El diseño y el texto comparten un Composition Document. Pulsa el texto para escribir o el espacio contiguo para seleccionar su bloque. Escape sube un nivel e Intro baja. El botón «+» entre bloques, «/» en el texto y la biblioteca comparten un catálogo de texto y bloques con grupos, variantes ilustradas, búsqueda, favoritos y elementos recientes. Mueve los bloques por el asa o con Alt+flecha. Las líneas indican la posición de inserción. Soltar un bloque junto a otro crea columnas. El panel indica si un valor procede del tipo, tema, variante, bloque o pantalla y permite ajustarlo por pantalla. «Datos» conecta el bloque con una fuente de la aplicación. El constructor crea bloques reutilizables y actualiza sus instancias. La plantilla del sitio tiene un modo de edición explícito. La aplicación proporciona los permisos y el tema. El editor mantiene un único historial y exporta a JSON, HTML y Markdown. |
| Contrato | `smart.editor`, versión `1.6.3` |
| Distribución | conjunto `editor` (`SF_BOOT_CONFIG.packages.editor`) |
| [Ciclo de vida](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | experimental: la API puede cambiar entre versiones |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | `host-required` |

### Atributos

- `template` — `string`, por defecto `default`. Nombre del conjunto de marcado; `default` — incorporado.
- `root-class` — `string`, por defecto vacío. Clases CSS propias para el elemento dibujado.
- `root-style` — `string`, por defecto vacío. Estilos propios para el elemento dibujado, por ejemplo `max-width: 20rem`.
- `screen` es de tipo `string` y su valor predeterminado es `desktop`. Admite `desktop`, `tablet` y `phone`. Indica la pantalla en la que se muestra la página y para la que se editan los valores: desktop (lg), tablet (md) o phone (xs).
- `readonly` es de tipo `boolean` y su valor predeterminado es `false`. En el modo de lectura se conservan la selección, la estructura, el selector de pantalla y el resultado. Se deshabilitan la biblioteca, la inserción, el movimiento, la eliminación, los parámetros, las cargas y el guardado. El editor también activa este modo cuando el puerto del documento devuelve `rights.save: false` o el idioma queda fuera de `rights.languages`.
- `preferences-key` es de tipo `string` y empieza vacío. Indica dónde se guardan los bloques favoritos y recientes mediante SF.Preferences (sf-editor/&lt;key&gt;). Si se deja vacío, se conservan solo durante la sesión.
- `heading` — `string`, por defecto vacío. Nombre de la página editable en el principio de la barra superior (nombre de la página de la aplicación).
- `caption` — `string`, por defecto vacío. Cadena corta llamada: donde vive la página o su estado (palabras dla aplicación).
- `label` — `string`. Nombre accesible de la página.
- `document` es de tipo `object` y su valor predeterminado es `null`. La página es un Composition Document con el perfil ui-layout, de tipo layout.page o layout.regions. Una página con plantilla utiliza las regiones banner, main y contentinfo. Un documento nuevo inicia una nueva sesión de edición. El editor reconoce y conserva el documento que acaba de emitir mediante change.
- `types` — `array`, por defecto `[]`. Los tipos de bloque de la aplicación junto con los tipos del SIMAI Framework; sus renderizadores llegan a los renderers.
- `renderers` — `object`, por defecto `null`. Renderizadores de tipo de aplicación: la página se dibuja mediante ellos de la misma forma que lo hace el sitio web.
- `editor-manifests` es de tipo `array` de `object` y su valor predeterminado es `[]`. Describe los parámetros de los tipos personalizados o sustituye las descripciones integradas. El panel de parámetros se genera a partir de estas descripciones.
- `site-blocks` — `array`, por defecto `[]`. Bloques propios del sitio desde el constructor de bloques; en el catálogo se ofrece la última versión de cada uno.
- `words` — `object`, por defecto `null`. Palabras de los bloques de la aplicación por localidad.
- `rights` es de tipo `object` y su valor predeterminado es `null`. La aplicación define los permisos: layout false restringe la edición a las áreas de texto, template false bloquea la plantilla y builder false oculta el constructor. El editor no incluye un selector de roles.
- `theme` es de tipo `object` y su valor predeterminado es `null`. Los valores predeterminados del tema del sitio constituyen uno de los niveles de procedencia de las propiedades. Sus atributos se aplican a la página. El editor muestra el tema en modo de lectura y settings_url enlaza a su configuración.
- `media` es de tipo `object` y su valor predeterminado es `null`. Proporciona la carga de archivos de la aplicación junto al puerto del documento. El campo de imagen muestra un botón para enviar el archivo a `upload(file)` y guarda la referencia devuelta. El lienzo resuelve esa referencia mediante `url(ref)`. Si no se configura la carga, se oculta el botón y la referencia se conserva como una cadena opaca.
- `page-settings` es de tipo `object` y su valor predeterminado es `null`. Opciones de la página que aparecen cuando no hay ningún bloque seleccionado: nombre y dirección editables, plantilla del sitio (con selector si se proporciona `options`), tema con enlace a su configuración, publicación e historial. Los cambios de valor y las acciones emiten `page-change` y `page-action`. La aplicación guarda el resultado y vuelve a proporcionar las opciones. Si faltan y la ranura `page` está vacía, se muestra una indicación breve.

### Métodos

- `select(args?: object)` — devuelve `object`. Selecciona el bloque de la misma manera que un clic; sin id la selección se quita.
- `edit(args: object)` — devuelve `object`. Coloca el cursor al final del bloque de texto.
- `insert(args: object)` — devuelve `object`. Añade un bloque de tipo (y variante) después del bloque o allí donde primero se encaje; valor — id del nuevo bloque.
- `undo()` — devuelve `object`. Paso atrás (mod+Z: ⌘Z en dispositivos Apple, Ctrl+Z en otros): conjunto de texto y estructura — una historia.
- `redo()` — devuelve `object`. Paso adelante (shift+mod+Z: ⇧⌘Z en dispositivos Apple, Ctrl+Shift+Z en los demás).
- `setParameter(args: object)` — devuelve `object`. Establece un parámetro del bloque, para la pantalla — si el valor varía según la pantalla.
- `editTemplate(args?: object)` — devuelve `object`. Inicia (o, en caso de false, finaliza) la edición del diseño del sitio: la cabecera y el pie de página de todas las páginas.
- `buildBlock(args?: object)` devuelve `object`. Abre el constructor para crear un bloque del sitio desde cero o a partir del seleccionado, o para modificar todas las instancias de un bloque existente.
- `output(args: object)` — devuelve `object`. Página en formato JSON, HTML con clases Framework o Markdown con el texto de ella; valor — texto.

### Eventos

Todos los eventos llegan al elemento mismo y luego se propagan. El verbo en el nombre del evento lo explica el diccionario general: [Nombres y palabras comunes](/es/guide/smart-components/names/). Los eventos básicos del componente se enumeran en el capítulo [Modelo de componente → Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

- `change` — `detail`: `{ document: object, reason: string, scope: "page" | "template" }`. La página ha cambiado: {document, reason, scope}. La aplicación guarda el documento. El valor template de scope indica que el cambio afecta a la cabecera o al pie de todas las páginas.
- `sf-editor-select` — `detail`: `{ ids: array }`. Bloque seleccionado: {ids}; vacío si no se ha seleccionado ninguno.
- `sf-editor-block-save` — `detail`: `{ manifest: object, words: object, changes: array }`. Bloque de sitio guardado: {manifest, words, changes}. Guarde el manifiesto en site-blocks.
- `sf-editor-page-change` — `detail`: `{ key: "name" | "address" | "template", value: string }`. Cambió la configuración de la página: `{key: name | address | template, value}`. Guarde la configuración y asigne nuevamente `page-settings`.
- `sf-editor-page-action` — `detail`: `{ action: "publish" | "history" }`. Indica que se ha pulsado el botón de publicación o de historial. La aplicación ejecuta la acción indicada por `action`.

### Accesibilidad

- Rol: grupo (`group`).
- Nombre accesible: interno.
- Teclas: `Tab`, `Enter`, `Escape`, `ArrowUp`, `ArrowDown`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Meta+Z`.
- Foco: Tab entra en la página en una sola parada y recorre los paneles. Intro baja un nivel y Escape sube. Las flechas recorren los bloques contiguos. Los cambios se anuncian en la línea de estado.

### Marcado mínimo

```html
<sf-editor id="page"></sf-editor> <script>page.document = doc; page.addEventListener('change', (e) => save(e.detail.document));</script>
```

### Código fuente

- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor`
- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor/rule.js#name=cl-editor`

## Véase también

- [Editor de contenido](/es/pro/editor/editor-content/) — editor anterior y pasaje a `<sf-editor>`.
- [Mis bloques](/es/sets/editor/blocks/) — cómo crear un bloque propio para el catálogo del editor.
- [Editor de marcado](/es/guide/layouts/editor/overview/) — partes de las que está compuesto el editor.
