---
title: "Galería"
description: "Muestra imágenes en una cuadrícula o con miniaturas y abre la imagen seleccionada a pantalla completa."
---

# Galería

:badge[sf-gallery]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

La galería muestra imágenes en la página. Selecciona una para abrirla a pantalla completa. Para una secuencia de contenido desplazable, usa el [carrusel de contenido](/es/smart/content/slider/). Para un formulario u otro contenido personalizado, usa una [ventana modal](/es/smart/overlays/modal/).

## Ejemplo

:::example {id="components/gallery/overview" label="Galería del proyecto" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_console=true log_open=false}
:::

## Marcado

Cada elemento descendiente significativo con `slot="slide"` — un material; `heading` indica una galería:

```html
<sf-gallery heading="Proyecto">
  <img slot="slide" src="/photos/1.jpg" alt="Fachada">
  <img slot="slide" src="/photos/2.jpg" alt="Hall">
</sf-gallery>
```

Los espacios y comentarios entre elementos no cuentan como elementos de la galería. Para una tarjeta compuesta por imagen, etiqueta y enlace, agrúpalos en un único elemento raíz, por ejemplo `figure`. La galería no combina elementos hermanos en una tarjeta.

La etiqueta y el texto alternativo pertenecen al contenido. El componente no los crea a partir del nombre del archivo: cada imagen debe tener su propio `alt`.

## Variantes

### Sin ventana modal

