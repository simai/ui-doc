---
title: "Elementos que requieren atención"
description: "La lista de problemas que necesita el hombre: los más serios son los primeros, cada estado, el texto y una acción."
---

# Elementos que requieren atención

:badge[sf-list-attention]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

Esta lista reúne las incidencias que requieren intervención en una pantalla de resumen: estado del servidor, comprobaciones del sitio, errores de importación o migración, preparación para una actualización, integridad del almacenamiento o errores de un formulario. La cabecera indica el total. Cada incidencia muestra su gravedad, un título, una línea de detalle y una acción. Las más graves aparecen primero. El modo que oculta la lista vacía no ocupa espacio.

Para una incidencia urgente que deba verse en todas las páginas, utiliza la [Barra de avisos](/es/smart/feedback/alert-bar/). Para un mensaje integrado en el contenido, utiliza un [Aviso](/es/smart/feedback/alert/).

## Ejemplo

:::example {id="smart-components/list-attention/overview" label="Estado del sistema" preview=sandbox log_console=true log_open=false}
:::

## Marcado

Pasa la lista de incidencias mediante un bloque JSON generado por el servidor o la propiedad `items`. Coloca el componente directamente en la página para que pueda desaparecer sin dejar una tarjeta vacía.

```html
<sf-list-attention label="Estado del servidor">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "down", "status": "error", "title": "shop.example no responde",
       "text": "12 minutos, código 502", "action": {"label": "Reiniciar", "event": "restart"}},
      {"id": "cert", "status": "warning", "title": "El certificado caduca en 6 días",
       "action": {"label": "Renovar", "href": "/sites/posuda/ssl/"}}
    ]}
  </script>
</sf-list-attention>
```

Campos de cada incidencia:

| Campo | Obligatorio | Valor |
| :--- | :--- | :--- |
| `id` | obligatorio | Identificador que asigna la aplicación. Se incluye en los eventos. |
| `title` | obligatorio | Descripción breve de lo ocurrido. |
| `status` | | `error`, `warning`, `info` o `success`. `danger` equivale a `error` y cualquier otro valor se interpreta como `info`. |
| `text` | | Una línea de detalle debajo del título. |
| `action` | | `{label, href}` define un enlace. `{label, event}` define un botón que emite un evento al pulsarlo. |

Se omiten las incidencias sin `id` o `title`. El componente ordena, cuenta y muestra las incidencias. La aplicación ejecuta las comprobaciones y las acciones y vuelve a enviar la lista completa cuando cambian.

## Variantes

### Título

