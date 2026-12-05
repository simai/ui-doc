---
title: "Barra de avisos"
description: "Ocupa todo el ancho por encima de la cabecera para destacar errores, advertencias o información que requiere atención inmediata."
---

# Barra de avisos

:badge[sf-alert-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

La barra de avisos ocupa todo el ancho por encima de la cabecera. Reúne situaciones que requieren atención inmediata, como un disco casi lleno, una copia de seguridad fallida, una caída del sitio o una actualización disponible. El aviso más grave aparece primero y determina el color de la barra.

Para novedades que no requieren intervención, utiliza una [notificación emergente](/es/smart/feedback/toast/). Para un mensaje integrado en la página, utiliza un [aviso](/es/smart/feedback/alert/).

## Ejemplo

:::example {id="smart-components/alert-bar/overview" label="Notificaciones" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Marcado

Coloca una barra por página, encima de la cabecera. Pasa los avisos mediante un bloque JSON generado por el servidor o la propiedad `items`:

```html
<sf-alert-bar>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "disk", "level": "error", "text": "Ocupación del disco: 98%.",
       "source": "Servidor", "time": "2026-11-05T09:58:00Z",
       "action": {"label": "Liberar espacio", "href": "/server/disk/"}},
      {"id": "backup", "level": "warning", "text": "La última copia de seguridad de shop.example ha fallado.",
       "action": {"label": "Abrir copias de seguridad", "href": "/backups/"},
       "acknowledge": {"label": "Leído"}}
    ]}
  </script>
</sf-alert-bar>
```

Campos de un aviso:

| Campo | Obligatorio | Valor |
| :--- | :--- | :--- |
| `id` | obligatorio | Identificador que asigna la aplicación. Se incluye en todos los eventos. |
| `level` | obligatorio | `error`, `warning` o `info`. |
| `text` | obligatorio | Describe lo ocurrido en una frase. |
| `source` | | Origen, por ejemplo, «Servidor» o «Sitio shop.example». |
| `time` | | Fecha y hora de inicio en ISO 8601. Durante las primeras 24 horas se muestra de forma relativa («hace 5 minutos»). Después se muestran la fecha y la hora. |
| `action` | | `{label, href}`: un enlace para actuar sobre el aviso. |
| `acknowledge` | | `{label}`: botón de confirmación. Si se omite `label`, se utiliza la etiqueta predeterminada «Leído». |
| `dismissible` | | Con `false` se impide cerrar un aviso de advertencia o de información. |

Una lista vacía oculta la barra. Cada vez que aparece o desaparece una incidencia, la aplicación vuelve a pasar la lista completa.

## Variantes

### Nivel

`level` determina el significado y el color. Usa `error` para errores, `warning` para advertencias y `info` para información. La barra adopta el color del primer aviso una vez ordenada la lista.

:::example {id="smart-components/alert-bar/levels" label="Niveles" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

### Tamaño

`size` · Predeterminado: `1/2` · [Referencia](#atributos)

`size` corresponde a un nivel de la escala de tamaños. El valor predeterminado `1/2` está pensado para la cabecera de administración y `1` para páginas con texto más grande. Cambian el texto, el icono, los botones y el espaciado.

:::example {id="smart-components/alert-bar/sizes" label="Niveles 1/2 y 1" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Estados

### Contraída

`minimized` · [Referencia](#atributos)

Una barra con errores se puede contraer hasta dejar una franja que conserva el color y el número de avisos. Púlsala para expandirla. Con `minimized` se muestra contraída desde el principio, por ejemplo, para conservar la preferencia al cambiar de página. Un error nuevo la expande automáticamente.

:::example {id="smart-components/alert-bar/state-minimized" label="Contraída" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-close sf-alert-bar-minimize" log_console=true log_open=false}
:::

## Comportamiento

### Orden y avisos múltiples

La barra ordena primero los errores, después las advertencias y por último los avisos informativos. Dentro de cada nivel, ordena por `time` del más reciente al más antiguo. Muestra el primero y, si hay más, añade «N más» después de las acciones. El botón abre la lista restante debajo de la barra. Cada aviso conserva su acción, su confirmación y su botón de cierre. «Contraer lista» o `Escape` cierra la lista y devuelve el foco al botón. La lista se presenta sin paginación.

Cuando el ancho de la propia barra es inferior a 38 rem (608 px), el icono, el texto y el botón de cierre ocupan la primera fila. Las acciones y «N más» pasan debajo del texto. Cada acción conserva el ancho de su etiqueta. Primero se ajusta el mensaje y después las acciones pasan a otra fila.

### Cierre

- Una **advertencia** se oculta durante un día: `sf-alert-bar-close` incluye `hide: "day"`.
- Un aviso **informativo** se oculta de forma permanente: `hide: "always"`.
- Cuando hay un **error**, el botón contrae toda la barra.

Un aviso cerrado o marcado como leído desaparece inmediatamente. La aplicación conserva la elección y excluye ese aviso de la siguiente lista que envía.

### Actividad

Todos los eventos se propagan y atraviesan los límites del DOM de sombra.

| Evento | `detail` | Cuando |
| :--- | :--- | :--- |
| `sf-alert-bar-navigate` | `{id, level, href}` | Se ha pulsado el enlace de acción. El evento es cancelable. El navegador sigue `href` salvo que un enrutador cancele el evento y gestione la navegación. |
| `sf-alert-bar-acknowledge` | `{id, level}` | El usuario ha marcado el aviso como leído. El evento es cancelable. |
| `sf-alert-bar-close` | `{id, level, hide, reason}` | Se ha cerrado un aviso. `hide` vale `day` o `always`. `reason` distingue entre `close` (botón) y `api` (`close()`). El evento es cancelable. |
| `sf-alert-bar-minimize` | `{minimized}` | La barra con errores se ha contraído (`true`) o expandido (`false`). |

```js
const bar = document.querySelector('sf-alert-bar');
bar.addEventListener('sf-alert-bar-close', (event) => {
  const {id, hide} = event.detail;
  fetch('/api/alerts/hide', {method: 'POST', body: JSON.stringify({id, hide})});
});
```

### Cerrar un aviso desde JavaScript

`close(id)` cierra un aviso igual que su botón, con `reason: "api"`. Devuelve `{outcome: 'applied'}` o `{outcome: 'refused', reason}`. Los motivos de rechazo son `missing` si no existe el aviso, `danger` si es un error o tiene `dismissible: false` y `prevented` si la página ha cancelado el evento.

## Accesibilidad

- La barra es una región cuyo nombre procede de `label`. Si se omite, se utiliza el nombre predeterminado del idioma de la página.
- La barra conserva el foco actual. Los avisos presentes al cargar la página se pueden leer al navegar. Un error nuevo se anuncia inmediatamente (`role="alert"`) y los demás avisos nuevos se anuncian cuando el lector esté disponible (`role="status"`).
- Los enlaces y botones nativos siguen el orden normal de `Tab`. Si se cierra un aviso cuyo control tiene el foco, este pasa al siguiente control de la barra.
- Además del color, el texto indica qué ha ocurrido.
- El movimiento se desactiva con `prefers-reduced-motion: reduce`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1/2` | `1/2`, `1` | Tamaño del texto, el icono, los botones y el espaciado. Utiliza `1/2` en la cabecera de administración y `1` en páginas con texto más grande. |
| `label` | cadena | — | — | Nombre accesible de la región. Si se omite, se utiliza la etiqueta predeterminada del idioma de la página. |
| `minimized` | booleano | ninguno | — | Contrae la barra de errores a una franja que muestra el número de mensajes. Al pulsarla se expande. Solo se puede contraer cuando el aviso más grave es un error. La página puede restaurar esta preferencia en visitas posteriores. Un error nuevo expande la barra. |
| `items` | lista | `[]` | — | Lista de mensajes con la forma `{id, level, text, source?, time?, action?: {label, href}, acknowledge?: {label}, dismissible?}`. `level` admite `error`, `warning` y `info`. El valor anterior `danger` se interpreta como `error`. Asigna la lista mediante la propiedad o un bloque JSON generado por el servidor. Sustitúyela completa al cambiar los avisos. Los errores van primero, después las advertencias y luego los avisos informativos, ordenados dentro de cada nivel por `time` (ISO 8601), del más reciente al más antiguo. El primer aviso determina el color. `dismissible: false` impide cerrar las advertencias y la información. Los errores solo se pueden contraer. |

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
| `close(args: object\|string)` | objeto | Cierra el elemento con ese `id` y emite `sf-alert-bar-close` con `reason: api`. Devuelve `missing` si no existe, `danger` si es un error o tiene `dismissible: false` y `prevented` si la página ha cancelado `sf-alert-bar-close`. |

### Actividad

Los eventos se emiten desde el elemento y se propagan. Sus nombres usan los verbos del [vocabulario común](/es/guide/smart-components/names/). Consulta los eventos del elemento base en [Modelo de componentes](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-alert-bar-navigate` | `{ id: string, level: string, href: string }` | Solicita abrir el enlace de acción. Un enrutador puede cancelar el evento y gestionar la navegación. En otro caso el navegador abre `href`. El clic central o con modificador conserva el comportamiento nativo. |
| `sf-alert-bar-acknowledge` | `{ id: string, level: string }` | Se ha pulsado la confirmación («Leído»). La aplicación guarda que las personas afectadas ya han visto la incidencia hasta que vuelva a producirse. Si se permite la acción, el aviso desaparece hasta que la aplicación vuelva a enviar la lista. |
| `sf-alert-bar-close` | `{ id: string, level: string, hide: "day" \| "always", reason: "close" \| "api" }` | El usuario ha cerrado un aviso (`reason: close`) o la página ha llamado a `close(id)` (`reason: api`). Una advertencia se oculta un día y un aviso informativo de forma permanente. El elemento desaparece de inmediato. La aplicación debe guardar la preferencia y excluir el aviso de la siguiente lista. Un error no se puede cerrar. |
| `sf-alert-bar-minimize` | `{ minimized: boolean }` | Una barra con errores se ha contraído (`minimized: true`) o expandido (`false`) al pulsarla o al recibir un error nuevo. Se emite después del cambio. La página puede guardar el estado y aplicar `minimized` en la página siguiente. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-alert-bar>`, contrato `smart.alert-bar`, versión `1.8.0` |
| Distribución | Versión de SIMAI Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Durante la carga, el servidor reserva el espacio con un marcador de tipo bloque (`data-sf-skeleton="block"`). Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | La barra se anuncia como región con nombre. Tab recorre el enlace de acción, la confirmación, la hora del aviso visible (con ayuda), «N más» y el botón de cierre o contracción. En la lista expandida recorre la acción, la confirmación y el cierre de cada fila. La hora de las filas es texto y queda fuera de la tabulación. `Enter` o `Barra espaciadora` activan los botones y `Enter` abre el enlace. Escape cierra la lista desde cualquier punto de la barra y devuelve el foco a «N más». |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/alert-bar` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-alert-bar` |

## Véase también

- [Aviso](/es/smart/feedback/alert/): mensaje integrado en la página.
- [Notificaciones emergentes](/es/smart/feedback/toast/): resultado breve de una acción sobre la interfaz.
- Receta: [Barra de avisos del sistema](/es/recipes/notify/system-bar/)
