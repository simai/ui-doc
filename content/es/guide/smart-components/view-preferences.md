---
title: "Preferencias de visualización"
description: "Cómo guardar el orden y ancho de las columnas, la ordenación y el tamaño de página en el navegador o, para cada usuario, en el servidor."
---

# Preferencias de visualización

SIMAI Framework utiliza un único almacén, `SF.Preferences`, para guardar los cambios que hace el usuario en una **vista**: reordenar, redimensionar, ocultar o fijar columnas, cambiar la ordenación o el tamaño de página o ajustar el ancho de un panel. Sin servidor, las preferencias se guardan en el navegador. Un sitio con ajustes por usuario, como Larena, también puede guardarlas en el servidor y aplicarlas antes del primer renderizado. Así, las columnas aparecen en la disposición elegida desde el primer fotograma con datos.

## Qué se guarda como preferencia de visualización

- **Preferencias de vista** incluyen disposición, orden, tamaño, visibilidad, ordenamiento, densidad y estado colapsado. Almacénelas en `SF.Preferences`.
- **Valores de datos y filtros** se almacenan de forma independiente. Un conjunto de filtros guardado es una vista nombrada que los usuarios pueden compartir.

## Clave y valor

Utiliza una clave en forma de `<component>/<instance>`, como `sf-table/cms.solutions` o `sf-resizer/menu`. El instante es un nombre estable para la colección, menú u otro elemento que esté siendo mostrado. Pásalo a través de un atributo del componente, como `preferences-key` en una tabla o `storage-key` en un [resizer](/es/smart/overlays/resizer/). Sin una clave, el componente no guarda preferencias. Esto mantiene las tablas de ejemplo en el documento en su estado inicial.

