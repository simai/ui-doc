---
title: "Seguimiento de tareas"
description: "Una larga tarea con ojos humanos: pasos con estados y tiempo, salida, resultado y botones & Deshacer, repetir, ocultar."
---

# Seguimiento de tareas

:badge[sf-progress-run]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

El seguimiento de tareas presenta operaciones prolongadas, como crear un sitio, actualizarlo, hacer una copia de seguridad, restaurar, importar, publicar o instalar un paquete. Muestra los pasos con su estado y duración, una salida que se puede contraer, el resultado final y las acciones «Cancelar», «Reintentar» y «Ocultar».

Para una sola barra sin pasos, utiliza [Barra de progreso](/es/smart/feedback/progress-bar/). Si es el usuario quien completa los pasos, utiliza [Pasos](/es/smart/navigation/steps/).

## Ejemplo

La tarea avanza automáticamente. Pulsa «Cancelar», después «Reintentar» y, al terminar, «Ocultar». El registro bajo el ejemplo muestra los eventos.

:::example {id="smart-components/progress-run/overview" label="Creación de un sitio" preview=sandbox log_console=true log_open=false}
:::

## Marcado

Pasa los pasos mediante un bloque JSON generado por el servidor o mediante la propiedad `steps`:

```html
<sf-progress-run label="Creación de un sitio «Menaje de barrio»" cancelable retryable hideable>
  <script type="application/json" data-sf-settings>
    {"steps": [
      {"id": "dns", "title": "Dirección", "state": "done", "duration": 1200},
      {"id": "files", "title": "Archivos del sitio", "state": "running", "started": "2026-11-07T09:00:00Z"},
      {"id": "ssl", "title": "Certificado", "state": "waiting"}
    ]}
  </script>
</sf-progress-run>
```

Campos de cada paso:

| Campo | Obligatorio | Valor |
| :--- | :--- | :--- |
| `id` | obligatorio | Identificador que utiliza la aplicación para actualizar el paso. |
| `title` | obligatorio | Nombre del paso. |
| `state` | | `waiting`, `running`, `done`, `failed` o `skipped`. Cualquier otro valor se interpreta como `waiting`. |
| `text` | | Texto bajo el nombre. |
| `started`, `finished` | | Inicio y fin del paso en formato ISO 8601. |
| `duration` | | Duración en milisegundos. Si se omite, se calcula como `finished` menos `started`. |

La duración se expresa como `m:ss` o, a partir de una hora, como `h:mm:ss`. Si un paso en curso tiene `started`, el tiempo se actualiza cada segundo.

`label` da nombre al encabezado y a la región. Si se omite, la región utiliza el nombre predeterminado del idioma de la página.

El componente presenta los datos. La aplicación consulta el servidor, actualiza los pasos, añade la salida y responde a «Cancelar», «Reintentar» y «Ocultar». La página se encarga del panel lateral o del diálogo de confirmación que lo contiene.

```js
const run = document.querySelector('sf-progress-run');
job.on('output', (text) => run.chunk({text}));
job.on('step', ({id, state, duration}) => run.step({id, state, duration}));
run.addEventListener('sf-progress-run-cancel', () => job.cancel());
run.addEventListener('sf-progress-run-retry', () => job.start());
```

## Variantes

### Tamaño

