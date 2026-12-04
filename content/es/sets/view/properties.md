---
title: "Ficha de registro"
description: "Consulta y edición de los campos de un objeto por secciones y zonas. La aplicación guarda cada zona en una única revisión."
---

# Ficha de registro

:badge[sf-view-properties]{variant=outline scheme=on-surface size=1/2} :badge[1.33.1]{variant=outline scheme=on-surface size=1/2}

La vista de propiedades presenta la ficha de un único objeto: un pedido, un producto, un perfil o la configuración de un sitio. Los campos se agrupan en áreas y estas en secciones. El usuario puede editar un área completa y la aplicación guarda sus cambios en una sola operación. Para mostrar varios registros, utiliza la [vista de datos](/es/sets/view/table/).

**Componente del conjunto `view`.** Se distribuye con [SIMAI View](/es/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) bajo la licencia [Pro](/es/sets/licence/). Consulta las versiones de sus componentes en [Vistas de datos](/es/sets/view/#versión-del-conjunto).

## Ejemplo

:::example {id="smart-components/property-view/overview" label="Ficha de la solución"}
:::

## Uso

### Conectar un conjunto

Para cargar el elemento del conjunto `view`, añade `data-sf-sets="view"` al script del núcleo. Consulta [Conectar un conjunto](/es/sets/connect/). Si tu proyecto utiliza una versión fijada del paquete anterior `pro`, sigue las instrucciones de [Pro](/es/pro/) para conectar tu copia.

### Registro y puerto de propiedades

El marcado identifica el objeto mediante `record-id` y su tipo según la aplicación mediante `collection`. La aplicación proporciona valores, revisión, permisos y direcciones a través del puerto `simai.property-view-port`. Cambiar `record-id` vuelve a leer los datos y descarta el estado del objeto anterior.

El puerto es un objeto con los campos `version` y `capabilities` y el método `raise(intent, payload, {signal})`, que devuelve la respuesta de la aplicación. El componente admite las versiones de `1.0.0` a `1.22.1`. Proporciona el puerto mediante `setHostPort` o en respuesta a `sf-host-port-request`, evento que se emite al conectar el elemento si todavía no tiene puerto.

El ejemplo simula la aplicación: `record.load` devuelve el registro y `group.save` recibe los campos modificados y devuelve la siguiente revisión. Pulsa el lápiz de un área, cambia un valor y guarda. El panel sale de la edición cuando recibe la respuesta.

### Capacidades y solicitudes de acción

`capabilities` enumera las capacidades de la aplicación. El componente muestra solo los controles asociados a capacidades disponibles. Si falta una capacidad de edición, el campo se muestra en modo de lectura.

| Intención | Posibilidad | Cuándo se emite | Respuesta `applied` |
| :--- | :--- | :--- | :--- |
| `record.load` | — | al conectarse y al cambiar `record-id` | `{answer, record}` |
| `group.save` | — | al presionar el botón de guardado de la región | registro de la siguiente revisión |
| `record.save` | — | guardar todo el objeto en modo `edit` | registro de la siguiente revisión |
| `record.create` | — | creación de un objeto en modo `create` | registro creado |
| `record.delete` | — | al eliminar, si en `record.actions` hay `record.delete` | confirmación de eliminación |
| `field.options` | `field-options` | Puede consultarse la lista de candidatos | página de opciones |
| `field.upload` | `field-upload` | archivo seleccionado por el usuario, con una intención por archivo | archivo guardado |
| `record.open` | `record-open` | valor-valor activado | `{answer}` |
| `view.save`, `view.reset` | `view-settings` | la persona cambia la tecla o elimina la capa | arreglo de la nueva revisión |
| `view.profile`, `view.create`, `view.rename`, `view.delete` | `view-settings` | trabajo con tipos nombrados | registro a través del tipo seleccionado |

La respuesta es un objeto cuyo campo `answer` admite `applied`, `conflict`, `refused` o `unavailable`. Al guardar, `conflict` conserva el texto introducido y muestra el mensaje de la aplicación o `conflict-text`. Con `refused` y el mapa `errors`, aparecen errores junto a los campos correspondientes. El valor `unavailable` pone la ficha en estado de error. Si el registro cambió entretanto, la aplicación puede rechazar el guardado con `refused` o `conflict`. En ambos casos indica el motivo `revision_moved` y la revisión actual. La ficha admite ambos formatos.

### Modos de consulta, edición y creación

Una superficie sirve para cualquier objeto; lo que ofrece se determina por el modo `mode` y los derechos de escritura:

- `view` — mostrar solo el objeto: sin edición, sin movilización, sin eliminación ni reordenación, independientemente de los derechos que tenga la persona;
- `auto` (predeterminado): muestra los controles que el usuario tenga permiso para utilizar. Incluye edición cuando `record.actions` contiene `record.edit`, acciones del ciclo de vida y capas de vista con permiso de escritura.
- `edit` — todas las áreas se abren de inmediato, todo el objeto se conserva con una intención `record.save` en una revisión;
- `create`: `record.load` en modo `create` devuelve un objeto vacío de la colección con su disposición y todos sus campos abiertos. Una única intención `record.create` crea el registro. Después se muestra en modo `auto` y la aplicación puede abrir su página propia.

Cancelar en los modos `edit` y `create` emite `sf-property-view-cancel`. La ficha de página descarta los datos introducidos. El panel (`panel`) solicita a la aplicación que lo cierre, igual que el botón de cierre o `Escape`. Emite `sf-property-view-close` con el motivo `cancelled` y el número de campos sin guardar. Conserva los valores hasta que la aplicación retire el panel, por lo que rechazar la confirmación permite seguir editando. Estos modos requieren la versión `1.12.0` del puerto.

En el ejemplo de modo `edit`: todas las áreas están abiertas, y «Guardar» envía todo el pedido en un solo `record.save`.

:::example {id="smart-components/property-view/edit" label="Pedido en modo de edición" preview=sandbox log="sf-property-view-state sf-property-view-cancel" log_console=true log_open=false}
:::

### Guardar una zona

Cada área se edita y guarda como una unidad. Pulsar el botón emite una intención `group.save` para una sola revisión. Cambiar de campo no envía los datos. La intención incluye únicamente los campos modificados y la revisión leída al cargar. La aplicación compara las revisiones.

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  section: 'main',
  group: 'main',
  values: { title: 'Nuevo nombre' },
  revision: 4
}
```

#### Guardar con confirmación

Algunas operaciones, como los cambios que afectan a otros objetos, requieren confirmación. En ese caso, la aplicación rechaza `group.save` o `save` con el motivo `confirm_required` y el objeto `confirm`. El campo `summary` explica qué ocurrirá y `digest` identifica esa operación concreta. Los cambios todavía no se han guardado. El componente muestra `summary` y conserva los datos introducidos. Tras la confirmación, repite la misma operación con `confirm` igual a `digest`. La aplicación verifica la huella. Si ya no corresponde al cambio, solicita una nueva confirmación.

```js
// Respuesta del anexo a la primera reserva
{ answer: 'refused', reason: 'confirm_required',
  confirm: { summary: 'El tipo de contrato cambiará para 12 registros', digest: 'c41f…' } }
