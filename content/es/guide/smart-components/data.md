---
title: "Datos del servidor"
description: "Cómo consultar y modificar datos del host mediante puertos y adaptadores, gestionar la primera respuesta, revalidar datos, leer datos de la página con data-sf-source, paginar y resolver conflictos."
---

# Datos del servidor

Los datos proceden de la aplicación que aloja el componente, por ejemplo Larena, una solución de Bitrix o una aplicación de chat. El componente solicita operaciones mediante los verbos del vocabulario del Framework. Un adaptador generado convierte esas operaciones en peticiones al puerto del anfitrión.

## Puerto

Un componente que comunica con un anfitrión declara su puerto:

```json
"port": {"id": "simai.dataview-port", "version": "1.14",
         "contract": "contracts/ports/simai.dataview-port/1.14.0/port.json"}
```

- Las acciones utilizan verbos del vocabulario como `refresh`, `save`, `delete`, y `load-more`.
- **La compilación genera un adaptador por puerto.** El adaptador traduce verbos y sus cargas en intenciones de puerto, proporcionando `sequence`, el objeto `query`, `revisions` por ID de registro, y `action_id`. Traduce las respuestas del puerto de nuevo a respuestas de vocabulario.
- El adaptador maneja la construcción de todas las solicitudes de puerto para el componente.
- La página pasa el puerto a través de la acción base `connect-port {port}`. Cada componente Smart lo expone a través de `connectPort(port)` y almacena el puerto en la instancia.

```js
const orders = document.querySelector('#orders');
orders.connectPort({ port: window.app.dataViewPort });
```

### Puertos dentro de una composición

El entorno de ejecución maneja `connect-port` en una composición. La composición almacena el puerto y lo transmite a cada parte descendiente cuyo manifiesto declara el mismo puerto `id`, independientemente de la profundidad. Las piezas añadidas posteriormente también reciben el puerto, incluidas las roles por registro, las piezas restauradas por `if`, y las piezas iniciadas cuando se abre un contenedor.

- La página pasa cada puerto una vez al composición de nivel superior.
- Una pieza que nunca recibe su puerto devuelve `unavailable` con la razón `port-not-connected`.
- Las operaciones de lectura de reglas actúan sobre datos. La propagación de puertos ocurre fuera de las reglas.

La prueba de pantalla de administrador tiene cuatro partes, con puertos anidados en un o dos niveles dentro de composiciones. Sin propagación, la página tendría que conectar cada pieza individualmente.

Los nombres de intención de puerto siguen formando parte del contrato versionado con el servidor. Renombrar uno para que coincida con un verbo de vocabulario requeriría una nueva versión mayor de puerto.

### Puerto declarado en un elemento

Una lista normalmente espera a que cargue su código antes de solicitar datos del anfitrión. En una página fría, esto puede tomar varios segundos, con la respuesta del puerto llegando aún más tarde. Si la página conoce la solicitud inicial de la lista, declara el puerto directamente dentro del elemento usando un islote de JSON:

```html
<sf-view id="list" aria-label="Catálogo">
  <script type="application/json" data-sf-port>{
    "port": "simai.dataview-port",
    "version": "1.12.0",
    "url": "/admin/catalog/port",
    "capabilities": ["row-actions", "count-on-request"],
    "first": {"intent": "query.change",
              "payload": {"query": {"filters": {}, "search": "", "sort": [], "page": 1, "per_page": 20}}}
  }</script>
  …vista inicial del elemento…
</sf-view>
```

| Campo | Propósito |
|:---|:---|
| `port` | ID de puerto requerido. |
| `version` | Versión de puerto. El elemento rechaza versiones que no admite. |
| `url` | Dirección URL del puerto para el transporte estándar: un mismo origen `POST {intent, payload, page}` con cookies y una respuesta en formato JSON. Sin `url`, el registro de puertos de la página proporciona el puerto. |
| `capabilities` | Permite el puerto. El elemento puede renderizarlos antes de recibir una respuesta, por lo que su primer render ya tiene los controles finales. |
| `first` | La primera llamada del elemento como `{intent, payload}`, omite `sequence` y `reason`. Para un transporte específico de producto, `body` proporciona el cuerpo de la solicitud tal como está. |
| `connect` | Establece en `false` para que Core inicie la llamada y permita que el adaptador propio de la página conecte el puerto. |
| `csrf` | Con `"meta:<name>"`, envía el contenido de `<meta name="<name>">` en el encabezado `X-CSRF-TOKEN`. |