`lightbox`, `inline` · [Referencia](#atributos)

`lightbox="false"` mantiene la galería en la página. Es útil cuando no hace falta ampliar las imágenes o el contenido ya ocupa una zona amplia. Si está habilitada la vista ampliada, `inline="false"` oculta la galería de la página y permite abrirla mediante un script en una ventana modal.

:::example {id="components/gallery/inline" label="Sin vista en pantalla completa"}
:::

## Comportamiento

### Datos desde un origen

`data-sf-source` • `data-sf-fields`

Con el atributo `data-sf-source`, la galería lee por sí misma las fotos de un origen en el servidor: la imagen es el campo del rol `image` (sin roles, el primer campo de tipo `file`). Mientras llega la primera porción, se ve una fila con spinner «Cargando fotos». Si la lectura falla, se muestra «No se pudieron cargar las fotos» con «Reintentar», «Acceso denegado» o el mensaje del servidor. Con `inline="false"`, la galería no dibuja nada en la página, así que no se ven ni la carga ni el error. Sin origen, lo mismo se activa con el ajuste `loading` y el método `loadFailed()`. Más información en [Datos de la página](/es/guide/smart-components/data/#datos-de-la-página-data-sf-source).

```html
<sf-gallery data-sf-source="product-photos" data-sf-endpoint="/data"></sf-gallery>
```

### Galería de referencia

No es necesario reescribir la cuadrícula de miniaturas en `<sf-gallery>`. Marque las referencias con el mismo `data-sf-gallery`: al hacer clic en cualquiera de ellas, se abre una galería modal con todas las referencias del grupo, comenzando desde la seleccionada. La fuente proviene de `data-sf-src`, `href` o de la imagen anclada, la etiqueta — de `data-caption`, `title` o `alt` de la imagen.

:::example {id="components/gallery/delegated" label="Red de enlaces"}
:::

En el enlace, establece el título del visor con `data-sf-gallery-title`. `data-sf-gallery-loop` controla si se puede pasar de la última imagen a la primera y viceversa.

### Control deslizante y ventana modal

`layout` define cómo se muestran las imágenes en la página: `grid`, `thumbnails` o `masonry`. `heading` asigna un título al visor y `loop` controla el paso entre la última imagen y la primera.

### Estado actual y eventos

Las posiciones se numeran desde 1. `current` fija el elemento inicial, y `goTo(n)`, `next()` y `prev()` permiten cambiarlo. `open(n)` abre el visor en el elemento indicado, `close()` lo cierra y `toggle()` alterna su estado. Al pulsar un elemento de la galería en la página, el visor se abre en ese elemento.

El cambio de material dispara `change`, el abrir y cerrar de la ventana — `sf-gallery-opened` y `sf-gallery-closed`. Los tres se activan; en `event.detail` llegan `current` y `total`, y en `change` también llegan `previous` y `from`; de dónde proviene el cambio: `inline`, `lightbox` o `api`.

:::example {id="components/gallery/counter" label="Contador de materiales" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_open=false}
:::

Consulta `gallery.current` para conocer la posición, que empieza en 1. El evento `change` incluye la posición y el total en `event.detail.current` y `event.detail.total`. Los métodos antiguos `getInlineSlider()`, `getLightboxSlider()` y `getModal()` devuelven `null`.

### Vista sin galería

El visor a pantalla completa forma parte de la galería. Su API `SF.Gallery` también está disponible en páginas sin un elemento `<sf-gallery>` y permite abrir una colección de imágenes, vídeos y archivos PDF. El objeto está disponible cuando se carga la galería:

```js
await SF.Loader.ensure(['sf-gallery']);
const viewer = SF.Gallery.view([
  {src: '/upload/plan.jpg', alt: 'Plan de piso', caption: 'Nivel 2'},
  {src: '/upload/tour.mp4', name: 'tour.mp4'},
  {src: '/upload/contract.pdf', name: 'Convenio.pdf', download: true, open: true},
], {start: 1, opener: document.activeElement});
viewer.next();
```

En el ejemplo, al hacer clic en los enlaces a archivos se abre la vista con el material correspondiente, y el foco después de cerrar vuelve al enlace.

:::example {id="components/gallery/viewer" label="Visualización de la lista de archivos" preview=sandbox}
:::

`SF.Gallery.view(items, options)` abre la vista (o muestra nuevos materiales en modo abierto) y vuelve `{close(), goTo(n), next(), prev(), current, total, open}`; `SF.Gallery.close()` la cierra, mientras que `SF.Gallery.current` y `SF.Gallery.open` leen la vista abierta. El contenido es `{src, type, alt, caption, name, meta, download, open}` o simplemente la dirección; `type` es `image`, `video` o `pdf`, en su ausencia, el tipo se obtiene del enlace. El video se reproduce mediante el reproductor del navegador, el PDF muestra el visor del navegador. Parámetros: `start` — número del material desde la unidad, `opener` — dónde devolver el foco, `label` — nombre de la vista, `counter` — `slash` («3 / 12») o `words` («3 de 12»), `loop`, `zoom`, `onChange`, `onClose`. La misma vista abre [la vista de archivos](/es/smart/content/file-preview/).

## Accesibilidad

- Pregunte `heading`: se convierte en el titular de la ventana de moda y llama al diálogo. Por omisión, el título es " Galería."
- Los elementos de la galería que abren el visor tienen función de botón y se incluyen en el recorrido con `Tab`. `Enter` y la barra espaciadora abren el visor en ese elemento. El contenido aporta su nombre accesible: da a cada imagen un `alt` descriptivo y a cada tarjeta una etiqueta.
- El foco permanece dentro de la ventana modal. `Escape` la cierra y los botones de flecha, cada uno con un nombre accesible, permiten navegar.
- Para la galería de enlaces, marca solo los enlaces, no las imágenes: el enlace es accesible mediante teclado, la imagen — no.
- Durante la configuración sistemática de la reducción del movimiento, los paneles se cambian sin animación.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `layout` | cadena | `grid` | `grid`, `thumbnails`, `masonry` | Disposición de las imágenes (C150 (1), (11)). `grid`, por defecto: cuadrícula de mosaicos. `thumbnails`: imagen principal completa dentro de un marco, con miniaturas y un indicador como «3 / 12» debajo, por ejemplo en una ficha de producto. `masonry`: al menos dos columnas con el espaciado de la cuadrícula. Conserva las proporciones de cada imagen sin recortarla (`ratio` no se aplica). Cada mosaico se coloca en la columna más corta, en el orden de origen, por lo que la lectura y la navegación con Tab avanzan de izquierda a derecha y hacia abajo. El navegador utiliza `display: grid-lanes` si lo admite. En caso contrario, la galería calcula la posición a partir de la anchura y altura de cada imagen: facilita esas dimensiones para evitar un recuadro cuadrado antes de la carga. Para una fila desplazable, utiliza sf-slider (C143). |
| `loading` | sí/no | no | — | Primera lectura en camino: en lugar de una galería vacía, sf-empty-state processing inline, spinner y «Cargando fotos» (`loading-text`), con `aria-busy`. Lo terminan las imágenes en el slot `slide` y `load-failed`; el origen sf.data (`data-sf-source`) lo activa por sí mismo. Con `inline false`, la galería no dibuja nada en la página, así que no se ven ni la carga ni el error. |
| `tile-size` | cadena | `m` | `s`, `m`, `l` | Piedra más pequeña de la cuadrícula (C150 (2)): `s` 6rem (96), `m` 10rem (160, por defecto), `l` 15rem (240). El número de columnas es el número que cabe en este mínimo, pero no menos de tres (`s`), dos (`m`) o una (`l`; dos en forma de `masonry`), por lo que en el teléfono queda la cuadrícula. El espacio entre elementos es el espacio de grupo, `--sf-space-1/3` (8; 4 en densidad compacta, C150 (3)). |
| `ratio` | cadena | `1/1` | `1/1`, `4/3`, `16/9`, `auto` | Una forma para todas las fichas (C150 (4)): `1/1` (por defecto), `4/3` o `16/9`; la imagen cubre la ficha alrededor de su punto de enfoque — `object-position` de la imagen, que el campo de imagen escribe desde el enfoque `{x, y}` (C94 (3)); `auto` mantiene la forma propia de cada imagen sin recorte. A partir de `layout` `thumbnails` se establece la relación — en la cuadrícula principal (sin ella 4/3), la imagen se muestra enteramente. |
| `caption` | cadena | `viewer` | `viewer`, `under` | Dónde se muestra el pie de imagen (C150 (5)). `viewer`, por defecto: solo bajo la imagen en el visor. `under`: también bajo cada mosaico, en texto secundario pequeño que admite varias líneas, adecuado para noticias y portafolios. Obtiene el pie de `figcaption` en `figure` o, en su defecto, de `data-caption` o `title` en el elemento hijo. |
| `selection` | cadena | `none` | `none`, `many` | Selección de imágenes en una biblioteca multimedia (C150 (9)). `many` muestra una casilla en la esquina inicial de cada mosaico, sobre una superficie flotante. Aparece al pasar el puntero o recibir el foco. En cuanto se selecciona una imagen, todas las casillas quedan visibles. Al pulsar un mosaico se selecciona, y Mayús permite seleccionar un intervalo. Encima de la cuadrícula aparece «N seleccionadas», junto a las acciones de la página (slot `actions`) y el botón para borrar la selección. En móvil se selecciona con una pulsación prolongada. Escape borra la selección. `selected` contiene la selección y `select` comunica los cambios. |
| `heading` | cadena | — | — | Nombre de la colección. Proporciona el nombre accesible de la cuadrícula, las miniaturas y el visor. Si se omite, se utiliza el nombre predeterminado del idioma («Gallery» en inglés). |
| `inline` | sí/no | sí | — | Muestra las imágenes en la página (`true`, por defecto). Con `false`, las imágenes solo se muestran en el visor que abre `open()`. |
| `lightbox` | sí/no | sí | — | Al pulsar una imagen, se abre el visor a pantalla completa (`true`, por defecto; C150 (7)). Con `false`, los mosaicos solo muestran las imágenes. |
| `loop` | sí/no | ninguno | — | En el modo de vista y durante `next()` / `prev()`, después de la última imagen viene la primera. |
| `open` | sí/no | ninguno | — | Vista abierta: la instalación abre un modo de visualización en pantalla completa en la imagen actual, mientras que la eliminación la cierra. |
| `current` | entero | `1` | desde 1 | Número de la imagen desde la unidad que muestra el aspecto `thumbnails` y en la que se abre el visor; la galería la vuelve a guardar cuando la persona navega, en el rango de 1 hasta el número total de imágenes. |
| `selected` | lista | `[]` | — | En `selection` `many` — los números de las imágenes seleccionadas a partir de la unidad en orden. La página puede almacenarlo (una lista o números separados por comas o espacios en el atributo) para seleccionar. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `open(args?: object\|number)` | objeto | Si se proporciona un número de imagen (a partir de uno), va a esa imagen, establece `open` y abre allí el visor a pantalla completa. Devuelve el resultado. |
| `close()` | objeto | Cierra el visor y quita `open`. El foco vuelve al mosaico de la última imagen mostrada. Devuelve el resultado. |
| `toggle(args?: object\|number)` | objeto | `close()` si el visor está abierto y `open(index)` en caso contrario. Devuelve el resultado. |
| `goTo(args: object\|number)` | objeto | Va a la imagen indicada, con numeración desde uno y limitada al número de imágenes. Actualiza `current`, sincroniza el visor abierto y emite `change` si cambia la posición. Devuelve el resultado. |
| `next()` | objeto | `goTo(current + 1)`. Se detiene en la última imagen si no se ha definido `loop`. Devuelve el resultado. |
| `prev()` | objeto | `goTo(current - 1)`; se detiene en la primera imagen si no hay `loop`. Responde con el resultado. |
| `clearSelection()` | objeto | Anula la selección (`selection` `many`) y envía `select`. Responde con el resultado. |
| `loadFailed(args: object)` | objeto | La primera lectura falló y no hay nada que mostrar: en lugar de una galería vacía, un error como en sf-list (sf-empty-state). `error`: origen no disponible, «No se pudieron cargar las fotos» y «Reintentar», que envía `retry`; `no-access`: sin acceso; `refused`: mensaje del anfitrión (`text`), sin nada que pulsar. Las imágenes en el slot `slide` lo quitan. El origen sf.data (`data-sf-source`) lo llama por sí mismo. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `{ previous: number, current: number, total: number, from: "api" \| "inline" \| "lightbox" }` | — |
| `sf-gallery-opened` | `{ current: number, total: number }` | — |
| `sf-gallery-closed` | `{ current: number, total: number }` | — |
| `sf-gallery-select` | `{ selected: array, count: number, total: number }` | — |
| `sf-gallery-retry` | objeto vacío | «Reintentar» en el error (`load-failed error`; vocabulario §5, `retry`): el componente muestra el indicador de carga y el anfitrión repite la misma petición (el origen sf.data lo hace por sí mismo). Cancelar el evento deja el error. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-gallery>`, contrato `smart.gallery` versión `1.6.0` |
| Distribución | Lanzamiento de Framework `ui-87018fb0417e` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras se carga el código, en el lugar del componente se muestra una plantilla «bloque» (el servidor escribe `data-sf-skeleton="block"`). Más detalles — [Caja antes del código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como una lista; se recomienda una etiqueta o `aria-label`; mediante teclado: `Tab`, `Enter`, `Barra espaciadora`, `←`, `→`, `Home`, `End`, `Esc`. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/gallery` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-gallery` |

## Véase también

- [Control desplazable de contenido](/es/smart/content/slider/) — banda de materiales sin ventana modal.
- [Ventana modal](/es/smart/overlays/modal/) — ventana para contenido personalizado.
