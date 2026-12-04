---
title: "Índice"
description: "Enlaza a las secciones de una página y resalta la activa al desplazarse. Puede aparecer como columna, fila plegada, marcas o pestañas de anclaje."
---

# Índice

:badge[sf-contents]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

El índice enlaza con las secciones de una página y señala la sección actual a medida que el lector se desplaza. Sus cuatro disposiciones sirven para documentación, páginas de ayuda, artículos largos y formularios de configuración. Para páginas contiguas, usa [Navegación entre páginas](/es/smart/navigation/pager/). Para secciones del sitio, usa [Menú](/es/smart/navigation/menu/).

## Ejemplo

:::example {id="smart-components/contents/overview" label="Columna" preview=sandbox}
:::

## Marcado

Añade un único elemento.

```html
<sf-contents target="#article"></sf-contents>
```

De forma predeterminada, el componente recopila los encabezados `h2` y `h3` de `<main>`. Si la página no tiene un elemento principal, los busca en `<body>`. Para indicar otro contenedor, asigna un selector CSS a `target`. Coloca el índice junto al artículo en una celda de la cuadrícula. Consulta [Dar altura suficiente a una columna fija](#dar-altura-suficiente-a-una-columna-fija) para ver cómo distribuirlos.

- `levels` elige un nivel de encabezado (`2`) o un rango (`2-3` por defecto). Niveles más profundos están indentados.
- Un encabezado sin un `id` obtiene uno derivado de su texto. Encabezados dentro de `[hidden]` o `[data-sf-contents-skip]` se omiten.
- `label` establece el encabezado de la lista y el nombre de navegación. Por defecto, es “En esta página” en el idioma de la página.

Suministra una lista preparada a través de la propiedad `items` o enlaces dentro del elemento. Consulta [Origen de las secciones](#origen-de-las-secciones).

## Variantes

Usa `layout` para seleccionar la presentación. La lista y su comportamiento son compartidos entre los diseños.

| `layout` | Apariencia | Dónde usarlo |
|:---|:---|:---|
| `column` | Encabezado y lista que permanecen a la vista al desplazarse. Una barra junto a la lista indica la sección actual. | Documentación o ayuda en pantallas anchas |
| `sheet` | Botón que muestra la sección actual y el progreso de lectura. Al pulsarlo, se abre la lista. | Teléfonos o columnas estrechas |
| `rail` | Una marca en el borde por sección. La de la sección actual es más larga. Las etiquetas aparecen al pasar el puntero o al recibir el foco. | Artículos y páginas de presentación donde la navegación debe ocupar poco espacio |
| `bar` | Fila de enlaces a las secciones que permanece visible al desplazarse y subraya la sección actual | Formularios largos y páginas de configuración |
| `auto` | `column` a partir del punto de ruptura `collapse` y `sheet` por debajo | Documentación a cualquier ancho |

Consulta el [ejemplo](#ejemplo) al principio de la página para ver la disposición en columna.

### Fila plegable

`layout` • `auto` predeterminado • [referencia de atributos](#atributos)

Con `layout="sheet"`, un único botón muestra la sección actual con una línea debajo que indica el progreso de lectura. Activa el botón para abrir la lista. La lista se cierra cuando eliges una sección, pulsas `Escape` o haces clic fuera.

:::example {id="smart-components/contents/sheet" label="Botón"}
:::

### Marcas en el borde

`layout` • `auto` predeterminado • [referencia de atributos](#atributos)

Con `layout="rail"`, cada sección tiene una marca corta, salvo la actual, cuya marca es más larga. Los nombres aparecen al pasar el puntero o recibir el foco. Los lectores de pantalla siempre pueden anunciarlos como nombres de enlace.

:::example {id="smart-components/contents/rail" label="Marcas en el borde"}
:::

### Barra de anclas

`layout` • `auto` predeterminado • [referencia de atributos](#atributos)

Usa `layout="bar"` para una fila de enlaces arriba de las secciones. La sección actual está subrayada. La fila se mantiene en la parte superior mientras se desplaza, lo cual es adecuado para un formulario largo con todas las secciones en una sola página.

:::example {id="smart-components/contents/bar" label="Barra de anclas"}
:::

Las secciones que no encajan se mueven, en orden y sin dividirse, a un menú de "Más (n)" al final. Como en [Pestañas](/es/smart/navigation/tabs/), la sección actual permanece visible. Configura `overflow="scroll"` para que se desplace horizontalmente en lugar de eso.

:::example {id="smart-components/contents/bar-narrow" label="Fila estrecha con el botón Más"}
:::

### Diseño adaptable

`layout`, `collapse` • [referencia de atributos](#atributos)

El valor predeterminado `layout="auto"` utiliza una columna a partir del punto de ruptura `collapse` y una fila colapsable debajo. Elige un paso de rediseño SIMAI Framework: `sm` (32rem), `md` (44rem), `lg` (60rem, por defecto) o `xl` (72rem). Una regla de CSS del componente `@media` aplica el diseño correcto en la primera pintada sin JavaScript. El ejemplo utiliza `collapse="sm"`. Acorta la vista de la pantalla para cambiar de una columna a un botón.

:::example {id="smart-components/contents/auto" label="Columna" preview=sandbox}
:::

### Tamaño

`size` • `1/2` predeterminado • [referencia de atributos](#atributos)

El `size` se aplica al texto y al botón de fila colapsable. Usa `1/2` (predeterminado) o `1`.

:::example {id="smart-components/contents/sizes" label="Dos tamaños"}
:::

### Línea

`line` • `own` predeterminado • [referencia de atributos](#atributos)

Los elementos de la columna se sitúan en una línea delgada, con un segmento que marca la sección actual. Con `own`, el componente dibuja su propia línea. Con `edge`, colócalo justo junto al divisor de la columna para que el marcador se superponga. Con `none`, solo el color marca la sección actual.

:::example {id="smart-components/contents/line" label="Línea del componente, separador de la columna o sin línea"}
:::

### Elementos anidados

`expand` • `all` predeterminado • [referencia de atributos](#atributos)

Usa `expand="all"` para mostrar todos los niveles. Usa `expand="current"` para expandir solo el rama que estás leyendo y se contrae otros sectores hasta sus entradas de nivel superior. Así se mantiene el detalle de los outlines largos al alcance. La barra y el eje siempre muestran todas las entradas.

:::example {id="smart-components/contents/expand" label="Todos los niveles o la rama actual"}
:::

## Comportamiento

### Dar altura suficiente a una columna fija

Un elemento con posición sticky permanece visible solo dentro de su contenedor. Para mantener a la vista la columna, las marcas laterales o la barra de enlaces, el contenedor debe alcanzar la altura del contenido contiguo. Una celda de cuadrícula lo hace de forma predeterminada. Con `align-items: start` o `align-self: start`, la celda se contrae hasta la altura de la lista y esta desaparece al desplazarse por la página.

```html
<style>
  .page { display: grid; grid-template-columns: minmax(0, 1fr) 14rem; gap: 1.5rem; }
  /* sin align-items: start, el elemento aside se estira hasta alcanzar la altura del artículo */
</style>
<div class="page">
  <article id="article">…</article>
  <aside><sf-contents target="#article"></sf-contents></aside>
</div>
```

En una fila `flex`, mantén `align-self: stretch` en el `aside`. La columna pegada se detiene `--sf-contents-inset-block-start` debajo del borde superior de la vista (por defecto `--sf-space-1`). Con un encabezado pegado, configúralo al alto del encabezado. Desactiva el pegado con `sticky="false"`.

### Origen de las secciones

Se utiliza la primera fuente disponible.

1. Usa `items` con `[{id, text, level?}]` si el servidor ya conoce las secciones, como lo hace Docara. Envía la lista como una propiedad o como un JSON isla dentro del elemento. El atributo no almacena listas. El encabezado `level` se establece por defecto en `2`.
2. Escribe los enlaces dentro del elemento como `<a href="#id">text</a>`. Usa `data-level="3"` o `aria-level` para un nivel más profundo. El componente los lee una vez para construir la lista.
3. De lo contrario, recoge títulos de `target` dentro de `levels`.

```html
<sf-contents layout="auto">
  <script type="application/json" data-sf-settings>{"items": [
    {"id": "intro", "text": "Introducción", "level": 2},
    {"id": "cdn", "text": "Uso de una CDN", "level": 3}
  ]}</script>
</sf-contents>
```

La lista renderizada utiliza enlaces ordinarios (`<a href="#intro">`), por lo que el navegador puede navegar a una sección sin JavaScript. El servidor renderiza el elemento inicial a partir de su instantánea (`static/default/*.html`), incluyendo la etiqueta, el islote y la lista marcada con `data-sf-static`.

### Sección actual

La sección actual es la última cuyo borde superior ha alcanzado o superado el borde superior de la región de desplazamiento. Al final del desplazamiento, es la última sección visible. La región define que borde superior con `scroll-padding-top`. Una página con encabezado fijo establece `html { scroll-padding-top: … }` para alinear tanto la navegación como el marcador activo. Para los títulos dentro de un bloque desplazable, el componente sigue al ancestro más cercano que está desplazándose, como en estos ejemplos.

- El enlace actual tiene `aria-current="location"`.
- La propiedad `current` contiene su `id`.
- Scrollar o seleccionar otra sección emite `sf-contents-change` con `detail: {id, previous}`. Identificar la sección inicial no emite ningún evento.

```js
const contents = document.querySelector('sf-contents');
contents.addEventListener('sf-contents-change', ({detail}) => {
  analytics.track('section', detail.id);
});
```

El ejemplo desplaza secciones dentro de su propio contenedor y utiliza `sf-contents-change` para listar las secciones visitadas debajo, como podría hacerlo un oyente de análisis.

:::example {id="smart-components/contents/change" label="Cambios de sección" preview=sandbox log="sf-contents-change" log_open=false}
:::

### Enlaces de sección y URL

Selecciona un enlace y se desplaza suavemente hasta la sección, enfocándola, a menos que la reducción del movimiento desactive la animación. Una sección sin `tabindex` recibe `tabindex="-1"`. Con `hash` habilitado (por defecto), seleccionar o desplazarte a una sección escribe su `#id` en la URL con `history.replaceState`, sin añadir entradas de historial. Usa `hash="false"` para preservar la URL, como en esta página. Los clics modificados mantienen el comportamiento normal del navegador.

### Acciones

- `refresh()` recoge los títulos nuevamente después de que cambie el contenido de la página.
- `toggle()` abre o cierra la lista del elemento colapsable. Devuelve un rechazo en otros diseños.

### Apariencia

| Variable | Controles | Valor predeterminado |
|:---|:---|:---|
| `--sf-contents-color` | Color de enlace | `--sf-on-surface-variant` |
| `--sf-contents-current-color` | Enlazado actual, su barra, casilla de verificación, o subrayado, y la línea de avance de lectura | `--sf-primary` |
| `--sf-contents-line-color` | Línea de la columna, borde de la barra de enlaces y fondo del indicador de progreso | `--sf-outline-variant` |
| `--sf-contents-background-color` | Fondo de la lista de la barra de anclaje y la lista de hojas abiertas | `--sf-surface-page` / `--sf-surface-popup` |
| `--sf-contents-indent` | Sangría de los niveles anidados | `--sf-space-1/2` |
| `--sf-contents-gap` | Espacio entre enlaces | `0` (columna), `--sf-space-1/2` (carril), `--sf-space-1/4` (anclas) |
| `--sf-contents-inset-block-start` | Desplazamiento superior para la columna pegajosa, el carril y la barra de anclaje | `--sf-space-1` |
| `--sf-contents-z-index` | Orden de apilamiento de la barra de anclaje y lista de hojas abiertas | `--sf-z-index-5` |

## Accesibilidad

- El elemento renderiza un marcador `<nav>` nombrado por `label`. Evita envolverlo en un segundo `<nav>`.
- `Tab` llega a cada enlace. La sección actual tiene `aria-current="location"`.
- En la fila plegable, el nombre del botón combina el título y la sección («título: sección»). Su estado se indica con `aria-expanded`. Pulsa `Enter` o `Space` para abrir la lista. `Escape` la cierra y devuelve el foco al botón. También se cierra al elegir una sección o hacer clic fuera.
- Las etiquetas de vía permanecen visualmente ocultas hasta que se pasa el ratón o se coloca el foco, pero mantienen los nombres de los enlaces.
- La línea de progreso de lectura es decorativa y oculta para tecnologías de apoyo.
- Después de la navegación, el foco se mueve al sector para que `Tab` continúe con su contenido.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `layout` | string | `auto` | `auto`, `column`, `sheet`, `rail`, `bar` | Elige entre una lista lateral que indica la sección actual, un botón desplegable con el progreso de lectura, marcas en el borde con etiquetas que aparecen al pasar el puntero, al recibir el foco o al tocar, y una barra fija de enlaces que gestiona el desbordamiento. En modo auto, una consulta de medios CSS muestra una columna a partir de `collapse` y un panel por debajo, desde la primera visualización. Por debajo de `md` (44rem), el botón abre un panel desde abajo. Para colocar un índice sobre un artículo en un teléfono, usa una columna con `sticky="false"`. El alias anterior `compact` de `sheet` se admite hasta el 1 de enero de 2027. |
| `collapse` | string | `lg` | `sm`, `md`, `lg`, `xl` | Con diseño automático: el punto de ruptura del Framework (sm 32rem, md 44rem, lg 60rem, xl 72rem) por debajo del cual la columna se convierte en una hoja |
| `target` | string | vacío | — | Un selector CSS del contenido cuyos títulos hacen el contenido, cuando no se dan elementos; vacío: el principal de la página, de lo contrario su cuerpo. Los títulos encontrados reciben un id cuando no los tienen. |
| `levels` | string | `2-3` | — | Los niveles de encabezado recopilados del objetivo: un nivel (2) o un rango (2-3). Un nivel más profundo está indentado |
| `size` | string | `1/2` | `1/2`, `1` | El peldaño de la escalera del texto y de los controles de la vista de la hoja |
| `sticky` | boolean | true | — | En todas las disposiciones, la navegación permanece visible al desplazarse por la página: usa posición sticky debajo de --sf-contents-inset-block-start. Esto se aplica a la columna, las marcas laterales, la barra y el botón del panel. El botón usa el color de fondo de la página para que el contenido no se transparente. |
| `line` | string | `own` | `own`, `edge`, `none` | Define cómo se dibuja la línea de referencia de la columna o la barra. Con own (predeterminado), el elemento dibuja una línea de 1 px. Con edge, usa el separador del contenedor: la marca de la sección actual mide 2 px y se superpone al separador en el borde inicial de la columna o el borde inferior de la barra. Coloca el elemento junto al separador, por ejemplo como primer hijo de una columna con borde o sombra interior. Con none se ocultan tanto la línea como la marca y la sección actual se distingue por el color y el grosor de la letra. --sf-contents-inset-inline controla la distancia entre el texto y la línea. |
| `expand` | string | `all` | `all`, `current` | Controla los niveles visibles en la columna y en la lista del panel. Con all (predeterminado) aparecen todos. Con current se despliega solo la rama actual, desde la sección principal hasta sus subsecciones. Las demás ramas se muestran plegadas, lo que facilita leer páginas largas. Las marcas laterales y la barra siempre muestran todos los elementos. |
| `overflow` | string | `more` | `more`, `scroll` | En la barra, `more` mueve las secciones completas que no caben a un menú «Más (n)» al final. Conserva el orden y mantiene visible la sección actual, como en `sf-tabs`. Usa `scroll` para permitir el desplazamiento horizontal sin barra de desplazamiento, el comportamiento anterior a 1.5.0 (entrada `behaviour-contents-bar-overflow-more` del historial). |
| `hash` | string | `choose` | `choose`, `scroll`, `false` | Define cuándo se refleja la sección actual en la URL. Usa history.replaceState, sin añadir entradas al historial. Con choose (predeterminado), se escribe #id al elegir una sección. Con scroll, también se escribe al llegar a ella mediante desplazamiento. Con false, la URL se conserva. Antes de 1.5.0 el atributo era booleano y activarlo equivalía a scroll. Ahora tanto true como un atributo vacío equivalen a choose (entrada behaviour-contents-hash-choose del historial). |
| `label` | string | — | — | Encabezado de lista y nombre de navegación. Por defecto, se usa el texto localizado “En esta página.” |
| `heading-level` | integer | `2` | 2 a 6 | Nivel de resumen del encabezado de la lista (`role="heading"` y `aria-level`). La columna lo muestra y asigna el nombre de navegación en cada diseño. |
| `items` | array | `[]` | Por ejemplo, `[{"id":"intro","text":"Introduction","level":2},{"id":"cdn","text":"Via CDN","level":3,"count":2,"status":"error"}]` | Si el servidor conoce las secciones, pásalas como `[{id, text, level?, count?, status?}]`. El componente usa los identificadores indicados y no necesita recopilar encabezados. El nivel predeterminado es 2. Si el recuento es positivo y el estado es error, warning o success, se añade un `sf-badge` con `line="text"` al elemento y a su nombre, por ejemplo «Contactos: 2 errores». Al elegir una sección con errores, el foco pasa al primer campo no válido. Los enlaces en línea usan `data-count` y `data-status`. |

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
| `refresh()` | object | Reúne los encabezados del objetivo nuevamente (refrescado de vocabulario): para una página cuyo contenido cambió después de que se mostraran los contenidos. |
| `toggle()` | object | Abre la lista de la vista de la hoja cuando está cerrada y la cierra cuando está abierta; rechazada (razón no compacta, su nombre se mantiene) mientras que el diseño no es la hoja |

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres siguen el [vocabulario compartido](/es/guide/smart-components/names/). Para los eventos del elemento base, consulta [Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

| Event | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-contents-change` | `{ id: any, previous: any }` | El apartado actual cambió, al desplazarte o al seleccionar un apartado: un hecho, enviado como sf-contents-change, no cuando el elemento lo detecta por primera vez. |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-contents>`, contrato `smart.contents` versión `1.9.0` |
| Distribución | Versión del framework `ui-da57c86bfa12` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | El servidor reserva espacio mediante un bloque provisional (`data-sf-skeleton="block"`). Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Lugar de navegación destacado. `Tab` mueve entre enlaces. `Enter` desplaza hasta una sección y enfoca esa sección. Presiona Enter o Space para abrir el botón de hoja. Escape cierra la hoja y restablece el foco en el botón. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/contents` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-contents` |

## Véase también

- [Navegación entre páginas](/es/smart/navigation/pager/) abre una página vecina.
- [Menú](/es/smart/navigation/menu/) navega por las secciones del sitio.
- [Pestañas](/es/smart/navigation/tabs/) conmuta los paneles en su lugar en la página.