Core utiliza `SF.EarlyPort` para manejar la declaración:

1. **Envía la primera llamada en cuanto inicie el Core.** Para los elementos de la página inicial, la llamada comienza con DOMContentLoaded, antes de cualquier código de componente. El cargador lee los elementos añadidos posteriormente cuando los encuentra.
2. **Conecta el puerto.** Una vez definido el elemento, Core pasa el puerto a través de `connect-port` en la misma tarea. No se requiere código en la página. Core deja intacta la conexión ya proporcionada por la página.
3. **Entregar la respuesta temprana una vez.** La primera llamada del elemento con esa intención recibe el resultado inicial solo si el puerto ID, la versión, la intención y la carga útil coinciden, la llamada se inició hace menos de 10 segundos y la página no se restauró desde la caché de retroceso / avance. La comparación de carga útil clasifica las claves e ignora `sequence` y `reason`. De lo contrario, el elemento realiza su solicitud normal y aborta cualquier llamada inicial aún en vuelo.
4. **Carga este elemento primero.** El cargador prioriza su regla, sus partes anidadas y sus dependencias. La base los define en un lote separado.

La isla permanece en el DOM para que el elemento pueda leer las capacidades y la solicitud inicial. JSON inválido, la ausencia de `port` o un valor no de tipo cadena para `url` genera un aviso en la consola. Luego, el elemento espera a que la página conecte un puerto.

**Solicita solo lo que la página conoce.** Asegura que el tamaño de página mostrado por la paginación coincida con el orden y filtros que el servidor almacena para el usuario. Si una preferencia solo existe en el navegador, como un tamaño de página en `localStorage`, omite `first`. Un desacuerdo implica una solicitud adicional, pero nunca muestra filas provenientes de una consulta diferente. En el entorno de prueba, las filas aparecieron entre 0,3 y 0,7 segundos más temprano en red de 4G rápida con throttling de 4× CPU, usando una sola solicitud al host.

Un producto con su propio transporte mantiene su adaptador. Coloca `"connect": false` en la isla y suministra `first.body` y `"csrf"` según sea necesario. El núcleo inicia la llamada. Antes de enviar una solicitud, el adaptador verifica una respuesta anticipada:

```js
SF.EarlyPort.register('simai.dataview-port', adapter); // una isla sin url obtiene el puerto aquí

const early = SF.EarlyPort.take({port, version, url, intent, payload});
const answer = (early && await early) || await post(intent, payload);
```

Para detalles de implementación, consulta `docs/developer/early-port.md` en simai/ui-source.

### Primera respuesta y revalidación en segundo plano

La página puede incluir la primera respuesta de la lista como una isla `first-answer` en `sf-view`, usando el formato de respuesta del puerto. Luego, la lista funciona incluso antes de que el puerto se conecte.

- **Las capacidades están disponibles antes de la respuesta** a través de la declaración de puerto o `capabilities` junto con `first-answer`. El primer renderizado tiene el diseño final, por lo que la revalidación no reconstruye la barra de herramientas ni las filas.
- **La revalidación repite la solicitud incorporada por la página.** Utiliza la consulta original en lugar de reconstruirla a partir de la respuesta.
- **Una respuesta no modificada deja el DOM intacto.** El componente compara versiones, o compara registros, cantidad y columnas cuando las versiones no están presentes.
- **Una respuesta diferente actualiza solo los registros modificados**, coincidiendo mediante `id` en un marco. El bloque permanece montado, sin esqueleto intermedio.
- **Las búsquedas y los filtros preservan la altura del bloque de registro** mientras espera. Los registros anteriores se atenúan y marcan `aria-busy`. El contenido cambia en un marco.

