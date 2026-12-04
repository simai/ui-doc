---
title: "Cabecera del sitio"
description: "Presenta la marca, las secciones, los enlaces y las herramientas en una fila. En pantallas estrechas abre un panel lateral."
---

# Cabecera del sitio

:badge[sf-header-site]{variant=outline scheme=on-surface size=1/2} :badge[1.17.1]{variant=outline scheme=on-surface size=1/2}

La barra de herramientas de la página web de la barra superior, con una marca, secciones, enlaces e instrumentos, en una sola línea, por el ancho del contenedor. En una pantalla estrecha, las secciones y los enlaces se incorporan al panel lateral que abre el botón del menú. Un sombrero sirve a todos los sitios de SIMAI: catálogo de efectos, sitios de documentación y portal.

La gorra de marco, el logotipo, las secciones, la búsqueda, el lenguaje, el tema y el color del sitio web transmite: es su diseño en los estantes dibujado por los componentes SIMAI Framework.

## Ejemplo

:::example {id="smart-components/site-header/overview" label="Cabecera del sitio" preview=sandbox}
:::

## Marcado

En el diseño de la etiqueta y el contenido de los estantes: marca en `brand`, navegación sin nombre de la bandeja, enlace en `actions`, herramientas en `tools`. La gorra coloca el contenido en su lugar una vez y no lo copia: en la página hay una navegación, sus procesadores y su estado se mantiene:

```html
<sf-header-site>
  <a slot="brand" href="/"><span>SIMAI</span></a>
  <nav aria-label="Secciones">
    <a href="/framework/">Framework</a>
    <a href="/docara/">Docara</a>
  </nav>
  <a slot="actions" href="https://github.com/simai">GitHub</a>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2" aria-label="Tema"></sf-segmented>
</sf-header-site>
```

| Slot | En una fila amplia | En una pantalla estrecha |
| :--- | :--- | :--- |
| `brand` | al principio | permanece en la banda |
| sin nombre (`nav`) | Después de la marca, ocupa el espacio disponible; con `navigation-align="center"` — al centro de la banda | en el panel, como columna |
| `actions` | al final, antes de los instrumentos | en el panel, bajo los apartados |
| `tools` | al final | Buscar, perfil y otros instrumentos permanecen en la barra; el idioma (`sf-language`) y el tema (`theme-switch`) |
| `sheet` | sin mostrar | en la barra de herramientas |

- Navegación `<nav aria-label>` página o [Menú](/es/smart/navigation/menu/) c `orientation="horizontal" collapse="none"`; en una pantalla estrecha, el sombrero traduce el menú a la columna mediante su configuración `orientation`.
- Usa `tools` para las herramientas que deben estar siempre disponibles: búsqueda, perfil, idioma, tema (`<sf-segmented theme-switch>`) y color. En la barra contraída permanecen el botón de menú, la marca, la búsqueda y el perfil. El idioma y el tema pasan al grupo «Ajustes» del panel, debajo de las secciones, cada uno en su fila. Al contraerse o expandirse la barra, la cabecera mueve los mismos elementos sin duplicarlos. Coloca lo secundario en `actions` para que pase al panel en pantallas estrechas.
- El eslogan `sheet`    ○ es lo que sólo puede existir en el panel, como un árbol de documentación; el sitio puede llenarlo cuando se produce el `sf-header-site-opened`.

## Variantes

### Anchura de salida

`collapse` ○ el escalón de ancho de la misma gorra, por debajo del cual la barra se cierra: `sm` (32rem), `md` (44rem), `lg` (60rem, predeterminado) y `xl` (72rem). `always` panel de cualquier ancho, `none` œ nunca. La chapa considera su ancho, y no el ancho de la ventana: en una columna estrecha, una tarjeta o un marco de ejemplo en una ventana amplia, se cierra con su menú, y el botón Menú de las líneas de las secciones no se abre al idioma ni a las herramientas. La barra de la ventana en toda la anchura de la ventana se cierra en los mismos escalones.

