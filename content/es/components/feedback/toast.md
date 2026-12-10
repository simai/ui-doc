---
title: "Mensajes emergentes"
description: "Comunica brevemente el resultado de una acción mediante un mensaje superpuesto, sin interrumpir el trabajo."
profile: reference
---

# Mensajes emergentes

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

Un mensaje emergente comunica brevemente el resultado de una acción sin interrumpir el trabajo. Para un mensaje que permanezca en la página, usa un [aviso](/es/components/feedback/alerts/). Si la persona debe responder antes de continuar, usa una [ventana modal](/es/components/overlays-media/modal/).

## Ejemplo

:::example {id="components/toast/basic" label="Mensaje de operación completada"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `sf-toast` → icono `sf-icon` y `sf-toast-container` → `sf-toast-wrap` → `sf-toast-text` y `sf-toast-supporting-text`. Los botones de acción van en `sf-toast-bottom` después de `sf-toast-wrap`. El botón de cierre es el último hijo del bloque.

- El bloque `sf-toast` lleva una única clase de estado.
- `sf-toast-text` es el título del mensaje y `sf-toast-supporting-text` la explicación. Solo el título es obligatorio.
- El icono es opcional, es decorativo y usa el color del estado.
- Botón de acción — versión tonal grises `sf-button--tonal sf-button--on-surface` de tamaño `1` con altura baja `sf-button--height-low`, en `sf-toast-bottom`. Una acción se muestra en línea con el texto cuando el mensaje es ancho mayor a 24rem, y en pantalla más estrecha o con dos acciones — debajo del texto. `sf-toast--actions-under` mantiene las acciones debajo del texto en cualquier ancho.
- El script del componente crea el botón de cierre como `sf-icon-button--close` de tamaño `1`, con altura reducida `sf-icon-button--height-low` y la cruz `sf-close--size-1`.
- El componente es responsable de un solo mensaje. La posición en la pantalla, el orden y el número de mensajes visibles simultáneamente los define el contenedor de la aplicación.

## Variantes

### Estado

`sf-toast--neutral`, `sf-toast--info`, `sf-toast--success` · [Referencia](#clases)

Status define el color de relleno, bordes, texto e icono: `sf-toast--neutral`, `sf-toast--info`, `sf-toast--success`, `sf-toast--warning`, `sf-toast--error` — diccionario general de estados del Framework. Elige el estado según el significado del mensaje, no según el color deseado.

:::example {id="components/toast/overview" label="Estados del mensaje"}
:::

### Duración

Sin el atributo `data-duration`, el mensaje permanece hasta que no se cierra. `data-duration` establece el tiempo en milisegundos tras el cual el mensaje se cierra por sí mismo; el conteo se detiene mientras el indicador o el foco esté dentro del mensaje. Advertencias y errores nunca se van por sí solos, incluso con `data-duration`: la persona los cierra manualmente. El mensaje con acción también debe permanecer activo — es fácil que no se lea a tiempo.

:::example {id="components/toast/lifetime" label="Duración"}
:::

## Accesibilidad

- Para un mensaje que aparece dinámicamente, especifique `role="status"` para un resultado normal y `role="alert"` para un error urgente. Para un mensaje que está presente en la página al cargarla inicialmente, no es necesario un rol en tiempo real.
- El texto comunica el significado. El color y el icono sirven de apoyo.
- El botón de cierre necesita un nombre accesible: `aria-label="Cerrar el mensaje"`.
- No coloque un paso obligatorio ni información en el mensaje temporal sin la cual no se pueda continuar.
- Si el foco estaba dentro de un mensaje al cerrarlo, la aplicación traslada el foco al elemento siguiente significativo: el componente elimina el bloque junto con el foco.

## JavaScript

El script del componente encuentra bloques `.sf-toast` durante la carga de la página y en el marcado agregada posteriormente, y procesa los clics dentro de ellos:

| Atributo del botón | Comportamiento |
| :--- | :--- |
| `data-action="valor"` | el bloque emite el evento `sf-toast-action` y el mensaje permanece visible |
| `data-close` | se genera un evento `sf-toast-close` en el bloque, luego el bloque se elimina |

Ambos eventos se activan. `sf-toast-action` contiene en `detail` los campos `action` (valor del atributo), `toast` y `trigger`; `sf-toast-close` — `toast` y `trigger` (al cerrarse por tiempo `trigger` es igual a `null`). El botón no accesible (`disabled` o `aria-disabled="true"`) no dispara eventos. Durante la eliminación del bloque se le asigna la clase `closing` y se apaga de forma suave; en caso de configuración del sistema para reducir el movimiento, el bloque se elimina inmediatamente. La acción misma la ejecuta la aplicación.

:::example {id="components/toast/actions" label="Mensaje con la acción «Deshacer»"}
:::

Funciones de `SF.Toast`:

| Método | Descripción |
| :--- | :--- |
| `SF.Toast.show(target, options)` | Reúne el mensaje y lo agrega al final `target` (elemento o selector); devuelve un bloque |
| `SF.Toast.create(options)` | Reúne el mensaje y devuelve el bloque, sin cargarlo en la página. |
| `SF.Toast.dismiss(toast)` | cierra el mensaje igual que el botón `data-close` |

```js
SF.Toast.show('#toasts', {
  status: 'success',
  title: 'Enlace copiado',
  duration: 5000,
  role: 'status',
  closeLabel: 'Cerrar el mensaje',
});
```

Parámetros: `status`, `icon` (nombre del icono), `title`, `supportingText`, `actionText` e `action` (botón de acción y su valor), `actions` (hasta dos botones: lista `{text, action}`), `link` (una acción simple de transición `{text, href, target}`, enlace como botón en el lugar de la acción; con él `actions` no se aplican), `actionsLayout` (`auto` o `under`), `closable` (por defecto `true`), `closeLabel`, `duration` (no se aplican en advertencias ni errores), `role` (`status` o `alert`). `status` recibe valores generales de estado: `neutral`, `info`, `success`, `warning` e `error`; el valor desconocido recoge un mensaje neutro. El componente también registra la clase `Toast` con los mismos parámetros: `SF.Loader.ready('Toast', callback)` la transmite después del evento `sf-loader-init`.

### Avisos de la página

El mensaje que debe aparecer y desaparecer se eleva mediante `SF.notify`, no se coloca un bloque junto al componente. La página tiene una única zona de notificaciones, y todos los mensajes se dirigen a ella.

### Ejemplo de avisos de página

:::example {id="components/toast/notify" label="Avisos de página de éxito y error"}
:::

### Parámetros del aviso

```js
const handle = SF.notify({
  status: 'success',         // neutral, info, success, warning, error
  title: 'Recarga completada',
  text: 'El saldo se abonará en un minuto.',
  action: {label: 'Abrir', onSelect: (record) => {}}, // o actions: hasta dos de este tipo
  duration: 5000,            // 0 — hasta que se cierre; sin parámetro — 5 s; warning y error — siempre hasta que se cierre
  source: 'billing',         // origen del mensaje
  key: 'topup:42',           // los mensajes con la misma clave se tratan como uno solo
});
handle.close();
```

- La región se sitúa junto a un borde de la ventana en la capa superior de la página. De forma predeterminada ocupa la esquina inferior del extremo final de la línea. También queda por encima de una ventana modal abierta, de modo que puede mostrar un error sin cerrarla. `SF.notifications.configure({placement: 'top-end', max: 4})` permite mover la región a otra esquina (`top-start`, `top-end`, `bottom-start` o `bottom-end`) y definir cuántos mensajes se muestran a la vez.
- Los mensajes se apilan con el más reciente delante. Detrás asoman los dos anteriores, cada uno un poco más estrecho. Al pasar el puntero, recibir el foco o tocar la pila, esta se despliega en una lista y se pausan los temporizadores. Escape cierra el mensaje que tiene el foco y lo pasa al siguiente. Usa `SF.notifications.configure({layout: 'list'})` para mostrar una lista sin apilar. Se muestran como máximo cuatro mensajes a la vez y los demás esperan en la cola. Si se repite la misma clave, o el mismo estado, título y texto, se incrementa el contador `×2` en lugar de añadir otro mensaje.
- Sin `duration`, el mensaje dura cinco segundos. Los avisos de advertencia y error permanecen hasta que se cierran, incluso con `duration`. El temporizador se pausa mientras el mensaje tiene el foco o el puntero está sobre él.
- `action` o `actions` — hasta dos botones `{label, onSelect}`. Una acción con `href` (`{label: 'Abrir pedido', href: '/orders/42'}`) — transición sencilla: botón-enlace en lugar de la acción.
- El error se declara inmediatamente (`role="alert"`), los demás estados — de forma amable (`role="status"`).
- Antes de mostrar, cada mensaje se declara en el documento como evento `sf-notification` con `detail`: `id`, `status`, `title`, `text`, `source`, `time`. El centro de notificaciones lo registra allí; la cancelación del evento (`preventDefault()`) mantiene el registro, pero no muestra el mensaje. `SF.notifications.history()` devuelve las últimas cincuenta entradas de la página.

El componente de mensajes se carga la primera vez que se llama a `SF.notify`.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-toast` |
| Partes | `sf-toast-bottom`, `sf-toast-container`, `sf-toast-supporting-text`, `sf-toast-text`, `sf-toast-wrap` |
| Modificadores | `sf-toast--actions-under`, `sf-toast--error`, `sf-toast--info`, `sf-toast--neutral`, `sf-toast--success`, `sf-toast--warning` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-toast`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-toast-background-color` | Fondo sobre la superficie elevada de la notificación. Se define mediante la clase de estado (`sf-toast--neutral`, `sf-toast--info` y otros); sin fondo de estado no existe y la variable no tiene efecto. | `var(--sf-surface-container)`; depende del estado |
| `--sf-toast-color` | Color del título y del texto explicativo. | `var(--sf-on-surface)`; depende del estado |
| `--sf-toast-border-color` | Color del borde. | `var(--sf-outline-variant)` |
| `--sf-toast-border-width` | Anchura de la cuadrícula desde todos los lados. | `var(--sf-px)` |
| `--sf-toast-radius` | Redondeo de bordes. | `var(--sf-radius--surface)` |
| `--sf-toast-padding-inline` | Espacio antes y después del contenido a lo largo del eje vertical. | `calc(var(--sf-space-1) - var(--sf-toast-border-width, var(--sf-px)))` |
| `--sf-toast-padding-block` | Espacio encima y debajo del contenido. La primera línea queda dentro del marco de un control de poca altura. | `var(--sf-space-1/2)` |
| `--sf-toast-gap` | Espacio entre el icono, el texto y el botón de cierre. | `var(--sf-space-1/2)` |

```css
.sf-toast {
  --sf-toast-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-toast`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-toast--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-background-color, var(--sf-surface-container))` | `background-image` |
| `--sf-toast--content-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-color, var(--sf-on-surface))` | `--sf-close-icon--background-color`, `color`, `--sf-button-close--ink` |
| `--sf-toast--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-block-start`, `margin-inline-end`, `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end` |
| `--sf-toast-bottom--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-toast .sf-toast-bottom`: `transparent` | `background-color` |
| `--sf-toast-container--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-toast .sf-toast-container`: `transparent` | `background-color` |
| `--sf-toast-container--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-toast .sf-toast-container`: `var(--sf-space-1/2)` | `gap` |
| `--sf-toast-supporting-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-supporting-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-supporting-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-toast .sf-toast-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-supporting-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-toast .sf-toast-supporting-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-supporting-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-toast .sf-toast-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-toast-supporting-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-toast .sf-toast-supporting-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-toast .sf-toast-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-toast .sf-toast-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-toast .sf-toast-text`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-toast-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-toast .sf-toast-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-wrap--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-toast .sf-toast-wrap`: `transparent` | `background-color` |
| `--sf-toast-wrap--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-toast .sf-toast-wrap`: `var(--sf-0)` | `gap` |

## Véase también

- [Avisos](/es/components/feedback/alerts/)
- [Mensajes emergentes (componente Smart)](/es/smart/feedback/toast/)
