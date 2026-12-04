---
title: "Composiciones"
description: "Cómo componer componentes mediante claves con un único responsable de escritura, valores derivados, roles, enlaces, listas fijas, visibilidad condicional y disposiciones."
---

# Composiciones

Una composición es un componente formado por otros componentes, como una pantalla, una tarjeta o un panel. Por dentro se organiza en **piezas**, **datos** y **reglas**. Hacia el exterior expone la misma interfaz de cuatro partes que cualquier otro componente. Aquí se describen los datos, roles, enlaces, disposiciones y límites de la composición, así como el ámbito de cada instancia. Las reglas se explican en su propia página.

Para crear una composición, defínela en un manifiesto y regístrala con `SF.Assembly.define(manifest, {layouts, lang})`. Luego podrás usar su etiqueta en la página como cualquier otro componente. La distribución aún no incluye composiciones listas para usar. Las etiquetas `sf-record-list`, `sf-source`, `sf-search-field`, `sf-field-group` y `sf-contact-row` son ilustrativas.

## Ejemplo de una lista de registros con búsqueda

```json
{
  "id": "smart.record-list",
  "tag": "sf-record-list",
  "version": "1.0.0",
  "kind": "assembly",
  "family": "list",
  "settings": {"collection": {"type": "string"}},
  "values": {
    "selected": {"type": "string", "value": "chosen"},
    "total": {"type": "number", "value": "total"}
  },
  "events": {"open": {"carries": {"id": "string"}}},
  "actions": {"refresh": {}},
  "keys": {
    "collection": {"type": "string", "writer": "parent"},
    "query": {"type": "string", "writer": "search"},
    "items": {"type": "list", "writer": "source"},
    "total": {"type": "number", "writer": "source", "nullable": true},
    "state": {"type": "state", "writer": "source"},
    "chosen": {"type": "string", "writer": "logic", "initial": ""}
  },
  "roles": {
    "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
    "source": {"part": "sf-source", "bind": {"settings.collection": "collection", "settings.query": "query",
                                             "values.items": "items", "values.total": "total", "values.state": "state"}},
    "list": {"part": "sf-view-table", "bind": {"settings.items": "items", "settings.state": "state"}}
  },
  "layouts": {"default": {"file": "layout.default.html"}},
  "rules": [
    {"id": "r-open", "on": "list.open",
     "steps": [{"set": "chosen", "to": {"from": "id"}}, {"emit": "open", "with": {"id": {"from": "id"}}}]},
    {"id": "r-refresh", "on": "outside.refresh", "steps": [{"do": "source.refresh"}]}
  ]
}
```

:::diagram {engine=mermaid title="Composición «lista de registros»: las piezas escriben y leen datos, la regla determina cuándo actuar"}
flowchart TB
    subgraph links["Enlaces: una pieza escribe en la clave, otra la lee"]
        direction LR
        search["Búsqueda"] --> query(["query"]) --> source["Origen"] --> items(["items"]) --> list["Lista"]
    end
    subgraph moment["Regla r-open: al abrir un registro"]
        direction LR
        rule{{"set chosen — emit open"}} --> chosen(["chosen"])
        rule --> out["Salida: evento open"]
    end
    list -- "evento open" --> rule
:::

Cuando el usuario escribe, el campo de búsqueda escribe `query`. La fuente recibe la nueva consulta y escribe `items`, y la lista se vuelve a renderizar. Los enlaces gestionan esta secuencia completa. Las reglas gestionan eventos individuales: cuando se abre un registro, se recuerda su ID y se notifica al padre. Cuando el padre pide un refresco, se pide a la fuente que se actualice.

El playground de ui-admin utiliza este enfoque para crear una pantalla completa con menú, encabezado de página, lista de registros y panel de registro que incluye secciones cargadas de forma lazy. La lista soporta búsqueda, filtros, ordenamiento, paginación y vistas guardadas. Sus tres composiciones pasan la validación y todos los 35 escenarios en el navegador sin necesidad de JavaScript específico para cada pantalla.

## Un responsable de escritura por clave

Un componente declara sus claves. Cada clave tiene un tipo y exactamente **un propietario** que la escribe.

| Propietario | Quién escribe la clave |
|:---|:---|
| Nombre de rol | La pieza que está en ese rol, a través de un enlace desde uno de sus valores. |
| `parent` | El padre. La clave representa una configuración en la propia composición. |
| `logic` | Las reglas de la composición. Studio los llama a una variable. |
| `derived` | Sin escritor. Ea composición calcula la clave a partir de otras claves. |

