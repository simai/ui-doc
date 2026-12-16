---
title: "Confirmación"
description: "La pregunta es al hombre en el lugar: ¿qué va a pasar? Dos respuestas, espera, resultado y tiempo."
---

# Confirmación

:badge[sf-confirm]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

La confirmación le pregunta a la persona exactamente donde trabaja: borrar el archivo de su línea, borrar al participante, recuperar el tipo de sección. Muestra lo que va a suceder, dos respuestas, espera y resultado. El acto en sí mismo cumple la página: sólo pulsa la respuesta.

## Ejemplo

Haga clic en la canasta de la línea de archivo: En el lugar de la línea aparece la pregunta. & Eliminar ________________ espera a que la página borre el archivo, muestra el resultado y borra la línea, & Deshacer se devuelve la línea. Volver los archivos se vuelve a escribir, el registro debajo muestra las respuestas.

:::example {id="smart-components/confirm/overview" label="Eliminación" preview=sandbox log_console=true log_open=false}
:::

Pregunta que la página plantea en la línea:

```html
<sf-confirm question="Eliminar archivo «Presupuesto.xlsx»? No lo tendrá todos los participantes."
            confirm-id="f-18" accept-text="Eliminar" status="danger"></sf-confirm>
```

`question` es una pregunta completa, `confirm-id` es el nombre de la pregunta de la página: aparece en cada evento.

## Cuándo usarlo

- ** La cuestión de una línea o objeto está cerca.** La confirmación está en el flujo, no se necesita una ventana sobre la página.
- ** No se puede cancelar.** Eliminación de todos los participantes, envío, retirada.
- *La respuesta llama acción* ** &quot; Eliminar &quot; , &quot; Eliminar &quot; , &quot; Eliminar &quot; , no &quot; Sí &quot; .

## Cuándo evitarlo

- **La acción se puede deshacer.** Ejecútala y ofrece «Deshacer» en la [notificación](/es/smart/feedback/toast/). Una confirmación innecesaria ralentiza la tarea y acostumbra a aceptar sin leer.
- **Se necesita detener la interacción con toda la página.** Usa una [ventana modal](/es/smart/overlays/modal/).
- **Hay que mostrar cómo cambiará cada valor.** Usa [Confirmación de cambios](/es/smart/actions/confirm-change/).

## Tareas habituales

### Borrado con respuesta del servidor

La respuesta pulsada traduce la pregunta a la espera. La página concluye, y si no se puede aplicar, devuelve la pregunta abierta y dice por qué. Pulse & kelter; para borrar la pregunta en ambos casos.

:::example {id="smart-components/confirm/server" label="Rechazo" preview=sandbox log_console=true log_open=false}
:::

```js
confirm.addEventListener('sf-confirm-answer', (event) => {
  if (!event.detail.accepted) {
    confirm.state = 'declined';
    return;
  }
  removeFile(event.detail.id)
    .then(() => { confirm.state = 'accepted'; })
    .catch(() => {
      confirm.state = 'open';
      status.textContent = 'No se pudo eliminar. Inténtalo de nuevo.';
    });
});
```

El evento `sf-confirm-answer` cancelado deja abierta la cuestión.

## Aspecto visual

### Apariencia

