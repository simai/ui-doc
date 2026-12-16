---
title: "Menú de administración"
description: "Navegación del panel de administración mediante un puerto: barra de secciones, columna de la sección activa, búsqueda, favoritos, notificaciones y perfil."
---

# Menú de administración

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.18.0]{variant=outline scheme=on-surface size=1/2}

El menú de administración organiza la navegación en una barra de secciones y una columna para la sección abierta. Incluye la búsqueda, los favoritos, el icono de notificaciones y el perfil. La aplicación decide qué mostrar y qué operaciones permite. El menú solicita esa información y la presenta. Úsalo en interfaces de administración y en otras aplicaciones con un menú lateral. El [encabezado de página](/es/smart/composite/page-header/) muestra el título, el número de registros y las acciones de la página.

**Componente del conjunto `admin`.** Forma parte del conjunto de componentes [`admin`](/es/sets/admin/) del repositorio `simai/ui-admin`, y no del lanzamiento del SIMAI Framework; licencia — [Pro](/es/sets/licence/). Documentación completa del conjunto, esqueleto de la administración y notificaciones — en el sitio web [admin.simai.io](https://admin.simai.io/ru/components/admin-menu/).

## Ejemplo

Selecciona una sección en la barra lateral, abre el buscador con la lupa o con `Cmd+K` o `Ctrl+K`, y marca una fila como favorita con la estrella. Prueba también a cambiar de servidor con el botón cuadrado de la parte superior y a abrir el perfil desde la parte inferior. El registro bajo el ejemplo muestra las solicitudes que el menú envía a la aplicación.

:::example {id="smart-components/admin-menu/overview" label="Menú conectado al puerto" log="sf-admin-menu-navigate sf-admin-menu-query sf-admin-menu-toggle sf-admin-menu-open sf-admin-menu-save sf-admin-menu-read sf-admin-menu-sign-out sf-admin-menu-column-change"}
:::

Las respuestas en los ejemplos las proporciona un host demostrativo cargado en la memoria de la página; la página de trabajo responde desde su propio servidor.

## Uso

### Conectar un conjunto

El elemento se carga cuando la página especifica un conjunto `admin` en el script del núcleo:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

Para fijar la versión, se escribe después del nombre: `data-sf-sets="admin@1.2.2"`. El direccional de la compilación se define en `SF_BOOT_CONFIG.packages.admin` antes del script del núcleo. Más detalles en el apartado [Conexión del conjunto](/es/sets/connect/).

### Puerto de navegación

Puerto — objeto con campos `port`, `version`, `capabilities` y método `raise(intent, payload)`, que devuelve la respuesta de la aplicación. Menú acepta el puerto `simai.admin-navigation-port` de versiones desde `1.0.0` hasta `1.2.0` y lo recibe mediante la acción `connectPort(port)`; rechaza otro puerto. Mientras no esté disponible el puerto, el menú muestra una plantilla de navegación.

`capabilities` enumera lo que puede hacer la aplicación. El menú no se dibuja si no hay posibilidad de control.

| Posibilidad | ¿Qué aparece? | Intenciones |
| :--- | :--- | :--- |
| — | menú y navegación por filas | `navigation.load`, `item.open` |
| `site-switch` | elección del sitio, si hay más de un sitio | `site.switch`, `sites.search` |
| `search` | Ventana de búsqueda [`sf-search`](/es/smart/composite/search/) por `Cmd+K` o `Ctrl+K`: secciones, registros y comandos, grupos de aplicación como filtros, búsquedas recientes, teclas mediante [`sf-kbd`](/es/components/content/kbd/) | `search.query`, `search.choose` |
| `favourites` | estrella en las filas y bloque seleccionado | `favourite.toggle` |
| `menu-profiles` | perfiles de menú y modo de configuración | `view.profile`, `view.create`, `view.rename`, `view.delete`, `view.save`, `view.reset` |
| `notifications` | reloj con número de mensajes no leídos | `notifications.load`, `notifications.read` |
| `preferences` | tema y idioma como configuración del usuario; tema — cadena [`sf-settings`](/es/smart/navigation/settings/) en el menú de perfil | `preference.theme`, `preference.language` |
| `sign-out` | salida al menú de perfil | `session.sign-out` |

La respuesta a la intención — objeto con campo `answer`: `applied`, `refused` o `unavailable`. El error en el menú `raise` considera como respuesta `unavailable`. La respuesta `applied` a `navigation.load` contiene todo el menú: `revision`, `current`, `items`, `favourites`, `profiles`, `rights` y `person`, y para un objeto abierto — su menú `context`. La línea en `items` — `{key, kind, level, label, icon, href, children}`; `kind` toma los valores `root`, `section`, `page`, `divider`, `heading`, `link`, y `level="install"` destaca las filas comunes para todos los sitios. Los contadores en las filas — solo las no leídas y esperadas; el número de registros muestra [Encabezado de página](/es/smart/composite/page-header/).

El cambio de línea en el menú no se ejecuta: eleva `item.open` y después de la respuesta `applied` envía `sf-admin-menu-navigate` con `{key, href}`. La aplicación con su router responde a este evento. La página que no está lista para salir (tiene cambios no guardados) cancela el evento `preventDefault`: la línea actual, la pantalla y el foco permanecen en el mismo lugar. Cada intención se duplica mediante el evento correspondiente al verbo — `sf-admin-menu-open`, `-toggle`, `-save`, `-query` y otros (lista en el catálogo a continuación): mediante este evento, la página detecta que la persona solicitó algo, pero responde solo por el puerto.

Si el elemento seleccionado o los apartados han cambiado fuera del menú — por ejemplo, con una estrella en la cabecera de la página — llama a `refresh()`: el menú volverá a solicitar `navigation.load`.

```js
const menu = document.querySelector('sf-admin-menu');
await customElements.whenDefined('sf-admin-menu');
menu.connectPort({
  port: 'simai.admin-navigation-port',
  version: '1.0.0',
  capabilities: ['search', 'favourites', 'preferences'],
  raise: (intent, payload) => api.adminNavigation(intent, payload),
});

document.addEventListener('sf-admin-menu-navigate', (event) => {
  if (event.detail.href) router.push(event.detail.href);
});
```

### Menú del objeto

Cuando se abre un objeto — servidor, sitio — la aplicación muestra su menú en el campo `context` y el menú se muestra en la segunda columna en lugar del apartado.

:::example {id="smart-components/admin-menu/object" label="Menú del servidor abierto"}
:::

### Incluir la respuesta inicial en la página

El servidor puede imprimir la primera respuesta en `navigation.load` en el aislamiento `data-sf-settings` (configuración `first-answer`): el menú dibuja los apartados inmediatamente, sin plantilla, y el puerto responde posteriormente. El ejemplo a continuación funciona por completo sin puerto.

:::example {id="smart-components/admin-menu/first-answer" label="Menú a partir de la respuesta inicial"}
:::

Mientras no haya respuesta, el conjunto del menú en pantalla amplia ocupa tantas columnas como indicó el servidor en `expected-columns`: `1` — en la página sin sección abierta, `2` — con sección abierta. Al recibir el número correcto del menú, no cambia el ancho después de la respuesta.

### Columna de la sección

Oculta la columna de división del usuario y la muestra ella misma; `Ctrl/Cmd+B` hace lo mismo desde la tecla; la selección se guarda en [el formato personalizado](/es/guide/smart-components/view-preferences/) bajo la clave `sf-admin-menu/main`. A la página le corresponden las acciones `showColumn()`, `hideColumn()` y `toggleColumn()`, y el evento `sf-admin-menu-column-change` con `{open}` indica que la columna se abrió o se cerró.

En una pantalla estrecha, el menú está encerrado, hasta que la página no se cargue `open`: así, el menú abre su propia botón de página.

## Accesibilidad

- Menú — área `navigation`. Asigne a ella un nombre en el idioma de la página mediante `aria-label`, por ejemplo «Secciones de administración»: el valor predeterminado es inglés.
- Filas — enlaces y botones en orden normal `Tab`; `Enter` y `Space` abren la fila o sección.
- Los menús contextuales, tras su apertura, colocan el foco en el primer elemento accesible; `Escape` vuelve a colocar el foco en el botón que abrió el menú.
- `Cmd+K` o `Ctrl+K` (`search-shortcut`) abre la búsqueda sobre la página, y `Escape` cierra sucesivamente la búsqueda, la selección del sitio y el menú de perfil.
- «Listo», `Escape` y «Finalizar configuración» cierran el modo de configuración y devuelven el foco al botón que lo activó.

## Referencia de la API

Esta referencia se genera a partir del manifiesto del componente del paquete `admin` en la versión `admin-5e9efe2d552a`, que usa SIMAI Framework `ui-22467e65a6a9`. Se actualiza con cada versión. Para corregir una descripción, modifica el manifiesto.

Cada atributo tiene una propiedad equivalente en camelCase. Por ejemplo, `search-placeholder` corresponde a `searchPlaceholder`. La propiedad de `template` se llama `templateName`.

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-admin-menu>` |
| Finalidad | Navegación por la administración a través del puerto de navegación de la aplicación: barra de íconos, columna de secciones, búsqueda, favoritos, notificaciones y modo de configuración. |
| Contrato | `smart.admin-menu`, versión `1.18.0` |
| Distribución | conjunto `admin` (`SF_BOOT_CONFIG.packages.admin`) |
| [Ciclo de vida](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | experimental: la API puede cambiar entre versiones |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | `host-required` |
| Conjunto antes de la carga del código | el servidor escribe `data-sf-skeleton="menu"`; no hay el esqueleto propio al cargar los datos ([Caja hasta el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código)) |

### Atributos

- `template` — `string`, por defecto `default`, valores: `default`. Nombre del conjunto de marcado; `default` — incorporado.
- `root-class` — `string`, por defecto vacío. Clases CSS propias para el elemento dibujado.
- `root-style` — `string`, por defecto vacío. Estilos propios para el elemento dibujado, por ejemplo `max-width: 20rem`.
- `search-shortcut` — `string`, por defecto `mod+k`. Tecla que abre la búsqueda desde cualquier lugar de la página; un valor vacío la desactiva.
- `current` — `string`, por defecto vacío. Cadena en la que se encuentra la página, según su clave; vacío — cadena en la que se abre la página.
- `expected-columns` — `integer`, por defecto `2`, valores: desde 1; hasta 2. ¿Cuántas columnas tiene el conjunto del menú en pantalla ancha, mientras la aplicación no responda: `1` — en la página sin sección abierta (por ejemplo, panel de control), `2` — con sección abierta. Al obtener el número correcto del menú, no cambia el ancho tras la respuesta; esto no es un límite.
- `open` — `boolean`, con valor predeterminado `false`. La página lo establece si abre el menú con su propio botón. En teléfonos, el menú se oculta mientras el valor sea `false` (`data-open`). Si se omite fuera de `sf-admin-shell`, el menú ofrece su propio botón «Menú» y un panel deslizante. Dentro de `sf-admin-shell` lo abre el botón de la barra superior.
- `first-level` — `string`, con valor predeterminado `overlay`. Admite `expanded`, `overlay` y `rail`. En un ordenador, `overlay` muestra una barra de iconos. Si dejas el puntero sobre ella durante 300 ms o le das el foco, el primer nivel se despliega sobre el contenido. Se cierra 150 ms después de retirar el puntero. `expanded` muestra nombres e iconos en el flujo de la página. `rail` muestra solo los iconos, con el nombre y el contador en una ayuda emergente. La preferencia «Vista del menú» del perfil tiene prioridad y se guarda en `SF.Preferences`, clave `sf-admin-menu/main`, campo `firstLevel`. En tabletas con `adapt="auto"`, `expanded` se muestra como `overlay` (R10). En teléfonos siempre se usa un panel deslizante (R11). Con entrada táctil, `overlay` se comporta como `rail` (R14). Se refleja en `data-first-level` (`expanded`, `overlay`, `rail` o `drawer`) y `data-resolved`.
- `panels` — `string`, con valor predeterminado `two`. Admite `one` y `two`. `two` muestra el primer nivel junto a la columna de la sección. `one` reúne ambos niveles en un mismo panel. El atributo `branches` determina cómo se abren las filas raíz. El botón de la columna se convierte en un control de fijación que alterna entre el panel expandido y el plegado. La preferencia se guarda por usuario en `sf-admin-menu/main`, campo `collapsed`. Se refleja en `data-panels`.
- `branches` — `string`, con valor predeterminado `inline`. Admite `inline`, `flyout` y `drill`. Solo se aplica al diseño de un panel. `inline` abre las filas raíz en el mismo lugar. `flyout` abre un panel junto a la fila raíz cuando se muestra la barra de iconos (R7). Los modos `expanded` y `overlay` abren las filas en su sitio (R8). `drill` entra en el contenido de la fila raíz y ofrece una fila «Atrás». En teléfonos, `flyout` pasa a `drill` (R12). El diseño de dos paneles ignora el atributo. Se refleja en `data-branches`.
- `side` — `string`, con valor predeterminado `start`. Admite `start` y `end`. Es el borde lógico de la página donde se sitúa el menú y se invierte en los diseños de derecha a izquierda. Las superposiciones y los paneles emergentes se abren hacia el interior de la página, y el panel del teléfono se desliza desde ese borde. Con `side="end"`, `sf-admin-shell` coloca el menú al final de su fila. Se refleja en `data-side`.
- `adapt` — `string`, con valor predeterminado `auto`. Admite `auto` y `none`. Con `auto`, en tabletas de 44rem a 72rem, el modo `expanded` se muestra como `overlay` para dejar más espacio al contenido (R10). Con `none`, el menú conserva el modo configurado hasta alcanzar la anchura de un teléfono. Ambos modos usan un panel deslizante en teléfonos.
- `aria-label` — `string`, por defecto `Admin menu`, valores: no más corto de 1.
- `first-answer` — `object`. La primera respuesta de la aplicación a `navigation.load`, impresa junto con la página (JSON en `data-sf-settings`): el menú se dibuja directamente a partir de él, sin plantilla, y el puerto responde posteriormente.

### Propiedades en el documento de diseño

Un nodo de tipo `smart.admin-menu` en el [documento de diseño](/es/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) admite los siguientes valores:

- Propiedades: `template`, `search-shortcut`, `current`, `expected-columns`, `open`, `first-level`, `panels`, `branches`, `side`, `adapt` y `aria-label`.

Los valores de las propiedades son los mismos que los de los atributos correspondientes y del mismo tipo, tal como se especifica en la lista de atributos: un valor de cadena se escribe como cadena (`"size": "1"`, en lugar de `1` — un número se rechaza con diagnóstico `schema_enum` o `schema_type`), lógico — `true` o `false`.

### Métodos

- `refresh()` — devuelve `object`. Vuelve a leer el menú de navegación de la aplicación después de que algo fuera del menú haya modificado su contenido (estrella en el encabezado de la página). No realiza ninguna acción hasta que se conecte el puerto.
- `toggle(args: object)` — devuelve `object`. Añadir una línea al conjunto de favoritos de una persona o quitarla (`favourite.toggle`). No funciona sin puerto.
- `showColumn()` — devuelve `object`. Mostrar nuevamente la columna de secciones: menú del objeto de página o sección en la que se encuentra la página. Si la columna no tiene nada que mostrar, no se abre nada. Este comportamiento se activa mediante el botón de página «Mostrar columna».
- `hideColumn()` — devuelve `object`. Ocultar la columna de secciones: la barra de herramientas permanece, y la columna no deja espacio en blanco.
- `toggleColumn()` — devuelve `object`. Ocultar la columna abierta o mostrar la oculta — como Ctrl/Cmd+B.
- `setHostPort(host: object)` — devuelve `object`. Conecta la aplicación que responde por el puerto `simai.admin-navigation-port`; después, el menú dibuja la navegación a partir de la respuesta en lugar de una plantilla.
- `connectPort(port: object)` — devuelve `object`. Acción básica de SIMAI Framework `connect-port {port}`: transmite el puerto de navegación, que se almacena como `sfPort`; responde al resultado (`refused other-port` — para otro puerto, `port-unsupported` — para la versión que el menú no acepta). `setHostPort` lo hace igual.

### Eventos

Todos los eventos llegan al elemento mismo y luego se propagan. El verbo en el nombre del evento lo explica el diccionario general: [Nombres y palabras comunes](/es/guide/smart-components/names/). Los eventos básicos del componente se enumeran en el capítulo [Modelo de componente → Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

- `sf-admin-menu-query` — `detail`: `{ kind: "site" | "search", query: string, requestId?: string, intent?: string, payload?: object }`. Se ha realizado una consulta. El campo `kind` indica si corresponde al sitio (`site`) o a una búsqueda (`search`).
- `sf-admin-menu-reset` — `detail`: `{ kind: any, id?: any, intent?: string, payload?: object }`. kind view.
- `sf-admin-menu-navigate` — `detail`: `{ id: any, key: string, href: string|null, region?: boolean }`. La aplicación ha aceptado `item.open`. El evento permite navegar con el enrutador de la aplicación en lugar de seguir la dirección de la respuesta. Si hay cambios sin guardar, la página puede llamar a `preventDefault`: se conservan la fila actual, la pantalla y el foco, y tampoco se abre el enlace del menú del registro. Si el usuario confirma después, la página navega por su cuenta e indica la fila mediante `current`. Si no se cancela el evento, esa fila pasa a ser la actual.
- `sf-admin-menu-refresh` — `detail`: `{ kind: string, intent: string, payload: object, reason?: string|null, site?: any }`. El menú ha solicitado a la aplicación que ejecute `navigation.load` o `notifications.load`.
- `sf-admin-menu-open` — `detail`: `{ kind: string, intent: string, payload: object, id: any, href?: string|null, group?: string|null }`. Se solicitó `item.open`, `site.switch`, `view.profile` o `search.choose`.
- `sf-admin-menu-toggle` — `detail`: `{ kind: string, intent: string, payload: object, id: any, on: boolean, layer?: "overlay" | "drawer" | "flyout" | "inline", open?: boolean, source?: "user" | "method" | "adapt" }`. Solicita `favourite.toggle` con `kind: "favourite"`. Al abrirse o cerrarse un nivel de la vista, informa `kind: "layer"`, el nivel `layer`, si está abierto (`open`), el origen (`source`) y el `id` de la fila raíz que abre un panel emergente o una rama en el mismo lugar. En superposiciones y paneles deslizantes, `id` vale `null`.
- `sf-admin-menu-save` — `detail`: `{ kind: string, intent: string, payload: object, values?: object, id?: any, revision?: number|null }`. Se solicitó el guardado de la preferencia o `view.save`.
- `sf-admin-menu-create` — `detail`: `{ kind: string, intent: string, payload: object }`. Se solicitó `view.create`.
- `sf-admin-menu-rename` — `detail`: `{ kind: string, intent: string, payload: object, id: any, title: string }`. Se solicitó `view.rename`.
- `sf-admin-menu-delete` — `detail`: `{ kind: string, intent: string, payload: object, ids: array }`. Se solicitó `view.delete`.
- `sf-admin-menu-read` — `detail`: `{ kind: string, intent: string, payload: object, ids: array }`. Solicitado `notifications.read`: `ids` — claves leídas (vacío — todas); `payload` — `{keys, all}` del puerto.
- `sf-admin-menu-sign-out` — `detail`: `{ kind: string, intent: string, payload: object }`. Se solicitó `session.sign-out`.
- `sf-admin-menu-column-change` — `detail`: `{ open: boolean }`. El usuario o la página ha mostrado u ocultado la columna de secciones. `open` indica si está visible. La elección se guarda por usuario en `SF.Preferences`, con la clave `sf-admin-menu/main` y el campo `second`.
- `sf-admin-menu-layout` — `detail`: `{ firstLevel: "expanded" | "overlay" | "rail" | "drawer", branches: "inline" | "flyout" | "drill" | "column", panels: "one" | "two", side: "start" | "end", collapsed: boolean, resolved: array, source: "user" | "adapt" | "method" }`. La disposición del menú ha cambiado. El campo `resolved` contiene los identificadores de las reglas que modificaron los valores configurados. `source` es `user` si el cambio proviene de «Vista del menú» en el perfil, de Cmd/Ctrl+B o del control de fijación. Es `adapt` si cambian la anchura o el método de entrada, y `method` si la página modifica el panel deslizante con `open`. El evento se emite a partir del primer cambio de disposición.
- `sf-host-port-request` — `detail`: `{ component: object, context: object }`. Al conectarse, preguntarle a la página por el puerto de la aplicación. La página que responda con el puerto `simai.admin-navigation-port` obtiene el menú; la página que no responda nada muestra un esqueleto del menú hasta que se conecte al puerto. Método anterior: la página transmitía el puerto a través de `connectPort({port})`; el evento se envía hasta el 2026-12-01.

### Accesibilidad

- Rol: navegación (`navigation`).
- Nombre accesible: obligatorio.
- Teclas: `Tab`, `Enter`, `Space`, `Escape`.
- Foco: al abrirse un menú contextual, el foco pasa al primer elemento disponible. Escape devuelve el foco al botón que abrió el menú. Tab y Mayús+Tab cierran el menú y continúan la navegación desde ese botón. Si el foco está fuera del menú, se mantiene donde está. «Listo», Escape y «Finalizar configuración» cierran el modo de configuración y devuelven el foco al botón que lo abrió.

### Marcado mínimo

```html
<sf-admin-menu aria-label="Admin menu" expected-columns="2"></sf-admin-menu>
```

### Código fuente

- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu`
- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu/rule.js#name=cl-admin-menu`

## Véase también

- [Encabezado de la página](/es/smart/composite/page-header/) — encabezado de la página junto al menú.
- [Representación de propiedades](/es/sets/view/properties/) — tarjeta de registro del conjunto `view`.
- [Administración](/es/sets/admin/) — conjunto `admin`: composición, lanzamiento y conexión.
- [Documentación del conjunto `admin`](https://admin.simai.io/) — esqueleto de la administración, notificaciones y menú.
- [Menú de Administración](/es/components/internal/admin-menu/) — clases del SIMAI Framework, sobre las que se basa el menú.
