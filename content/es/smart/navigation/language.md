---
title: "Selector de idioma"
description: "El selector muestra el código del idioma actual en un botón que abre el menú de idiomas. La búsqueda aparece a partir de ocho idiomas."
---

# Selector de idioma

:badge[sf-language]{value=1.10.4 variant=outline scheme=on-surface size=1/2}

El selector de idioma permite a los visitantes cambiar el idioma del sitio. En el encabezado, un botón con un ícono y el código actual (“EN ▾”) abre un menú. La búsqueda aparece en ocho idiomas. En una página de configuración, muestra los idiomas en línea. En un formulario, usa un campo. Lugares comunes incluyen encabezados del sitio y ajustes de perfil.

## Ejemplo

:::example {id="smart-components/language/overview" label="Número de idiomas" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcado

proporciona los idiomas como códigos BCP 47 separados por espacios o comas.

```html
<sf-language languages="ru en"></sf-language>
```

Cada idioma aparece en su propio idioma, como inglés, alemán o العربية. El menú también muestra su nombre en el idioma de la página ("alemán alemán"), omitiendo duplicados. Los nombres comunes vienen incluidos con el componente. El navegador proporciona el resto. Para nombres personalizados, proporcione `items` como propiedad o JSON bloque. Esto sobrescribe `languages`.

```html
<sf-language>
  <script type="application/json" data-sf-settings>
    {"items": [{"code": "de", "label": "Deutsch"}, {"code": "ru"}]}
  </script>
</sf-language>
```

| Campo | Obligatorio | Valor |
|:---|:---|:---|
| `code` | Sí | Código de idioma BCP 47. |
| `label` | | Nombre que debe utilizarse en lugar de la etiqueta del navegador. |
| `short` | | Etiqueta corta para usar en lugar del código en mayúsculas para `labels="code"`. |
| `href` | | URL del sitio en este idioma. |
| `missing` | | Coloca `true` si la página no tiene traducción en este idioma. Consulta [Idiomas sin traducción](#idiomas-sin-traducción). |

Si no se indica `value`, el selector busca en la lista el código exacto de `<html lang>` o, en su defecto, su idioma principal. Si no encuentra ninguno, selecciona el primer elemento.

El selector utiliza un [Botón](/es/smart/actions/buttons/) con el ícono `translate`, una búsqueda [Menú contextual](/es/smart/navigation/context-menu/) y un [Control por segmentos](/es/smart/actions/segmented/) para la lista inline. Los idiomas se identifican por nombre y código en lugar de banderas nacionales.

## Variantes

### Apariencia

`mode` • `auto` predeterminado • [referencia de atributos](#atributos)

El `mode="auto"` predeterminado utiliza el mismo botón independientemente de cuántos idiomas estén disponibles.

- Con un idioma, no se muestra nada.
- Con dos o más, el botón muestra un ícono, el código actual y una flecha (“EN ▾”). Su ancho se mantiene constante independientemente de las selecciones. Se abre un menú con el ancho del panel de configuraciones. Un relleno suave marca el lenguaje seleccionado.
- Con ocho o más idiomas (`search-from`), el menú incluye búsqueda. La búsqueda coincide con nombres nacionales, nombres localizados y códigos. Por ejemplo, "alemán", "Deutsch" y "de" encuentran alemán. En un teléfono, abre una hoja de fondo en la parte inferior con la búsqueda en la parte superior y deja el teclado cerrado.

Usa `mode="inline"` en una página de configuración para mostrar todos los idiomas. Los teclas de flecha mueven el foco, y `Enter` o Espacio seleccionan. Usa `mode="field"` para un campo de formulario etiquetado (véase [Campo de formulario](#campo-de-formulario)). Forza un menú sin búsqueda o con búsqueda usando `mode="menu"` o `"search"`. Lee el estilo renderizado a través de la propiedad `look` o del atributo `data-look` del anfitrión.

:::example {id="smart-components/language/looks" label="Menú, menú con búsqueda y lista en línea" preview=inline}
:::

### Botón del menú

`trigger` • `code` predeterminado • [referencia de atributos](#atributos)

En `mode="auto"`, `"menu"` y `"search"`, tres controles de apertura abren el mismo menú.

- `code` (predeterminado) muestra el icono de traducción, el código actual y la flecha (“ ⁇ A EN فارسى”), haciendo visible el idioma actual.
- `icon` muestra solo el ícono de traducción en un botón cuadrado. Su tooltip indica el idioma actual, por ejemplo “Idioma: Inglés”. Úsalo en un encabezado con muchos elementos.
- `name` muestra el ícono y el nombre nativo del idioma actual como un enlace, con ancho igual al nombre. Úsalo en un pie de página o en cualquier lugar donde se deba escribir el nombre del idioma.

:::example {id="smart-components/language/triggers" label="Código, icono y nombre" preview=sandbox log="change" log_console=true log_open=false}
:::

### Códigos en una lista en línea

`labels` • `name` predeterminado • [referencia de atributos](#atributos)

Con `mode="inline"`, `labels="code"` muestra códigos como EN · DE · AR. El nombre accesible de cada segmento permanece como el nombre completo del idioma. Proporciona una etiqueta corta personalizada a través de `short` en `items`. El botón del menú estándar muestra un código y los elementos del menú muestran nombres.

:::example {id="smart-components/language/compact" label="Nombres y códigos en una lista en línea" preview=inline}
:::

### Tamaño

Elige `size` de la escala compartida: `1/3`, `1/2`, `1` (predeterminado), `2`, o `3`. El botón y la lista inline coinciden con un [Botón](/es/smart/actions/buttons/) de tamaño igual. Los menús usan filas compactas hasta `1/2` y filas más altas a partir de `1`. En un encabezado de sitio, `1/2` coincide con el interruptor de tema vecino.

:::example {id="smart-components/language/sizes" label="Tamaños de 1/3 a 3" preview=inline}
:::

### Densidad

`data-sf-density` • [densidad](/es/guide/size-and-type/density/)

Con densidad compacta (`data-sf-density="compact"` en la raíz de la pantalla o
del panel), el selector de idioma baja un nivel junto con los botones y los campos. No hay un
atributo de densidad propio; un `size` explícito prevalece sobre la densidad. En el
móvil ambas muestras son iguales: allí la densidad no tiene efecto.

:::example {id="smart-components/language/density" label="Normal y compacta" preview=inline}
:::

## Estados

### Idiomas sin traducción

`missing`, `home` • [referencia de atributos](#atributos)

Si falta una traducción, mantén el idioma en el menú y explica debajo de su nombre que seleccionarlo abre la página de inicio. El modelo de URL `home` utiliza `{code}` para el idioma. En el ejemplo, las traducciones alemanas y francesas no están disponibles.

:::example {id="smart-components/language/missing" label="Alemán y francés sin traducción" preview=sandbox log="change" log_console=true log_open=false}
:::

### Desactivado

Coloca `disabled` para mantener el lenguaje actual visible mientras evitas cambios. Un campo del formulario deshabilitado no se incluye en la entrega.

:::example {id="smart-components/language/state-disabled" label="Desactivado" preview=inline}
:::

## Comportamiento

### Qué ocurre al seleccionar un idioma

Primero, la selección emite un evento cancelable `change` con `{value, previous, href, dir, reason}`. El `reason` es `press` para entrada del usuario o `api` para `select()`. Al cancelar, se mantiene el lenguaje anterior. De lo contrario, se aplican los siguientes pasos.

1. `value` se convierte en el código seleccionado, y `remember` lo guarda cuando está habilitado.
2. Si el lenguaje tiene `href`, el navegador lo abre con `location.assign(href)`.
3. Sin una URL, el `apply="page"` llama a `SF.language.use(code)` para localizar los strings del componente y establece `lang` en `<html>`. El `dir` en `<html>` se convierte en `rtl` para right-to-left idiomas o en `ltr` en caso contrario.

Usa `apply="none"` para un formulario de configuración donde el servidor aplica el idioma. Solo cambia el valor.

El ejemplo aplica el lenguaje dentro de su marco. La paginación debajo del selector responde en el idioma elegido.

:::example {id="smart-components/language/apply" label="Idioma" preview=sandbox log="change" log_console=true log_open=false}
:::

### URL de cada idioma

Para URLs específicas de idioma como `/de/` y `/en/`, proporciona un modelo `href` que contenga `{code}`. Un elemento individual con `href` en `items` sobrescribe el modelo.

```html
<sf-language languages="ru en" href="/{code}/"></sf-language>
```

Si el sitio mantiene el resto de la ruta (por ejemplo, `/de/docs/install/` → `/en/docs/install/` en un sitio Docara) o utiliza un router, cancela `change` y navega en el manejo.

```js
picker.addEventListener('change', (event) => {
  event.preventDefault();
  const rest = location.pathname.replace(/^\/[^/]+\//u, '/');
  location.assign(`/${event.detail.value}${rest}`);
});
```

:::example {id="smart-components/language/url" label="Plantilla de URL" preview=sandbox log="change" log_console=true log_open=false}
:::

### Recordar la selección

Usa `remember="site"` para guardar el código bajo `sf-language/site` en `SF.Preferences`. El navegador lo almacena en `localStorage` bajo `sf-pref:sf-language/site` como JSON, por ejemplo `"en"`. Un host de preferencias registrado con `SF.Preferences.useHost` también lo recibe.

Restaura el idioma antes del primer dibujo para evitar cambiar de idioma después de renderizar. Coloca este script al principio de `<head>`, antes del núcleo.

```html
<script>
  try {
    const code = JSON.parse(localStorage.getItem('sf-pref:sf-language/site'));
    if (code) {
      document.documentElement.lang = code;
      document.documentElement.dir = /^(ar|he|fa|ur|ps|sd|ug|yi|dv|ckb|syr)(-|$)/.test(code) ? 'rtl' : 'ltr';
    }
  } catch (error) {}
</script>
```

El selector lee `<html lang>` y muestra ese idioma como seleccionado. Los sitios con una URL por idioma redirigen en el servidor en lugar de eso.

### Campo de formulario

`mode="field"`, `name`, `label` • [referencia de atributos](#atributos)

Usa `mode="field"` para mostrar una lista desplegable con una etiqueta encima, coincidiendo con los campos de configuración restantes.

:::example {id="smart-components/language/field" label="Idioma de la interfaz en un formulario" preview=sandbox log="change" log_console=true log_open=false}
:::

### Dentro de un formulario

Con `name`, el componente envía el código de idioma seleccionado. Al restablecer el formulario se recupera su valor original. Un campo deshabilitado no se incluye. No es necesario un input adicional.

:::example {id="smart-components/language/form" label="Dentro de un formulario" preview=sandbox log="change" log_console=true log_open=false}
:::

### Desde JavaScript

`select({value})` selecciona como si fuera presionado, con `reason: "api"`. Devuelve `{outcome: 'applied', value}` o `{outcome: 'refused', reason}`. Razones son `unknown` por un código no listado, `unchanged` por el lenguaje actual, `disabled` por un componente deshabilitado, o `prevented` por una cancelación de `change`. Usa `toggleMenu()` para abrir o cerrar el `menu` o `search`.

:::example {id="smart-components/language/api" label="Desde JavaScript" preview=sandbox log="change" log_console=true log_open=false}
:::

## Uso

### En la cabecera del sitio

Usa `size="1/2"` en el `tools` de un [Encabezado del sitio](/es/smart/composite/site-header/) junto a un control de tema de la misma altura.

```html
<sf-header-site>
  <sf-language slot="tools" languages="ru en" size="1/2"></sf-language>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2"></sf-segmented>
</sf-header-site>
```

### En un menú de ajustes

En un encabezado con muchos elementos, coloca Idioma junto al tema y el tamaño del texto en un menú [Ajustes](/es/smart/navigation/settings/) con `look="drill"`. La fila muestra el idioma actual y abre una lista de idiomas en su lugar. Escucha `sf-settings-changed` con `id: "language"` y navega a la página seleccionada. Utiliza el nombre nativo de cada idioma, como en `sf-language`.

:::example {id="smart-components/language/settings-menu" label="Idioma en un menú de ajustes" preview=sandbox log="sf-settings-changed" log_console=true log_open=false}
:::

### En el pie de página

En un pie de página, `trigger="name"` muestra el nombre del idioma actual como un enlace que hereda el color y el tamaño de su lugar, de modo que el texto pequeño del pie de página también define su tamaño. Se abre el mismo menú que el botón del encabezado.

:::example {id="smart-components/language/footer" label="Idioma en el pie de página" preview=sandbox log="change" log_console=true log_open=false}
:::

### Idiomas con escritura de derecha a izquierda

Idiomas como árabe, hebreo, persa, urdu y otros right-to-left establecen `dir="rtl"`. El diseño se replica, moviendo el inicio en línea a la derecha. Un sitio que gestiona la navegación puede leer la dirección anticipadamente desde `detail.dir` en `change`.

:::example {id="smart-components/language/rtl" label="Árabe" preview=sandbox log="change" log_console=true log_open=false}
:::

## Accesibilidad

- El botón se nombra con la etiqueta y el nombre en idioma nativo, por ejemplo “Idioma: Inglés”. El código visible se excluye del nombre accesible. El botón anuncia que abre un menú y si está expandido.
- La lista inline es un grupo de radios nombrado por `label`, localizado como “Idioma”. Cada radio tiene el idioma correspondiente en `lang`, así que un lector de pantalla pronuncia “Deutsch” en alemán. `Tab` llega al idioma seleccionado. Las flechas, `Home` y `End`, mueven el foco. `Enter` o Space selecciona.
- El menú utiliza `label` como su nombre. Cada fila es un elemento de menú de tipo radio en su propio idioma. Los flechas desplazan, escribir una letra avanza, `Enter` selecciona y `Escape` cierra y vuelve a colocar el foco en el control de apertura. Con la búsqueda, el campo recibe el foco y al presionar Down se mueve a las filas.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `languages` | cadena | vacío | — | Idiomas: códigos BCP 47 separados por espacio o coma: «ru en de ar», «pt-BR». Cada uno se nombra en su propio idioma y en inglés: los nombres de los 56 idiomas admitidos vienen con el componente (`data/names.json`, CLDR) y cualquier otro lo nombra el navegador (`Intl.DisplayNames`). Si se define `published`, ocupa su lugar, y si se define `items`, ocupa el lugar de ambos. |
| `published` | cadena | vacío | — | Idiomas publicados del sitio como códigos («en ru ar»; cada uno es una configuración regional, un slug o un alias del registro de idiomas de SIMAI): el selector del §6 del estándar de localización (1.10.0). La lista se toma del registro (`SF.locales`, núcleo): los idiomas publicados en el orden del registro, cada uno con su nombre del registro en su propio idioma, con el slug del registro como segmento de la dirección (zh-Hans — zh-hans) y la dirección de escritura del registro; un código que no está en el registro se omite (decisión del propietario C278). Ocupa el lugar de `languages`; si se define `items`, ocupa el lugar de ambos. Con un núcleo que no publica el registro, los códigos se leen como `languages`. |
| `href` | cadena | vacío | — | Dirección del sitio en cada idioma como plantilla: `{code}` es el código de idioma BCP 47, `{slug}` su segmento de dirección (el slug del registro, `zh-hans`; si no, el código en minúsculas) y `{path}` el resto de la ruta de esta página. «/{code}/» da /ru/ y /en/; «/{slug}/{path}» es la regla del §6 del estándar de localización (1.10.0): en /ru/framework/button/?tab=api#props, la fila en inglés lleva a /en/framework/button/?tab=api#props; se sustituye el segmento del idioma y se conservan el resto de la ruta, la consulta y el ancla (si la ruta de la página no empieza por el idioma, no se conserva nada). Un idioma con su propio `href` lo mantiene. A un idioma con dirección se navega en lugar de aplicarlo en la página, y su fila del menú es un enlace real: un ancla con ese `href`, `hreflang` y `aria-current="page"` en el idioma en que está abierta la página. |
| `missing` | string | vacío | — | Lista de códigos cuyas traducciones faltan, como `de fr`. Se mantienen en el menú con una nota que indica que seleccionar uno abre la página principal del idioma correspondiente. |
| `home` | cadena | vacío | — | Dirección de la página principal del sitio en cada idioma como plantilla con `{code}` o `{slug}` («/{slug}/»): adonde lleva un idioma de `missing`. Si no se define, un idioma ausente lleva a su propio `href`. |
| `mode` | string | `auto` | `auto`, `inline`, `menu`, `search`, `field` | Define el aspecto. Con auto, a partir de dos idiomas se muestra un botón con el código actual («RU ▾») que abre un menú (menu). A partir de ocho, el menú incluye un buscador (search). En el teléfono, el botón abre un panel inferior. Con inline, todos los idiomas se muestran en un selector segmentado: las flechas mueven el foco y Enter o Espacio confirman la elección. Con field se muestra un campo de formulario (sf-dropdown con la etiqueta encima, C142 (8)). menu y search fuerzan la presentación correspondiente. Si solo hay un idioma, el componente permanece oculto en todos los modos. |
| `inline-max` | integer | `1` | 1 o superior | En modo automático, los idiomas más utilizados se muestran como un interruptor segmentado; 1, el valor predeterminado desde 1.4.0, nunca: automático dibuja el botón y el menú a partir de dos idiomas. Una página de ajustes escribe modo="inline" para el interruptor. |
| `search-from` | integer | `8` | 2 o más | En modo automático, el número de idiomas desde los que el menú tiene un campo de búsqueda |
| `labels` | string | `name` | `name`, `code` | Con name, los segmentos muestran los nombres nativos. Con code muestran los códigos en mayúsculas y conservan el nombre accesible completo. Este ajuste no cambia el menú ni su botón. El antiguo atributo booleano compact se admite temporalmente como alias de `labels="code"`. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | La barra de escalera: el control de apertura es un botón de ese tamaño, el conmutador es un control segmentado de ese tamaño; las filas del menú son de 32 px hasta 1/2 y de 40 px desde 1. 1/2 encaja en el slot de herramientas de sf-header-site |
| `trigger` | string | `code` | `code`, `icon`, `name` | En las disposiciones menu y search, code muestra el icono de traducción, el código y la flecha. icon muestra un botón cuadrado sin relleno, con un nombre accesible y un texto de ayuda localizados. name muestra el nombre nativo como un enlace: ocupa la anchura del nombre, hereda el color y el tamaño del texto y se subraya al pasar el puntero, al pulsarlo, cuando recibe el foco del teclado y mientras el menú está abierto. Conserva el contorno de foco del enlace y el nombre accesible, sin texto de ayuda emergente. Todas las variantes abren el mismo menú. El núcleo reserva el espacio del botón mediante `--sf-language--trigger` antes de cargar JavaScript. |
| `shrink` | string | `none` | `none`, `code` | Con code, el botón puede ocultar el icono de traducción cuando lo solicita la barra que lo contiene. Conserva el código, la flecha, el nombre accesible y el texto de ayuda. none impide reducir el botón. Un `sf-header-site` con plegado automático, o una etapa de plegado con fit, establece `data-shrunk` antes de plegar la navegación. Las presentaciones icon, name, inline y field no se reducen. |
| `apply` | string | `page` | `page`, `none` | Al elegir un idioma sin href, se emite un evento de cambio. Con page, el componente aplica el idioma a la página (SF.language.use(code) y los atributos lang y dir de &lt;html>). Con none solo cambia el valor, por ejemplo en un formulario cuyos ajustes aplica el servidor. |
| `remember` | string | vacío | — | Nombre utilizado para guardar la elección. El código elegido se guarda en SF.Preferences con la clave sf-language/&lt;name> y en localStorage del navegador con la clave sf-pref:sf-language/&lt;name>. El anfitrión registrado para guardar las preferencias del usuario también lo recibe. El sitio debe leer el valor antes de la primera visualización (docs.md). El componente muestra el idioma de &lt;html lang>. |
| `label` | string | — | — | Nombres del grupo y del menú. El disparador lo combina con el nombre nativo del idioma actual, como “Language: English.” Por defecto a la palabra del idioma de la página para “Language.” |
| `name` | string | vacío | — | El nombre del campo formulario nativo: el elemento envía el código elegido junto con el formulario, un restablecimiento del formulario vuelve a su valor original, y un elemento deshabilitado queda fuera. |
| `disabled` | boolean | false | — | Desactiva el botón de apertura o el selector |
| `value` | string | vacío | — | Código del idioma seleccionado. Si se omite, se usa el idioma de &lt;html lang> cuando aparece en la lista. Se busca primero el código exacto y después el idioma principal. Si no hay coincidencias, se selecciona el primer idioma. |
| `items` | array | `[]` | — | Lista de idiomas, cada uno con la forma {code, label?, short?, href?, missing?}. label sustituye el nombre incluido o el que proporciona el navegador (por ejemplo, una grafía alternativa de «Deutsch»). short es el código del botón y de labels="code". href es la dirección del sitio en ese idioma. Usa missing con true si la página carece de traducción a ese idioma. Pasa la lista como propiedad o dentro del bloque JSON generado por el servidor. Si contiene al menos un idioma, prevalece sobre languages. |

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
| `select(args: object\|string)` | object | Elige un idioma por su código como lo haría un usuario, enviando el cambio con razón api: rechazado {reason: unknown} por un código no en la lista, {reason: unchanged} por el mostrado, {reason: disabled}, {reason: prevented} cuando una página cancela el cambio |

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres siguen el [vocabulario compartido](/es/guide/smart-components/names/). Para los eventos del elemento base, consulta [Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

| Event | `detail` | Cuándo se emite |
|:---|:---|:---|
| `change` | `{ value: string, previous: string, href: string, dir: "ltr" \| "rtl", reason: "press" \| "api" }` | Se eligió un idioma: la solicitud, enviada antes de cualquier cambio. Si se cancela, no cambia nada (el selector vuelve atrás); un sitio que navega por sí mismo (un router, una página de Docara que conserva la ruta) la cancela y navega. Si no se cancela, el valor pasa a ser el código, `remember` lo guarda y el elemento navega a `href` (una fila de enlace del menú abierta en una pestaña nueva no envía change) o, con `apply page`, aplica el idioma a la página. El nombre para vincular. |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-language>`, contrato `smart.language` versión `1.10.4` |
| Distribución | Versión del framework `ui-87018fb0417e` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | El servidor reserva espacio mediante un bloque provisional (`data-sf-skeleton="block"`). Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Grupo de opciones con nombre accesible. En modo inline, Tab lleva a la opción seleccionada; las flechas, Inicio y Fin mueven el foco, y Enter o Espacio confirman. En modo menú, Tab lleva al botón y Enter o Espacio lo abren. Las flechas recorren los idiomas, escribir salta al idioma correspondiente, Enter lo elige y Escape devuelve el foco al botón. La fila seleccionada permanece visible. Sin buscador, esa fila recibe el foco. Con buscador, el foco pasa al campo de búsqueda y Flecha abajo lleva a la lista. En el panel con buscador del teléfono, el foco inicial va a la fila seleccionada para evitar que se abra el teclado. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/language` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-language` |

## Véase también

- [Encabezado del sitio](/es/smart/composite/site-header/) proporciona un lugar para la selección de idiomas.
- [Control por segmentos](/es/smart/actions/segmented/) proporciona el diseño en línea para dos o tres idiomas.
- [Menú contextual](/es/smart/navigation/context-menu/) suministra los diseños `menu` y `search`.
- Receta: [Encabezado del sitio](/es/recipes/navigate/site-header/)