Incorporar la primera respuesta aumenta el tiempo hasta el primer byte si el servidor debe obtenerla. Una solicitud de 400 ms añade 0.4 segundos. Cuando el servidor no dispone previamente de la respuesta, declarar el puerto puede entregar las mismas filas más rápidamente. En la página de almacenamiento de Larena, el re-renderizado durante la revalidación aumentó el desplazamiento de diseño de 0.13 a 0.32. La revalidación en segundo plano elimina ese aumento adicional.

**Datos no solicitados.** Un puerto puede enviar un bloque de respuesta, un nuevo mensaje o progreso en una tarea prolongada. El adaptador lo entrega al componente que posee el puerto. El componente escribe sus valores y informa sobre la actualización a través de los eventos de flujo descritos a continuación. El evento `change` está reservado para acciones del usuario. Cada emisión inicia un turno con una cadena de causas vacía.

## Origen de datos

En una composición, la pieza asignada al rol `source` proporciona datos. Los ejemplos utilizan el nombre ilustrativo `sf-source`. Este etiqueta no se incluye en la entrega. La pieza toma `collection`, `query`, `filters`, `sort`, `page`, y `page-size`, consulta al anfitrión a través del puerto, aplica solo la respuesta más reciente (`concurrency: latest` para lecturas), y calcula el estado de los datos. Emite eventos por datos no solicitados y por actividad de flujo.

| Valor de origen | Clave de composición | Significado |
|:---|:---|:---|
| `items` | `items` | Registros. |
| `total` | `total` | Cantidad de registros. Un valor de `null` significa que aún no ha sido contado. |
| `total-exact` | `total-exact` | `false` si `total` es aproximado. |
| `has-more` | `has-more` | Si hay más registros disponibles. El origen calcula este valor. |
| `state` | `state` | Estado de los datos. |
| `message`, `reason` | `message`, `reason` | Mensaje del anfitrión y código de razón para cualquier respuesta distinta a `applied`. |

- `page` es un número de página basado en uno y `page-size` es la cantidad de registros por página. Ambos son números, como los proporcionados por `sf-pagination`. La paginación basada en cursor lee la clave del registro `cursor`.
- `sort` es una lista de `[{key, direction}]`, con la columna principal primero, como se devuelve por el puerto de vista de datos.
- Una nueva consulta mantiene la página actual a menos que una regla devuelva la lista a la página uno.

Un componente sin efecto secundario `network` no realiza llamadas a red. Recibe datos a través de un puerto de origen o anfitrión.

## Datos de la página: `data-sf-source`

Las listas y la búsqueda pueden obtener los datos por sí mismas, sin código en
la página: el atributo `data-sf-source` nombra un origen en el servidor, y el
componente lo lee en el Formato de datos de SIMAI Framework (`sf.data` 1.0).
Esto lo admiten
[`sf-list`](/es/smart/content/list/), [`sf-list-feed`](/es/smart/content/list-feed/),
[`sf-pagination`](/es/smart/navigation/pagination/), [`sf-tree`](/es/smart/navigation/tree/),
[`sf-menu`](/es/smart/navigation/menu/), [`sf-gallery`](/es/smart/content/gallery/)
y [`sf-search`](/es/smart/composite/search/).

```html
<meta name="sf-data-endpoint" content="/data">

<sf-list id="orders" label="Pedidos" data-sf-source="orders"></sf-list>
<sf-pagination data-sf-for="orders" page-size="20"></sf-pagination>
```

- **Dirección del servidor**: el atributo `data-sf-endpoint` del elemento o, si
  no existe, `<meta name="sf-data-endpoint">` de la página. Las peticiones se
  envían con `POST` a esa dirección.
- **El código de datos solo se carga con el atributo.** Una página sin
  `data-sf-source` no lo descarga y se dibuja como antes; los datos pasados
  mediante propiedades y métodos funcionan como siempre.

### Primera porción en la página

El servidor puede imprimir la primera respuesta directamente en el elemento,
como un islote `<script type="application/json" data-sf-data>`. Contiene la
petición, su clave `request_key`, la respuesta y la descripción del origen. El
componente toma el islote una sola vez, en lugar de la primera petición con la
misma clave, y no envía nada. El islote solo se lee como JSON y nunca se
ejecuta; el componente lee únicamente su propio islote: el que está dentro de
él o aquel cuyo id indica su `data-sf-data`.

