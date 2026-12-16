---
title: "Cronología"
description: "Breve historia de eventos en una línea vertical, por días: últimas acciones, registro de auditoría, historia de registro."
---

# Cronología

:badge[sf-list-timeline]{value=1.7.0 variant=outline scheme=on-surface size=1/2}

Usa la cronología para un historial breve que se lee desde arriba: actividad reciente de un servidor, auditorías, cambios de un registro, notificaciones o tareas. Cada evento aparece en una línea vertical con un indicador de estado, un título, la hora, el autor y una línea de texto. Una cabecera agrupa los eventos de cada día. Al final aparece el botón «Mostrar más».

Para conversaciones o registros de salida que muestran la entrada más reciente al final, utiliza el [feed](/es/smart/content/list-feed/).

## Ejemplo

:::example {id="smart-components/list-timeline/overview" label="Acciones" preview=sandbox log_console=true log_open=false}
:::

## Marcado

Los eventos se deben transmitir como bloque de JSON emitido por el servidor, o como propiedad `items`, en el orden en que deben mostrarse:

```html
<sf-list-timeline has-more>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "backup", "time": "2026-10-27T11:58:00+03:00", "status": "success",
       "title": "Se creó una copia del sitio web", "actor": "Planificador",
       "text": "1,2 GB, se almacena 30 días"},
      {"id": "update", "time": "2026-10-27T09:05:00+03:00", "icon": "system_update_alt",
       "title": "Panel actualizado", "href": "/updates/"}
    ]}
  </script>
</sf-list-timeline>
```

Campos del evento:

