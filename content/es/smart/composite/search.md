---
title: "Búsqueda en el sitio"
description: "Abre la búsqueda desde la cabecera o el teclado. Incluye un campo amplio, filtros por grupo, resultados y acciones rápidas."
---

# Búsqueda en el sitio

:badge[sf-search]{value=1.14.0 variant=outline scheme=on-surface size=1/2}

La búsqueda en el sitio web se abre con un botón en el sombrero o teclas `Command/Control+K` y `/`: un campo redondeado y una tarjeta de resultados bajo él, sobre el oscuro ligero; en el teléfono, esta pantalla está completa con un campo de arriba y una flecha de regreso. Los resultados son un índice de JSON estático, una función o una fuente conectada.

## Ejemplo

:::example {id="smart-components/search/overview" label="Botón"}
:::

## Marcado

En el marcado — etiqueta `<sf-search>`, el botón de llamada dentro y la fuente de resultados (`index` o `provider`):

```html
<sf-search index="/search-index.json">
  <sf-button icon-start="search" text="Búsqueda" appearance="tonal" scheme="on-surface" radius="rounded"></sf-button>
</sf-search>
```

- Elementos de la hija sin atributos `slot` (foto) `trigger`() abre la ventana pulsando. El botón ○ marca la página, por lo que el gorro se ve igual antes y después del código.
- El botón en otro lugar de la página se llama `for` — su `id`, o varios separados por espacios.
- `index` ○ Dirección del índice estático; `provider` ○ La función que responde a la consulta [Datos](#datos).

Botón de llamada en otro lugar de la página:

```html
<sf-button-icon id="search-button" icon="search" aria-label="Búsqueda"></sf-button-icon>
<sf-search for="search-button" index="/search-index.json"></sf-search>
```

## Variantes

### Botón, similar a un campo

[Botón](/es/smart/actions/buttons/) con el esquema `on-surface-variant`, firmada al comienzo (`text-position="start"`) y una combinación de teclas al final (`shortcut="mod+k"`) se lee como campo de búsqueda.

:::example {id="smart-components/search/field" label="Botón"}
:::

### Ícono en pantalla estrecha

El botón icono ocupa menos espacio en el sombrero del teléfono. `keys="false"` limpia el sótano con pistas de teclas, `popular="false"` x consultas frecuentes.

:::example {id="smart-components/search/icon" label="Ícono"}
:::

### Solo resultados

Cada bloque de la ventana de configuración de la ventana de la ventana es la opción predeterminada. Apague el resto para un sitio pequeño: no hay filtros (`scopes`), consultas recientes (`recent`), acciones rápidas (`actions`) y líneas de ruta (`path`).

:::example {id="smart-components/search/quiet" label="Ventana"}
:::

### Fuente conectada

La fuente que declara sus propias capacidades: la ventana muestra la línea . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .  [Su fuente de resultados](#su-fuente-de-resultados).

:::example {id="smart-components/search/host" label="Conectado"}
:::

## Comportamiento

### ¿Qué muestra la ventana?

La ventana ○ Una superficie con la ventana redondeada y la sombra sobre el oscuro general. El campo ○ de su gorro, sin borde y con una línea debajo de él; a continuación, los filtros, las líneas de resultados y, después de la primera pulsación de flechas, la pista de teclas. Las líneas . . como en el menú y la lista: el icono 20 px o [Avatar](/es/smart/content/avatars/) tamaño 1/2 en el hombre, marca de tipo y hora al final. La coincidencia está marcada por el color púrpura de la línea, sin relleno.

En el campo vacío de búsquedas recientes, búsquedas frecuentes con botones y acciones rápidas. Con una solicitud de botón-filtrador, luego los resultados bajo la etiqueta de sus grupos.

| Configuración | Bloque |
| :--- | :--- |
| `scopes` | Botones de filtro: "Todos", a continuación, uno por grupo de resultados, con número |
| `recent` | Últimos intentos, un botón de eliminación para cada uno, y "Limpiar" |
| `popular` | Búsquedas frecuentes en un campo vacío y bajo un resultado vacío |
| `actions` | resultados que ejecutan el comando con sugerencia de teclas |
| `path` | Cadena de ruta con el nombre de resultado |
| `keys` | sótano: ↑↓ — elegir, ↵ — abrir, esc — limpiar o cerrar |

Mientras esperamos la respuesta, las líneas de la pantalla se quedan, pero en el escalón pálido, y en un segundo, se levanta la línea "Poseer..." con el indicador de carga; la respuesta rápida simplemente las sustituye. La respuesta vacía . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

Abre la búsqueda del ejemplo y escribe una palabra: «медленно» responde a los
tres segundos, «пусто» no encuentra nada, «ошибка» muestra un origen no
disponible con «Reintentar» y «закрыто», el estado «sin acceso». El registro
muestra cada consulta al origen y su respuesta.

:::example {id="smart-components/search/states" label="Espera, respuesta vacía y error" preview=sandbox log="sf-search-intent" log_console=true log_open=false}
:::

Ya hay 60rem ○ en el teléfono o en el contenedor estrecho ○ la ventana completa, y al principio del campo está ♪ Atrás.

### Datos

`index` es la dirección de archivo JSON. La fuente incluida la lee una vez y encuentra los registros que tienen cada palabra de la consulta en su nombre, ruta o texto, sin tener en cuenta el registro: primero el nombre, que comienza con la consulta, después lo que contiene, y luego los demás.

```json
{
  "groups": [
    {"id": "pages", "label": "Páginas"},
    {"id": "components", "label": "Componentes"},
    {"id": "actions", "label": "Acciones"}
  ],
  "popular": ["tabla", "tema", "botón"],
  "items": [
    {"group": "pages", "title": "Tabla con marco", "path": "Utilidades › Tablas", "href": "/utilities/table/", "icon": "table", "text": "Marco de desplazamiento"},
    {"group": "components", "title": "sf-button", "path": "Inteligente-componente", "href": "/smart/button/", "icon": "widgets"},
    {"group": "actions", "title": "Cambiar el tema", "path": "Equipo", "action": "theme", "icon": "contrast", "shortcut": "⇧⌘L"}
  ]
}
```

El índice es un simple conjunto de entradas. `url` las entradas se leen como `href`; `path` puede ser una lista de sus partes conectadas por el signo .

`provider` es una propiedad: función, normalmente sincronizada, que responde a la consulta. Así se pueden encontrar ejemplos en esta página.

```js
document.querySelector('sf-search').provider = async (query, {scope, signal}) => {
  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {signal});
  return response.json(); // {groups, items, popular}
};
```

- Al abrir la ventana, la función recibe una solicitud vacía: responda con acciones rápidas (registros con `action`) y `popular`.
- Luego se llama cuando la persona deja de imprimir (a 120 ms) y la llamada anterior se cancela a través de `signal`.
- `scope` es un filtro pulsado, sólo una pista: responda a todos los grupos para que los números de los filtros permanezcan correctos. El filtro selecciona el componente por su cuenta.
- Grabando: `id` , `group` , `title` , `path` , `href` o `action` , `icon` (nombre de los Symbols), `shortcut` (consejo de acción), `text` (con el que busca un índice estático, no está en la pantalla).

### Búsqueda desde un origen de datos

`data-sf-source` • `data-sf-fields` • `data-sf-scope-field` • `data-sf-more`

Con el atributo `data-sf-source`, la búsqueda consulta por sí misma un origen en el servidor si la página no ha conectado su propio puerto: las palabras se envían como consulta de búsqueda, los registros se convierten en resultados según los roles del origen, `data-sf-scope-field` nombra el campo de los grupos de filtro (si el origen admite `aggregate`) y `data-sf-more` es la dirección de la página con todos los resultados. El origen guarda las consultas recientes en los ajustes personales si admite `settings`. Esta búsqueda no tiene consultas frecuentes, corrección de erratas, vista previa ni comandos. Más información en [Búsqueda desde un origen](/es/guide/smart-components/data/#búsqueda-desde-un-origen).

```html
<sf-search data-sf-source="site-search" data-sf-endpoint="/data"
           data-sf-scope-field="section" data-sf-more="/search/"></sf-search>
```

### Su fuente de resultados

La búsqueda busca los resultados a través del puerto `simai.search-port` 1.0.0. `index` y `provider` ○ dos fuentes del mismo puerto. La búsqueda en el servidor se activa con el método `connectPort`: la fuente conectada sustituye a ambas.

Ejemplo vivo — en la sección [Fuente conectada](#fuente-conectada).

```js
search.connectPort({
  port: 'simai.search-port',
  version: '1.0.0',
  capabilities: ['scopes', 'recent', 'popular', 'actions', 'preview', 'spelling'],
  async raise(intent, payload, {signal} = {}) {
    if (intent === 'query.change') {
      const data = await askServer(payload, signal);
      return {answer: 'applied', sequence: payload.sequence, data};
    }
    return {answer: 'unavailable', reason: 'intent-unknown'};
  },
});
```

`raise` responde con un sobre: `{answer, reason?, text?, data?, sequence?}`, donde `answer` `applied` , `refused` o `unavailable` . (`query.change` , `result.preview` ) llaman a su `sequence` , y la respuesta a una consulta obsoleta se retira. Cada mensaje y respuesta se anuncia como un evento `sf-search-intent` .

| Llamado | Cuando | Posibilidad |
| --- | --- | --- |
| `query.change` | Lote, filtro, consulta seleccionada, corrección, consulta vacía al abrir | no es necesario |
| `result.open` | Página seleccionada; en caso de rechazo, la ventana permanece abierta y explica el motivo. | no es necesario |
| `action.run` | Se ha seleccionado el equipo | `actions` |
| `recent.forget`, `recent.clear` | Se eliminó la solicitud, se limpió la lista | `recent` |
| `result.preview` | La persona está en la línea, y en la ventana hay espacio para la barra. | `preview` |

La oportunidad dice que sabe dónde está la fuente, y la configuración de la página. El bloque sólo se dibuja si la fuente anuncia la oportunidad y la configuración no está apagada: la configuración no puede incluir lo que la fuente no puede.

En el panel de previsualización y línea . Puede que hayas buscado... no hay configuración: incluye la fuente misma, al anunciar `preview` y `spelling`. Las barras necesitan una ventana de ancho de 60rem, y la ventana de búsqueda se amplía con ella. Sólo se propone que seleccione una nueva consulta normal, la búsqueda no cambia.

| Código fuente | Declara | Dónde están los últimos requests |
| --- | --- | --- |
| `index` | `scopes`, `recent`, `popular`, `actions` | En las configuraciones de apariencia del usuario |
| `provider` | `scopes`, `recent`, `popular`, `actions` | En las configuraciones de apariencia del usuario |
| Ni uno ni otro. | Nada: campo, resultados e teclado | Nadie |
| Conectado | ¿Qué mismo anunciará? | En la fuente, `recent-key` no se lee |

### Selección de resultado

`Enter` abre el resultado seleccionado, pulsando el botón x. La ventana se cierra, la consulta se graba en una página reciente, y la página recibe `sf-search-navigate` con `{id, href, action, query, group}`. Si la página no ha sido cancelada, el navegador pasa a `href`. El efecto es `action` sin `href`: cumple la página. Los ejemplos de esta página cancelan la transición y escriben la selección con el botón.

```js
search.addEventListener('sf-search-navigate', (event) => {
  if (event.detail.action === 'theme') {
    event.preventDefault();
    toggleTheme();
  }
});
```

### Teclas de llamada

`shortcut` enumera las teclas que abren la ventana a través de un espacio: `mod` es `Command` en Mac y `Control` en otros sistemas (que pueden acceder a ambos), la tecla impresa única (`/`) sólo funciona fuera del campo de texto. Por omisión, `mod+k /`; el valor vacío desactiva las teclas. Si hay más de una búsqueda en la página, dé sus teclas a cada una de ellas. En esta página, las teclas están apagadas para no discutir la búsqueda del sitio de documentación.

### Últimas búsquedas

La solicitud aparece en los últimos tiempos cuando se abre uno de sus resultados. Las peticiones recientes de configuración personal de la vista son las siguientes: se almacenan a través de `SF.Preferences` bajo la clave `sf-search/<recent-key>` (`recent-key` predeterminada `site`) `localStorage` `sf-pref:sf-search/site` en el navegador, y el servidor que guarda las preferencias del usuario las mantiene en su lugar. Denle a cada búsqueda su propia clave. `recent-key` vacío o el navegador que prohíbe el almacenamiento sólo los deja durante la vida de la página.

### Ventana y capas

La ventana abierta es la capa de la corriente total de capas SIMAI Framework, como [Ventana modal](/es/smart/overlays/modal/) y [Panel lateral](/es/smart/overlays/drawer/): `Escape` y `Tab` Sólo tiene la capa superior, y la página no se mueve hasta que la ventana está abierta `[data-sf-overlay-container]` La ventana se queda en este bloque y no bloquea la página " 4" así es como se presentan los ejemplos en esta página.

`open()` , `close({reason})` y `toggle()` hacen lo mismo con el código. Los eventos `sf-search-open` y `sf-search-close` pueden cancelarse; `sf-search-opened` y `sf-search-closed` informan de que ha ocurrido. `detail.reason` cerrar `close` , `escape` , `outside` o `api`.

### Aspecto visual

| Variable | Qué modifica |
| :--- | :--- |
| `--sf-search-inline-size` | Anchura de la ventana (36rem, con panel de vista de 48rem) |
| `--sf-search-inset-block-start` | Distancia desde el tope de la ventana del navegador (4rem) |
| `--sf-search-background-color` | superficie de la ventana |
| `--sf-search-scrim-color` | oscurecimiento (por defecto, oscurecimiento general de las ventanas) |
| `--sf-search-mark-color` | Relleno según el texto coincidente (por defecto no está presente: la coincidencia es en negrita) |
| `--sf-search-radius` | Redondez del marco |
| `--sf-search-list-max-block-size` | La altura máxima de la región de líneas |

Los sitios web del SIMAI no redefinen los valores del SIMAI Framework por sí mismos: las variables se necesitan a los niveles del propio SIMAI Framework ○ tema y áreas.

## Accesibilidad

- Ventana abierta — diálogo modal con nombre según `label` (por defecto «Búsqueda en el sitio»).
- Campo `combobox`: Las flechas mueven la selección de los resultados y el foco permanece en el campo. Resultados `listbox` con opciones bajo la etiqueta de grupos. Un área de vida educada indica cuántos resultados se han encontrado.
- El botón de llamada obtiene `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls` mientras está abierto el ventanilla, y `aria-keyshortcuts`.
- La cruz en el campo hace lo mismo que `Escape`: limpia el campo lleno y deja el truco, y la ventana vacía cierra. La ventana también se cierra pulsando sobre el osma.

| Tecla | Función |
| :--- | :--- |
| `Command/Control+K`, `/` | Abren la ventana; en la ventana abierta, se resalta el texto del campo. |
| `↓` `↑` | Mueven la selección |
| `Enter` | Abre el resultado seleccionado; el último pedido coloca en el campo |
| `Escape` | Limpia el campo lleno; la ventana vacía se cierra y devuelve el foco. |
| `Tab` | Sólo se mueve por los botones de la ventana |

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `index` | cadena | vacío | — | La dirección del índice de registro estático JSON (masaje de registros o `{groups, items, popular}`); la fuente de `index` que se ha incorporado la lee una vez y busca una consulta sin registro, declarando `scopes` , `recent` , `popular` y `actions`. No se lee si responde `provider` o un puerto conectado. |
| `for` | cadena | vacío | — | `id` del elemento de página, o más de un espacio que abre la ventana pulsando; otra forma de `trigger`. |
| `shortcut` | cadena | `mod+k /` | — | Las teclas que abren la ventana a través de un espacio: `mod` / Comando o Control (Comando a Mac, Control en otros sistemas; ambos se acercan); la tecla impresa única (`/`) sólo funciona fuera del campo de texto; no hay teclas vacías. |
| `label` | cadena | — | — | Nombre accesible de la ventana; si no está especificado, «Búsqueda en el sitio» o «Site search» en el idioma de la página. |
| `placeholder` | cadena | — | — | Relleno del campo; si no está especificado — «Buscar en el sitio» o «Search the site» en el idioma de la página. |
| `scopes` | sí/no | sí | — | Filtrando los resultados cuando se solicita: sf-tag-group con una sola opción: - Todo, luego uno por grupo de resultados, cada número (una parada) TabEs un deseo de la mayor parte de la oportunidad `scopes`: cuando el anfitrión no lo declara, no hay filtros, y la configuración no incluye lo que no puede hacer. |
| `recent` | sí/no | sí | — | Recientes consultas (hasta 5) y páginas abiertas por la ventana (hasta 3) en un campo vacío, cada botón de eliminación tiene un botón y un botón que limpia ambas listas (`recent.forget`, `recent.clear`). Este deseo es más allá de la capacidad de `recent`: consulta de datos de la sala, por lo que no hay bloque donde no se lo declara. |
| `recent-key` | cadena | `site` | — | El nombre de las fuentes (`index` , `provider`) almacena las últimas solicitudes de esta persona, la configuración personal de la vista (conectada con `SF.Preferences` `sf-search/<recent-key>`, en el navegador `localStorage` `sf-pref:sf-search/<recent-key>`); da a cada búsqueda de la página web su propia;         íbase sólo por el tiempo de vida de la página. La fuente conectada guarda la suya, y la clave no se lee. |
| `popular` | sí/no | sí | — | Las consultas frecuentes con botones en un campo vacío y con un resultado vacío de los datos (`popular`). Solo funcionan si la fuente ha declarado la posibilidad de `popular`: de lo contrario, no hay bloque. |
| `actions` | sí/no | sí | — | Los resultados que se llevan a cabo en lugar de ir a la página (kind `action`, con una tecla no obligatoria): el grupo de acción rápida en un campo vacío y su grupo de resultados se ejecutan a través de `action.run`. Si deseas estar sobre la capacidad de `actions`, no hay opción de & kline;. |
| `path` | sí/no | sí | — | La ruta del resultado es la segunda línea, llamada. La configuración personal del panel: dónde está el resultado, indica el campo de resultado mismo, por lo que la posibilidad de fuente no está detrás de ella. |
| `keys` | sí/no | sí | — | Ayudas de teclas en el sótano de la ventana: no están disponibles hasta la primera ventana o en la ventana, y no son mayores de tres en una sola línea (selección, el sentido de Enter y Escape en este estado), la tercera está oculta en una ventana estrecha, y no están en la pantalla sensorial. La configuración personal de la barra de herramientas es que las teclas pertenecen a la barra de herramientas, por lo que no es posible hacer cola. |
| `provider` | objeto | `null` | — | Una ruta sencilla: `(query, {scope, signal})` sincrónica que responde a `{groups: [{id, label}], items: [{id, group, title, path, href \| action, icon, shortcut}], popular: [text]}`; también se llama para una consulta vacía (acción rápida y consultas frecuentes). La fuente de `simai.search-port` que se ha incorporado la hace girar y declara `scopes` , `recent` , `popular` y `actions`; la fuente conectada a través de `connect-port` responde en su lugar. |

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
| `open()` | objeto | Abre una ventana con campo vacío; rechazo si la página cancela `sf-search-open`. |
| `close(args: object)` | objeto | Cierra la ventana; rechazo si ya está cerrada o la página anuló `sf-search-close`. |
| `toggle()` | objeto | Abre la ventana si está cerrada y la cierra si está abierta. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-search-open` | objeto vacío | La ventana se abrirá en breve: una solicitud que la página puede cancelar. |
| `sf-search-opened` | objeto vacío | Se abrió la ventana y el foco se colocó en su campo. |
| `sf-search-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | La ventana está a punto de cerrarse, y por qué: el botón de cierre en el campo o la flecha hacia atrás (`close`), Escape en el campo vacío (`escape`), pulsando en la oscuridad (`outside`) o acción y resultado seleccionado (`api`). |
| `sf-search-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Se cerró la ventana, y por qué. |
| `sf-search-navigate` | `{ id: string, href: string, action: string, query: string, group: string }` | El resultado seleccionado (Enter o pulsa): La ventana se cerró, la consulta está grabada; la página que se pasa por sí misma o que ejecuta el acto cancela el evento, de lo contrario el navegador pasa por `href`. El efecto es `action` y no lleva `href`. |
| `sf-search-intent` | `{ intent: "query.change" \| "result.open" \| "result.preview" \| "action.run" \| "recent.forget" \| "recent.clear", payload: object, answer: object }` | El único evento del puerto (`simai.search-port`: lo llama cada mensaje): el panel envió el mensaje, y esto es lo que ha vuelto, sea cual sea la respuesta, `applied`, `refused`, `unavailable` y las respuestas que el panel da. La página puede observar el intercambio sin interferir. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-search>`, contrato `smart.search` versión `1.14.0` |
| Distribución | Lanzamiento de Framework `ui-87018fb0417e` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como un diálogo; el nombre del componente se coloca en el mismo; desde el teclado: `Ctrl/Cmd+K` o `/` abre una ventana fuera del campo de texto; `↓` y `↑` mueven la selección de los resultados; `Enter` abre el campo seleccionado; `Esc` limpia el campo, y en un campo vacío cierra la ventana y devuelve el foco. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/search` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-search` |

## Véase también

- [Capa del sitio web](/es/smart/composite/site-header/) — ubicación del botón de búsqueda en el slot `tools`.
- [Botones](/es/smart/actions/buttons/) — botón de llamada con combinación de teclas.
- Recetas: [Cabecera del sitio](/es/recipes/navigate/site-header/)