```

Cambie el tipo de producto y guarde: la aplicación pide confirmación primero y sólo después se guarda.

:::example {id="smart-components/property-view/confirm" label="Guardar con confirmación" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Estructura del registro

```js
{
  record_id: 'record-00829e9f',
  collection: 'docs.demo_solutions',
  revision: 4,
  sections: [
    { key: 'main', label: 'General', groups: [
      { key: 'main', label: 'General', columns: 2, fields: [
        { key: 'title', label: 'Nombre', propertyType: 'string', value: '…', width: 'half', required: true },
      ] },
    ] },
  ],
}
```

`sections` es obligatorio incluso si solo hay una sección. En ese caso se oculta la lista de secciones. Un campo puede ocupar media anchura o toda el área (`width`), que se distribuye en una o dos columnas (`columns`). El renderizador se elige mediante `propertyType`. Consulta los tipos, valores y controles de edición en [Campos por tipo de propiedad](/es/guide/smart-components/field-renderers/). Al visualizar un campo multivalor (`choices`), las etiquetas se ajustan en varias líneas y cada una ocupa el ancho de su texto. En modo de edición, con 13 opciones o más se muestran casillas.

Las secciones, áreas y campos con `rare: true` permanecen ocultos hasta que se establece `show-rare`. La aplicación ya proporciona sus datos, por lo que mostrarlos no requiere repetir la consulta ni cambiar sus valores. Los campos con `hidden: true` se omiten.

### Secciones y distribución

`sections-as="list"` sitúa las secciones en una columna junto a los campos, adecuada para pantallas de configuración con muchas secciones. `sections-as="tabs"` las dispone en pestañas sobre los campos cuando hay pocas. En pantallas estrechas, cada sección tiene su propia pantalla con un botón para volver a la lista (`back-label`).

La cabecera y el pie permanecen fijos. Solo se desplazan las columnas de secciones y campos.

Las secciones del ejemplo se encuentran en las pestañas. El apartamento de la entrega y el área de servicio de la Historia son raros: se abren con los campos raros.

:::example {id="smart-components/property-view/sections" label="Secciones como pestañas y campos poco frecuentes" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Panel junto a la lista

`panel` abre la ficha en un panel no modal junto a la lista, que sigue visible y operativa. `panel-label` proporciona el título visible y el nombre accesible del panel. Indica su anchura con `panel-size` (`1/2`, `1`, `2` o `full`) o con una longitud explícita en `panel-width`.

El panel reserva a los campos una anchura equivalente a 44, 52 o 64 caracteres para `1/2`, `1` y `2`. La columna de secciones se añade al lado. Por ejemplo, en una pantalla amplia, un panel `1` ocupa 416 + 240 px y los campos conservan sus 416 px. Si ocuparía más del 60 % de la ventana, las secciones se muestran en pestañas sobre los campos. La disposición se recalcula al cambiar el ancho de la ventana. En un teléfono, el panel ocupa toda la pantalla. La columna lateral nunca contiene una fila horizontal de pestañas.

:::example {id="smart-components/property-view/record-panel" label="Panel de registro con secciones" preview=sandbox log_console=true log_open=false}
:::

La cabecera del panel muestra los controles habilitados por la aplicación:

- Cerrar `sf-property-view-close` con `{reason, record_id, unsaved_fields}`; cerrar el panel de aplicación (véase #Cierra la barra de herramientas más abajo);
- Estrella de favoritos: `sf-property-view-favourite` con `{record_id, collection, favourite}`. Se actualiza cuando la aplicación asigna `favourite`. Actúa como un botón de alternancia. Cuando está activa, mantiene el icono de contorno sobre un fondo tenue del color principal y un borde fino. Aparece inmediatamente después del título del registro, en la misma línea.
- copiar un enlace si hay un `address`, `sf-property-view-address-copy` con `{address, url, copied, record_id}` en el registro;
- Abrir en una página separada si hay `address` y la posibilidad de `record-open`, `sf-property-view-open-full` con `{address, record_id}`;
- Si `record.actions` tiene `record.delete`, el `sf-property-view-delete` viene con `{record_id, collection, revision, answer}` después de la respuesta; pregunta si la confirmación es la que decide la aplicación. El anterior nombre `sf-property-view-delete-record` viene hasta 2026-12-01.

#### Cerrar el panel

Cada forma de salir de ella envía `sf-property-view-close` y `reason` dice:

| `reason` | Cuando |
| :--- | :--- |
| `close` | se ha pulsado el botón de cierre en la cabecera del panel |
| `escape` | pulsa `Escape` cuando no hay un calendario o lista abierto en el interior |
| `cancelled` | pulsando / Deshacer en modo `edit` o `create` |
| `deleted` | del menú del panel |

`unsaved_fields` se calcula igual cualquiera que sea el modo de cierre. Cuenta tanto los campos modificados como las entradas incompletas, por ejemplo una fecha con el día indicado y la hora todavía vacía. Primero se lee el valor del control que tiene el foco. Así se cuenta también una hora recién escrita. La aplicación decide si pregunta «¿Cerrar sin guardar los cambios?».

```js
view.addEventListener('sf-property-view-close', async (event) => {
  const {unsaved_fields: unsaved} = event.detail;
  if (unsaved > 0 && !(await confirmClose())) return;
  view.remove();
});
```

El valor de referencia eleva `record.open` y luego envía `sf-property-view-open` con `{field, value, answer}`. El cambio de estado de la tarjeta (iniciación, lista, corrección, error) envía `sf-property-view-state` con `{state, message}`.

Cierra el panel con una cruz o `Escape`: el registro mostrará la causa y el número de campos no guardados, y ocultará el panel de página.

:::example {id="smart-components/property-view/panel" label="Panel del pedido y cierre" preview=sandbox log="sf-property-view-close" log_console=true log_open=false}
:::

### Vistas con nombre

Cada vista guarda una disposición completa con un nombre estable. Se elige en una lista como «Normal», «Experto», «Ventas» o «Personal». Las capas compartida y personal se resuelven dentro de la vista elegida. El registro incluye la lista de vistas:

```js
view: {
  profiles: [
    {id: 'default', label: 'Normal', shared: true},
    {id: 'expert', label: 'Experto', shared: true},
    {id: 'mine', label: 'Personal', shared: false}
  ],
  profile: 'default',
  layers: { … },
  editable: ['personal']
}
```

- Cada vista tiene un identificador permanente. Cambiar el nombre solo modifica la etiqueta, de modo que los enlaces a esa vista siguen funcionando.
- `shared` indica el alcance de una vista. Las vistas compartidas son visibles para todos; las personales, solo para su propietario. `editable` indica quién puede modificar la capa compartida.
- La elección de la vista es una preferencia del usuario (puerto 1.13.0). La aplicación la guarda por usuario y colección y la aplica en las respuestas a `record.load` y `record.open`. Se mantiene al recargar la página y hasta que el usuario elija otra vista o se elimine la actual.
- Si solo existe una vista, el componente omite el selector.
- Debe quedar al menos una vista compartida. El componente no ofrece eliminar la última y la aplicación rechaza la solicitud si llega a recibirla.

No hay soluciones:

- La aplicación elige la vista inicial y la que se utiliza al eliminar la vista seleccionada. Por ejemplo, puede decidirlo según el grupo del usuario.
- Almacenar la selección en el componente: La elección que se guarda en el navegador desaparecería en otro navegador, así que la elección guarda la aplicación.
- Herencias de especies: cada especie es un conjunto completo.

| Intención | Cuando | Lo que devuelve la aplicación |
| :--- | :--- | :--- |
| `view.profile` | se ha seleccionado otra vista | el registro leído mediante esa vista. La aplicación guarda la preferencia por usuario y colección |
| `view.create` | se ha creado una vista | entrada a una nueva vista; el identificador proporciona una aplicación |
| `view.rename` | ha cambiado la etiqueta | registrar; ID no cambiará |
| `view.delete` | se ha eliminado la vista | entrada a través de la vista que se ha convertido en actual |

El ejemplo ofrece tres vistas compartidas para la ficha de producto. «Normal» oculta el coste y el proveedor. «Ventas» coloca primero el precio y las existencias. «Experto» muestra todos los campos. En «Configurar vista» puedes añadir, renombrar y eliminar vistas. El registro de actividad muestra las intenciones emitidas.

:::example {id="smart-components/property-view/views" label="Vistas de la ficha de producto" preview=sandbox log_console=true log_open=false}
:::

### Distribución de la vista

Si la aplicación anuncia `view-settings` y el usuario puede modificar al menos una capa, la cabecera muestra «Configurar vista» (`configure-text`). En este modo:

- Puedes arrastrar campos entre grupos o a una sección de la lista de la izquierda. En un panel estrecho, la lista de secciones tiene su propia pantalla y solo se pueden mover campos entre grupos.
- Los grupos se trasladan con botones o botones &quot; Más arriba &quot; y &quot; Niger &quot; a los que más les conviene presionar;
- Los botones junto al grupo y el campo agregan un área, cambian de nombre y la borran, eliminan un campo de un área; la sección cambia el nombre y el icono o lo eliminan o las áreas se convierten al resto de la sección;
- Los campos que no se muestran están en el área de "No localizados; el campo seleccionado se encuentra en el mismo lugar y no se pierde nada;
- Las opciones de campo de campo de un campo de barras colocan el campo en el ancho de la línea o en la mitad, su nombre en esta forma, la plantilla y la pista.

Cada cambio se guarda inmediatamente mediante `view.save`, indicando la capa compartida o personal y su revisión. «Listo» cierra el modo. «Cancelar» recupera la disposición inicial. «Restablecer» pide confirmación y emite `view.reset` para eliminar la capa completa y mostrar la que haya debajo. Si otra persona modifica la capa, el componente vuelve a leer la disposición y avisa del cambio (`view-conflict-text`). Las capas sin permiso de escritura aparecen deshabilitadas con el motivo que indique la aplicación.

En el ejemplo, la vista compartida del departamento oculta el campo «Asesor jurídico» y el usuario carece de permiso para modificarla. Pulsa «Configurar vista», mueve un campo, cambia el nombre de un área o envía un campo a «Sin colocar». Cada cambio se guarda en la capa personal mediante `view.save`. «Restablecer» elimina esa capa.

:::example {id="smart-components/property-view/layout" label="Distribución del contrato" preview=sandbox log_console=true log_open=false}
:::

### Campos con datos de directorio

El tipo `lookup` obtiene su valor de un catálogo de la aplicación con el formato `{value, label}`. Con `multiple`, contiene una lista de esos valores. Un catálogo corto llega con el campo en `options` y la selección se realiza en la propia ficha. Para uno extenso, el campo indica `source`. El componente solicita las opciones mediante `field.options` con `source` y `limit`. La aplicación se encarga de buscar y paginar en todo el catálogo. En modo de lectura, el campo solo muestra las etiquetas de los valores.

```js
{ key: 'region', label: 'Región', propertyType: 'lookup', source: 'regions',
  value: { value: 'ru-tat', label: 'Tatarstán' } }