El componente posee el valor, un objeto JSON simple. Lee solo los campos que reconoce y deja intactos los valores de formatos de versión más recientes no soportados. El componente declara su clave, versión de formato y campos en `persistence.view_preference` en el [manifiesto](/es/guide/smart-components/folder/). Consulta [Value fields](#campos-del-valor) para la lista completa. La tabla y la vista de datos que la contiene escriben campos bajo `sf-table/<instance>`. En una composición, una clave con `"persist": "local"` almacena la vista del usuario (véase [History and persistence](/es/guide/smart-components/assemblies/#historial-y-persistencia)).

## Campos del valor

Estos campos provienen de `persistence.view_preference` en los manifiestos para la versión `ui-22467e65a6a9` y sus paquetes. Esta referencia se actualiza con los manifiestos.

### `<sf-resizer>`

La clave es `sf-resizer/<storage-key>` y la versión del formato es `v: 1`. Un "Sí" en la columna de primer-render significa que el servidor puede incluir el campo en el bloque `data-sf-preferences` de la página.

| Campo | Tipo | Escribidor | Primer renderizado | Significado |
|:---|:---|:---|:---|:---|
| `width` | `integer` | `sf-resizer` | Sí | Ancho del panel en píxeles CSS después de que el usuario arrastre el controlador. Limitado a `min` y `max` cuando se aplica. |
| `folded` | `boolean` | `sf-resizer` | No | Si el panel `collapsible` está colapsado. El panel vuelve a `width` cuando se expande. |

### `<sf-view-table>`

La clave de la instancia es `sf-table/<preferences-key>`. La clave compartida es `sf-table/*`. La versión del formato es `v: 1`. Un "Sí" en la columna de primer-render significa que el servidor puede incluir el campo en el bloque `data-sf-preferences` de la página.

| Campo | Tipo | Escribidor | Primer renderizado | Significado |
|:---|:---|:---|:---|:---|
| `columnSettings` | `object` | `sf-view-table` | Sí | Diseño de columna indexado por clave de columna: `visible` (Boolean), `width` (longitud CSS), `order` (número), y `pinned` (`start` o `end`). Estos valores sobrescriben las configuraciones de columna de la aplicación. Las columnas no listadas mantienen las configuraciones de la aplicación. |
| `widths` | `object` | `sf-view-table` | Sí | Los anchos se definen al arrastrar, indexados por la clave de columna y almacenados como `"<N>px"`. Con `remember-widths`, una tabla puede guardar anchos bajo su propia clave incluso sin `preferences-key`. |
| `view` | `object` | `sf-view-table` | Sí | Apariencia de la tabla: densidad (`normal` o `compact` para toda la lista), rayas, líneas, `singleLine`, y `stickyHead`. Un valor `spacious` guardado antes de 1.30.0 se lee como `normal`. Los valores bajo `sf-table/*` se aplican a todas las tablas del usuario, con valores específicos de instancia teniendo prioridad. |
| `sort` | `array` | `sf-view` | Sí | El orden de clasificación del usuario como `[{key, direction}]`. La vista de datos que lo contiene escribe y lee este campo, por lo que en su primera solicitud utiliza el orden guardado. |
| `pageSize` | `integer` | `sf-view` | Sí | El tamaño de página seleccionado por el usuario. La vista de datos lo escribe y lo lee, por lo que en su primera solicitud pide ese número de registros. |

## Dónde se guardan las preferencias

| Ubicación | Cuándo se utiliza | Cómo funciona |
|:---|:---|:---|
| Navegador | Siempre | Almacenado en `localStorage` bajo `sf-pref:<key>`. También actúa como caché de renderizado inicial. |
| Cuenta de usuario en el servidor | Cuando la página conecta un almacén de host | Conéctate con `SF.Preferences.useHost(adapter)`. Los valores proporcionados por el host tienen prioridad sobre los valores del navegador. |

La copia del navegador se comparte con todos los usuarios que se inician sesión en el sitio desde ese navegador. En sitios con preferencias por usuario, incluye todas las claves que lee la página en la versión renderizada por servidor. Utiliza `null` cuando el usuario no tiene un valor guardado (véase [Conectar un almacén de host](#conectar-un-almacén-del-anfitrión)). De lo contrario, la página puede mostrar un diseño anterior a otro usuario o restaurar una copia antigua del navegador después de que el usuario resets la vista en otro dispositivo.

Los escritos del navegador son inmediatos. Los escritos del servidor tienen un retraso de 400 ms por tecla. Cuando el usuario abandona la página, las escrituras pendientes se envían inmediatamente. Los componentes también reciben valores actualizados cuando una preferencia cambia en otra pestaña.

El contrato SIMAI Framework verifica que los componentes accedan a la almacenamiento a través de la API de preferencias en lugar de utilizar `localStorage` directamente.

## Conectar un almacén del anfitrión

`SF.Preferences` está disponible en cuanto `core.js` finalice su ejecución. Conecta el almacén del anfitrión en un script en línea inmediatamente después, antes de que Loader cargue los elementos smart:

```js
SF.Preferences.useHost({
  save: (key, value) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {
    method: 'PUT', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(value), keepalive: true,
  }),
  remove: (key) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {method: 'DELETE', keepalive: true}),
  load: (keys) => fetch(`/admin/preferences?keys=${keys.map(encodeURIComponent).join(',')}`).then((r) => r.json()),
});
```

El adaptador requiere `save`. Los métodos `remove` y `load` son opcionales. `load(keys)` recibe un array de claves y devuelve una promesa para un objeto `{key: value}`. El ejemplo codifica cada clave con `encodeURIComponent` y une las claves con comas en la URL. Devuelve `null` para una clave que no tiene valor guardado para el usuario actual. Omitir una clave de la respuesta conserva la copia en el navegador. Usa `keepalive: true` porque las escrituras pendientes se envían desde el manejador `pagehide`. De lo contrario, el navegador puede cancelarlos cuando se cierre la página.

`save` recibe solo una clave y un valor. La última escritura gana. Si el promise devuelto por `save` o `remove` se rechaza, `SF.Preferences` registra una advertencia sin reintentar. Si los usuarios editan sus preferencias en múltiples dispositivos y perder una escritura tiene consecuencias, implementa manejo de conflictos en el adaptador. Guarda la revisión devuelta por el servidor y envíala con la siguiente escritura, por ejemplo en un encabezado `If-Match`. Si el servidor rechaza la escritura, lee el valor actual, integra los cambios y escribe nuevamente.

Para aplicar el diseño del usuario incluso en su primera visita desde un nuevo dispositivo, integra sus preferencias en la página. El componente las lee antes de su primer renderizado:

```html
<script type="application/json" data-sf-preferences>
  {"sf-table/cms.solutions": {"v": 1, "sort": [{"key": "updated", "direction": "desc"}], "pageSize": 50,
   "columnSettings": {"code": {"order": 10, "visible": true, "pinned": false, "width": "120px"}}},
   "sf-tabs/vm-record": null}
</script>
```

Incluye todas las teclas que lee la página. Si el usuario no tiene valor para una tecla, inclúyela con `null`, como con `sf-tabs/vm-record` arriba. Esto borra el contenido copiado del navegador, incluyendo diseños guardados por un usuario anterior o reiniciados en otro dispositivo.

Coloca el bloque en cualquier lugar de la página antes de que los componentes se conecten. Se lee una sola vez, durante la primera búsqueda de preferencia.

En JavaScript, `SF.Preferences.preload(values)` hace lo mismo. Los valores que difieren de la copia del navegador los reemplazan, y los suscriptores reciben la actualización. La tabla aplica el nuevo diseño sobre las columnas proporcionadas por el anfitrión. Cualquier columna ausente en las preferencias vuelve a sus configuraciones del anfitrión.

## Leer y escribir preferencias

| Método | Comportamiento |
|:---|:---|
| `read(key)` | Devuelve inmediatamente el valor del anfitrión si está proporcionado, de lo contrario el valor del navegador. |
| `readMerged(...keys)` | Combina los valores campo a campo, desde general hasta específico. Por ejemplo, `sf-table/*` proporciona preferencias compartidas bajo `sf-table/<instance>`. |
| `write(key, value)` | Guarda la vista. Si el valor ya coincide con el valor almacenado, omite tanto la escritura como la solicitud al anfitrión. |
| `remove(key)` | Restaura la vista eliminándola del navegador y del servidor. |
| `subscribe(key, fn)` | Recibe actualizaciones de otra pestaña o del anfitrión, y recibe `null` después de `remove(key)` en la misma página. Devuelve una función de suscripción. |
| `load(keys)` | Pide claves que aún no ha proporcionado el anfitrión, por ejemplo cuando un componente aparece más adelante. |
| `flush()` | Envía escrituras pendientes inmediatamente y devuelve nada. |

## Disposición de la tabla y capa de puertos

Para `<sf-view>`, dos lugares almacenan el diseño de columna:

- **La preferencia** en `sf-table/<preferences-key>` contiene los campos enumerados anteriormente. La vista lo lee antes de su primera solicitud, por lo que la solicitud incluye el orden de clasificación y el tamaño de página del usuario, y el primer fotograma con columnas de datos utiliza el diseño guardado. El orden de clasificación y el tamaño de página se almacenan solo aquí.
- **La capa personal del puerto** es `data.column_settings.layers.personal` en la respuesta de la aplicación. Cuando cambian las columnas, la vista envía a la aplicación un `settings.save_personal` de intención con la revisión de la capa. La aplicación verifica la revisión al guardar el diseño.

Un cambio en la columna se aplica en ambos lugares. En pantalla, la tabla comienza con `data.columns` desde la respuesta de la aplicación, incluyendo orden, anchos y visibilidad. Luego se aplica la preferencia. La vista utiliza la revisión de la capa de puerto para escrituras y no aplica las capas de puerto a la tabla en sí.

Para restaurar un diseño en dispositivos, conecta un almacén de host y incluye los valores en `data-sf-preferences`, o utiliza la capa personal cuando se construye `data.columns`. La respuesta debe incluir la capa personal y su revisión, o al menos un `target` con la revisión. Sin ello, la vista no envía escrituras de configuración de columnas. Consulta [Plantillas y configuraciones de columnas](/es/sets/view/table/#plantillas-y-configuración-de-columnas).

## Prioridad

Para cada campo, los valores posteriores sobrescriben a los anteriores:

1. El componente predeterminado.
2. El valor predeterminado del anfitrión para la instancia, proporcionado en los datos de la aplicación. Para una vista de datos, este es `data.columns` con su orden, anchos y visibilidad.
3. Las preferencias compartidas del usuario sobre la tabla (`sf-table/*`), incluyendo densidad, rayas y envoltura.
4. Las preferencias del usuario para esta instancia (`sf-table/<instance>`).

## Restablecer la vista

Los componentes que mantienen una vista ofrecen un reseteo junto con sus configuraciones. En la tabla de configuraciones, **Reset** elimina `columnSettings` y `widths` mientras mantiene el orden de clasificación, el tamaño de página y `view`. En `<sf-view>`, también escribe un diseño vacío `{}` en la capa personal del puerto utilizando la revisión de esa capa. Para restablecer el ancho de un panel, haz doble clic en el control de redimensionamiento.

Llamar a `SF.Preferences.remove(key)` desde la página elimina completamente el valor tanto del navegador como del anfitrión. Al abrir una tabla inmediatamente se restablecen las columnas de la aplicación. La vista de datos abierta mantiene su orden de clasificación activo y el tamaño de página hasta que se recargue. Para restablecer esos elementos inmediatamente también, un botón de nivel de página **Restablecer vista de tabla** ejecuta los tres pasos:

```js
SF.Preferences.remove('sf-table/cms.solutions');
view.resetColumnSettings();
view.changeQuery({sort: [], per_page: 25, page: 1});
```

## Componentes que guardan preferencias de visualización

- El [resizer](/es/smart/overlays/resizer/) almacena el ancho del panel bajo `sf-resizer/<storage-key>`.
- El [vista de datos](/es/sets/view/table/) almacena el diseño de la tabla, el orden de clasificación y el tamaño de página bajo `sf-table/<preferences-key>`.
- El menú de administrador Larena [menú de administrador](/es/sets/admin/admin-menu/) almacena su estado colapsado y la sección abierta bajo `sf-admin-menu/main`. Los resizadores de la columna de navegación del puerto almacenan sus anchos bajo `sf-resizer/admin-nav-first` y `sf-resizer/admin-nav-second`.

[Tabs](/es/smart/navigation/tabs/) con `configurable` reportan el orden de pestañas y pestañas ocultas mediante `sf-tabs-settings-change`. La aplicación los almacena en su propio almacén o llama a `SF.Preferences.write('sf-tabs/<key>', {v: 1, order, hidden})`, luego los restaura con `setSettings()`. Al igual que las tablas y paneles, `v` es la versión de formato del valor.

## Véase también

- [Composiciones](/es/guide/smart-components/assemblies/#historial-y-persistencia) describe la bandera `persist` en las claves de composiciones.
- [Datos del servidor ](/es/guide/smart-components/data/) describen los datos proporcionados por la aplicación.
- [Component interaction rules](/es/guide/standards/interaction-rules/) explica cómo los componentes comparten preferencias del usuario a través de `SF.Preferences`.