| Campo | | Valor |
| :--- | :--- | :--- |
| `id` | obligatoriamente | Nombre del evento; el evento con uno ya encontrado `id` no se muestra. |
| `title` | obligatoriamente | ¿Qué pasó? |
| `time` | | Momento en formato ISO 8601 con desplazamiento (`2026-10-27T11:58:00+03:00`) o en milisegundos. El evento sin tiempo entra en el día anterior. |
| `status` | | `success`, `warning`, `error` o `info` — color de la etiqueta; por defecto `neutral`. |
| `icon` | | Ícono en la marca en lugar de un punto: `add_circle`, `system_update_alt`. |
| `actor` | | ¿Quién lo hizo: nombre o `{name, avatar, hue, system}` — avatar y nombre en negrita al principio de la línea. |
| `state` | | `done`, `current` o `upcoming` — el evento se convierte en un nivel, véase [Niveles](#fases). |
| `text` | | Fila bajo el encabezado. |
| `href` | | El título se convierte en un enlace. |

El orden establece el host, la lista no realiza ordenación. Los nuevos aparecen arriba, como en la historia, y los antiguos arriba, como en el registro; se agrupan de la misma manera: los eventos consecutivos de un mismo día se sitúan bajo un mismo encabezado.

## Variantes

### Agrupar por días

`group` • por defecto `day` • [guía](#atributos)

`day` añade una cabecera por cada día en la zona horaria del lector: «Hoy», «Ayer», el día de la semana para los días recientes y la fecha para los anteriores. Con `none` se utiliza una única lista y `label` proporciona su nombre para lectores de pantalla. `heading-level` define el nivel del encabezado de día (por defecto, `3`). Las clases CSS para reproducir estas cabeceras se describen en [Encabezado de grupo](/es/smart/content/list/#título-del-grupo).

:::example {id="smart-components/list-timeline/group" label="Por días y con una misma lista" preview=sandbox}
:::

### Fecha y hora

`time-format`, `now` • por defecto `relative` • [guía](#atributos)

`relative` — «Hace 2 minutos», `exact` — tiempo exacto «11:58», y sin agrupaciones por días — con fecha. Fecha y hora exactas siempre están presentes en la sugerencia debajo del indicador.

`now` — momento desde el cual se calculan el tiempo relativo y los días. Sin él, la lista toma los horarios del lector y actualiza el tiempo cada minuto, y los días a medianoche. En los ejemplos de esta página `now` se ha establecido para que los días no se desplacen.

:::example {id="smart-components/list-timeline/time-format" label="Tiempo relativo y exacto" preview=sandbox}
:::

### Fases

`state` en el evento • [campos del evento](#marcado)

La cronología muestra el camino hacia el objetivo: pedido, transferencia de sitio, revisión de documento. A cada evento le corresponde `state`: `done` — etapa completada, `current` — en curso, `upcoming` — pendiente. El progreso de la etapa se ve por la forma de la marca, y el estado — por el color:

- Etapa completada — punto continuo del color de énfasis;
- actual — esa misma posición en el anillo a través de un pequeño clearance;
- futuro — círculo vacío con anillo de color desvanecido.

El paso con símbolo (`icon`) sigue las mismas reglas: círculo sólido, círculo en anillo, círculo vacío con símbolo. El estado `success`, `warning` o `error` colorea la marca con su color, mientras que la forma permanece: paso actual con advertencia — punto amarillo en anillo. El paso actual en pantalla se lee como paso actual (`aria-current="step"`).

:::example {id="smart-components/list-timeline/steps" label="Etapas del pedido y transferencia del sitio web" preview=sandbox}
:::

### Densidad

`density` • por defecto `normal` • [guía](#atributos)

`normal` — el texto se traslada enteramente, con espacio entre eventos. `compact` — el evento ocupa una sola línea con altura igual al campo de tamaño correspondiente, el texto se recorta con ellipsis.

:::example {id="smart-components/list-timeline/density" label="Normal y densa" preview=sandbox}
:::

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

`1/2` — para la barra lateral, `1` — normal, `2` — grande. El tamaño influye en el encabezado, el tiempo, el texto y la marca.

:::example {id="smart-components/list-timeline/sizes" label="Tamaños 1/2, 1 y 2" preview=sandbox}
:::

## Estados

### No hay eventos

`empty-text` • por defecto «Sin eventos» • [guía](#atributos)

Sin eventos, la lista muestra una línea silenciosa.

:::example {id="smart-components/list-timeline/empty" label="Historial vacío" preview=sandbox}
:::

### Carga de la siguiente página

`has-more`, `loading` · [Referencia](#atributos)

Después del evento `has-more`, aparece el botón «Mostrar más». Mientras `loading`, el botón muestra la carga y no hace ninguna otra solicitud.

:::example {id="smart-components/list-timeline/more" label="Botón «Mostrar más»" preview=sandbox}
:::

En el ejemplo al principio de la página, el botón funciona: los siguientes eventos se añaden al final, y el botón desaparece.

## Comportamiento

### Página siguiente

Al hacer clic en «Mostrar más» se envía `sf-list-timeline-load-more` con `{direction: 'after', after}`, donde `after` es `id` del último evento mostrado. El host establece `loading`, agrega la página siguiente a `items` y quita `has-more` cuando ya no queden páginas.

```js
const timeline = document.querySelector('sf-list-timeline');
timeline.addEventListener('sf-list-timeline-load-more', async (event) => {
  timeline.loading = true;
  const page = await loadEvents({after: event.detail.after});
  timeline.items = [...timeline.items, ...page.items];
  timeline.hasMore = page.hasMore;
  timeline.loading = false;
});
```

### Enlace en el encabezado

Al hacer clic en el enlace de encabezado, primero se envía `sf-list-timeline-navigate` con `{id, href}`. Se pide: la página del enrutador anula el evento y se transita ella misma; sin anulación, el navegador navega por `href`. En el ejemplo al principio de la página, el enlace del evento es «Panel actualizado».

## Accesibilidad

- Títulos de los días — títulos del nivel `heading-level`; eventos del día — lista ordenada con nombre según el título.
- El estado se pronuncia con una palabra, la marca — solo con una imagen.
- Tiempo — elemento `time` con momento exacto.
- La lista no anuncia los eventos nuevos por sí misma: si un evento nuevo debe leerse en voz alta, el anfitrión lo anuncia personalmente.
- El foco no se aplica al listado: `Tab` se desplaza por los enlaces y el botón "Mostrar más"; `Enter` abre el enlace, `Enter` o `Barra espaciadora` presionan el botón.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `label` | cadena | vacío | — | Nombre de la lista para lectores de pantalla cuando los eventos no están agrupados por días y no hay un encabezado encima de la lista que lo identifique. |
| `group` | cadena | `day` | `day`, `none` | `day` — eventos bajo el encabezado del día calendario en el huso horario del listado (`time-zone`, de otro modo el huso del lector: «Hoy», «Ayer», día de la semana dentro de la semana, más allá la fecha), los días en orden de eventos; `none` — un solo listado. |
| `time-format` | cadena | `auto` | `auto`, `relative`, `exact` | `auto` sigue las reglas de `sf-time`. Bajo un encabezado de día muestra siempre la hora («14:32»), incluso durante la primera hora, porque el encabezado ya identifica el día. Sin grupos se aplica el formato completo («hace 5 minutos» dentro del umbral, «ayer, 19:40» o «5 de noviembre»). `relative` muestra siempre tiempo relativo. `exact` muestra la hora bajo un encabezado de día y la fecha con hora si no hay grupos. `sf-time` muestra el instante completo en una ayuda al pasar el puntero o recibir el foco. `datetime` contiene el instante ISO. |
| `time-zone` | cadena | vacío | — | El huso horario en el que se registran los eventos — nombre IANA (`Europe/Moscow`), para el producto que conoce el huso del sitio o de la persona, como `time-zone` bajo `sf-time`: éste lo toma cada `sf-time` de la lista, y los encabezados de los días, «hoy» y «ayer» y medianoche, en la que se cambian, se consideran días de este huso. Vacio o nombre que el navegador no conozca — huso del lector. |
| `now` | cadena | vacío | — | Momento desde el que se calculan el tiempo relativo y los encabezados de los días, según ISO 8601; se transmite a cada `sf-time`. Vacio — las horas del lector: `sf-time` se vuelve a dibujar mientras el tiempo es relativo, y la lista — los encabezados de los días a medianoche. |
| `collapse` | entero | `5` | desde 0 | Un autor y un tipo de eventos en curso en un día: si hay más de ese número, los primeros se quedan y los demás se cierran en una fila más N- (Un evento restante se dibuja como es) y se revela en el lugar pulsando; los eventos sin autor y los pasos no forman parte de la serie. El truco pasa al primer evento descubierto, el director informa de la revelación. 0 No hay que cerrar nada. |
| `sticky-headings` | sí/no | ninguno | — | Los títulos de los días permanecen visibles durante el desplazamiento del listado, con un fondo continuo del lugar debajo. |
| `size` | cadena | `1` | `1/2`, `1`, `2` | Nivel de jerarquía: frase — línea y fuente de nivel, línea de detalles e icono de comentario — niveles inferiores, marca (`.sf-featured-icon`) y avatar — niveles inferiores. `1/2` — para el panel lateral. |
| `heading-level` | entero | `3` | de 2; a 6 | Nivel de encabezados de días en la estructura de la página. |
| `has-more` | sí/no | ninguno | — | Aún hay eventos: después del último aparece el botón «Mostrar más», su presión envía `sf-list-timeline-load-more`. |
| `loading` | sí/no | no | — | La página siguiente está en camino: el botón muestra que está ocupado y no pide nada más. Mientras no hay eventos (primera página), la lista muestra tres filas de marcador y se anuncia «Cargando…» en lugar de una línea vacía (1.7). |
| `empty-text` | cadena | — | — | Fila silenciosa cuando no hay eventos; sin atributo — «No hay eventos» en la página rusa y «No events yet» en las demás. |
| `items` | lista | `[]` | — | Eventos en el orden de presentación: los más recientes primero para un historial o los más antiguos primero para un registro. Cada evento tiene la forma `{id, title, time?, text?, note?, actor?, status?, icon?, href?, kind?, state?, change?, changes?, items?, summary?, slot?}`. `time` admite fecha y hora ISO 8601 con desplazamiento o milisegundos y se representa mediante sf-time. `actor` contiene un nombre o `{name, avatar?, hue?, system?}`: se muestra una fila sf-avatar con el nombre en negrita al principio de la frase. Los autores del sistema muestran solo el nombre. `status` (success, warning, error o info; neutro por defecto) da tono al marcador: error, warning y success lo colorean; info se expresa con palabras. `icon` define el icono del marcador (`.sf-featured-icon`). Si falta, se usa el icono del tipo (comment para chat_bubble y sms para phone_iphone) o un punto. El tipo `comment` coloca `text` en un recuadro bajo la línea de información. `note` (1.7) son las palabras del anfitrión para cualquier evento (el motivo del cambio de un campo), en el mismo recuadro bajo la línea de información. `state` (done, current, upcoming) representa los eventos como pasos y current corresponde a `aria-current=step`. `change {label, before, after}` (o la lista `changes`) muestra sf-change. `href` convierte el título en un enlace. `items` contiene eventos anidados de hasta tres niveles, con los mismos campos e identificadores únicos en toda la lista. Aparecen plegados bajo una línea discreta con `summary` o «N eventos más». Al pulsarla, se muestran en el mismo sitio con un tamaño menor. Úsalo para paradas de ruta, movimientos de un envío o la parte intermedia de un historial largo. `slot` indica el slot para contenido que la aplicación añade bajo los datos del evento, como una tarjeta del repartidor o botones. Pasa los eventos en una propiedad o en una isla JSON generada por el servidor. La aplicación añade ahí la página siguiente. Se omiten los eventos sin id o título y los id duplicados. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

No hay métodos públicos.

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-list-timeline-navigate` | `{ id: string, href: string }` | La persona pulsó el enlace de encabezado del evento. Se trata de una solicitud: la página con el router anula el evento y se transita automáticamente; sin anulación, el navegador navega según `href`. El clic con una tecla modificadora o con el botón central abre el enlace en otro lugar y no pide confirmación. |
| `sf-list-timeline-load-more` | `{ direction: string, after: string }` | La persona pulsó «Mostrar más»: `direction` — `after`, `after` — `id` del último evento mostrado. El host coloca `loading`, añade la página siguiente en `items` y quita `has-more` cuando ya no queden páginas. |
| `sf-list-timeline-expand` | `{ run: string, ids: string, count: number }` | La persona pulsó «Más N»: los eventos recogidos se despliegan en el lugar, el foco se traslada al primero de ellos. En `detail`: `run` — id del primer evento recogido, `ids` — ids desplegados, `count`. No es necesario responder; el host que cargue posteriormente los eventos de la serie puede tomarlo como señal. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-list-timeline>`, contrato `smart.list-timeline` versión `1.7.0` |
| Distribución | Lanzamiento de Framework `ui-87018fb0417e` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como una lista; se recomienda una etiqueta o `aria-label`; mediante teclado: `Tab` recorre los enlaces de encabezados, cada `sf-time` con su indicación, las filas «Más N» y el botón «Mostrar más» en orden; `Enter` abre el enlace, `Enter` o `Barra espaciadora` presionan el botón; `Escape` oculta la indicación de tiempo. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/list-timeline` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-list-timeline` |

## Véase también

- [Bandera](/es/smart/content/list-feed/) — registros que se leen desde el nuevo hacia abajo.
- [Lista](/es/smart/content/list/) — filas con las que trabajan.
- Recetas: [Ficha de registro](/es/recipes/edit/record-card/), [Panel de indicadores](/es/recipes/notify/dashboard/), [Estado de un pedido o una solicitud](/es/recipes/progress/order-status/)