`size` · Predeterminado: `1` · [Referencia](#atributos)

Utiliza `1` en una página y `1/2` en un panel lateral estrecho. El tamaño afecta al nombre de los pasos, el texto, la duración, la salida y los botones.

:::example {id="smart-components/progress-run/sizes" label="Tamaños 1 y 1/2" preview=sandbox}
:::

## Estados

### Completada, fallida y cancelada

`run-state`, `result-text` · Predeterminado: `auto` · [Referencia](#atributos)

Con `run-state="auto"`, el estado se calcula a partir de los pasos: falla si falla algún paso, está en curso mientras haya un paso activo y se completa cuando todos terminan o se omiten. En otro caso queda pendiente. Solo la aplicación fija `cancelled` después de detener la tarea. Consulta el estado mostrado en `data-state`.

`result-text` describe el resultado final, como «Sitio creado», o el motivo del fallo. Si se omite, se muestra «Completada», «Fallida» o «Cancelada».

:::example {id="smart-components/progress-run/states" label="Completado, fallido y cancelado" preview=sandbox}
:::

### Botones

`cancelable`, `retryable`, `hideable` · [Referencia](#atributos)

`cancelable` muestra «Cancelar» durante la ejecución, `retryable` muestra «Reintentar» después de un fallo o cancelación y `hideable` muestra «Ocultar» al terminar. Prueba las tres acciones en el primer ejemplo.

:::example {id="smart-components/progress-run/buttons" label="Cancelar, reintentar y ocultar" preview=sandbox}
:::

## Comportamiento

### Salida

`output`, `output-open`, `output-label`, `file-name` · [Referencia](#atributos)

`output` contiene la salida como texto plano. `chunk({text})` añade texto y `clear()` lo borra. El botón «Salida» abre o cierra el panel. La página puede abrirlo con `output-open`, por ejemplo, al fallar una tarea. El panel sigue las líneas nuevas mientras el lector permanezca al final y conserva su posición si retrocede. Se guardan los últimos 500.000 caracteres y se descartan líneas completas desde el principio.

Se puede copiar y descargar la salida. La descarga emite `sf-progress-run-download` con `{fileName}`. Si se permite, el navegador guarda un archivo de texto con el nombre `file-name`. Una página con el registro completo puede cancelar el evento y entregar su propio archivo. Abrir o cerrar el panel emite `sf-progress-run-toggle` con `{open}`.

:::example {id="smart-components/progress-run/output" label="Salida" preview=sandbox log_console=true log_open=false}
:::

### Actualizar un paso desde JavaScript

`step({id, state, text, started, finished, duration})` actualiza los campos de un solo paso hasta que la aplicación sustituya la lista completa. Si se desconoce el `id`, el método devuelve `{reason: 'missing'}`. Así avanza el primer ejemplo.

### Actividad

| Evento | `detail` | Cuando |
| :--- | :--- | :--- |
| `sf-progress-run-cancel` | `{}` | Se ha pulsado «Cancelar». La aplicación detiene la tarea y asigna `run-state="cancelled"`. |
| `sf-progress-run-retry` | `{}` | Se ha pulsado «Reintentar». La aplicación vuelve a iniciar la tarea y asigna los pasos. |
| `sf-progress-run-close` | `{reason: 'close'}` | Se ha pulsado «Ocultar». Si se permite la acción, la aplicación retira la tarea o cierra el panel que la contiene. |
| `sf-progress-run-download` | `{fileName}` | Se ha solicitado descargar la salida. |
| `sf-progress-run-toggle` | `{open}` | Se ha abierto o cerrado el panel de salida. |

## Accesibilidad

- La tarea es una región de la página cuyo nombre procede de `label`.
- Los pasos forman una lista ordenada. Cada paso incluye el estado en palabras después del nombre. El paso en curso se marca como actual.
- Al terminar se anuncia el resultado. Los cambios entre pasos no generan anuncios.
- El botón «Salida» expone si el panel está expandido. La salida es un registro que se puede recorrer con el teclado.
- `Tab` recorre el botón «Salida», el registro, las acciones de copiar y descargar y los demás botones. `Enter` o `Barra espaciadora` activan un botón. El componente conserva el foco actual.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `look` | cadena | `full` | `full`, `row`, `notice` | Presentación. full muestra una tarjeta con título, estado, barra general, «N de M · %», tiempo restante, contadores, primeros errores, pasos con registros y acciones. Añade el resultado al terminar. row ocupa una sola fila de tabla: barra fina y «62 % · 3 min» durante la ejecución, insignia de estado al detenerse y acciones con iconos. El nombre procede de otra celda. Fuera de una tabla, usa notice, que incluye el nombre, un anillo, las cifras y «Expandir» en una fila apta para el panel de la esquina. La aplicación cambia la presentación y los datos se conservan. Se llama look porque view está reservado en el elemento base. Hasta el 1 de enero de 2027, compact equivale a row y su uso se registra en SF.deprecations. |
| `label` | cadena | vacío | — | Nombre de la tarea, por ejemplo, «Importación de productos de Precios_noviembre.xlsx». Identifica la región y se utiliza como encabezado de nivel `heading-level`. Sin él, la región utiliza el nombre predeterminado del idioma y la vista completa omite la línea del título. |
| `heading-level` | cadena | `3` | `1`, `2`, `3`, `4`, `5`, `6` | Nivel semántico del encabezado (h1–h6), predeterminado 3. En todos los niveles se representa en negrita con el tamaño que corresponde a la densidad y al dispositivo. |
| `caption` | cadena | vacío | — | Línea bajo el título que indica dónde y cuándo, por ejemplo, «Catálogo de electrónica · iniciado a las 14:02». Se presenta como texto plano. |
| `value` | número | — | a partir de 0 | Cantidad completada en unidades `total`, por ejemplo, `4812`. Si se define `total`, la barra indica el avance y muestra «4.812 de 12.000 productos · 40 %». Sin `total`, la barra es indeterminada y el contador muestra la cantidad completada hasta el momento. |
| `total` | número | — | a partir de 0 | Cantidad total, por ejemplo, 12000. Si falta o vale 0, se desconoce el total y la barra permanece indeterminada mientras la tarea está en curso o en pausa, incluso sin pasos. Al asignar el total, la misma barra pasa a indicar el avance. |
| `unit` | cadena | vacío | — | Unidad del contador. Separa las formas plurales con `\|` en el orden de las categorías del idioma de la página. En español puedes usar «producto» y «productos». Una sola forma se aplica a todas las cantidades. |
| `remaining` | número | — | a partir de 0 | Tiempo restante en milisegundos si lo conoce la aplicación. Si se omite, se estima según el ritmo de `value` tras al menos cinco segundos de cambios. Se redondea hacia arriba, por ejemplo, «quedan unos 6 min» o «menos de un minuto». |
| `started-at` | cadena | vacío | — | Inicio de la tarea en ISO 8601. Sirve para el tiempo transcurrido cuando se desconoce el total y para el mensaje final, por ejemplo, «duración: 8:08». Sin este dato, se cuenta desde que el componente detectó la tarea en curso. |
| `finished-at` | cadena | vacío | — | Fin de la tarea en ISO 8601 para resultados generados en el servidor. La duración es `finished-at` menos `started-at`. |
| `run-state` | cadena | `auto` | `auto`, `running`, `paused`, `done`, `partial`, `failed`, `cancelled` | Estado de la tarea. El nombre state está reservado en el elemento base. auto se deduce de los pasos: failed si falla alguno, running si hay alguno activo, done si todos se completan u omiten, y waiting («en cola») en otro caso. Sin pasos y con total, sigue running hasta que value llega a total. Si al terminar errors-total o el contador de errores es mayor que cero, el estado es partial en cualquier presentación. paused indica una pausa reanudable y emplea el color de advertencia. partial indica finalización con errores y también usa advertencia. cancelled indica cancelación definitiva y usa un tono neutro. |
| `result-text` | cadena | vacío | — | Resultado final en palabras. Indica el éxito («Sitio creado»), el motivo de fallo («Espacio en disco insuficiente») o qué hacer ante un resultado parcial. Sin texto propio se utiliza la etiqueta de completado, con errores, fallido o cancelado. |
| `errors-total` | número | — | a partir de 0 | Total de errores de la tarea. Si supera los visibles, «N errores más» emite report. Con cualquier error, una tarea automática terminada se considera parcial tanto si se calcula por los pasos como por el valor y el total. |
| `output` | cadena | vacío | — | Salida actual en texto plano generada por el servidor. La acción de añadir texto amplía el registro. Se muestra con fuente monoespaciada y se trata como texto. El botón «Salida» aparece al llegar el primer contenido. |
| `output-label` | cadena | — | — | Etiqueta del botón que abre el panel de salida. Si se omite, se usa la etiqueta predeterminada del idioma de la página. |
| `file-name` | cadena | `output.txt` | — | Nombre del archivo que guarda la descarga de la salida. |
| `cancelable` | booleano | ninguno | — | Muestra «Cancelar» mientras se ejecuta la tarea. Al pulsarlo se emite `sf-progress-run-cancel`. |
| `pausable` | booleano | ninguno | — | Muestra «Pausar» durante la ejecución y «Continuar» en pausa. Las acciones emiten `pause` y `resume`. Actívalas solo cuando la aplicación pueda pausar la tarea. |
| `retryable` | booleano | ninguno | — | Muestra «Reintentar» después de un fallo, una cancelación o un resultado parcial y emite `retry {scope, from?}`. Para un resultado parcial ofrece reintentar los elementos fallidos (`scope: failed`). Para un fallo, reintenta desde el paso correspondiente (`scope: all`). |
| `hideable` | booleano | ninguno | — | Muestra «Ocultar» al terminar la tarea. El botón emite `sf-progress-run-close`. |
| `minimizable` | booleano | ninguno | — | Muestra «Contraer» en la vista completa. Al pulsarlo se emite `minimize` y la aplicación presenta la vista de notificación en su propio panel de la esquina. |
| `size` | cadena | `1` | `1/2`, `1` | Tamaño del nombre, el texto, la duración, la salida y la altura de cada paso. `1/2` está pensado para un panel lateral estrecho. |
| `output-open` | booleano | ninguno | — | Abre el panel de salida. El usuario puede alternarlo con su botón y la página puede abrirlo ante un fallo. Solo sigue las líneas nuevas si el lector permanece al final. |
| `steps` | lista | `[]` | — | Pasos de la tarea, en orden, con la forma `{id, title, state waiting\|running\|done\|failed\|skipped, text?, value?, total?, unit?, log?, started?, finished?, duration?}`. Asigna la propiedad o un bloque JSON generado por el servidor. Se puede sustituir toda la lista o actualizar un paso con `step`. La duración procede de `duration` en milisegundos o de `finished` menos `started` en ISO 8601. Para un paso en curso con `started` se actualiza cada segundo. Se redondea al segundo y cualquier duración positiva muestra al menos 0:01. Un estado desconocido se interpreta como `waiting`. `value` y `total` añaden un contador propio antes del texto. `log` contiene su registro actual en texto plano y `chunk({text, step})` añade contenido. |
| `counters` | lista | `[]` | — | Contadores en una línea con cifras tabulares, por ejemplo, «Añadidos 9.227 · Actualizados 2.755 · 18 errores». Cada entrada tiene la forma `{id, label, value, status?, zero?}`. Coloca la cifra tras la etiqueta o utiliza `{n}` para indicar su posición. Separa las formas plurales con `\|`. Se omiten los ceros salvo el contador de errores al terminar, que muestra en tono discreto el texto `zero` («sin errores»). Un total de errores positivo se resalta y enlaza a `report`. |
| `errors` | lista | `[]` | — | Primeros errores con la forma `{where?, key?, text}`. Indica dónde ocurrió (fila 218), a qué afectó (referencia TV-55-QL) y por qué. Se muestran los primeros cinco y el total se toma de `errors-total`. |

#### Comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre de la plantilla de renderizado. `default` es la plantilla integrada. |
| `root-class` | cadena | vacío | — | Clases CSS adicionales que se aplican al elemento renderizado. |
| `root-style` | cadena | vacío | — | Estilos personalizados para el elemento renderizado, por ejemplo, `max-width: 20rem`. |

Cada atributo tiene una propiedad de igual nombre en camelCase, por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `chunk(args: object\|string)` | objeto | Añade texto a la salida: `chunk({text, step?})`. Una cadena `chunk(text)` sirve como forma abreviada. Con `step` se añade al registro de ese paso. Su fila permite expandirlo y el paso fallido se expande automáticamente. Sin `step` se añade a la salida general. Los saltos de línea delimitan las líneas. Solo se sigue el texto nuevo si el lector está al final. Devuelve `{reason: invalid}` si falta el texto o `{reason: missing}` si el paso no existe. |
| `clear()` | objeto | Borra la salida, por ejemplo, al reiniciar la tarea. |
| `step(args: object)` | objeto | Actualiza un paso sustituyendo los campos proporcionados: `state`, `text`, `value`, `total`, `started`, `finished` y `duration`. Devuelve `{reason: missing}` si el paso no existe. |

### Actividad

Los eventos se emiten desde el elemento y se propagan. Sus nombres usan los verbos del [vocabulario común](/es/guide/smart-components/names/). Consulta los eventos del elemento base en [Modelo de componentes](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-progress-run-cancel` | objeto vacío | Se ha solicitado cancelar la tarea en curso. La aplicación la detiene y asigna `cancelled` o marca el paso fallido. La solicitud no modifica el estado por sí sola. |
| `sf-progress-run-retry` | `{ scope: "all" \| "failed", from?: string }` | Se ha solicitado reintentar. `{scope: failed}` reintenta solo los fallos de un resultado parcial. `{scope: all, from?}` se usa tras un fallo o cancelación, con `from` para el paso fallido. La aplicación reinicia la tarea y actualiza los pasos. |
| `sf-progress-run-close` | `{ reason: any }` | Se ha solicitado ocultar una tarea terminada. Si se permite, la aplicación retira la tarea o cierra su panel. El componente por sí solo conserva su visibilidad. |
| `sf-progress-run-download` | `{ fileName: string }` | Se ha solicitado descargar la salida. Si se permite, el navegador la guarda en un archivo de texto llamado `file-name`. La página puede cancelar el evento para entregar su registro completo. |
| `sf-progress-run-toggle` | `{ open: boolean }` | Se ha abierto o cerrado el panel con su botón. `open` indica el estado resultante. |
| `sf-progress-run-pause` | objeto vacío | Se ha solicitado una pausa durante la ejecución (`pausable`). La aplicación pausa la tarea y asigna `run-state="paused"`. El componente espera esa actualización. |
| `sf-progress-run-resume` | objeto vacío | Se ha solicitado continuar una tarea en pausa (`pausable`). La aplicación la reanuda y asigna `run-state="running"`. |
| `sf-progress-run-minimize` | objeto vacío | El usuario ha pulsado «Contraer» en la vista completa (`minimizable`). La aplicación presenta la vista de notificación en su panel de la esquina. |
| `sf-progress-run-expand` | objeto vacío | El usuario ha pulsado «Expandir» en la notificación. La aplicación muestra la vista completa en un panel lateral o en su ubicación original. |
| `sf-progress-run-report` | objeto vacío | Se ha pulsado el número de errores o «N errores más». Si se permite, el enlace lleva a la lista de errores del resultado. La aplicación proporciona el informe completo como archivo o página. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-progress-run>`, contrato `smart.progress-run`, versión `1.6.1` |
| Distribución | Versión de SIMAI Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No reserva espacio. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Región con nombre. Tab recorre el enlace a los errores, los registros de los pasos, el botón de salida, la salida, las acciones de copiar y descargar y el resto de acciones. Entrar o Espacio activan los botones y Entrar sigue el enlace a los errores. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-run` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-run` |

## Véase también

- [Barra de progreso](/es/smart/feedback/progress-bar/): indicador sin pasos.
- [Pasos](/es/smart/navigation/steps/): pasos que completa el usuario.
- [Botón de copia](/es/smart/actions/copy-button/): control de copia independiente.
- Recetas: [Operación prolongada](/es/recipes/progress/long-job/) y [Carga de archivos con progreso](/es/recipes/progress/file-upload-progress/)
