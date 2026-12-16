---
title: "Calendario"
description: "sf-view-calendar muestra los registros por fecha en vistas de mes, semana, día o lista. Se pueden mover y redimensionar con ratón, pantalla táctil y teclado."
---

# Calendario

:badge[sf-view-calendar]{variant=outline scheme=on-surface size=1/2} :badge[1.3.3]{variant=outline scheme=on-surface size=1/2}

El calendario sitúa los registros en su fecha. Ofrece una cuadrícula mensual de seis semanas, una vista semanal o diaria por horas y una lista por días. Puedes mover un registro a otro día u hora, o cambiar su duración desde el borde con el ratón, el dedo o el teclado. El calendario muestra el cambio de inmediato. La aplicación lo guarda o explica por qué lo rechaza. Úsalo si la fecha es el criterio principal para organizar los registros.

**Componente preliminar del conjunto `view`.** Se distribuye con [SIMAI View](/es/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) bajo la licencia [Pro](/es/sets/licence/). Consulta la versión del componente en [Vistas de datos](/es/sets/view/#versión-del-conjunto).

## Ejemplo

El ejemplo muestra las entregas del mes. Abre una entrega o muévela a otro día. El selector sobre la cuadrícula muestra la semana o la lista. Si la mueves al domingo, la aplicación la devuelve a su posición porque ese día no se hacen entregas.

:::example {id="smart-components/view-calendar/overview" label="Entregas del mes" preview=sandbox}
:::

## Marcado

La [vista de datos](/es/sets/view/view/) con `layout="calendar"` presenta el calendario. Solicita a la aplicación los registros de los días visibles y los pasa al calendario. La configuración se encuentra en `options` o en el campo `view_config.layouts.calendar` de la respuesta:

```html
<sf-view layout="calendar" aria-label="Entregas">
  <sf-view-calendar slot="content"
    options='{"date_field":"start","end_field":"end","color_field":"status","event_fields":["client","amount"]}'>
  </sf-view-calendar>
</sf-view>
```

| Configuración | Qué controla |
| :--- | :--- |
| `date_field` | Campo de inicio: `date` para eventos de todo el día y `datetime` para eventos con hora. |
| `end_field` | Campo de finalización, del mismo tipo que el de inicio. Cambia al ajustar la duración del evento. |
| `mode`, `modes` | Vista inicial y vistas disponibles: `month`, `week`, `day` y `list`. |
| `color_field` | Campo de selección cuya opción determina el color del evento. |
| `event_fields` | Hasta tres campos para la fila de la lista y el texto de ayuda del evento. |
| `per_day` | Número máximo de eventos visibles en cada día de la vista mensual antes de mostrar «+N». |
| `hours`, `slot` | Horario visible en las vistas semanal y diaria, e intervalo en minutos para mover un evento. |
| `weekends` | `show` o `hide` |
| `undated` | Presentación de los registros sin fecha: `button`, `panel` o `none`. |

## Consulta y respuesta

La consulta `query.change` indica los días visibles y el contexto:

```js
query.window   // {range: ['2026-10-26', '2026-12-07'], date_field: 'start', end_field: 'end'}
query.context  // {timeZone: 'Europe/Moscow', weekStart: 1, locale: 'ru'}
```

La aplicación devuelve los registros de esos días y las reglas del campo de fecha en `rules`: `past`, de `sunday` a `saturday`, `weekdays`, `min`, `max` y `dates`, cada una con un motivo `reason`. Mover o redimensionar un evento genera la intención `record.set` con un `patch` de los campos de fecha y `revision`. El evento se ve atenuado mientras se espera la respuesta. Si la aplicación rechaza el cambio (`refused` con `message`), el calendario lo devuelve a su posición y muestra el motivo. Un registro con `can: {update: false, reason}` no se puede mover.

## Accesibilidad

La cuadrícula tiene una sola parada de tabulación. Las flechas cambian de día o de semana. Inicio y Fin van a los extremos de la semana. RePág y AvPág cambian de período y, con Mayús, de año. T va a hoy. Intro entra en los eventos del día o abre el registro si el foco está en un evento. Mayús+F10 abre su menú. Ctrl+Mayús+flecha mueve el evento un día o un intervalo horario. Cada movimiento se anuncia a los lectores de pantalla.

## Véase también

- [Presentación de datos](/es/sets/view/view/) `layout="calendar"` y puerto de datos.
- [Selector de fechas de SIMAI Framework](/es/smart/forms/datepicker/) — selección de fechas en un campo de formulario.

## Referencia de la API

Esta referencia se genera a partir del manifiesto del componente del paquete `view` en la versión `view-b3726e054f88`, que usa SIMAI Framework `ui-22467e65a6a9`. Se actualiza con cada versión. Para corregir una descripción, modifica el manifiesto.

Cada atributo tiene una propiedad equivalente en camelCase. Por ejemplo, `search-placeholder` corresponde a `searchPlaceholder`. La propiedad de `template` se llama `templateName`.

|  |  |
| :--- | :--- |
| Etiqueta | `<sf-view-calendar>` |
| Finalidad | Calendario del conjunto `view` con modos de mes, semana, día y lista. Cada registro aparece en la fecha de su campo de fecha. Moverlo o cambiar su duración modifica los campos de fecha, sujeto a confirmación de la aplicación. `<sf-view layout="calendar">` genera la vista a partir de una ventana de días. |
| Contrato | `smart.view-calendar`, versión `1.3.3` |
| Distribución | conjunto `view` (`SF_BOOT_CONFIG.packages.view`) |
| [Ciclo de vida](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | experimental: la API puede cambiar entre versiones |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | `host-required` |
| Conjunto antes de la carga del código | el servidor escribe `data-sf-skeleton="block"`; no hay el esqueleto propio al cargar los datos ([Caja hasta el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código)) |

### Atributos

- `template` — `string`, por defecto `default`, valores: `default`. Nombre del conjunto de marcado; `default` — incorporado.
- `root-class` — `string`, por defecto vacío. Clases CSS propias para el elemento dibujado.
- `root-style` — `string`, por defecto vacío. Estilos propios para el elemento dibujado, por ejemplo `max-width: 20rem`.
- `size` — `string`, por defecto `1/2`, valores: `1/2`, `1`. Nivel de tamaño de panel, números de días, «+», «+N» y filas de la lista.
- `title-field` — `string`, por defecto `title`. Clave de registro desde el cual se obtiene el nombre del evento (de lo contrario `title`, `name`, `id`).
- `mode` es de tipo `string` y empieza vacío. Valores: `month`, `week`, `day` y `list`. Define el modo visible. Si no se indica, se toma `mode` de `layouts.calendar` y, en su defecto, `month`. En teléfonos, la semana muestra tres días y el modo diario se omite.
- `date` es de tipo `string` y empieza vacío. Día del período visible, en formato `yyyy-mm-dd`. Por defecto se utiliza el día actual en la zona horaria de la consulta.
- `time-zone` es de tipo `string` y empieza vacío. Zona horaria de la consulta (`context.timeZone`), que se usa para presentar y guardar fechas y horas. Por defecto se utiliza la zona horaria del navegador.
- `week-start` es de tipo `integer` y admite valores de 0 a 7. Primer día de la semana en la consulta (`context.weekStart`): 0 y 7 representan el domingo y 6 el sábado. Por defecto, se determina según el idioma de la página (lunes para `ru`). La vista no guarda esta opción.
- `locale` es de tipo `string` y empieza vacío. Configura el idioma de los nombres de meses y días que genera Intl. Por defecto se utiliza el idioma de la página.
- `now` es de tipo `string` y empieza vacío. Para páginas que muestran un instante fijo (`yyyy-mm-ddThh:mm`), determina el día marcado como hoy y la línea de la hora actual. Por defecto se utiliza el reloj.
- `selectable` es de tipo `boolean` y su valor predeterminado es `true`. Añade casillas a las filas del modo de lista. Espacio selecciona la fila.
- `creatable` es de tipo `boolean` y su valor predeterminado es `false`. Muestra «+» en el día al pasar el puntero o al recibir el foco. En pantallas táctiles se muestra siempre. Emite `create` con la fecha.
- `movable` — `boolean`, por defecto `true`. El salto de línea y el arrastre están disponibles; `false` niega cada intento con el mensaje «No tiene derecho a modificar».
- `truncated` — `boolean`, por defecto `false`. El host cargó solo los primeros 1000 registros del período: «No se muestran todos — ajuste el filtro».
- `undated-total` es de tipo `integer` y admite valores desde 0. Total de registros filtrados sin fecha que se muestra en «Sin fecha N». Por defecto se usa el número de registros en la lista sin fecha.
- `undated-open` es de tipo `boolean` y su valor predeterminado es `false`. Indica si está abierta la columna «Sin fecha». La vista guarda el estado mediante el evento `save`.
- `current` — `string`, por defecto vacío. Registro abierto en la ficha del registro: su evento está marcado.
- `aria-label` es de tipo `string`. Su valor predeterminado está vacío.
- `records` es de tipo `array` y su valor predeterminado es `[]`. Registros de los días visibles (ventana `{range}`), hasta 1000. Cada registro incluye `id`, la revisión, los campos de fecha y `can {update, reason}` si la aplicación impone restricciones.
- `undated` — `array`, por defecto `[]`. Registros sin fecha (ventana de consulta `{undated}`) para la columna «Sin fecha».
- `fields` es de tipo `array` y su valor predeterminado es `[]`. Descripciones de los campos (columnas de `sf-view`): campos de fecha (`date` para todo el día, `datetime` con hora y `timeZone` para la zona horaria de origen), opciones del campo de color y campos del resumen.
- `options` es de tipo `object` y su valor predeterminado es `{}`. Opciones de `layouts.calendar` en `simai.view-config/1`: `date_field`, `end_field`, `all_day_field`, `mode`, `modes`, `color_field`, `event_fields` (hasta tres), `per_day` (3), `hours` (`["08:00", "20:00"]`), `slot` (30), `weekends` `show|hide`, `undated` `button|panel|none`, `span_days` (31, hasta 366 días de búsqueda retrospectiva para eventos que comenzaron antes del período visible) y `rules` (las mismas reglas de movimiento que en `rules`).
- `rules` es de tipo `array` y su valor predeterminado es `[]`. Reglas de movimiento de la aplicación (`describe().rules` del campo de fecha y `layouts.calendar.rules` en `simai.view-config/1`): `[{code, reason}]` con `past`, `weekdays {days}` (días ISO 1–7 en los que se puede empezar), `locked {field, in}` (impide mover registros cuyo campo contiene uno de esos valores) y `ability {ability}` (respuesta por registro en `can {update, code, reason}`). También admite de `sunday` a `saturday`, `min {date}`, `max {date}` y `dates {dates}`. Al mover un evento, los días no permitidos se atenúan y explican el motivo. Las reglas sin motivo explícito y los rechazos con el código `storage_calendar_update_*` (`past`, `weekday`, `locked`, `denied`, `end_before_start`, `too_long`, `patch_invalid`) muestran los textos del paquete de idioma. Los demás códigos proceden del servidor.
- `actions` — `array`, por defecto `[]`. Acciones del host para elementos marcados en modo de lista, después de «Mover a…».
- `selected` — `array`, por defecto `[]`. `id`, marcados en modo de lista.

### Métodos

- `settleMove(args: object)` devuelve `object`. Aplica la respuesta a un movimiento. Con `{answer: applied, record?}`, el evento conserva su nueva posición. Con `refused` o `conflict` (`{reason, message}`), vuelve a su posición anterior y se anuncia el motivo.
- `setMode(args: object)` — devuelve `boolean`. Muestra el modo (`month`, `week`, `day`, `list`).
- `goTo(args: object)` — devuelve `boolean`. Muestra el período alrededor del día (`yyyy-mm-dd`).
- `focusRecord(args: object)` — devuelve `boolean`. Coloca el foco en el evento de registro (el cierre de la tarjeta de registro lo vuelve a hacer aquí).

### Eventos

Todos los eventos llegan al elemento mismo y luego se propagan. El verbo en el nombre del evento lo explica el diccionario general: [Nombres y palabras comunes](/es/guide/smart-components/names/). Los eventos básicos del componente se enumeran en el capítulo [Modelo de componente → Interfaz básica](/es/guide/smart-components/model/#interfaz-base).

- `sf-view-calendar-move` — `detail`: `{ id: any, patch: object, from: object, revision: string|null, how: string }`. Se ha movido o redimensionado un evento mediante arrastre, gesto táctil, teclado, menú, «Mover a…» o traslado a/desde «Sin fecha». `patch` conserva los campos de fecha en su formato original. El cambio se ve de inmediato, atenuado hasta que la aplicación responde con `settleMove`. Cancelar el evento rechaza el movimiento inmediatamente.
- `sf-view-calendar-open` — `detail`: `{ id: any }`. Al pulsar un evento o «Abrir» (vocabulario: `open`), la aplicación abre la ficha del registro (`sf-view-properties` junto a la lista).
- `sf-view-calendar-create` — `detail`: `{ date: string, time?: string, field: string }`. «+» en el fondo: el host abre una nueva entrada con esta fecha (y hora).
- `sf-view-calendar-range` — `detail`: `{ from: string, to: string, mode: string, window: object, context: object }`. Los días en la pantalla cambiaron (período, modo, teléfono): el host responde con registros `window.range [from, to)`.
- `sf-view-calendar-select` — `detail`: `{ ids: array }`. El seleccionado cambió (diccionario: `select`).
- `sf-view-calendar-save` — `detail`: `{ mode: string, undated_open: boolean }`. Cambió el modo o la columna «Sin fecha»: la vista conserva esto (`mode` en `layouts.calendar`, elección del usuario).
- `sf-view-calendar-apply` — `detail`: `{ action: any, ids: array, scope: string }`. Acción de la aplicación elegida en la barra de acciones para los elementos seleccionados.

### Accesibilidad

- Rol: región (`region`).
- Nombre accesible: interno.
- Teclas: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`, `Space`, `Escape`.
- Foco: el nombre accesible de la región procede de `aria-label` o, en su defecto, de «Calendario». Primero se recorren los controles de la barra. La cuadrícula tiene una sola parada de tabulación y utiliza las teclas de navegación del patrón de calendario del W3C. Una región dinámica de prioridad baja anuncia los movimientos y los rechazos. Al aceptar un movimiento, el foco permanece en el evento.

### Código fuente

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-calendar/rule.js#name=cl-view-calendar`