```

El tipo de almacén se selecciona de una lista corta in situ, mientras que la región ~ de una guía larga: las opciones provienen de un anexo de cinco.

:::example {id="smart-components/property-view/lookup" label="Directorios locales y de la aplicación" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Campos condicionales

`when` indica cuándo un campo es visible, obligatorio o editable mediante `visible`, `required` y `enabled`. Cada clave define una condición sobre los valores de otros campos visibles. Una condición es `{field, op, value}` con una operación entre `eq`, `ne`, `in`, `not_in`, `empty` y `not_empty`. Se pueden combinar mediante `all`, `any` y `not`. El componente recalcula las condiciones durante la edición. Un campo oculto se omite del formulario y del guardado, pero conserva su valor. `required` marca el campo como obligatorio. La aplicación valida su valor. `enabled: false` muestra el campo deshabilitado, igual que `readonly`.

```js
{ key: 'valid_until', label: 'En vigor hasta', propertyType: 'date',
  when: {
    visible: { field: 'type', op: 'eq', value: 'framework' },
    required: { all: [
      { field: 'type', op: 'eq', value: 'framework' },
      { field: 'valid_until', op: 'empty' } ] } } }
```

Abra la corrección y cambie la versión de " como compra un contrato por "Capital": el número y la duración del contrato se ocultan y el descuento se vuelve inaccesible.

:::example {id="smart-components/property-view/when" label="Campos de contrato condicionales" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Ayuda de los campos

El atributo `hint` muestra junto a la etiqueta un [sf-help-mark](/es/smart/feedback/help-mark/), un signo de interrogación que abre la ayuda al pulsarlo con el ratón, el dedo, `Enter` o la barra espaciadora. Una región dinámica anuncia el texto con prioridad baja. El mismo texto se usa como nombre accesible y se anuncia al enfocar el control. El paquete carga `sf-help-mark` automáticamente.

Presione el campo para leer la pista.

:::example {id="smart-components/property-view/hints" label="Ayuda de los campos de configuración" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Fecha y hora

Los campos `date`, `datetime` y `time` usan un solo control `sf-input-date` en el modo correspondiente. En `datetime` se introducen la fecha y la hora juntas, por ejemplo «15.11.2026 10:30». El calendario muestra la fila de la hora bajo el selector del día. El modo `time` muestra solo el control de hora. Su nombre accesible procede de la etiqueta del campo.

La aplicación proporciona el valor en ISO 8601. Al cambiar solo la fecha se conservan la hora y la zona horaria del registro. Al cambiar la hora se conserva la zona. Un valor nuevo sin zona se guarda sin ella. Los campos sin cambios o que recuperan su valor original se omiten al guardar. El control emite únicamente valores completos. Un campo `datetime` con `readonly` se muestra en modo de lectura.

En modo de lectura, SIMAI Framework usa `format-date` para mostrar el valor en el idioma de la página, salvo que la aplicación lo formatee con `formatFieldValue`. Edita el periodo de la promoción para ver el campo combinado de fecha y hora.

:::example {id="smart-components/property-view/datetime" label="Inicio y fin de una promoción" preview=sandbox log="sf-property-view-state" log_console=true log_open=false}
:::

### Etiquetas

El componente obtiene las etiquetas, las indicaciones y los mensajes de estado del idioma de la página (ruso o inglés de forma integrada). Los atributos `*-text` y `*-label`, entre ellos `edit-text`, `save-text`, `empty-text` y `close-label`, permiten sustituir los textos, por ejemplo para emplear terminología del proyecto. Consulta la referencia más abajo.

## Accesibilidad

- La ficha es una región `region`. Asigna un nombre mediante `aria-label` o, en un panel, mediante `panel-label`. Este último aparece también en la cabecera para identificar el registro incluso con varios paneles apilados.
- Los campos y botones utilizan controles nativos y componentes inteligentes con el orden habitual de `Tab`. Cada campo tiene una etiqueta visible tomada de `label`. El panel dibuja esa etiqueta y la pasa como `aria-label` a los controles de fecha, teléfono y sí/no para evitar duplicados.
- Volver a leer el registro mantiene el foco en su posición.
- Los errores con los que la aplicación ha rechazado la conservación se muestran en los campos mismos y su número en la barra de acción (`errors-text`).
- Los botones sin texto de texto de cierre, copia de enlace, estrella, menú de texto de texto de texto de texto... .. se llevan un nombre en el idioma de la página; puede reemplazarlo con los atributos `close-label`, `copy-link-label`, `favourite-label` y `menu-label`.

## Referencia de la API

Esta referencia se genera a partir del manifiesto del componente del paquete `view` en la versión `view-576ff3348e33`, que usa SIMAI Framework `ui-da57c86bfa12`. Se actualiza con cada versión. Para corregir una descripción, modifica el manifiesto.

Cada atributo tiene una propiedad equivalente en camelCase. Por ejemplo, `search-placeholder` corresponde a `searchPlaceholder`. La propiedad de `template` se llama `templateName`.

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-view-properties>` |
| Finalidad | Presenta los campos de un único objeto, distribuidos en secciones y grupos. Cada campo utiliza el renderizador de su tipo. Los datos llegan por un puerto propio de la aplicación. Un botón guarda los cambios del grupo en una sola revisión. Los campos de referencia permiten elegir entre opciones paginadas. Esta ficha complementa la vista de datos, que presenta la colección de registros. |
| Contrato | `smart.view-properties`, versión `1.33.1` |
| Distribución | conjunto `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Ciclo de vida](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | experimental: la API puede cambiar entre versiones |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | `host-required` |
| Conjunto antes de la carga del código | el servidor escribe `data-sf-skeleton="record"`; mientras espera datos, dibuja su esqueleto ([Caja hasta el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código)) |

### Atributos

- `template` `string`, por defecto `default`. La plantilla que dibuja la presentación.
- `root-class` — `string`, por defecto vacío. Clases CSS propias para el elemento dibujado.
- `root-style` — `string`, por defecto vacío. Estilos propios para el elemento dibujado, por ejemplo `max-width: 20rem`.
- `add-field-text` `string`. Abre una lista de campos que este grupo puede aceptar: los que no se encuentran en ninguna parte y los que se encuentran en otro grupo.
- `add-group-text` `string` llama el botón que crea un nuevo área al final del compuesto.
- `add-section-text` `string` llama el botón que crea la nueva sección.
- `back-label` es `string`. El botón de atrás de la pantalla de la sección a la lista de secciones. Sólo está disponible en la pantalla estrecha: en la sección amplia se puede ver junto a grupos.
- `cancel-configuring-text` — `string`. Etiqueta del botón que sale del modo de organización y recupera la disposición que había al entrar. Restablecer una capa la elimina, mientras que este botón recupera el estado anterior.
- `cancel-name-text` `string` llama una cruz que es un nombre sin cambios.
- `cancel-text` `string`. Firmar un acto que desestime la entrada. No hay nada escrito, así que no hay nada que cancelar.
- `changed-text` — `string`. Etiqueta que precede al número de campos modificados en la barra de acciones.
- `close-label` — `string`. Nombre accesible del control que cierra el panel. Este atributo sustituye el texto predeterminado en el idioma de la página.
- `collection` es de tipo `string` y empieza vacío. Tipo de objeto según el modelo de la aplicación. El componente devuelve el valor recibido sin interpretarlo.
- `collection-icon` es de tipo `string` y empieza vacío. Icono de la fuente de SIMAI Framework que aparece junto al nombre de la colección.
- `collection-label` es de tipo `string` y empieza vacío. Nombre visible de la colección, en una línea sobre el título del registro. El puerto proporciona la clave de la colección y la aplicación suministra aquí el nombre que leerá el usuario.
- `configure-hint-narrow-text` — `string`. Texto de la barra de configuración cuando el panel es estrecho. En ese caso, la lista de secciones tiene su propia pantalla y no se pueden arrastrar campos hasta ella.
- `configure-hint-text`.`string` se muestra en la pista mientras la vista se ajusta: ¿qué hace que se arrastre y que el cambio se aplica inmediatamente?
- `configure-text` `string`. Un botón que incluye el modo de configuración. Sólo se puede ver si la aplicación permite la configuración de la especie y el ser humano puede cambiar al menos una capa.
- `conflict-text` `string`. Texto de conflicto cuando la aplicación no transmite su mensaje.
- `copy-link-label` es `string`. El nombre del botón & copiar & etc; es para el vector de pantalla; el botón sólo se puede ver si la aplicación transmite la dirección.
- `delete-text` — `string`. Botón que solicita eliminar el registro. Solo aparece si sus acciones incluyen `record.delete`.
- `done-configuring-text` — `string`. Sale del modo de configuración. Los cambios ya están guardados, por lo que esta acción simplemente cierra el modo.
- `edit-text` — `string`. Etiqueta para abrir un grupo en modo de edición. El atributo permite sustituir el texto predeterminado en el idioma de la página.
- `empty-record-text` — `string`. Mensaje que sustituye a los campos cuando la aplicación devuelve un registro sin contenido visible. Ayuda a distinguir ese estado de una carga pendiente.
- `empty-text` — `string`. Texto con el que se anuncia un valor vacío. El atributo permite sustituir el texto predeterminado en el idioma de la página.
- `errors-text` — `string`. Etiqueta que precede al número de campos con errores cuando la aplicación rechaza el guardado.
- `favourite` es de tipo `boolean` y su valor predeterminado es `false`. Indica si el registro forma parte de los favoritos del usuario. La estrella comunica la pulsación y se actualiza cuando la aplicación vuelve a asignar este valor. La aplicación guarda la preferencia.
- `favourite-label` — `string`. Nombre accesible de la estrella de favoritos situada junto al título del registro.
- `field-label-text` es `string`. Llama un campo en sus propias preferencias de campo, donde se introduce el nombre del campo en esta vista. La colección guarda su nombre; la capa de escape lo devuelve.
- `field-settings-text` `string`. Llama a la superficie con ancho, plantilla y pista de campo durante el diseño de la presentación.
- `hidden-text`.`string` oculta una entrada en esta capa. Desactivada si la capa es más alta; la aplicación indica esto para cada entrada.
- `hide-rare-text` es `string`. Propone dejar de mostrar entradas raras de nuevo.
- `hint-text` `string` una pista guardada para un campo en esta capa.
- `in-this-group-text` — `string`. Encabezado de los campos que ya se encuentran en esta área dentro de la lista para añadir campos. El encabezado identifica una sola vez la ubicación de los campos que aparecen debajo.
- `inherited-text` — `string`. Etiqueta de un valor heredado del paquete o del tema porque el registro no ha definido uno propio. Indica que cambiar el origen también cambiará el valor.
- `link-copied-label` — `string`. Nombre del botón de copia mientras muestra la marca de confirmación, por ejemplo «Copiado». Después recupera su aspecto habitual.
- `menu-label` — `string`. Nombre accesible del menú «…» de la cabecera.
- `move-down-text` — `string`. Mueve el grupo una posición hacia abajo.
- `move-up-text` — `string`. Texto del botón que sube el grupo una posición dentro de su sección. Ofrece una alternativa al arrastre.
- `new-group-title` `string`. El nombre con el que se crea una nueva zona antes de que el usuario introduzca la suya.
- `new-section-title` `string`. Nombre con el que se crea una nueva sección hasta que el usuario ha introducido su propio nombre.
- `no-match-text` `string`. En vez de una lista, cuando la búsqueda no ha encontrado ningún campo.
- `open-full-label` — `string`. Nombre accesible del botón «Abrir en una página completa». El botón solo aparece si la aplicación proporciona una URL.
- `panel` es de tipo `boolean` y su valor predeterminado es `false`. Abre un panel no modal junto a la lista de origen. La lista permanece visible y se puede seguir utilizando.
- `panel-label` es de tipo `string` y empieza vacío. Nombre visible del registro en la cabecera y nombre accesible del panel. El encabezado identifica el registro abierto, especialmente cuando hay varios paneles apilados. La cabecera completa con el nombre de la colección y el botón de favoritos se configura por separado.
- `panel-size` es de tipo `string`, su valor predeterminado es `2` y admite `1/2`, `1`, `2` y `full`. Los tamaños `1/2`, `1` y `2` corresponden a 44, 52 y 64 caracteres. A densidad normal, el panel mide 352, 416 o 512 px y el contenido ocupa 320, 384 o 480 px. Si hay una columna de secciones a la izquierda, se añade su anchura. `full` ocupa toda la pantalla. La ficha de registro utiliza 64 de forma predeterminada.
- `size` — `string`, por defecto `1`. Admite `1` y `1/2`. Ajusta el texto, las etiquetas de campo, los encabezados y los botones. El tamaño `1/2` coincide con el de una tabla de tamaño `1/2`.
- `mode` es de tipo `string`, su valor predeterminado es `auto` y admite `view`, `auto`, `edit` y `create`. Define el propósito de la vista. view presenta el objeto sin edición, pie, eliminación ni reorganización, incluso si el usuario tiene permisos. auto ofrece las operaciones autorizadas (record.edit, acciones del ciclo de vida y capas modificables). edit abre todos los grupos y guarda con un solo record.save. create carga un objeto vacío mediante record.load en modo create, abre todos los campos y guarda con un solo record.create.
- `personal-layer-text` — `string`. Nombre de la capa que solo ve el usuario actual. Aparece en la lista de vistas junto a «Normal» y «Experto», por lo que conviene usar un nombre que identifique el tipo de vista.
- `rare-text` — `string`. Etiqueta que aparece junto al nombre de un elemento que la colección marca como poco frecuente.
- `record-id` es de tipo `string` y empieza vacío. Identifica el objeto que se debe leer. Al cambiarlo, se vuelven a solicitar los datos por el puerto y se descarta el estado del objeto anterior.
- `remove-field-text` — `string`. Etiqueta del botón que quita un campo de su zona. El campo pasa a la lista de campos sin colocar y puede recuperarse.
- `remove-group-text` — `string`. Etiqueta del botón que quita una zona. Sus campos pasan a la lista de campos sin colocar y se conservan.
- `remove-section-text` — `string`. Etiqueta del botón que quita una sección. Sus zonas pasan a la sección que queda.
- `rename-text` `string`. Llama a un lápiz junto al nombre de la región o de la sección durante la presentación, y a un campo que abre.
- `reset-view-ask-text` — `string`. Pregunta de confirmación que aparece antes de restablecer una capa. La operación descarta todos los ajustes que el usuario haya guardado en esa capa.
- `reset-view-text` — `string`. Restablece la capa seleccionada al valor de la capa inferior.
- `save-name-text` `string` llama la casilla que registra el nombre en la capa.
- `save-text` `string`. Firmando un acto que mantiene un grupo abierto. Una vez pulsado ~ una auditoría.
- `section-icon-text` es `string`. Se refiere a la selección del carácter de la partición en el diseño de la presentación.
- `section-icons` es de tipo `string` y empieza vacío. Nombres de los iconos disponibles para una sección, separados por espacios o comas, por ejemplo `star flag`. Si se omite, se ofrecen 120 iconos frecuentes. Una lista propia sustituye la selección completa.
- `sections-as` es de tipo `string` y su valor predeterminado es `list`. Admite `list` y `tabs`. Una lista a la izquierda de los grupos facilita recorrer muchas secciones. Para un número reducido se pueden usar pestañas. Desde la versión 1.22.0, el valor predeterminado depende de la ubicación: lista en un panel lateral (`panel`) y pestañas en una página. Un valor explícito tiene prioridad. El panel lateral añade el ancho de la columna de secciones y conserva `panel-size` para los campos. Su contenido se apila. Un panel de tamaño `full` mantiene la columna y en teléfonos se muestra una lista de filas.
- `sections-label` es `string`. El nombre de la lista de secciones está disponible. Predeterminado ________________ palabra en el idioma de la página; el atributos lo redefina.
- `shared-layer-text` `string`, la capa que ve todo. Si una persona no puede cambiarla, la capa se muestra inalcanzable con la causa de la aplicación, no oculta.
- `show-rare` es de tipo `boolean` y su valor predeterminado es `false`. Muestra las secciones, los grupos y los campos que la aplicación marca como poco frecuentes. Solo cambia su visibilidad.
- `show-rare-text` — `string`. Ofrece mostrar los elementos que la colección marca como poco frecuentes. Solo aparece si el registro contiene alguno.
- `shown-text` — `string`. Etiqueta del botón que muestra u oculta el registro en esta capa.
- `unplaced-title` — `string`. Título de la zona de campos sin colocar en ningún grupo. Solo aparece al configurar la disposición de la vista.
- `variant-text` — `string`. Selecciona una de las variantes de plantilla que ofrece la aplicación para este campo.
- `view-conflict-text` — `string`. Mensaje que aparece cuando otro usuario cambia la capa y se vuelve a leer la disposición.
- `view-denied-text` — `string`. Motivo predeterminado que se muestra si el usuario no tiene permiso para guardar la capa y la aplicación omite la explicación.
- `width-text` — `string`. Etiqueta del control que permite al campo ocupar una fila entera en lugar de media fila.
- `view-profile-label` — `string`. Nombre accesible del selector de vistas guardadas. Si se omite, el componente utiliza el texto del idioma de la página.
- `add-view-text` — `string`. Etiqueta del botón que guarda la disposición actual como una vista nueva. Si se omite, se usa el idioma de la página.
- `new-view-text` — `string`. Nombre inicial de una vista nueva. Se activa la edición del nombre inmediatamente para que el usuario pueda distinguirla de las demás.
- `delete-view-text` — `string`. Nombre accesible del botón que elimina la vista.
- `last-shared-view-text` — `string`. Explicación del botón deshabilitado al intentar eliminar la última vista compartida. Es necesario conservarla para los usuarios sin vistas personales.
- `full` — `boolean`, por defecto `false`. Muestra el registro como página: el panel se integra en el flujo del documento en lugar de abrirse encima (component.json, settings.full).
- `open` es de tipo `boolean` y su valor predeterminado es `true`. El panel es visible mientras esté abierto y no se haya ocultado. Con `open=false` o `hidden`, el panel lateral se cierra y sale de la pila. El cambio inverso lo restaura (component.json settings.open, simai/ui-pro#4).
- `edit` es de tipo `string` y su valor predeterminado es `group+quick`. Valores: `group`, `group+quick`, `none`. Con `group`, cada grupo tiene su propio botón «Guardar». Con `group+quick`, valor predeterminado para registros editables, también puedes modificar campos breves junto a su valor, como en una celda de tabla: selección única, fecha, hora, sí/no, persona o número. Un campo puede declararlo mediante `quick`. Se guarda con `group.save`, un único valor, la misma revisión y la misma confirmación. `none` activa el modo de lectura. «Editar todo» en ⋯ abre todos los grupos a la vez.
- `history` es de tipo `string` y su valor predeterminado es `auto`. Valores: `auto` y `off`. Con `auto`, se ofrece el historial si la aplicación responde a `record.history` (capacidad `record-history`). «⋯ → Historial de cambios» abre otro nivel del panel. En pantalla completa, a partir de 80rem ocupa su propia columna. Con `off`, se oculta el historial.
- `modal` es de tipo `string` y su valor predeterminado es `auto`. Valores: `auto` y `true`. Con `auto`, a partir de 64rem el panel ocupa una columna junto a la lista (`sf-drawer` en la zona de acoplamiento, con la lista marcada mediante `data-sf-drawer-dock-host`). La lista sigue activa y otros registros se abren en el mismo panel. En pantallas más estrechas y en teléfonos se superpone sobre un fondo atenuado. Con `true`, siempre se superpone. El panel de pantalla completa también se presenta sobre la página.
- `aria-label` es de tipo `string`. Su valor predeterminado está vacío.

### Propiedades en el documento de diseño

Un nodo de tipo `smart.view-properties` en el [documento de diseño](/es/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) admite los siguientes valores:

- Propiedades: `template`, `add-field-text`, `add-group-text`, `add-section-text`, `back-label`, `cancel-configuring-text`, `cancel-name-text`, `cancel-text`, `changed-text`, `close-label`, `collection`, `collection-icon`, `collection-label`, `configure-hint-narrow-text`, `configure-hint-text`, `configure-text`, `conflict-text`, `copy-link-label`, `delete-text`, `done-configuring-text`, `edit-text`, `empty-record-text`, `empty-text`, `errors-text`, `favourite`, `favourite-label`, `field-label-text`, `field-settings-text`, `hidden-text`, `hide-rare-text`, `hint-text`, `in-this-group-text`, `inherited-text`, `link-copied-label`, `menu-label`, `move-down-text`, `move-up-text`, `new-group-title`, `new-section-title`, `no-match-text`, `open-full-label`, `panel`, `panel-label`, `panel-size`, `size`, `mode`, `panel-width`, `personal-layer-text`, `rare-text`, `record-id`, `remove-field-text`, `remove-group-text`, `remove-section-text`, `rename-text`, `reset-view-ask-text`, `reset-view-text`, `save-name-text`, `save-text`, `section-icon-text`, `section-icons`, `sections-as`, `sections-label`, `shared-layer-text`, `show-rare`, `show-rare-text`, `shown-text`, `unplaced-hint-text`, `unplaced-title`, `variant-text`, `view-conflict-text`, `view-denied-text`, `width-text`, `view-profile-label`, `add-view-text`, `new-view-text`, `delete-view-text`, `last-shared-view-text`, `full`, `open`, `edit`, `history`, `modal`, `aria-label`.

Los valores de las propiedades son los mismos que los de los atributos correspondientes y del mismo tipo, tal como se especifica en la lista de atributos: un valor de cadena se escribe como cadena (`"size": "1"`, en lugar de `1` — un número se rechaza con diagnóstico `schema_enum` o `schema_type`), lógico — `true` o `false`.

### Métodos

- `refresh()` devuelve `object`. Ejecuta la acción de actualización `refresh`.
- `load(args?: object|string)` devuelve `object`. Vuelve a leer el registro a través del puerto.
- `editGroup(args: object)` devuelve `object`. Abre un grupo para editarlo.
- `cancelEdit()` devuelve `object`. Cierra el grupo abierto y descarta lo introducido sin guardar cambios.
- `saveGroup(args?: object)` devuelve `object`. Guarda los campos modificados del grupo abierto en una sola revisión.
- `selectSection(args: object|string)` devuelve `object`. Abre una sección.
- `closePanel(args?: object|string)` devuelve `object`. Solicita el cierre del panel. La aplicación decide si lo cierra.
- `copyAddress()` devuelve `object`. Copia la dirección que proporciona la aplicación e indica si el navegador autorizó la copia.
- `openFullPage()` devuelve `object`. Solicita abrir el registro en una página independiente.
- `confirmSave()` devuelve `object`. Reintenta el guardado que la aplicación pidió confirmar, con la huella que devolvió la aplicación (puerto 1.14.0).
- `cancelConfirmation()` devuelve `object`. Vuelve a la edición desde la confirmación solicitada por la aplicación. Conserva los valores introducidos sin enviar ninguna solicitud.
- `openHistory()` devuelve `object`. Abre el historial del registro en otro nivel del panel. Devuelve `unavailable` si el host no responde a `record.history`.
- `editField(args: object)` devuelve `object`. Edita un campo. Para un campo corto abre una ventana junto al valor. Para los demás, abre el grupo correspondiente y lleva el foco al campo.
- `step(args: object)` devuelve `object`. Solicita el registro siguiente o anterior de la vista mediante `sf-view-properties-step`. Si hay cambios sin guardar, la ficha pide confirmación antes.
- `setHostPort(host: object)` devuelve `object`. Conecta el adaptador de la aplicación, que proporciona `raise(intent, payload, {signal})`, `version` y `capabilities`.
- `changeField(field: object, value: any)` devuelve `object`. Registra el cambio de un campo. Pasar `undefined` anula el cambio y excluye ese campo del siguiente guardado. Lo utiliza la plantilla de edición.
- `getFieldOptionsPage(field: object)` devuelve `object` o `null`. Lee la última página de opciones que la aplicación devolvió para un campo.
- `getFieldOptionSearch(field: object)` devuelve `string`. Lee el texto introducido en el selector de un campo.
- `setFieldOptionSearch(field: object, text: string)` devuelve `object`. Actualiza el texto introducido sin consultar a la aplicación.
- `loadFieldOptions(field: object, options?: object)` devuelve `object`. Solicita a la aplicación una página de opciones para el campo.
- `getFieldUploads(field: object)` devuelve `array`. Lee los archivos que se están subiendo para el campo en el formato que espera `sf-file-upload`.
- `startFieldUpload(field: object, items: array)` devuelve `object`. Pasa a la aplicación los archivos elegidos por el usuario, con una solicitud por archivo.
- `retryFieldUpload(field: object, index: number)` devuelve `object`. Reintenta la subida de un archivo que ha fallado.
- `openReference(field: object, value: any)` devuelve `object`. Solicita a la aplicación que abra el enlace activado por el usuario.

### Eventos

Todos los eventos llegan al elemento mismo y luego se propagan. El verbo en el nombre del evento lo explica el diccionario general: [Nombres y palabras comunes](/es/guide/smart-components/names/). Los eventos básicos del componente se enumeran en el capítulo [Modelo de componente → Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

- `sf-view-properties-close` — `detail`: `{ reason: "close" | "escape" | "outside" | "cancelled" | "deleted" | "api", record_id: any, unsaved_fields: array, asked: boolean }`. El panel solicita el cierre al pulsar el botón de cierre, Escape, el fondo atenuado o «Cancelar». Indica el número de campos modificados sin guardar o con entradas incompletas. Desde la versión 1.18.0, la ficha pide confirmación si hay cambios pendientes. Cuando el usuario ya ha elegido «Cerrar sin guardar», `asked` vale `true` y la aplicación puede omitir una segunda confirmación.
- `sf-view-properties-open-full` `detail`: `{ id: any, address: string, record_id: any }`. El usuario pidió este objeto en una página completa a la dirección que le entregó la aplicación.
- `sf-view-properties-saved` `detail`: `{ id: any, revision?: string }`. El hecho después de la conservación aplicada (`group.save` o `record.save`): `{id, revision}`.
- `sf-view-properties-failed` `detail`: `{ reason: string, message?: string }`. El hecho después de una entrada que no se pudo leer, `{reason, message}`: código de aplicación (record-unknown para la referencia obsoleta) y su frase.
- `sf-view-properties-open` — `detail`: `{ field: string, value: object, answer: string }`. Se ha solicitado abrir un registro vinculado. Vocabulario §5 `open`: `{field, value, answer}`. El antiguo evento `sf-property-view-open-record` también se emite una vez hasta 2027-01-01 (aliases.json).
- `sf-view-properties-delete` `detail`: `{ collection: string, revision: string, answer: string, record_id: any }`: La eliminación de la entrada fue solicitada y recibió respuesta, diccionario §5 `delete`: `{record_id, collection, revision, answer}`. Anteriormente `sf-property-view-delete-record` llega una vez hasta 2027-01-01 (aliases.json).
- `sf-view-properties-created` `detail`: `{ collection: string|null, record_id: any }`. El formulario de creación creó un objeto; la aplicación puede pasar a su propio lugar. El componente muestra un nuevo objeto en modo auto.
- `sf-view-properties-cancel` — `detail`: `{ mode: "auto" | "edit" | "create", scope?: any, section?: string, group?: string }`. Se ha cancelado la edición y se descartan los datos introducidos. Si todo el formulario estaba abierto (`edit`, `create`), se omite `scope` y la aplicación decide qué hacer, por ejemplo cerrar el panel. Cancelar un grupo comunica `scope` `group` con su sección y grupo para que la aplicación pueda actualizar el estado de los cambios pendientes.
- `sf-view-properties-state` — `detail`: `{ state: string, message: string }`.
- `sf-view-properties-address-copy` no transmite nada. La dirección de la ventana está copiada, o el navegador ha denegado el acceso al portapapeles.
- `sf-view-properties-favourite` — `detail`: `{ collection: string|null, favourite: boolean, record_id: any }`. Al pulsar la estrella se envían el registro, la colección y el estado solicitado. La estrella se actualiza cuando la aplicación vuelve a asignar favourite.
- `sf-view-properties-step` — `detail`: `{ direction: "next" | "previous", record_id: any, next_record_id: any }`. Alt+↓ y Alt+↑ (o `step()`) solicitan el registro siguiente o anterior de la vista de origen. Si la aplicación anuncia `record-neighbours`, identifica el registro vecino mediante `record.neighbours {record_id, collection}` con respuesta `{listed, previous: {record_id}, next: {record_id}}`. El evento lo incluye en `next_record_id` y la ficha lo abre salvo que la página cancele el evento. En otro caso, la página abre el registro (`recordBeside` en `sf-view`) en el mismo panel mediante su `record-id`. Si hay cambios sin guardar, se solicita confirmación antes.
- `sf-view-properties-history` `detail`: `{ record_id: any }`: Abrimos el nivel de historia; la tarjeta la lee a través del puerto (`record.history`), el evento solo informa a la página.
- `sf-view-properties-structure` `detail`: `{ collection: string|null, section: string|null, group: string|null }`. Nuevo campo... en modo de configuración: añadir el campo
- `sf-host-port-request` — `detail`: `{ component?: object, context?: object }`. Solicita el puerto a la página una sola vez por conexión y solo si el elemento carece de él. Es la convención común de los componentes que aceptan `setHostPort`. Responde llamando a `setHostPort` sobre el destino del evento, inmediatamente o más tarde.

### Accesibilidad

- Rol: región (`region`).
- Nombre accesible: obligatorio.
- Teclas: Elementos de forma normales y componentes insertados.
- Foco: volver a leer los datos mantiene el foco en su posición.

### Marcado mínimo

```html
<sf-view-properties collection="storage" record-id="42" aria-label="Declaración"></sf-view-properties>
```

### Código fuente

- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-properties`
- `simai/ui-view@576ff3348e33e51861daa7d073d9f3bc42d10f19:package/src/smart/view-properties/rule.js#name=cl-view-properties`

## Véase también

- [Vista de datos](/es/sets/view/table/): lista de registros desde la que se abre la ficha.
- [Menú de administración](/es/sets/admin/admin-menu/): navegación administrativa del conjunto `admin`.
