---
title: "Confirmación de cambios"
description: "El cambio preparado espera la respuesta del usuario: fue y será, la respuesta principal «Confirmar», el plazo y el resultado."
---

# Confirmación de cambios

:badge[sf-confirm-change]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

La confirmación de la modificación muestra al usuario la modificación preparada y espera su «sí» o «no»: cada valor como era y como será, la respuesta principal destacada «Confirmar» y silenciosa «Rechazar», bajo ellas — el plazo hasta el cual se puede responder, y después del respaldo — solo el resultado. Se hace así para pedir aprobación del asistente, corrección de colegas, importación antes del registro. La tarjeta no aplica nada: el clic es un evento.

Si no es necesario mostrar «antes y después» — por ejemplo, la eliminación, sobre la que se pregunta directamente en la línea — tome [Confirmación](/es/smart/actions/confirm/).

## Ejemplo

:::example {id="smart-components/change-confirm/overview" label="Renombrar una sección: valor actual y propuesto"}
:::

## Marcado

- `heading` indica el cambio (sin él — «¿Qué cambiará?»), `heading-level` — el nivel de encabezado allí donde se encuentra la tarjeta.
- `changes` — lista `{label, before, after}`: en el atributo — JSON, en la propiedad — arreglo; la propiedad es más importante. El valor — texto; vacío se interpreta como «vacío».
- `change-id` — nombre del cambio en la aplicación; se vuelve a devolver en cada evento.
- Slot `description` — fila bajo el encabezado: código, quién lo propuso.

## Variantes

### Sin valores

Un cambio en el que no hay nada que mostrar «antes — ahora», por ejemplo, la eliminación, es el encabezado y las respuestas. `accept-text` y `decline-text` modifican las palabras de las respuestas.

:::example {id="smart-components/change-confirm/no-values" label="Eliminación: título y dos respuestas"}
:::

### Cambio peligroso