- Una clave propiedad de `logic` requiere un valor de tipo declarado de `initial`. Su etiqueta proviene de `keys.<key>` en el archivo de idiomas.
- El tipo `state` almacena uno de siete estados de datos: `idle`, `loading`, `ready`, `empty`, `error`, `refused` o `unavailable`.
- Escribir una clave no declarada, escribir una clave desde fuera de su propietario o escribir un valor de tipo incorrecto hace que el entorno de ejecución rechace y registre la escritura.
- Cada instancia de composición tiene sus propias claves. Dos composiciones pueden utilizar los mismos nombres de forma independiente.

## Claves derivadas

Una clave puede calcularse a partir de otras claves:

```json
"keys": {
  "kind":       {"type": "enum", "values": ["person", "company"], "writer": "choice"},
  "is-company": {"type": "boolean", "writer": "derived",
                 "from": {"left": {"key": "kind"}, "op": "eq", "right": {"value": "company"}}},
  "total":      {"type": "number", "writer": "derived",
                 "from": {"sum": [{"key": "subtotal"}, {"value": 300}]}},
  "request":    {"type": "object", "writer": "derived",
                 "from": {"object": {"query": {"key": "query"}, "page": {"key": "page"}}}}
}
```

- `from` es una lectura o condición construida a partir de las operaciones que soportan los reglamentos, como `sum`, `object`, `choose`, `eq` o `all`. Véase [Lecturas y sus fuentes](/es/guide/smart-components/rules/#lecturas-y-sus-fuentes). No existen expresiones arbitrarias, funciones ni bucles. Para cálculos adicionales, utiliza un valor calculado en un componente `behaviour.js` o deja que el anfitrión realice el trabajo.
- Los componentes, reglas y padres no pueden escribir directamente una clave derivada.
- El entorno de ejecución calcula las claves derivadas después de aplicar las escrituras de un turno y antes de propagar los resultados a través de enlaces. Todos los componentes, por lo tanto, ven un estado coherente. Un resultado no modificado no se propaga nuevamente.
- Las claves derivadas no tienen efectos secundarios. La validación rechaza ciclos entre ellas.
- Si dos reglas responden al mismo evento estableciendo un indicador en `true` o `false`, expresa la condición una sola vez como una clave derivada.

:::diagram {engine=mermaid title="Formulario con dependencias: la selección escribe en kind, la clave derivada is-company activa el campo de identificación fiscal"}
flowchart LR
    choice["Selección: persona o empresa"] --> kind(["kind"])
    kind --> derived{{"is-company — kind es igual a company"}}
    derived --> flag(["is-company"])
    flag -- "if" --> inn["Identificación fiscal"]
:::

## Roles y conexiones

Un **enlace** mantiene el estado sincronizado. Conecta una clave a la configuración de un componente para lectura, o el valor de un componente a una clave para escritura. Un componente insertado posteriormente recibe inmediatamente el valor actual. Los valores iguales no se envían dos veces.

| Entrada en `bind` | Dirección |
|:---|:---|
| `"settings.<setting>": "<key>"` | Clave → configuración de pieza |
| `"values.<value>": "<key>"` | Valor de la pieza → clave. La pieza posee la clave. |

- Cada enlace se verifica contra la interfaz de la pieza.
- Una pieza puede ocupar un rol solo si soporta los enlaces de dicho rol.
- Los componentes lecturan y escriben claves y realizan solicitudes desde reglas. No se llaman directamente entre sí ni escuchan los eventos del otro.

Un rol acepta los siguientes campos:

| Campo | Propósito |
|:---|:---|
| `part` | Etiqueta de parte, opcionalmente fijada a una versión principal, como `"sf-view-table@2"`. |
| `accepts` | Interfaz que debe implementar el componente, como `"map-view@1"`. |
| `bind` | Enlaces a teclas. |
| `settings` | Constantes de configuración pasadas al componente. |
| `start` | Cuando comenzar con la pieza. Consulta [Primer renderizado y carga diferida](/es/guide/smart-components/first-paint/). |
| `if`, `hidden` | Cuando eliminar o ocultar el componente, según lo descrito a continuación. |
| `each` | Repite el rol para cada registro en una lista. |

```json
"roles": {
  "inn":    {"part": "sf-input", "settings": {"name": "inn", "required": true}},
  "search": {"part": "sf-search-field", "bind": {"values.query": "query"}},
  "source": {"part": "sf-source", "bind": {"settings.query": {"key": "query", "debounce": 250}}},
  "map":    {"accepts": "acme-map-view@1", "part": "acme-map@1", "bind": {"settings.points": "points"}}
}
```

- **Ajustes constantes.** Un rol puede pasar valores fijos, como `"settings": {"name": "inn", "required": true}`. Cada ajuste se valida contra la interfaz del componente, just como un enlace. Coloca texto visible para el usuario en el archivo de idioma de la composición bajo `roles.<role>.settings.<setting>`. El componente lo recibe en su propio idioma. Para textos que provienen de datos, como un nombre de registro o un mensaje del anfitrión, enlaza el ajuste con la clave que lo contiene.
- **Listas fijas.** Para opciones, pestañas fijas y columnas de tabla, especifica únicamente valores y claves, como en `"options": [{"value": "open"}, {"value": "won"}]` y `"columns": [{"key": "title"}]`. Almacena los etiquetados en el archivo de idiomas. Consulta [Etiquetas para listas fijas](/es/guide/smart-components/language/#etiquetas-de-las-listas-fijas).
- **Enlaces debounced.** Un enlace puede retrasar la entrega: `{"key": "query", "debounce": 250}`. El valor de la clave cambia inmediatamente. La pieza recibe el valor después de 250 ms sin que ocurran cambios adicionales. El único operador de enlace es `debounce`.
- **Versión mayor de parte.** Asocia una versión mayor con `"part": "sf-view-table@2"`. Al momento de cargar, el entorno de ejecución rechaza una versión mayor diferente y reporta `major-mismatch` con ambas versiones. Véase [Fingerprint del contrato](/es/guide/smart-components/folder/#huella-del-contrato).
- **Lectura de varios valores juntos.** Si una pieza necesita varios valores al mismo tiempo, únela a una clave de valor de objeto con un único propietario. Esto evita coordinar varias claves con propietarios diferentes.
- **Roles basados en interfaz.** Usa `"accepts": "<interface>@<major>"` para verificar la declaración de un componente `implements`, de la misma manera que se hace con el contenido de un slot. Una pieza de un paquete de partner puede unirse a una composición a través de un rol basado en interfaz o a través de un slot. Consulta [Paquetes de partner y de proyecto](/es/guide/smart-components/packages/).

## Mostrar y ocultar piezas

```json
"roles": {
  "inn":  {"part": "sf-input", "if": "is-company", "settings": {"name": "inn", "required": true}},
  "note": {"part": "sf-input-textarea", "hidden": "!has-note"}
}
```

| Campo | Efecto | Cuándo usarlo |
|:---|:---|:---|
| `if` | Mientras sea falso, elimina la pieza del DOM, los valores enviados del formulario y la validación. La instancia mantiene su estado para cuando se devuelva. Las reglas de su rol no se ejecutan mientras esté ausente. | La pieza es irrelevante, por ejemplo, un campo de identificación fiscal de empresa para un individuo. |
| `hidden` | Mientras sea verdadero, mantiene la pieza en el DOM con el atributo `hidden` y deshabilita todos los campos de formulario dentro de él. Estos campos ni envían valores ni bloquean la entrega. | El usuario puede devolver la pieza inmediatamente. |

- `if` y `hidden` reciben una clave booleana o su negación, `!<key>`.
- Hacer que `if="<key>"` esté activo en un elemento de diseño aplica la condición a todos los roles dentro de él.
- Un campo oculto solo con CSS puede still enviar un valor vacío o bloquear la submission con un error que el usuario no pueda ver. Usa `if` o `hidden` para controlar su participación en el formulario.

## Un rol por registro

```json
"roles": {
  "contact": {"part": "sf-contact-row", "each": "contacts",
              "bind": {"settings.name": "entry.name", "settings.phone": "entry.phone"}}
}
```

- `each` es una clave de lista cuyos registros tienen un `id`. Escribe `<x-role name="contact">` una vez en el diseño. Ea composición repite el rol para cada registro en orden de lista.
- Cada componente ocupa el papel `contact[<record-id>]`. Sus `bind` entradas pueden leer `entry.<field>`.
- Cuando cambia la lista, la composición coincide con las piezas por ID de registro. Un registro que permanece conserva su elemento, la entrada del usuario y sus identificadores. Al eliminar un registro, se quita su pieza y termina el alcance de esa pieza.
- Las reglas escuchan por `contact.<event>` desde cualquier registro. Una lectura como `{"entry": "<field>"}` accede al registro cuyo componente emitió el evento.
- Usa los pasos `append` y `remove` para modificar una lista propiedad de una regla. Un componente que posea una lista puede escribirla directamente.
- Un slot por registro repite contenido proporcionado por la página. Un rol por registro repite partes propiedad de la composición.

### Dentro de un panel contenedor

Cuando un rol con `each` coloca su `<x-role>` dentro de un panel de contenedor, la composición repite todo el panel en orden de registro. Esto funciona con un elemento `role="tabpanel"`, un elemento `<details>` o una sección `sf-accordion`. Cada panel recibe `data-entry="<record-id>"`. El contenedor utiliza la misma lista para sus elementos y muestra el panel del registro seleccionado.

```html
<x-role name="tabs">
  <div role="tabpanel"><x-role name="section"></x-role></div>
</x-role>
```

```json
"tabs":    {"part": "sf-tabs", "bind": {"settings.items": "sections", "values.selected": "current"}},
"section": {"part": "sf-field-group", "each": "sections", "start": "opened", "bind": {"settings.group": "entry.id"}}
```

- Coloca el panel una vez en el diseño. Verifica que 4 confirme que su contenedor obtenga la lista de roles a través de `"settings.items": "<key from each>"`.
- Un contenedor marca un panel cerrado `hidden`. Una pieza con `start: "opened"` dentro de ella comienza cuando el usuario abre su pestaña.
- El panel de registro en el entorno de prueba utiliza este patrón para las secciones proporcionadas por el anfitrión, con una pestaña y un componente por sección.

## Disposiciones

Un diseño es la plantilla HTML de una composición. Coloca roles usando `<x-role>` y puede mostrar valores clave. Cambiar el diseño mueve las piezas y conserva su estado. Para un rol con `each`, la composición repite `<x-role>` para cada registro.

```html
<section class="flex flex-column gap-1">
  <header class="flex items-cross-center gap-1">
    <x-role name="search"></x-role>
    <span class="text-on-surface-variant">{{total}}</span>
  </header>
  <x-role name="list"></x-role>
  <x-role name="source"></x-role>
</section>
```

## Interfaz de la composición

Un componente expone los mismos cuatro miembros de interfaz que un pieza.

| Miembro | Declaración | Dentro de la composición |
|:---|:---|:---|
| `settings` | Declara una clave propiedad de `parent`. | Las reglas pueden reaccionar a cambios a través de `outside.<setting>`. |
| `values` | Coloca `"value": "<key>"` en el valor. | El valor expone esa clave, que mantiene a un único propietario. |
| `events` | Usa un paso `emit` en una regla. | — |
| `actions` | Declara la acción. | Las reglas responden a `outside.<action>`. |

El padre puede vincular configuraciones y valores, escuchar eventos y solicitar acciones de la misma manera que lo haría con un componente ordinario. No necesita acceso a los internos de la composición.

La página entrega el puerto del anfitrión a la composición exterior una sola vez. El entorno de ejecución lo distribuye a las piezas anidadas. Consulta [Puertos dentro de una composición](/es/guide/smart-components/data/#puertos-dentro-de-una-composición).

## Límites de la composición

- Los eventos de interfaz de parte se detienen en la frontera de la composición. Un paso `emit` envía explícitamente un evento de composición al exterior.
- Eventos DOM ordinarios como `change`, `input`, y `click` de un campo de formulario dentro de la composición pueden cruzar la frontera. Un evento de interfaz declarado con `"carries": "native"` también puede hacerlo.
- Una acción no manejada por ninguna regla es registrada. No se propaga al padre.
- La página ve solo los eventos del propio composición como su interfaz de eventos públicos.

## Identificadores de instancia

El ID de una instancia es su **ruta de rol**.

| Ubicación | ID |
|:---|:---|
| En la página | `page/<host id or data-sf-role>` |
| Dentro de una composición | `<parent ID>/<role>` |
| Parte por registro | `<parent ID>/<role>[<record ID>]` |

- Los modelos derivan los IDs para `for`, `aria-controls`, y `aria-labelledby` del camino. Reemplaza cada secuencia de caracteres no letras con `-`, luego añade `--<local name>`. Un contador cambiaría cuando se reordenaran las instancias, y el marcado renderizado por servidor no podría reproducirlo.
- Una instancia de nivel superior sin `id` ni `data-sf-role` produce una advertencia y recibe `<tag>[<n>]` según el orden del documento.
- Rutas duplicadas generan un error de registro. La segunda instancia no inicia.
- Una instancia encuentra a su padre a través del host más cercano en el DOM, incluso antes de que ese host esté definido. Luego, espera hasta que el padre comience.

## Anuncios para lectores de pantalla

Como cualquier componente, una composición declara su rol y nombre accesible en `accessibility`. Lista de valores para anunciar en `accessibility.announces`. La configuración `heading-level` proporciona el nivel de encabezado. Véase [Accesibilidad](/es/guide/smart-components/accessibility/).

## Ámbito de la instancia

Cada instancia, incluyendo una pieza, una composición o una pieza por registro, tiene un **alcance**. El entorno de ejecución proporciona esta señal de aborto al comportamiento y al composición de la instancia.

- Todo lo que inicie la instancia pertenece a su alcance, incluyendo los escuchadores de eventos en la página y en otros nodos, temporizadores, solicitudes, flujos, observadores y cualquier capa que registre.
- Quitar la instancia de la página termina su alcance a menos que se reintroduzca en el mismo marco. Un alcance también termina cuando un registro abandona un rol por registro o cuando su composición contenedor se elimina. Todo trabajo relacionado con el alcance se cancela inmediatamente.
- Un paso en espera cuando finaliza el alcance devuelve `cancelled`. Una mutación ya enviada al anfitrión no se deshace. Los registros del entorno de ejecución y descartan cualquier respuesta tardía.
- Una pieza detachada por `if` o movida durante un cambio de disposición mantiene su alcance.
- `behaviour.js` recibe el alcance y lo pasa a todo lo que inicia:

```js
// scope — señal de cancelación, que el entorno de ejecución proporciona al comportamiento de la instancia
window.addEventListener('resize', onResize, { signal: scope });
const answer = await fetch(url, { signal: scope });
```

Revisa 36 montajes y elimina una instancia 100 veces, contando cuántas quedan.

## Un único modelo de composición

Un componente es el modelo de composición en tiempo de ejecución. Receta y Documento, los documentos de composición utilizados por Docara y Larena, pueden compilarse a componentes con roles, tipos de clave estándar, enlaces y reglas. También pueden servir como formatos de almacenamiento y publicación. No tienen un alcance de ejecución separado, enlaces, eventos o reglas.

## Historial y persistencia

En producción, el bus almacena solo el estado actual. Su historia es un registro de desarrollo. Una clave puede declarar las siguientes banderas:

| Banderas | Propósito |
|:---|:---|
| `"undoable": true` | Historial de deshacer y repetir |
| `"persist": "url"` | Enlaces profundos y navegación con botón de atrás |
| `"persist": "local"` | Recuerda la vista preferida del usuario |
| `"persist": "host"` | Almacena una preferencia en la aplicación |

- **Solo la composición exterior guarda claves de forma persistente.** Las claves de las composiciones anidadas se mantienen en memoria. Esta decisión queda anotada en el registro.
- **El soporte para deshacer se retrasa en este entorno de ejecución.** Una clave puede declarar `undoable` y seguir funcionando sin historial de deshacer. El entorno de ejecución registra una nota cuando se define la composición.
- **La persistencia en el anfitrión aún no tiene transporte.** Si se elige un destino distinto de `url` o `local`, se utiliza la memoria y se registra una advertencia.

## Puntos de conexión

Una pieza puede declarar puntos de conexión, que son enlaces predeterminados a claves de vocabulario. Usan el mismo formato que `bind`:

```json
"connects": {"settings.items": "items", "settings.state": "state"}
```

- Insertar la pieza en una composición conecta estos enlaces automáticamente.
- Un rol puede sobrescribir un punto de conexión.
- Un punto de conexión nombra una clave fija que puede validar el build. Las claves seleccionadas en tiempo de ejecución no pueden servir como puntos de conexión.
- Studio muestra el enlace automático en gris con una etiqueta "Auto". El usuario puede abrirlo y editarlo.

## Véase también

- [Reglas](/es/guide/smart-components/rules/) incluyen desencadenantes, pasos y orden de ejecución.
- [Datos de servidor](/es/guide/smart-components/data/) describe el rol `source` y los estados de datos.
- [Slots](/es/guide/smart-components/slots/) explica cómo la página proporciona un componente.