```html
<sf-list label="Correos" data-sf-source="letters" data-sf-endpoint="/data">
  <script type="application/json" data-sf-data>
    {"request_key": "sq1:…", "request": {"format": "sf.data/1.0", "op": "read", "source": "letters"},
     "response": {"format": "sf.data/1.0", "answer": "applied", "locale": "ru",
       "records": [{"id": "m1", "subject": "Factura de diciembre", "from": "Contabilidad"}],
       "schema": {"revision": "s1", "fields": {"subject": {"type": "string"}, "from": {"type": "string"}}},
       "view": {"title_field": "subject", "columns": [{"field": "from", "role": "caption"}]},
       "page": {"size": 20, "has_more": false}, "echo": {"page": {"size": 20}},
       "cache": {"key": "sd1:…", "tags": ["src:letters"], "scope": "public"}}}
  </script>
</sf-list>
```

`request_key` lo calcula el servidor según las reglas del formato; una lista
cuya clave de primera lectura es distinta no toma el islote y consulta al
servidor.

### Qué campo muestra qué

Un registro del origen se convierte en fila, elemento de menú, nodo de árbol o
mosaico según los roles: `title` es el nombre, `link` la dirección, `image` la
imagen, además de `caption`, `icon`, `badge` y `description`.

- Los roles los define el propio origen en su vista (`view.title_field`,
  `view.columns[].role`).
- Sin vista, la dirección es el primer campo de tipo `url`, la imagen el primer
  campo de tipo `file` y el nombre el primer campo de tipo `string`.
- La página redefine cualquier rol con el atributo
  `data-sf-fields="title:name link:url image:photo"`. Un rol con un campo que no
  existe en el esquema se omite.

### Paginación junto a la lista

`sf-pagination` con `data-sf-for="<id>"` sigue el origen del elemento con ese
id: muestra sus páginas, y el cambio de página, «Mostrar más» y el cambio de
tamaño de página leen el mismo origen. La primera lectura de esa lista es la
página de la paginación: su `page-size` y su página actual. Una nueva consulta
devuelve la paginación a la primera página. Un elemento con su propio
`data-sf-source` no lee el atributo `data-sf-for`.

### Estados de la primera lectura