`appearance` • por defecto `inline` • [guía](#atributos)

La pregunta está en una línea, en una tarjeta con su marco o en la ventana de la pregunta.

| Valor | Cuándo usarlo |
| :--- | :--- |
| `inline` | pregunta en la línea de la tabla o lista: se abre dentro de la línea, encima de la línea, en la capa silenciosa de un lugar sin límite. |
| `card` | pregunta en un bloque independiente, con la descripción en el slot `description` |
| `window` | contenido de la ventana de preguntas `sf-modal size="question"`: consecuencias, frases, opciones y respuestas |

En la línea, la pregunta está en la capa silenciosa: el fondo `surface-container` del lugar, el redondeo de `--sf-radius-2`, el campo `--sf-space-1/2` arriba y abajo y `--sf-space-1` en los costados (en el teléfono `--sf-space-1/2` de todos los lados). La línea de la línea es la única que queda. El color de la capa no cambia con el peligro. La pregunta y el botón rojo. La negativa quita la pregunta junto con la capa, y el foco vuelve al botón de la línea con el que la pregunta se ha abierto. El campo, el ángulo y la relleno de la capa cambian `--sf-confirm-inset`, `--sf-confirm-radius` y `--sf-confirm-background-color`.

:::example {id="smart-components/confirm/card" label="En una tarjeta, con texto de ayuda" preview=inline}
:::

### Ventana de pregunta

Para confirmar una acción destructiva, usa una [ventana modal](/es/smart/overlays/modal/) `size="question"` con `sf-confirm appearance="window"` dentro. La pregunta da título a la ventana. En el propio `sf-confirm` solo da nombre al grupo. Sitúa las consecuencias (slot `description`) y la frase decisiva (`consequence`) en un fondo discreto, y cualquier opción que acompañe a la respuesta en `options`. Alinea los botones al inicio: primero la confirmación con relleno rojo y después «Cancelar» con un estilo discreto. Al abrir, el foco pasa a «Cancelar». Ese botón, `Escape`, el aspa y un clic en el fondo responden «no» y cierran la ventana.

Con `require` debajo de la capa, debes confirmar, introducir... un nombre y un campo: el botón rojo permanece en blanco y apretado, y el que pulsa antes pone el foco en el campo y escribe debajo de él, que es lo que hay que introducir.

```html
<sf-modal modal-id="site" heading="Eliminar sitio shop-example?" size="question">
  <sf-confirm slot="content" appearance="window" status="danger"
      question="Eliminar sitio shop-example?" accept-text="Eliminar sitio"
      consequence="Volver el sitio será imposible." require="shop-example">
    <p slot="description">Junto con el sitio, se eliminará. 1 240 página, 3 200 archivos y pedidos.</p>
  </sf-confirm>
</sf-modal>
```

:::example {id="smart-components/confirm/window" label="En la ventana de pregunta" preview=sandbox log_console=true log_open=false}
:::

### Acción peligrosa

`status` · [Referencia](#atributos)

El consentimiento de la respuesta siempre es la respuesta principal, y la retirada es silenciosa, sin relleno, tanto en una pregunta normal como en una pregunta peligrosa y en una ventana. `status="danger"` señala una pregunta cuyo consentimiento elimina o no se cancela: la respuesta de la respuesta de la respuesta de la respuesta es un botón rojo enjuagado.

:::example {id="smart-components/confirm/destructive" label="Normal y peligroso" preview=inline}
:::

Las palabras de las respuestas son `accept-text` y `decline-text`; sin ellas,

## Estados

### Espera y resultado

`state` • por defecto `open` • [guía](#atributos)

La situación indica dónde se plantea la pregunta: las respuestas son propuestas, se aplica o sólo se ve el resultado.

:::example {id="smart-components/confirm/states" label="Estados" preview=sandbox}
:::

| Valor | Lo que se ve |
| :--- | :--- |
| `open` | Preguntas y respuestas |
| `pending` | La respuesta se aplica: se gira el indicador sobre la pulsación de la respuesta, y el otro no está disponible |
| `accepted`, `declined`, `expired` | solo el resultado |

### Inaccesible

`disabled` · [Referencia](#atributos)

Las respuestas se ven, pero no se presionan, por ejemplo, mientras el envío está en camino.

:::example {id="smart-components/confirm/disabled" label="Se puede responder y no accesible" preview=inline}
:::

### Plazo

`expires-at` · [Referencia](#atributos)

Después de la fecha de vencimiento, la pregunta abierta se lee como si hubiera terminado. En el ejemplo de la respuesta de diez segundos, "Empezar de nuevo con una nueva fecha."

:::example {id="smart-components/confirm/expiry" label="Plazo de respuesta" preview=sandbox log_console=true log_open=false}
:::

El plazo se fija en el formato ISO 8601. Una vez que la pregunta se ha cumplido, el evento `sf-confirm-expired` informa de ello.

## Accesibilidad

El grupo de la pregunta , que se llama la misma pregunta, la cadena de estado se anuncia con cortesía y está en la página antes de hablar.

Cuando pulsas para eliminar las respuestas, el foco pasa a la línea de estado; si la página devuelve la pregunta abierta, el foco vuelve a la primera respuesta.

Tab llega a las respuestas, Enter y el vacío responden, Escape está dentro de la pregunta abierta ○ la misma respuesta que " Deshacer."

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `question` | cadena | vacío | — | La pregunta es, por ejemplo, ¿qué va a pasar? ¿Qué es lo que va a pasar? ¿Qué es lo que va a pasar, como borrar el archivo Report? |
| `state` | cadena | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | `open` ofrece las respuestas. `pending` indica que se está enviando la respuesta y se activa al pulsar un botón. `waiting` indica que se envió la respuesta y que otra persona debe confirmarla. Los botones se ocultan y `waiting-text` aparece debajo del icono de reloj. La aplicación establece `waiting` y decide cuándo pasar a `accepted`, `declined` o `expired`. Estos tres estados muestran solo el resultado. Si el usuario rechaza la solicitud aquí, se oculta el componente (`hidden`). El foco, con su indicador visible, vuelve al control que abrió la pregunta, a un elemento cercano que pueda recibir el foco o al siguiente de la página. Un estado `declined` que establece la aplicación sin una respuesta aquí sigue visible. |
| `expires-at` | cadena | vacío | — | El plazo de respuesta en el formato ISO 8601, por ejemplo, `2026-12-01T18:00`, se considera que la pregunta está pendiente y una vez que llega el evento `sf-confirm-expired`. |
| `confirm-id` | cadena | vacío | — | El identificador de la pregunta en su aplicación, por ejemplo, las filas o las entradas; regresa en cada evento. |
| `disabled` | sí/no | ninguno | — | La respuesta decisiva es visible, pero no se puede pulsarla (en algún lugar ya está en marcha); el rechazo, Escape y el cierre de la ventana funcionan, así que una persona siempre puede irse. |
| `status` | cadena | vacío | Vacio, `danger` | Indica qué implica aceptar (C13). Usa danger para una eliminación u otra operación irreversible. El botón afirmativo se muestra con relleno rojo y el rechazo conserva un estilo discreto (C25). |
| `appearance` | cadena | `inline` | `inline`, `card`, `window` | `inline` es una pregunta y respuestas dentro de su línea, por encima de su línea, en una subrepticia subsidiaria (superficie de `surface-container`, `--sf-radius-2`, dentro de `--sf-space-1/2` en `--sf-space-1` , en el teléfono `--sf-space-1/2` en todos los lados), sin ningún límite. `card` en la tarjeta de marco y en su sangrado. `window` el contenido de la ventana de preguntas (`sf-modal size="question"` ): en la ventana de la gorra el título de la ventana es el título de la ventana, y no se dibuja la cadena de la pregunta; en una página separada (sin ventana alrededor) la pregunta es la primera, el escalón de la ventana de preguntas (título 4, mezquino), en `--sf-space-1` es superior a la subalterna; las consecuencias de Ö en la subsuplente que define la frase (`consequence`) Å es su línea, después las versiones de la página, el nombre de entrada (`require`) y las respuestas al comienzo de la línea, primer botón peligroso en blanco . |
| `consequence` | cadena | vacío | — | Ver ventana: frase clave (No se puede devolver el sitio web). El menú está en la canasta de 4,330 días) con una línea separada de diseño medio al final de la capa de consecuencias. Esta frase y la respuesta de fondo indican el peligro; el color del abrigo no cambia. |
| `require` | cadena | vacío | — | Ver ventana: El nombre que una persona introduce antes de que la respuesta funcione, ○ Para confirmarlo, introduzca `<nombre>`, el nombre como código (copiado por un solo botón, se le permite insertar) y el campo. La respuesta confirmante se mantiene pegada y pulsada: si pulsa con anterioridad o si pulsa `Enter` en el campo, el foco se pondrá en el campo, y debajo de él aparecerá lo que desee introducir. |
| `size` | cadena | `1` | `1/3`, `1/2`, `1`, `2`, `3` | El escalón de la escalera de los controles, en el que se encuentran ambas respuestas, es 1° escalón de campo y botón, a menos que la página indique otra. En la zona densa (data-sf-density = "compact") las respuestas se reducen. |
| `accept-text` | cadena | — | — | Firma el botón de consentimiento; no hay nada que confirmar en la página. |
| `decline-text` | cadena | — | — | Etiqueta del botón de rechazo. Si se omite, muestra «Cancelar» en el idioma de la página. |
| `waiting-text` | cadena | — | — | Texto que se muestra mientras otra persona debe confirmar la pregunta (estado `waiting`). Si se omite, muestra «Pendiente de confirmación» en el idioma de la página. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | — | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `open()` | objeto | La pregunta es de nuevo: las respuestas pueden pulsarse de nuevo. Cuando la pregunta se hace ensamblar, recibe la respuesta de `{accepted, reason, value}` tan pronto como la persona responde o sale del plazo. |
| `answer(args: object)` | objeto | Responsabiliza a la persona: `answer({accepted: true})`, consentimiento, `answer({accepted: false})`, renuncia. No funciona si no hay una pregunta, si está cerrada, no está disponible o si la respuesta ha sido cancelada. |
| `confirm()` | objeto | Responde a la respuesta de la respuesta de la respuesta de la respuesta: pulsando el botón de consentimiento; marcando `data-sf-action="<id>.confirm"`. |
| `cancel()` | objeto | Responde a la respuesta de " no " como pulsando el botón de rechazo; marcando " `data-sf-action="<id>.cancel"` " . Escape en la pregunta abierta " . |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-confirm-answer` | `{ id: any, accepted: boolean }` | El hombre respondió, cancelen el evento para mantener abierta la pregunta. |
| `sf-confirm-expired` | `{ id: any }` | `expires-at` ha vencido; viene una vez por cada período. |

### Niveles de elevación

El contenido en el lugar pone un elemento con el atributos `slot`: `<p slot="description">…</p>`.

| Lugar | ¿Qué hay en él? |
| :--- | :--- |
| `description` | La explicación se pregunta cuando una pregunta es pequeña: ¿qué queda, qué desaparece? |
| `options` | Tipo de ventana: La selección que hace la página junto con la respuesta (flujo ~ Borra directamente, sin cesta) en `--sf-space-2` inferior a las consecuencias. |

### Variables

Variaciones públicas: el nombre es estable, el valor se pone en el elemento o en cualquier antepasado.

| Variable | Qué define |
| :--- | :--- |
| `--sf-confirm-gap` | La distancia entre la pregunta, la explicación y las respuestas. |
| `--sf-confirm-inset` | Margen interno de la tarjeta (`appearance="card"`). |
| `--sf-confirm-radius` | Redondez de la tarjeta. |
| `--sf-confirm-background-color` | Relleno de la tarjeta. |
| `--sf-confirm-border-color` | Color del borde de la tarjeta. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-confirm>`, contrato `smart.confirm` versión `1.6.0` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Probable: puede cambiar en los siguientes números; sólo funciona con una aplicación conectada a través del puerto. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como un grupo; el nombre del componente es el mismo; desde el teclado: `Tab` , `Enter` , `Barra espaciadora` , `Esc` . |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm` |

## Véase también

- [Confirmación de cambios](/es/smart/actions/confirm-change/) muestra el valor anterior y el propuesto para cada campo.
- [Ventana modal](/es/smart/overlays/modal/) si es necesario bloquear la interacción con toda la página.
- Recetas: [Selección de filas y acciones masivas](/es/recipes/remove/bulk-actions/), [Eliminar un elemento](/es/recipes/remove/delete/)