`label`, `heading-level` · Predeterminado: «Requiere atención», nivel `3` · [Referencia](#atributos)

`label` define el título junto al número de incidencias. Si se omite, se utiliza el nombre predeterminado en el idioma de la página. `heading-level` define el nivel del encabezado, de `2` a `6`.

:::example {id="smart-components/list-attention/heading" label="Título predeterminado y personalizado" preview=sandbox}
:::

### Densidad

`data-sf-density` en el contenedor · [Densidad](/es/guide/size-and-type/density/)

La lista hereda la densidad del contenedor. Utiliza densidad normal en la columna principal y `data-sf-density="compact"` en un panel lateral o un resumen. El texto, los iconos, las acciones y la altura de las filas se reducen junto con los elementos cercanos.

:::example {id="smart-components/list-attention/sizes" label="Densidad normal y compacta" preview=sandbox}
:::

## Estados

### Sin incidencias

`empty`, `empty-text` · Predeterminado: `none` · [Referencia](#atributos)

Con `empty="none"`, la lista vacía desaparece por completo. Con `empty="line"` muestra una línea discreta con una marca de verificación y «Todo en orden» o el texto de `empty-text`.

:::example {id="smart-components/list-attention/empty" label="Sin incidencias" preview=sandbox}
:::

## Comportamiento

### Orden

El orden de gravedad es error, advertencia, información y éxito. Dentro de cada nivel se conserva el orden de la aplicación cuando no se indican fechas de inicio. `data-status` expone el estado más grave visible y `data-empty` indica si la lista está vacía.

En una columna de menos de 360 px, la acción se coloca debajo del texto.

### Acciones y eventos

Al pulsar un enlace de acción se emite `sf-list-attention-navigate` con `{id, status, href}`. Un enrutador puede cancelar la solicitud y gestionar la navegación. En otro caso, el navegador sigue `href`. El clic central o con una tecla modificadora conserva el comportamiento nativo.

Al pulsar un botón de acción se emite `sf-list-attention-apply` con `{action, scope, ids, id, status}`: `action` corresponde a `event` de la acción, `scope` a `entry` y `ids` a `[id]`. La aplicación ejecuta la acción y sustituye la lista. En el primer ejemplo, los dos enlaces cancelan la navegación y registran el evento. «Reiniciar» retira la incidencia.

```js
const list = document.querySelector('sf-list-attention');
list.addEventListener('sf-list-attention-apply', async (event) => {
  await restartSite(event.detail.id);
  list.items = await loadProblems();
});
```

## Accesibilidad

- La lista forma una región de la página cuyo nombre procede del título. Las incidencias se representan como una lista.
- El estado se anuncia antes de cada título, por ejemplo, «Error: …», para que sea reconocible sin ver el icono.
- `Tab` recorre las acciones en orden. `Enter` abre un enlace. `Enter` o `Barra espaciadora` activan un botón.
- La lista conserva el foco. La aplicación decide si debe anunciar una nueva incidencia mediante el lector de pantalla.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `label` | cadena | — | — | Título de la lista. Si se omite se usa la etiqueta predeterminada del idioma de la página. Junto al título aparece un indicador por cada nivel de gravedad. |
| `heading-level` | entero | `3` | de 2 a 6 | Nivel del encabezado en la estructura de la página. |
| `frame` | cadena | `card` | `card`, `none` | `card` (predeterminado) presenta la lista como una tarjeta con borde fino, esquinas redondeadas, cabecera y pie. `none` la integra en la página con las filas alineadas al texto. |
| `triage` | booleano | ninguno | — | Cada incidencia tiene un menú «⋯» con opciones para posponerla un día o una semana y, si el usuario tiene permiso, para dejar de recibir recordatorios. La elección solicita `snooze {id, until}` o `dismiss {id}`. Después, un aviso permite deshacer mediante `undo`. Una incidencia con `help` conserva el menú aunque esta opción esté desactivada, para ofrecer los detalles de la comprobación. |
| `dismissible` | booleano | ninguno | — | Permiso de la página para dejar de recibir recordatorios. `dismissible: false` puede restringirlo en una incidencia concreta. `dismissible: true` no puede conceder un permiso que la página no haya otorgado. |
| `checked-at` | cadena | vacío | — | Última comprobación, como fecha y hora ISO o en milisegundos. En el pie se muestra «Comprobado hace 5 min», «a las 14:05» o «9 de noviembre a las 14:05». «Volver a comprobar» emite `recheck`. La línea de estado vacío incluye el momento de la comprobación. |
| `limit` | entero | `5` | a partir de 0 | Máximo de filas visibles. Las demás se abren desde «Todas las incidencias (N)» (`more-href`) o se expanden con «Mostrar todas (N)». `0` muestra todas las filas. El modo agrupado siempre las muestra todas. |
| `more-href` | cadena | vacío | — | Página de todas las incidencias. El enlace «Todas las incidencias (N)» emite la solicitud cancelable `all {href}`. |
| `group` | cadena | `none` | `none`, `severity` | `severity` presenta una página de comprobaciones con grupos desplegables por gravedad. «Errores», «Advertencias» y «Recomendaciones» aparecen abiertos y «Superadas» cerrado. Una columna alineada indica los objetos afectados y la cabecera muestra la hora de la comprobación. |
| `empty` | cadena | `line` | `none`, `line` | Con la lista vacía, `line` (predeterminado) muestra la cabecera y una fila discreta con una marca de verificación y `empty-text`. Con `checked-at` añade la hora de comprobación y «Volver a comprobar». `none` oculta la lista por completo. |
| `empty-text` | cadena | — | — | Texto de la línea discreta con `empty="line"`. Si se omite, se utiliza «Todo en orden» en el idioma de la página. |
| `items` | lista | `[]` | — | Lista de incidencias con la forma `{id, status error\|warning\|info\|success, title, text?, object?: {label, href?}, since?, source?, affected?, help?, dismissible?, action?: {label, href} o {label, event}}`. `object` identifica el objeto afectado y `href` proporciona su enlace. `since` indica la fecha de inicio en ISO o milisegundos, que la fila utiliza para mostrar la duración. `source` indica el origen, `affected` el número de objetos afectados y `help` el enlace a los detalles de la comprobación en «⋯». `dismissible: false` oculta la opción de desactivar recordatorios en esa incidencia. Solo la aplicación concede el permiso mediante `dismissible`. Asigna la lista mediante una propiedad o un bloque JSON generado por el servidor y sustitúyela completa al cambiar. La prioridad es `error`, `warning`, `info` y `success`. En cada nivel aparecen primero las incidencias más antiguas con `since` y después las demás en el orden de la aplicación. Se omiten los elementos sin `id` o `title`. Un estado desconocido se interpreta como `info`. |
| `passed` | lista | `[]` | — | Comprobaciones superadas en el modo agrupado. Admite cadenas u objetos `{id?, title, text?}`. El grupo aparece cerrado después de las incidencias. |

#### Comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre de la plantilla de renderizado. `default` es la plantilla integrada. |
| `root-class` | cadena | vacío | — | Clases CSS adicionales que se aplican al elemento renderizado. |
| `root-style` | cadena | vacío | — | Estilos personalizados para el elemento renderizado, por ejemplo, `max-width: 20rem`. |

Cada atributo tiene una propiedad de igual nombre en camelCase, por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

No expone métodos públicos.

### Actividad

Los eventos se emiten desde el elemento y se propagan. Sus nombres usan los verbos del [vocabulario común](/es/guide/smart-components/names/). Consulta los eventos del elemento base en [Modelo de componentes](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-list-attention-navigate` | `{ id: string, status: string, href: string, part: string }` | Se ha seguido un enlace de acción (parte `action`), del objeto (`object`) o de los detalles en «⋯» (`help`). El evento contiene `{id, href}`. El enrutador puede cancelar la solicitud para gestionar la navegación. Si no se cancela, el navegador abre `href`. El clic central o con modificador mantiene su comportamiento nativo. |
| `sf-list-attention-apply` | `{ action: string, scope: string, ids: array, id: string, status: string }` | Se ha pulsado una acción sin `href`. `action` contiene `event` de la acción y `ids` identifica `id` de la incidencia. La aplicación ejecuta la acción, por ejemplo, reinicia un proceso o abre un diálogo, y actualiza la lista. |
| `sf-list-attention-snooze` | `{ id: string, until: string }` | Se ha elegido posponer la incidencia un día o una semana desde «⋯». `until` contiene el instante ISO correspondiente. Si se cancela la solicitud, se conserva la lista. Si se acepta, la incidencia se pospone y aparece un aviso con «Deshacer». La aplicación guarda el aplazamiento y oculta la incidencia hasta que vence. |
| `sf-list-attention-dismiss` | `{ id: string }` | Se ha elegido dejar de recibir recordatorios, opción disponible cuando lo permite `dismissible`. Si se cancela la solicitud, el estado se mantiene. Si se acepta, aparece un aviso con «Deshacer». La aplicación conserva la preferencia. |
| `sf-list-attention-undo` | `{ id: string, action: string }` | Se ha pulsado «Deshacer» en el aviso de aplazamiento o descarte. `action` vale `snooze` o `dismiss`. La incidencia vuelve a la lista y la aplicación elimina la preferencia guardada. |
| `sf-list-attention-recheck` | objeto vacío | Se ha pulsado «Volver a comprobar», visible junto con `checked-at`. La aplicación repite las comprobaciones y vuelve a asignar `items` y `checked-at`. |
| `sf-list-attention-all` | `{ href: string }` | Se ha pulsado «Todas las incidencias (N)». Con `more-href` se trata de un enlace que emite primero una solicitud cancelable. Sin él se muestra «Mostrar todas (N)», que expande las filas si se permite la acción. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-list-attention>`, contrato `smart.list-attention`, versión `1.4.5` |
| Distribución | Versión de SIMAI Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No reserva espacio. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Región con nombre. Tab recorre el enlace al objeto, la acción y «⋯» de cada incidencia, después «Volver a comprobar» y «Todas las incidencias». Entrar abre los enlaces. Entrar o Espacio activan los botones. En «⋯», las flechas recorren las opciones, Entrar selecciona y Escape cierra el menú y devuelve el foco. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/list-attention` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-list-attention` |

## Véase también

- [Barra de avisos](/es/smart/feedback/alert-bar/): incidencia urgente por encima de la cabecera.
- [Aviso](/es/smart/feedback/alert/): mensaje integrado en la página.
- [Estado vacío](/es/smart/feedback/empty-state/): qué mostrar cuando faltan datos.
- Receta: [Resumen con indicadores](/es/recipes/notify/dashboard/)