`status` · [Referencia](#atributos)

El respuesta aceptada siempre es principal y destacada; la que se rechaza es silenciosa. `status="danger"` indica la eliminación o lo que no se puede anular: en ese caso, la respuesta aceptada es un botón rojo destacado. Debajo de las respuestas se coloca la fecha, y después de la respuesta — el resultado.

:::example {id="smart-components/change-confirm/danger" label="Cambio normal y peligroso"}
:::

## Estados

### La respuesta se envía y no está disponible

El botón traduce la tarjeta a `pending`: las respuestas desaparecen para evitar que se haga doble clic, y la cadena de estado dice lo que está pasando. `disabled` muestra las respuestas, pero no las deja pulsar por ejemplo mientras se envía otra.

:::example {id="smart-components/change-confirm/state-pending" label="Enviando la respuesta con ambos botones deshabilitados"}
:::

### Resultado

Después de la respuesta, la aplicación asigna `state`: `accepted` para una confirmación o `declined` para un rechazo. Si no se puede entregar la respuesta, restablece `open`. Pasado `expires-at`, una tarjeta abierta se interpreta como `expired` y emite `sf-confirm-change-expired` una sola vez.

:::example {id="smart-components/change-confirm/state-outcome" label="Confirmado, rechazado y caducado"}
:::

## Uso

### Respuesta y acontecimientos

La respuesta llega en el evento `sf-confirm-change-answer` con `{id, accepted}`. `id` contiene el valor de `change-id` y `accepted` vale `true` para «sí» o `false` para «no». La aplicación aplica o rechaza el cambio y muestra el resultado. Si se cancela el evento (`preventDefault()`), la pregunta sigue abierta. Los métodos `answer({accepted: true})` y `answer({accepted: false})` permiten responder desde el código.

```js
const card = document.querySelector('sf-confirm-change');
card.addEventListener('sf-confirm-change-answer', async (event) => {
  const {id, accepted} = event.detail;
  try {
    await (accepted ? api.apply(id) : api.reject(id));
    card.state = accepted ? 'accepted' : 'declined';
  } catch {
    card.state = 'open';
  }
});
```

## Accesibilidad

- La tarjeta de texto de la sección denominada título; los valores de la lista de descripciones que se lee como nombre son noticias, los eventos se convertirán en eventos.
- Dos respuestas ○ botones reales (`Tab`, `Enter`, `Space`).
- La barra de estado de la zona de vida educada. Cuando pulsas las respuestas, el foco pasa a ella, y si la aplicación ha cancelado el evento de la primera respuesta.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `heading` | cadena | vacío | — | ¿Qué clase de cambio es este? Sin él, la tarjeta se llama "qué va a cambiar" |
| `heading-level` | cadena | `3` | `2`, `3`, `4`, `5`, `6` | El nivel del título es donde está la tarjeta. |
| `state` | cadena | `open` | `open`, `pending`, `waiting`, `accepted`, `declined`, `expired` | `open` ofrece las respuestas. `pending` indica que se está enviando la respuesta y se activa al pulsar un botón. `waiting` indica que se envió la respuesta y que otra persona debe confirmarla. Los botones se ocultan y `waiting-text` aparece debajo del icono de reloj. La aplicación establece `waiting` y decide cuándo pasar a `accepted`, `declined` o `expired`. Estos tres estados muestran solo el resultado. Si el usuario rechaza la solicitud aquí, se oculta el componente (`hidden`). El foco, con su indicador visible, vuelve al control que abrió la pregunta, a un elemento cercano que pueda recibir el foco o al siguiente de la página. Un estado `declined` que establece la aplicación sin una respuesta aquí sigue visible. |
| `expires-at` | cadena | vacío | — | ISO 8601. Hasta entonces, la línea de respuesta indica hasta qué hora puede responderse, la hora sf-time (puede confirmarse hasta las 23.30, .. hasta mañana, 10:00, y el momento exacto y su cinturón ..). Una vez que la tarjeta abierta se lee como una demora y una vez que se ha producido el evento, se lee `sf-confirm-change-expired`. |
| `change-id` | cadena | vacío | — | Nombre del cambio en la aplicación; devuelve en cada evento. |
| `disabled` | sí/no | ninguno | — | La respuesta decisiva es visible, pero no se puede pulsarla (en algún lugar ya está en marcha); el rechazo, Escape y el cierre de la ventana funcionan, así que una persona siempre puede irse. |
| `status` | cadena | vacío | Vacio, `danger` | Indica qué implica aceptar (C25, igual que sf-confirm). `danger` corresponde a una eliminación u otra operación irreversible y usa un botón de peligro con relleno. Sin este ajuste, la confirmación usa el botón principal con relleno `primary` (C183 (6)). El rechazo mantiene un tratamiento discreto en ambos casos. |
| `accept-text` | cadena | — | — | Firma el botón de consentimiento; no hay nada que confirmar en la página. |
| `decline-text` | cadena | — | — | Etiqueta del botón de rechazo. Si se omite, muestra «Rechazar» en el idioma de la página. |
| `waiting-text` | cadena | — | — | Texto que se muestra mientras otra persona debe confirmar el cambio (estado `waiting`). Si se omite, muestra «Pendiente de confirmación» en el idioma de la página. |
| `changes` | lista: objeto | `[]` | — | Los valores de JSON para la marca son más importantes. La propiedad de un guión es más importante. |

#### Atributos comunes a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `template` | cadena | `default` | `default` | Nombre del modelo de renderizado; `default` — integrado. |
| `root-class` | cadena | vacío | — | Sus clases CSS para el elemento dibujado. |
| `root-style` | cadena | vacío | — | Sus estilos para el elemento dibujado, por ejemplo `max-width: 20rem`. |

Cada atributo corresponde a una propiedad del elemento con el mismo nombre en camelCase: `icon-start` — `iconStart`. La propiedad del atributo `template` se llama `templateName`.

### Métodos

| Método | Devuelve | Función |
| :--- | :--- | :--- |
| `open()` | objeto | La pregunta es de nuevo: las respuestas pueden pulsarse de nuevo. Cuando la pregunta se hace ensamblar, recibe la respuesta de `{accepted, reason, value}` tan pronto como la persona responde o sale del plazo. |
| `answer(args: object)` | objeto | Respuesta: `accepted` true confirma, false rechaza. Negativo si la tarjeta está cerrada, apagada o retirada. |
| `confirm()` | objeto | Responde a la respuesta de la respuesta de la respuesta de la respuesta: pulsando el botón de consentimiento; marcando `data-sf-action="<id>.confirm"`. |
| `cancel()` | objeto | El botón de rechazo. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-confirm-change-answer` | `{ id: any, accepted: boolean }` | El hombre respondió, cancelen el evento para mantener abierta la pregunta. |
| `sf-confirm-change-expired` | `{ id: any }` | La tarjeta abierta pasó por `expires-at` y se informa una vez por hora. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-confirm-change>`, contrato `smart.confirm-change` versión `1.11.0` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Probable: puede cambiar en los siguientes números; sólo funciona con una aplicación conectada a través del puerto. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como un área de página; el nombre del componente es el mismo; desde el teclado: `Tab` , `Enter` , `Barra espaciadora`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/confirm-change` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-confirm-change` |
