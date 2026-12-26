---
title: "Ajustes"
description: "Presenta interruptores, opciones y controles deslizantes en un panel compacto, junto a un botón o en el flujo de la página."
---

# Ajustes

:badge[sf-settings]{value=1.13.4 variant=outline scheme=on-surface size=1/2}

Usa un panel de ajustes dedicado para opciones que se modifican en el momento, como el tema y el tamaño del texto de un lector, la densidad de una tabla o los sonidos de un chat. Cada opción se representa con una entrada que contiene su valor. La página aplica la elección, por ejemplo, activa el tema oscuro o compacta la tabla. Si solo hay una o dos opciones junto a otros comandos, usa filas con valor en un [Menú contextual](/es/smart/navigation/context-menu/).

## Ejemplo

:::example {id="smart-components/settings/overview" label="Ajustes" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## Marcado

Proporciona una lista `items` a través de un bloque JSON renderizado en el servidor dentro del elemento o en la propiedad `settings.items = [...]`. Coloca el botón de control dentro del elemento sin el atributo `slot`.

```html
<sf-settings look="drill" label="Ajustes de lectura">
  <sf-button-icon icon="tune" appearance="ghost" scheme="on-surface" size="1/2" aria-label="Ajustes de lectura"></sf-button-icon>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "theme", "type": "choice", "text": "Tema", "icon": "contrast", "value": "system", "options": [
        {"id": "system", "text": "Predeterminado del sistema", "icon": "computer"},
        {"id": "light", "text": "Claro", "icon": "light_mode"},
        {"id": "dark", "text": "Oscuro", "icon": "dark_mode"}]},
      {"id": "sound", "type": "switch", "text": "Sonido", "icon": "volume_up", "value": true}
    ]}
  </script>
</sf-settings>
```

El campo `type` determina la fila.

| `type` | Fila | `value` |
|:---|:---|:---|
| `switch` | Etiqueta e interruptor | `true` o `false` |
| `choice` | Etiqueta y `options: [{id, text, icon?}]` | `id` de la opción seleccionada |
| `range` | Etiqueta, deslizador y número. Soporta `min`, `max`, `step` y `unit`. | Número |
| `color` | Color actual y nombre. Abre los tonos de la paleta y el color personalizado. Soporta `options` y `custom`. | Nombre de la sombra (`blue`) o `#rrggbb` |
| `heading` | Título de sección | — |
| `separator` | Divisor | — |
| `group` | Ajustes en `items` bajo un encabezado `text` | — |

Cada configuración tiene un `id` para eventos y métodos, `text`, y opcional `icon`, `caption` (una línea adicional), y `disabled`. El valor se almacena en la configuración misma. Lee todos los valores actuales a través de `values` como un mapa tal como `{theme: 'dark', font: 'm', sound: true}`.

El componente utiliza [Menú contextual](/es/smart/navigation/context-menu/) para sus filas, interruptores, opciones, deslizadores y comportamiento por teclado. Las variables públicas del menú se aplican al panel.

## Variantes

### Apariencia

`look` • `drill` predeterminado • [referencia de atributos](#atributos)

Usa `look` para organizar las mismas configuraciones de dos maneras, o elige `panel` para un panel dedicado de configuraciones de lista. El nombre anterior `tiles` se acepta como `drill` hasta el 1 de enero de 2027. Sus interruptores se muestran en filas.

#### Navegación por niveles

El estilo predeterminado muestra el valor actual debajo de cada etiqueta y una flecha al final. Presiona una fila para abrir sus opciones dentro del mismo panel con una acción de regreso. Las opciones ocupan el ancho completo del panel. Un relleno suave marca la opción seleccionada sin un marcador. Los interruptores permanecen en sus propias filas. Utiliza este diseño para muchas o opciones largas, como tema, idioma o tamaño de texto.

:::example {id="smart-components/settings/drill" label="Entrar en una subsección" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### Diseño por filas

El etiquete inicia la fila y el control la cierra. Opciones breves, un interruptor o un deslizador permanecen visibles sin abrir un nivel más profundo. Usa este diseño para presentaciones en tabla o lista.

:::example {id="smart-components/settings/rows" label="Filas" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### Panel de ajustes de la lista

`look`, `apply`, `search` • [referencia de atributos](#atributos)

Usa `look="panel"` para filtros, columnas y ordenación en una lista o tabla. Coloca su control de apertura dentro de `sf-settings`. El panel se abre debajo del botón encima de la página, o como una hoja de fondo en móviles.

- **Secciones o pestañas.** Los grupos (`type: 'group'`) forman secciones dentro de una misma área de desplazamiento. Si el panel tiene búsqueda y un grupo contiene una lista de campos, los grupos pasan a ser pestañas.
- **Lista de campos.** Usa `type: 'fields'` para una lista larga, como columnas de una tabla. Un campo marcado muestra un relleno en tono claro y una marca de verificación al final. Con `sortable`, reordena usando el tirador inicial o `Alt` y las teclas de flecha. Con `pinnable`, fija los campos al principio.
- **Búsqueda.** Usa `search` para un campo arriba de las filas que filtra mientras escribes. Consideralo si hay diez o más filas.
- **Aplicando cambios.** Con `apply="instant"` (predeterminado), los cambios se aplican inmediatamente y el pie de página ofrece Reset. Con `apply="button"`, los cambios permanecen en el panel hasta aplicarlos (N), como en un filtro. Cerrar sin aplicarlos los descarta.

:::example {id="smart-components/settings/panel" label="Filtro y columnas" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-open sf-settings-close" log_console=true log_open=false}
:::

```html
<sf-settings look="panel" apply="button" label="Filtro">
  <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filtro"></sf-button>
</sf-settings>
```

### Tamaño

`size` • valor predeterminado `1` • [referencia de atributos](#atributos)

Nivel de la escala de tamaños del menú: `1` (predeterminado) da filas de 40 px y `1/2`, de 32 px. Una pantalla densa la define la región (consulta «Densidad» más abajo), no `size`. El ancho del panel no depende del tamaño.

:::example {id="smart-components/settings/sizes" label="Tamaños 1/2 y 1" preview=sandbox}
:::

### Densidad

`data-sf-density` • [densidad](/es/guide/size-and-type/density/)

Con densidad compacta (`data-sf-density="compact"` en la raíz de la pantalla o
del panel), las filas del panel bajan un nivel junto con los botones y los campos. No hay un
atributo de densidad propio; un `size` explícito prevalece sobre la densidad. En el
móvil ambas muestras son iguales: allí la densidad no tiene efecto.

:::example {id="smart-components/settings/density" label="Normal y compacta" preview=inline}
:::

## Estados

### Desactivado

Coloca `disabled` en un ajuste para deshabilitar su fila. Los teclas de flecha saltean dicho elemento y su valor permanece sin cambios. En una opción de selección, `disabled` afecta solo a esa opción.

:::example {id="smart-components/settings/state-disabled" label="Desactivado" preview=sandbox}
:::

## Comportamiento

### Junto a un botón o en el flujo de la página

Con un control de apertura, el panel se abre encima de la página. Proporciona el botón como contenido no anclado (`trigger` slot), o usa `for` con uno o más IDs de elementos de página separados por espacios. El panel se abre debajo de su botón en la capa superior de la página, sin interferir con el corte de desplazamiento del contenedor. `Escape` o hacer clic fuera cierra el panel y restablece el foco en el botón.

```html
<sf-button id="table-view-settings" icon-start="tune" text="Ver"></sf-button>
<sf-settings for="table-view-settings" look="rows" label="Vista de tabla">…</sf-settings>
```

:::example {id="smart-components/settings/for" label="Botón" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

Sin un botón ni `for`, el panel permanece abierto en el flujo de la página, como en un panel lateral o en una página de configuración.

### Tema y color

`type: color` • [referencia de atributos](#atributos)

Coloca el tema y el color de acento en un mismo menú compacto. La fila de colores comienza con el tono actual y muestra el nombre del color debajo de la etiqueta. Abre la lista para ver diez tonos de paleta y el color personalizado. Al hacerlo, el menú se cierra y se abre [Color](/es/smart/forms/color/) en su vista personalizada. Su valor es un nombre de tono (`blue`) o color personalizado (`#00838f`). Asigna `options` para una paleta personalizada o `custom: false` para eliminar el color personalizado.

El menú contiene valores. La página aplica el tema con `theme-light` o `theme-dark` en su región y aplica el paleta generado por `SF.ThemePalette`. Consulta la pestaña de JavaScript.

:::example {id="smart-components/settings/theme-color" label="Tema y color en un menú de ajustes" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

### Anchura

Todos los tres diseños tienen un ancho predeterminado de 280 px. Etiquetas largas se envían a una línea siguiente. Valores largos muestran un punto de interroguación con el texto completo en un tooltip. Establece `--sf-context-menu-inline-size` para cambiar el ancho.

:::example {id="smart-components/settings/long" label="Nombres y valores largos" preview=sandbox}
:::

### Móvil y escritorio

`device` • `auto` predeterminado • [referencia de atributos](#atributos)

Usa `devices: ['phone']` o `devices: ['desktop']` en un elemento, opción o campo para mostrarlo solo en ese diseño. Los elementos ocultos mantienen sus valores en `values`, en reseteos y en `remember`. El menú utiliza `phone` cuando el espacio disponible es inferior a 600 px en el contenedor más cercano o en la página si no existe ninguno, y `desktop` a partir de 600 px o más. Consulta [Pantallas táctiles](/es/guide/size-and-type/touch-screens/). Un anfitrión puede especificar `device="phone"` o `device="desktop"` explícitamente.

Usa una lista de campos con `phoneSwitch: true` para columnas de escritorio y teléfono. El checkbox controla la visibilidad en escritorio. Un interruptor separado "En teléfono" controla el valor `phone`. Ambos comparten el mismo orden. El valor de la opción se convierte en `[{id, checked, pinned, phone}]`. Una opción con `phoneSwitch: false`, como una columna del sistema, reserva el espacio del interruptor pero omite el interruptor. Su objetivo táctil mide 44 px en un dispositivo táctil.

:::example {id="smart-components/settings/phone-columns" label="Columnas en escritorio y en móvil" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

```js
settings.items = [{type: 'group', text: 'Columnas', items: [{
  id: 'columns', type: 'fields', text: 'Columnas', sortable: true, phoneSwitch: true,
  options: [
    {id: 'title', text: 'Pedido', checked: true, phone: true, sortable: false, phoneSwitch: false},
    {id: 'client', text: 'Cliente', checked: true, phone: true},
    {id: 'manager', text: 'Responsable', checked: true},
  ],
}]}, {id: 'nowrap', type: 'switch', text: 'Mantener el texto en una línea', value: false, devices: ['desktop']}];
```

### Cambiar un valor

Un cambio de usuario emite primero una solicitud, luego una notificación.

| Event | Cuándo se emite |
|:---|:---|
| `sf-settings-change` | El usuario pide un cambio antes de que el valor se escriba. Cancelable. `{id, value, previous, item}` |
| `sf-settings-changed` | El valor se escribe y se muestra. `{id, value, previous, item}` |
| `sf-settings-reset` | Un usuario solicita los valores declarados originalmente. Cancelable. |

Aplica la configuración en respuesta a `sf-settings-changed`. Para aprobación del servidor, anula `sf-settings-change` y llama a `setValue` cuando el servidor la acepte. Hasta entonces, la fila muestra su valor anterior. Los eventos del menú interno permanecen dentro del componente.

```js
settings.addEventListener('sf-settings-change', async (event) => {
  event.preventDefault();
  const {id, value} = event.detail;
  if (await save(id, value)) settings.setValue(id, value);
});
```

El servidor de ejemplo acepta todos los cambios excepto la activación de las notificaciones por empuje. Ese interruptor permanece apagado.

:::example {id="smart-components/settings/server" label="Servidor" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### Métodos

| Método | Descripción | Resultado |
|:---|:---|:---|
| `setValue(id, value)` | Escribe una configuración sin emitir eventos. | `applied`, o `refused` con `not-found` o `invalid` |
| `setAll(values)` | Escribe un mapa `{id: value}` sin emitir eventos, por ejemplo cuando se restablecen las preferencias. | `{outcome: 'applied', count}`, o `refused` con `not-found` si no hay IDs que coincidan |
| `show(id)` | Abre el popup, navega hasta la configuración en modo `drill` y enfócala. | `applied`, `refused` con `not-found`, `unavailable` con `no-trigger`, o `cancelled` si la apertura fue cancelada |
| `reset()` | Pide `sf-settings-reset`, restaura los valores declarados y emite `sf-settings-changed` para cada configuración cambiada. | `{outcome: 'applied', count}` o `cancelled` |

Los valores declarados son aquellos originalmente proporcionados en `items` por la página.

:::example {id="smart-components/settings/api" label="Métodos" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### Recordar la selección

Usa `remember="<name>"` para guardar valores bajo `sf-settings/<name>` en `SF.Preferences`. El navegador los almacena en `localStorage` bajo `sf-pref:sf-settings/<name>`. Un host de preferencias de usuario registrado con `SF.Preferences.useHost` también los recibe. Los valores se escriben después de cada cambio y se restablecen antes del primer dibujo sin flash ni eventos. Lee `values` después de que el elemento se defina.

```js
await customElements.whenDefined('sf-settings');
applyTheme(settings.values.theme);
```

Cambia un ajuste y selecciona Redraw. Un nuevo elemento con los mismos valores predeterminados declarados muestra los valores guardados.

:::example {id="smart-components/settings/remember" label="Valores" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## Accesibilidad

- El panel es un menú nombrado por `label`, que por defecto muestra el texto localizado “Configuraciones”. Los interruptores usan `menuitemcheckbox`, las opciones `menuitemradio` y los deslizadores `slider`.
- El control de apertura recibe `aria-haspopup="menu"` y `aria-expanded`. Al abrir el popup, se pone el foco en la primera fila. Al cerrar, se restaura el foco en el botón. Los paneles en línea mantienen el foco en el lugar.
- `↓` y `↑` pasan de fila en fila. `Home` y `End` llegan al primero y al último. `Enter` y `Space` alternan, seleccionan una opción o abren opciones en `drill`. `→` entra a un nivel. `←` y `Escape` suben. En el nivel superior `Escape` cierra el popup. En un deslizante, `←` y `→` ajustan en un paso. `Tab` sale del panel y cierra un popup.
- Da un solo icono a un `aria-label`, como en los ejemplos.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `look` | string | `drill` | `drill`, `rows`, `panel` | Disposición de los ajustes. Con drill, el valor actual aparece debajo del nombre con una flecha. Las opciones se abren en el mismo panel y se puede volver al nivel anterior. Con rows, el nombre aparece al principio y el control al final: opciones discretas, un interruptor o un deslizador. Si las opciones no caben junto al nombre, la fila cambia a drill. Con panel, los ajustes de vista de una lista tienen su propio panel. Los grupos forman secciones en un único contenido desplazable. Si hay buscador y algún grupo contiene una lista de campos, se muestran como pestañas. Un campo marcado tiene fondo claro y una marca en el borde final; una opción de selección única usa solo el fondo. En escritorio se abre un cuadro de diálogo y en el teléfono, un panel inferior. Hasta el 1 de enero de 2027 se admite tiles como nombre anterior de drill (C176 (5)): sus interruptores se muestran en filas y se emite un único aviso si la página solicita avisos de obsolescencia. Las disposiciones de menú también usan un panel inferior en el teléfono (C157 (5)). |
| `apply` | string | `instant` | `instant`, `button` | En modo panel, instant aplica cada cambio al momento: emite change y después changed, y el pie ofrece el botón de restablecimiento. Con button se guardan los cambios pendientes hasta pulsar «Aplicar (N)». Entonces se emiten los eventos y se cierra el panel. N cuenta los campos marcados y los interruptores activados. Restablecer recupera los valores declarados en el panel. Al cerrar se descartan los cambios pendientes. Las demás disposiciones aplican cada cambio de inmediato. |
| `search` | boolean | false | — | Una búsqueda sobre las filas del panel (C106 (7), C30 R071: un ajuste, nunca por el número de filas; los documentos lo recomiendan desde diez filas): un encabezado sobre el cuerpo; las filas se filtran mientras se escribe en el campo -- sin distinción de mayúsculas, variantes de e se tratan igual, en el texto, título y palabras clave de la fila. Con ello, un grupo que contiene la lista de campos convierte los grupos en pestañas. Abajo del campo entran las filas |
| `size` | string | `1` | `1/2`, `1` | La barra del menú: filas de 40 px a 1 (el valor predeterminado: un sitio y los documentos tienen el tamaño habitual; la compactitud depende de la densidad de la región, data-sf-density = "compacto"), de 32 px a 1/2. Un valor de fila (el valor bajo el nombre) crece según su línea. |
| `for` | string | vacío | — | El id de un elemento de página, o varios separados por espacios, que abre el panel cuando se presiona; el slot de control de apertura es la otra forma. Sin ninguno de los dos, el panel no está abierto en el flujo de la página. |
| `remember` | string | vacío | — | Guarda el objeto de ajustes completo después de cada cambio y recupéralo antes de la primera visualización. La clave de preferencias es `sf-settings/<name>` y la clave del navegador es `sf-pref:sf-settings/<name>`. El elemento anfitrión también recibe las preferencias del usuario. El formato público JSON asocia cada identificador con un valor: un booleano, el identificador de una opción, un número, el nombre de un tono, un color hexadecimal o una lista ordenada de campos con la forma `[{id, checked, pinned}]`. Antes de dibujar la página, el sitio puede llamar a `sfPreference('sf-settings/<name>')` desde la cabecera (PREPAINT_READER en `core/js/preferences.js`) para leer el mismo objeto o null. |
| `device` | string | `auto` | `auto`, `phone`, `desktop` | Disposición en la que se muestran los elementos (estudio S-A, SF.device) del núcleo). Con auto se mide el contenedor de tamaño más cercano al elemento o, si no existe, la página. Por debajo de 600 px se usa phone y a partir de 600 px, desktop. Si el anfitrión ya conoce su disposición puede indicar phone o desktop directamente. Un elemento con devices solo aparece en las disposiciones indicadas. |
| `label` | string | — | — | Nombre accesible del panel. Por defecto, “Configuraciones” en el idioma local. |
| `apply-count` | number | — | — | Sustituye N en Aplicar (N) por un entero no negativo cuando el número de páginas cumple condiciones fuera del panel. De lo contrario, el panel cuenta los campos comprobados y los interruptores habilitados. |
| `close-label` | string | — | — | Nombre del botón de cierre para popups y paneles dentro de `sf-modal`, `sf-drawer` o `<dialog>` sin que tengan su propio botón de cierre. Por defecto, será el texto localizado “Cerrar”. |
| `reset-label` | string | — | — | Texto del botón de reinicio del pie de página. Por defecto se encuentra en “Reset”. |
| `search-placeholder` | string | — | — | Buscar nombre rápido y accesible. Defaults to localized “Find.” |
| `empty-text` | string | — | — | Lo que el panel dice cuando la búsqueda no encuentra fila; "No hay resultados" / "No se encontró nada" en el idioma de la página cuando no se establece |
| `pin-label` | string | — | — | Para un botón de fijación de una fila no fijada, mostrar un tooltip y un prefijo de nombre accesible, por ejemplo “Fijar: fecha de vencimiento”. Por defecto, será el texto localizado “Fijar”. |
| `unpin-label` | string | — | — | Acción en una fila fija. Por defecto se encuentra en “Unpin”. |
| `move-label` | string | — | — | Instrucciones para una lista ordenable. Por defecto, muestra el texto localizado: “Usa Alt junto con Flecha Arriba y Flecha Abajo para reordenar.” |
| `items` | array | `[]` | — | Cada ajuste tiene su propio valor. Los interruptores admiten booleanos. Una selección guarda el ID de la opción. Cada opción tiene `id`, `text` y, opcionalmente, `icon` y `swatch`. El campo `swatch` acepta un color CSS o un par `{light, dark}`. Un color válido aparece como un círculo antes del nombre en cualquier presentación y prevalece sobre el icono. Los colores no válidos se omiten. Los intervalos admiten min, max, step y unit. Los colores aceptan el nombre de un tono o #rrggbb. La paleta predeterminada tiene diez tonos; admite options y custom: false y puede abrir sf-input-color en la vista personalizada. Los encabezados tienen text, los separadores dividen filas y los grupos admiten text e items. Los ajustes aceptan icon, caption y disabled; también se pueden deshabilitar opciones. Se ignora el antiguo indicador tile. Pasa los datos como propiedad o mediante JSON generado en el servidor. En modo panel, las opciones de las listas de campos admiten id, text, checked, pinned y disabled. sortable habilita un tirador y los atajos Alt+flecha. pinnable mantiene al principio los campos fijados. El valor es una lista ordenada `[{id, checked, pinned}]`. Las opciones de una selección también se pueden ordenar y fijar, por ejemplo en las plantillas de filtros guardados. El fondo indica la selección; el tirador va al principio y la chincheta al final. El valor sigue siendo el ID elegido. Los eventos arrange y arranged comunican el orden como `[{id, pinned}]`. Con sortable: false o pinnable: false, las opciones fijas conservan su posición y reservan el espacio del tirador o de la chincheta. Los elementos, los hijos de un grupo, las opciones de campo y las de selección admiten devices: ["phone"] o ["desktop"] junto con SF.device para ocultarlos en otras disposiciones sin perder sus valores. Con phoneSwitch: true cada campo incluye además el interruptor «En el teléfono» y produce `[{id, checked, pinned, phone}]`. Una opción con phoneSwitch: false reserva el espacio sin mostrar el interruptor. |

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
| `setValue(args: object)` | object | Escribe el valor de un setting en su elemento: la respuesta de la página a un cambio cancelado, o un valor restaurado al cargar. No lanza nada. Lo rechaza con no encontrado cuando ningún elemento lleva el id, con inválido cuando el elemento no puede contener el valor. |
| `setAll(args: object)` | object | Escribe un mapa de valores -- {id: value} -- en los elementos que tengan esos ids: un panel recuperado desde el almacenamiento en una sola llamada. No lanza nada. Se rechaza con no encontrado cuando ningún id del mapa corresponde a un elemento. |
| `show(args: object\|string)` | `Promise<object>` | Lleva el foco directamente a la fila de un ajuste. Si es un panel emergente, lo abre junto al control de apertura. En la vista drill abre los niveles intermedios. Devuelve refused con not-found si ningún elemento tiene el ID indicado, unavailable con no-trigger si falta el control de apertura del panel o cancelled si se canceló la apertura del menú. |
| `reset()` | object | Vuelve a poner los valores declarados -- los valores que los elementos llevaban cuando la página les dio -- después de preguntar reset; change sale una vez por cada configuración que se movió. Un oyente que cancela reset mantiene los valores actuales |
| `open(args?: object)` | `Promise<object>` | Abre el panel emergente de la vista panel junto al primer control de apertura, igual que al pulsarlo. Si los grupos se muestran como pestañas, el índice determina cuál se activa, incluso si el panel ya estaba abierto. Devuelve refused con not-popup para otras vistas o para un panel integrado en el flujo de la página, unavailable con no-trigger si falta el control de apertura o cancelled si la página cancela la apertura. |
| `close()` | object | Cierra el panel mostrando el popup abierto como un script (cierra con razón mediante API, cancelable); cuando se deja caer un borrador de apply="button". Rechazado con no-abierta cuando no está abierto; cancelado cuando la página cancela el cierre. |

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres siguen el [vocabulario compartido](/es/guide/smart-components/names/). Para los eventos del elemento base, consulta [Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

| Event | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-settings-change` | `{ id: string, value: any, previous: any, item: object }` | Una persona pide cambiar un valor: la solicitud, enviada antes de que se escriba el valor. Cancelada, no cambia nada y la fila mantiene el valor anterior hasta que la página responde con setValue |
| `sf-settings-changed` | `{ id: string, value: any, previous: any, item: object }` | La realidad: el valor se escribe en su elemento, la fila lo muestra y recuerda que lo ha mantenido. La página aplica esta configuración aquí. reset lo activa una vez por cada configuración que ha movido; setValue y setAll no generan nada. |
| `sf-settings-reset` | objeto vacío | Los valores declarados se devuelven (la acción de reinicio): la petición. Cancelada, los valores actuales permanecen |
| `sf-settings-open` | objeto vacío | Un panel de popup de apariencia="panel" pide abrir (su control de apertura, mostrar): la solicitud, enviada antes de que se dibuje. Si se cancela, permanece cerrado. Los demás tipos abren sus internos sf-menu-context, que envían su propia apertura. |
| `sf-settings-opened` | objeto vacío | El panel emergente de look="panel" está abierto y dibujado |
| `sf-settings-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | El panel de popup con look="panel" pide cerrarse: con escape, fuera (un clic fuera), cerrar (el botón de cierre, el control de apertura nuevamente) o mediante API (Aplicar, tab fuera, un script); si no se ha guardado, indica un borrador del botón de aplicar="button" que ha movido algo. Si se cancela, permanece abierto. Un panel en flujo que está dentro de la ventana de una página lo pide también cuando se presiona su botón de cierre (razón cierre, C438 (1)); si no se cancela, la ventana se cierra por sí misma. |
| `sf-settings-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | El panel de tipo "panel" está cerrado; para un panel en una ventana de la página, la ventana acordó cerrarse mediante su botón de cierre (razón cierre) |
| `sf-settings-arrange` | `{ id: string, order: array, previous: array, value: any, item: object }` | El usuario pide un reordenamiento o cambio de fijación para una opción ordenable o fijable en un panel, como plantillas de filtros. Cancela antes de escribir para mantener el orden. En modo de botón, el evento se dispara al aplicar. Para listas de campos, el orden forma parte del valor y se usa "change" y "changed" en su lugar. |
| `sf-settings-arranged` | `{ id: string, order: array, previous: array, value: any, item: object }` | El hecho: el nuevo orden de la opción se escribe en sus opciones y las filas lo muestran; recuerde que mantiene los valores solamente (la opción elegida), no el orden |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-settings>`, contrato `smart.settings` versión `1.13.4` |
| Distribución | Versión del framework `ui-87018fb0417e` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | El servidor reserva espacio mediante un bloque provisional (`data-sf-skeleton="block"`). Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Menú con nombre y un punto de enfoque. Las flechas, Home y End desplazan entre filas. Enter o Space alternan, seleccionan o abren una lista anidada. Derecha introduce y izquierda o Esc regresa. Izquierda y derecha ajustan los deslizadores. En la parte superior, Esc cierra el panel y restablece el foco en el control de apertura. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/settings` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-settings` |

## Véase también

- [Menú contextual](/es/smart/navigation/context-menu/) proporciona el panel y las filas de valor subyacentes para menús que también contienen comandos.
- [Selector de idioma](/es/smart/navigation/language/) proporciona un control de lenguaje de sitio separado.
- [Botones de icono](/es/smart/actions/icon-buttons/) puede abrir el panel.
- Receta: [Barra de herramientas de la lista](/es/recipes/find/list-toolbar/)