`auto` ○ El sombrero mide su propia cadena y da paso a un orden: en primer lugar, las herramientas que pueden convertirse en un icono (`sf-button` con `shrink="icon"`), luego las secciones de navegación se van una a la otra y sólo cuando no se pone una sección y otra a la otra aparece el botón del menú y el panel. Antes de cargar el código, los estilos dibujan `auto` como `md`.

:::example {id="smart-components/site-header/collapse" label="Anchura de salida" preview=sandbox}
:::

### Parte del botón del menú

`menu-placement` • por defecto `inline-start` • [guía](#atributos)

El botón del menú de la barra de herramientas y su panel lateral siempre están en el mismo lado. `inline-start` El botón es el primero en la pista, delante de la marca, y el panel sale del borde inicial. `inline-end` El botón del último, después de las herramientas, sale del borde final. En la página de la derecha a la izquierda, ambos lados se reflejan.

:::example {id="smart-components/site-header/menu-placement" label="Botón de menú al principio y al final de la barra" preview=sandbox}
:::

### El botón del menú

`data-header-site`, `aria-controls` · [Referencia](#métodos)

La barra de gorro puede abrir el botón de la página , por ejemplo, Catalog , en la barra debajo del gorro. Póngale `data-header-site="toggle"` y `aria-controls` con los gorros `id`: el botón abre y cierra el panel, y el sombrero escribe el botón `aria-expanded`. `data-header-site="open"` sólo abre el panel, `"close"`         .

Mientras este botón se ve en la pantalla y está de pie fuera del panel, el sombrero no dibuja su botón del menú: hay un botón en la página que abre el panel.

:::example {id="smart-components/site-header/own-toggle" label="El botón de la página abre el panel de gorra" preview=sandbox}
:::

### Tamaño y pegamento

`size` escalón `1` (predeterminado) o `1/2` . Altura de la barra ° la altura del elemento de esta etapa, sangrado `--sf-space-1` arriba y abajo y borde de 1 px; los botones de las bandejas del sitio web colocan el mismo `size`. `sticky` deja una banda arriba de la ventana al girar.

:::example {id="smart-components/site-header/compact" label="Tamaño y pegamento" preview=sandbox}
:::

### Navegación central

`navigation-align` determina dónde aparecen las secciones en la barra ancha. `start` (predeterminado) las sitúa justo después de la marca. `center` las centra entre la marca y las herramientas, como en Docara. Mientras quepan ambos extremos, las secciones permanecen exactamente en el centro. Si un extremo necesita más espacio, se desplazan sin solaparse. Con el slot `actions`, se centran en el espacio entre la marca y los enlaces. El centrado se aplica mediante CSS desde el primer renderizado, sin medición previa. Para reproducir el estilo de Docara, usa el [menú](/es/smart/navigation/menu/#navegación-de-la-cabecera) con `appearance="navigation"`.

:::example {id="smart-components/site-header/center" label="Partidas por centro de barra" preview=sandbox}
:::

## Comportamiento

### El panel y sus eventos

El panel se abre en la parte inicial de la orilla SIMAI Framework, como [Panel lateral](/es/smart/overlays/drawer/) y [ventana](/es/smart/overlays/modal/): Escape y Tab Sólo obtiene la capa superior, y la página no se mueve hasta que el panel está abierto.

Acciones `open()`, `close({reason})` y `toggle()` Hacen lo mismo que el botón del menú `sf-header-site-open` Puedes cancelar el panel de archivos y no abrirlo; `sf-header-site-close` por la razón: `close`, `escape`, `outside`, `cancelled` o `api`.

Un ejemplo de la página es la construcción de un árbol de documentación en la capa `sheet` cuando el panel se abrió por primera vez.

:::example {id="smart-components/site-header/sheet" label="El panel se llena al abrir" preview=sandbox log="sf-header-site-open sf-header-site-opened sf-header-site-close" log_open=true}
:::

El botón de cierre y la selección de un enlace en el panel también se cierran; el panel se cierra cuando la ventana se expande a `collapse`.

### Campos y lugar de la página

Campos laterales de barras de campo `.container`: El sitio web especifica `--sf-container-gutter` Una vez para toda la página, y la pista la toma `--sf-site-header-background-color`, `--sf-site-header-color`, `--sf-site-header-border-color`, `--sf-site-header-block-size`, `--sf-site-header-gap`, `--sf-site-header-tools-gap` (Pasa entre herramientas; él elige el color entre el modelo y el botón de descarga) `--sf-site-header-brand-size`, `--sf-site-header-sheet-inline-size` y `--sf-site-header-z-index`.

## Uso

### Buscar, idioma, tema y menú de usuario

Todas las herramientas del sitio web de la capa `tools`La búsqueda y el perfil permanecen en la barra de herramientas, y el lenguaje y el tema se van a la barra de herramientas, a la barra de opciones debajo de las secciones. Izquierda a la derecha: Icono [búsqueda](/es/smart/composite/search/), menú de idiomas, botón [temas](/es/components/tools/theme/) y [Avatar](/es/smart/content/avatar/#menú-de-usuario) con el menú de usuario `1/2`Acorta la ventana del ejemplo para ver el panel.

:::example {id="smart-components/site-header/tools" label="Cabeza" preview=sandbox}
:::

## Accesibilidad

- El elemento dibuja el `<header>`, la dirección de la página de Banner si el gorro está fuera de `main`, `article` , `aside` , `nav` y `section`.
- El cursor de navegación `<nav>` de sus páginas `aria-label`; el segundo envoltorio no añade un gorro.
- Botón de menú `aria-haspopup="dialog"` , `aria-controls` y `aria-expanded`; panel abierto de diálogo llamado su título (`label`).
- `Tab` se mueve por la marca, las secciones, los enlaces y las herramientas en orden, mientras que en el panel abierto de texto sólo lo hace. `Enter` y `Barra espaciadora` abren el panel y traducen el foco a un enlace de página actual, de lo contrario, el primer. `Escape` cierra el panel y devuelve el foco al botón del menú.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `collapse` | cadena | `lg` | `none`, `sm`, `md`, `lg`, `xl`, `auto`, `always` | Cuando el ancho de la barra baja del umbral indicado (`sm`: 32rem, `md`: 44rem, `lg`: 60rem, `xl`: 72rem), la navegación y las acciones pasan al panel lateral y aparece el botón de menú. `always` muestra el panel con cualquier ancho y `none` lo desactiva. CSS evalúa el contenedor, de modo que el primer renderizado es correcto sin JavaScript, incluso si la barra es más estrecha que la ventana. Con `auto`, la barra mide su fila y libera espacio en orden. Primero compacta las herramientas que lo permiten (`sf-button` con `shrink="icon"` deja solo el icono). Después, `sf-menu` de la navegación (`overflow="more"`) mueve las secciones de una en una a «Más». Solo cuando ya no caben una sección y «Más» se muestra el botón de menú con el panel. Cada cambio de ancho se resuelve en un único paso antes de pintar. Antes de cargar el código, CSS muestra `auto` como `md`; cuando el código está disponible, la medición se realiza antes de pintar y queda indicada en el host mediante `data-fitted`. |
| `fit` | sí/no | ninguno | — | Con el paso de collapse (sm, md, lg, xl): de este paso y más ancho, el panel se ajusta a su cadena como la collapse auto (decisiones del propietario C371, C372): primero se aprietan las herramientas que pueden hacerlo (sf-button shrink= "icon," sf-language shrink= "code"), luego sf-menu navegación (verflow more) traslada las secciones a Önthe, y el botón del menú y el panel sólo aparecen cuando no se coloca ninguna sección junto con ~Otra. El panel está siempre cerrado y el panel está cerrado como sin fit. El botón del menú y su panel, así que la condición del contenedor en los estilos, por lo tanto, el primer dibujo por debajo de ella es correcto y sin script, y el panel de arriba se mide hasta el primer dibujo (data-fitted). |
| `menu-placement` | cadena | `inline-start` | `inline-start`, `inline-end` | La parte del botón del menú de la barra de herramientas y su panel lateral es: inline-start ○ el botón primero en la barra, el panel desde el borde inicial; inline-end el botón de la última barra, después de las herramientas, el panel desde el borde final. Siempre están en el mismo lado; en la página de la derecha a la izquierda, ambas se reflejan. |
| `sticky` | sí/no | ninguno | — | El campo permanece arriba de la ventana cuando gira una página; la parte superior de la página es plana, y cuando el contenido pasa por debajo, recibe la sombra del lugar raised (estado de los datos). |
| `size` | cadena | `1` | `1/2`, `1` | El tamaño de la barra: depende de su altura y de los botones del menú y del cierre. Los botones de las balsas son de la misma extensión que la página. |
| `navigation-align` | cadena | `start` | `start`, `center` | Donde está la navegación en el gorro más amplio: `start` Ö inmediatamente después del nombre; `center` Ö en el centro de la gorra entre el nombre y la acción: en el centro actual, mientras ambas partes se colocan, de lo contrario, en el centro del lugar que queda, nunca sobre ellos. En el sombrero cerrado, en cualquier caso, la navegación está en el panel lateral. |
| `label` | cadena | — | — | El título y el nombre de la barra lateral está disponible; a menos que se haya fijado un nombre en el idioma de la página (papel           . es un menú en el teléfono). |
| `menu-label` | cadena | — | — | Nombre del botón del menú; a menos que se haya seleccionado el menú & kde; , abrir el menú © o & Open menu & kde; en el idioma de la página. |
| `close-label` | cadena | — | — | Nombre accesible del botón que cierra el panel. Si se omite, muestra «Cerrar menú» en el idioma de la página. |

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
| `open()` | objeto | Abre el panel lateral; falla hasta que la barra esté cerrada o la página haya cancelado `sf-header-site-open`. |
| `close(args: object)` | objeto | Cierra el panel lateral; falla si ya está cerrado o si la página ha cancelado `sf-header-site-close`. |
| `toggle()` | objeto | Abre el panel lateral si está cerrado y cierra si está abierto. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-header-site-open` | objeto vacío | El panel de barras está a punto de abrirse: una solicitud que la página puede cancelar. |
| `sf-header-site-opened` | objeto vacío | El panel de barras se abrió; la página que llena la bandeja `sheet` más tarde lo hace aquí. |
| `sf-header-site-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | La barra de herramientas está a punto de cerrarse, y por qué: su botón de cierre, Escape, pulsando en el oscuro o acción (el enlace seleccionado en la barra y la ventana que se extiende más allá de la etapa se denomina `api`). |
| `sf-header-site-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | El panel de barras se cerró y por qué. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-header-site>`, contrato `smart.header-site` versión `1.17.1` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Mientras el código se carga, se ve el diseño de bloque en la posición del componente `data-sf-skeleton="block"`Más detalles [Caja hasta el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como el sombrero de un sitio web; el nombre del componente se coloca en el mismo; desde el teclado: `Tab` pasa el logotipo, las secciones, las referencias y las herramientas; `Enter` o `Barra espaciadora` abre el panel lateral en el botón del menú; `Esc` cierra el panel lateral y devuelve el foco al botón del menú. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/header-site` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-header-site` |

## Véase también

- [Menú](/es/smart/navigation/menu/) - secciones del sitio en línea y columna.
- [Panel lateral](/es/smart/overlays/drawer/) ○ El mismo vidrio común de capas.
- [Título de página](/es/smart/composite/page-header/) Línea sobre el contenido de la página.
- Recetas: [Cabecera del sitio](/es/recipes/navigate/site-header/)