| Qué pasa con el origen | Qué se ve |
|:---|:---|
| primera página en camino | indicador de carga en lugar del estado vacío: esqueleto de filas en `sf-list`, fila con spinner en el feed, el menú, el árbol y la galería; el componente tiene `aria-busy` |
| respuesta sin registros | el [estado vacío](#estado-vacío) habitual, no un error |
| origen no disponible (`unavailable`, fallo de red) | error «No se pudo cargar …» con el botón «Reintentar» |
| sin acceso (`forbidden`) | «Acceso denegado», sin reintento |
| otro rechazo | el mensaje del servidor, sin reintento |
| fallo cuando ya se muestran registros | los registros se mantienen y no se muestra lo nuevo |

«Reintentar» vuelve a mostrar la carga y lee la misma petición. El componente
avisa de la pulsación con el evento `<etiqueta>-retry`; el origen
`data-sf-source` repite la lectura por sí mismo y, sin él, la petición la repite
el anfitrión. Cancelar el evento deja el error.

Los mismos estados están disponibles sin origen: el anfitrión activa la carga
con el ajuste `loading` y el error con el método `loadFailed({kind, text})`,
donde `kind` es `error` (con «Reintentar»), `no-access` o `refused` (mensaje
`text`). Los datos siguientes (`setItems`, `items`) quitan el error.

`sf-pagination` sin datos no dibuja páginas: no las conoce, y una suposición
mostraría una página que no existe. Si sigue a otro elemento, el error y
«Reintentar» los muestra ese elemento.

### Búsqueda desde un origen

`sf-search` con `data-sf-source` se responde a sí mismo desde el origen si la
página no ha conectado su propio puerto:

- las palabras escritas se envían como `query.search` y una respuesta tardía se descarta;
- un registro se convierte en resultado según los mismos roles: `title`, `link`,
  `image`, `caption` (la ruta), `description` (un fragmento de texto), `icon`, `badge`;
- el tipo de resultado es el campo del rol `kind` (`data-sf-fields="kind:type"` o
  el rol en la vista del origen) o, si no, el campo `kind` de tipo `string` o `enum`;
- si el origen indica que hay más registros, la fila «Todos los resultados» lleva
  a la dirección `data-sf-more` con la consulta `q=`;
- los grupos de filtro aparecen solo cuando el origen admite `aggregate` y la
  página ha nombrado el campo de grupo con el atributo `data-sf-scope-field`;
- las consultas recientes se guardan en los ajustes personales del origen
  (`search_recent`) si el origen admite `settings`; si no, en el mismo lugar
  que en los orígenes de búsqueda integrados.

La búsqueda desde un origen no tiene consultas frecuentes, corrección de
erratas, vista previa ni comandos: para eso hace falta un puerto de búsqueda
propio ([Origen de resultados propio](/es/smart/composite/search/#su-fuente-de-resultados)).

## Respuestas del anfitrión

El anfitrión devuelve una de las cuatro respuestas posibles para cada solicitud.

| Respuesta | Significado | Código HTTP de Larena |
|:---|:---|:---|
| `applied` | La operación se realizó correctamente. | 200 |
| `conflict` | El registro ha cambiado. La respuesta proporciona su versión actual. | 409 |
| `refused` | Se denegó el permiso o los datos son inválidos. La respuesta incluye un motivo. | 422 |
| `unavailable` | El anfitrión no respondió o la capacidad no está disponible. | Otros estados, como 503 |

El origen traduce las respuestas del anfitrión a estados de datos. Las comparaciones de razones tratan a los guiones y guiones bajos como equivalentes. Por ejemplo, `access-denied` y `access_denied` representan la misma razón porque el anfitrión de referencia y Larena utilizan separadores diferentes.

El lado de espera registra un quinto resultado localmente:

- **`cancelled`** significa que el usuario dejó de esperar, que una ejecución más reciente reemplazó a la ejecución actual, o que la instancia fue eliminada de la página. La cancelación salta `otherwise` y deja el estado de la lista inalterado.
- El lado de espera también proporciona dos códigos de razón: `busy` con `refused` cuando `drop` descarta una solicitud durante una ejecución anterior, y `timeout` con `unavailable` cuando el tiempo de espera supera su `timeout`.

## Siete estados de los datos

El estado de los datos siempre es uno de `idle`, `loading`, `ready`, `empty`, `error`, `refused` o `unavailable`. El componente muestra cada estado por sí mismo.

| Respuesta del anfitrión | Estado |
|:---|:---|
| `applied` con registros | `ready` |
| `applied` sin registros | `empty` |
| `refused` con ninguna razón o una razón de acceso (`forbidden`, `access_denied`, `scope_denied`, `*_access_denied`, `*_scope_denied`) | `refused` |
| `refused` con otro motivo, como `query_invalid`, `sort_invalid`, `settings_invalid`, o `view_unknown` | `error` con el puerto del anfitrión `message`. La barra de herramientas y la consulta permanecen disponibles. |
| `unavailable` (`collection_unavailable`, `capability-not-provided`) | `unavailable` |
| Fallo de red o código HTTP 5xx | `error` |

:::diagram {engine=mermaid title="Siete estados de los datos: de loading a uno de cinco estados según la respuesta del anfitrión; una nueva solicitud o un reintento vuelve a loading"}
flowchart LR
    idle(["idle"]) -- "solicitud" --> loading(["loading"])
    loading --> ready(["ready — hay registros"])
    loading --> empty(["empty — no hay registros"])
    loading --> refused(["refused — sin acceso"])
    loading --> error(["error — error o fallo"])
    loading --> unavailable(["unavailable — el anfitrión no respondió"])
:::

- `idle` significa que no se ha realizado ninguna solicitud. `loading` significa que el componente está esperando una respuesta.
- “Cargar más” combina `has-more` con una operación de `load-more` en progreso.
- Si el acceso a una conversación abierta se revoca, `refused` también borra los borradores y mensajes no enviados en el feed y en el compositor de mensajes.

### Estado vacío

Cuando llega una respuesta sin contenido que mostrar, los componentes de datos utilizan el mismo bloque [estado vacío](/es/smart/feedback/empty-state/), `<sf-empty-state>`. Aparece un esqueleto mientras se espera la solicitud. Una vez que llega la respuesta, se reemplaza el esqueleto por registros o por un estado vacío. El componente elige la razón según la respuesta del anfitrión y los filtros y búsquedas actuales. La aplicación no requiere configuración adicional.

| Estado de datos | Razón (`kind`) | Acción |
|:---|:---|:---|
| `refused` | `no-access` | Ninguno |
| `error`, `unavailable` | `error` | “Retry” repite la solicitud. |
| `empty` con una búsqueda activa o filtros | `nothing-found` | "Borrar búsqueda", "Restablecer filtros" o "Borrar búsqueda y filtros", según lo que esté activo. |
| `empty` sin búsqueda ni filtros | `no-data` | "Crear" si la aplicación permite la creación. |

- **Diseño completo.** Las tablas, paneles y páginas completas utilizan un ícono, encabezado, explicación y acciones. El tamaño se adapta al anfitrión. El encabezado es por defecto un encabezado semántico de nivel tres. Configura `heading-level` para cambiarlo.
- **Diseño compacto.** Los menús, las opciones desplegables y los resultados de búsqueda utilizan `layout="inline"` o `size="1/3"`. El diseño ocupa una línea en altura, equivalente a un control de tamaño 1/2, sin encabezado y con como máximo un enlace de acción. Para un `listbox` o `menu`, colócalo fuera del elemento de lista para que la navegación con teclas de flecha lo salte.
- Las cadenas predeterminadas siguen el idioma de la página, por ejemplo “Aquí no hay nada aún”, “No se encontró nada”, “Acceso denegado” y “No se pudo cargar”.
- Los lectores de pantalla anuncian “No se encontró nada” y los errores de forma amable. Un error que sigue a una acción del usuario se anuncia inmediatamente (`role="alert"`). Los componentes que gestionan sus propios anuncios establecen `live="off"` en el estado vacío.

## Cambios y conflictos

Las mutaciones reciben las mismas cuatro respuestas: `applied`, `conflict`, `refused`, o `unavailable`.

**Las mutaciones** son verbos que modifican los datos del anfitrión: `save`, `delete`, `create`, `rename`, `archive`, `restore`, `move`, `apply`, `submit`, `retry`, `attach`, `detach`, `answer`, `rate`, y `read`. Otros verbos obtienen datos o actúan localmente. Nunca utilices `concurrency: latest` para una mutación. El anfitrión puede haber aplicado ya el cambio cuando se aborte la solicitud.

- Cada mutación incluye el registro `revision` para comparación e intercambio. Los reintentos mantienen la **revisión original**. Las mutaciones en bloque envían `revisions` por ID de registro.
- `client-key` es el identificador estable de la mutación. Reintentar con la misma clave identifica la misma mutación. La fuente genera la clave.
- **Una revisión por registro.** Las secciones comparten la revisión del registro. `group.load` devuelve la revisión completa del registro, y `group.save` la compara. Al guardar contra una revisión anterior se devuelve `conflict` con la actual. El puerto `simai.property-view-port` y el conjunto `view` con su `sf-view-properties` siguen este contrato. Para un anfitrión sin `group-load`, el componente utiliza `record.load` una vez por revisión. Véase [Sección de un registro](/es/guide/smart-components/first-paint/#una-sección-por-registro).
- Una respuesta `conflict` incluye la revisión actual. Si el puerto omite esta información, como sucede con el puerto de vista de datos 1.12, el origen vuelve a cargar la lista.
- Un conflicto en masa incluye `conflicts [{id, current-revision}]`. Un conteo modificado se informa en `current-total`. Larena envía `conflicts` como un objeto de tipo `{id: revision}`. La fuente acepta cualquiera de los dos formatos.
- Una respuesta `refused` con `confirm_required` incluye `confirm {summary, digest}`. Después de que el rol `confirm` responda, vuelve a ejecutar la mutación con `confirm: <digest>`. Esto también se aplica a lotes de `apply`.

## Dos formatos de respuesta

La fuente acepta ambos formatos de respuesta utilizados por los puertos:

```json
{"answer": "applied", "reason": null, "message": null,
 "data": {"records": [], "total": 1240, "total_exact": false, "has_next": true, "next_cursor": null}}
```

```json
{"answer": "conflict", "record": {"id": "42"}, "revision": "7", "errors": [], "reason": "stale", "message": "El registro ha cambiado"}
```

El puerto de vista de datos utiliza el primer formato. El puerto de vista de propiedades utiliza el segundo, formato plano. Las solicitudes de vista de datos incluyen `sequence` y un objeto `query`, ambos rellenados por el adaptador.

## Flujos de datos

Los respuestas de IA en streaming, las subidas de archivos y las tareas de larga duración comparten un ciclo de vida. El componente que mantiene el puerto emite los siguientes eventos. Cada uno lleva el registro `id`.

| Event | Label | Significado |
|:---|:---|:---|
| `begun {id}` | Iniciado | El flujo comenzó. La bandera `growing` del registro es verdadera. |
| `chunk {id, …}` | Fragmento | Más texto llegó, o una subida o tarea informó `done` y `total`. |
| `completed {id}` | Completado | El flujo completo finalizó correctamente. |
| `failed {id, reason, message}` | Fallido | El flujo terminó con un error. |
| `cancelled {id}` | Cancelado | El usuario detuvo el flujo o finalizó el alcance de la instancia. |

:::diagram {engine=mermaid title="Ciclo de vida de un flujo: inicio, fragmentos, un único final — completado, fallido o cancelado"}
flowchart LR
    start(["begun"]) --> growing["Escritura en curso — llegan fragmentos chunk, growing activado"]
    growing -- "completed" --> done["Completado"]
    growing -- "failed" --> failed["Fallido"]
    growing -- "cancelled" --> cancelled["Cancelado"]
:::

- El evento de inicio es `begun`. El elemento base ya utiliza `started` para indicar que la composición ha iniciado dicho elemento.
- Exactamente uno de `completed`, `failed`, o `cancelled` finaliza el flujo y establece `growing` en falso. La lista permanece `ready` durante todo el tiempo. El registro en crecimiento está marcado como `aria-busy`.
- Una acción como `submit` o `attach` responde cuando el flujo comienza. Las reglas que dependen de su final escuchan por `completed`, `failed` o `cancelled`.
- `cancel {id}` pide al anfitrión que deje de producir datos. Si el anfitrión no posee esta capacidad, el componente deja de esperar, ignora los fragmentos siguientes y finaliza el flujo localmente con `cancelled`.
- Cada bloque actualiza un registro por ID. La revisión del registro aumenta con cada bloque, o la lista indica `changes: content`. Véase [Grandes conjuntos de registros](/es/guide/smart-components/entries/#grandes-conjuntos-de-registros).
- Cada bloque entrante inicia su propio turno.

**Chat.** Chat distingue entre esperar una respuesta del asistente y generarla. `stop {conversation, id?}` significa “detener la espera”. Después de `applied`, la fuente deja de mostrar nuevos fragmentos, el registro recibe `wait: stopped` y el flujo finaliza localmente con `cancelled`. El servidor puede seguir generando la respuesta. Para detener la generación misma, solicita `cancel {id}` a través de la capacidad de puerto `reply-cancel`. El campo `wait` acepta `delayed`, `stopped`, `network` o `none`. Un valor `null` se trata como `none`.

## Recuentos aproximados («~N»)

Cuando `total-exact: false`, muestra el número aproximado de registros con un tilde inicial, como en “~1.240 registros”. Una acción sobre todos los registros que coincidan con un filtro requiere un conteo confirmado, filtros aplicados y la capacidad `bulk-under-filter`. No puede ejecutarse mientras el conteo sea aproximado.

## Véase también

- [Assemblies](/es/guide/smart-components/assemblies/) explica cómo las claves conectan la fuente con la lista.
- [Reglas](/es/guide/smart-components/rules/) abarcan la espera por el anfitrión, la toma de decisiones basada en una respuesta y el manejo de ejecuciones concurrentes.
- [Nombres y vocabulario ](/es/guide/smart-components/names/) describe verbos y sus respectivos propósitos de puerto.
