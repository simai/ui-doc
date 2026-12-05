---
title: "Ventana modal"
description: "Dirige al usuario a una tarea sobre la página y lo vuelve a llevar al estado anterior tras su finalización."
profile: reference
---

# Ventana modal

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

Una ventana modal centra la atención en una tarea que requiere una respuesta, como confirmar una acción o completar un formulario breve. Mientras está abierta, el contenido que queda detrás no está disponible. Lleva los procesos largos a una página propia y usa un [mensaje emergente](/es/components/feedback/toast/) para una confirmación que no requiera respuesta.

## Ejemplo

:::example {id="components/modal/overview" label="Ventana de confirmación de publicación"}
:::

## Marcado

La ventana recopila el script del componente a partir de los parámetros: en el marcado de la página queda solo el botón que lo abre. Ejemplo de código — en la pestaña JavaScript.

- El botón con atributo `data-sf-modal-open="<id>"` abre una ventana con este `id`, el botón con `data-sf-modal-close="<id>"` dentro de la ventana la cierra.
- La ventana está compuesta por un bloque `sf-modal` con rol `dialog`, sombreado de fondo, panel y superficie; en la superficie, una cabecera `sf-modal-header` con título `sf-modal-header-content` y botón de cierre `sf-modal-close-button`, seguido del cuerpo `sf-modal-body` con área desplazable.
- El contenido se transmite mediante el parámetro `html` o `text` o a través de nodos `contentNodes`. Las respuestas se almacenan en el sótano mediante nodos `footerNodes` (junto con ellas, el contenido — `contentNodes`): la respuesta principal primero, al principio de la línea, «Cancelación» silenciosa a su lado, entre ellas 8 (en modo denso, 4).
- Ventana en el centro — superficie del panel emergente con sombra de la ventana; título sobre el contenido, círculo de cierre — [botón de cierre](/es/components/actions/close/) en el ángulo inferior derecho.

## Variantes

### Posición

El parámetro `position` especifica la posición de la ventana: `center` (por defecto) o `top`. Todo lo que sale del borde de la pantalla, como la barra lateral y la cortina inferior, — [barra lateral](/es/smart/overlays/drawer/) `<sf-drawer>`. Los valores `left`, `right`, `inline-start`, `inline-end` y `bottom` son sus nombres anteriores: hasta el 01-01-2027 funcionan y se registran una vez en `SF.deprecations`.

:::example {id="components/modal/positions" label="Centrada o alineada arriba"}
:::

### Fondo

Por defecto, fuera de la ventana hay un oscurecimiento general — negro, un 64 %. La ventana sobre otra ventana abierta no aplica su oscurecimiento. `overlayPreset: 'focus'` agrega al oscurecimiento un leve desenfoque de la página; `blur: true` y las fuerzas `'small'`, `'medium'`, `'large'` — sus nombres anteriores hasta 2027-01-01. `overlay: false` elimina el oscurecimiento: la página se ve tal como es, pero sigue siendo inaccesible.

:::example {id="components/modal/backdrop" label="Con fondo atenuado, con foco y sin atenuación"}
:::

### Tamaño

La anchura la define el nombre `size`: `question` — 28rem, ventana de pregunta; `form` — 36rem, tarea breve de cinco a siete campos, este es el tamaño predeterminado; `wide` — 48rem, lectura, tabla, comparación; `full` — toda la pantalla. En el teléfono (ya 32rem) la ventana se muestra centrada — una cortina desde abajo hasta la anchura de la pantalla, y las respuestas dividen la línea; `wide`, `full` y el formulario, si tienen más de tres campos, ocupan toda la pantalla. `width` y `height` definen los tamaños del panel de cualquier longitud en CSS, si el nombre es insuficiente.

:::example {id="components/modal/size" label="Ventanas question, form, wide y full"}
:::

## Accesibilidad

- La ventana recibe `role="dialog"` e `aria-modal="true"`, y el nombre proviene del título `title` a través de `aria-labelledby`. El título indica la tarea.
- Al abrirse, el foco se traslada al marco. Las teclas Tab y Shift+Tab no salen de sus límites, y `aria-modal="true"` informa al hablante de pantalla de que la página fuera del marco no está accesible. Después de cerrarse, el foco vuelve al elemento que abrió el marco.
- La ventana se cierra con Escape, al hacer clic en el fondo o en el botón de cierre. Escape cierra solo la ventana superior si hay varias abiertas.
- El botón de cierre obtiene el nombre «Cerrar» en el idioma de la página (`lang` en `<html>` o en el padre inmediato), no es necesario cambiar su nombre.
- `unclose: true` desactiva los tres métodos de cierre: solo para la resolución obligatoria, y entonces dentro de la ventana se necesitan botones que finalicen el escenario.
- Mientras esté abierto el cuadro, la página no se desplaza; el lugar de la barra de desplazamiento se mantiene y el contenido no se desplaza.

## JavaScript

El componente registra la clase `Modal`. `SF.Loader` se muestra al evento `sf-loader-init` en `window`; `SF.Loader.ready('Modal', callback)` transmite la clase cuando se registra. El constructor agrega inmediatamente la ventana a la página y la registra según `id`, después de lo cual funcionan los desencadenadores `data-sf-modal-open`.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Modal', (Modal) => {
  const modal = new Modal({
    id: 'delete-project',
    param: {title: 'Eliminar proyecto?', text: 'Esta acción no se puede deshacer.', position: 'center'},
  });
  document.querySelector('#delete').addEventListener('click', () => modal.open());
}));
```

Parámetros (`param`):

| Parámetro | Qué controla |
| :--- | :--- |
| `title`, `text`, `html` | título y contenido |
| `contentNodes`, `headerNodes`, `footerNodes` | nodos DOM del cuerpo, la cabecera y el panel inferior |
| `size`, `position`, `width`, `height`, `fullscreen` | tamaño y posición |
| `overlay`, `overlayPreset` | fondo que aparece detrás de la ventana. `blur` es el nombre anterior del ajuste predefinido `focus` |
| `unclose`, `showClose`, `closeOnEsc`, `closeOnOverlay` | formas de cerrar |
| `container` | Bloque que cierra la ventana: selector (`'#stage'`) o elemento; véase a continuación |
| `open` | abrir la ventana inmediatamente después de crearla |
| `mode`, `src`, `preload` | `mode: 'ajax'` o `'iframe'` carga el contenido desde la dirección `src` |
| `display: 'inline'` | Ventana en flujo de la página con rol `region`, sin oscurecimiento, captura de foco ni bloqueo de desplazamiento; insertada en el elemento `root` |
| `beforeOpen`, `afterOpen`, `beforeClose`, `afterClose` | funciones de devolución de llamada. Si `before…` devuelve `false`, se cancela la transición |

Ventana dentro de un bloque. Normalmente, la ventana cierra toda la ventana del navegador y bloquea el desplazamiento de la página. A partir de `param.container`, la ventana se muestra dentro de este bloque y cierra únicamente éste: el bloque recibe el atributo `data-sf-overlay-container` (si no lo tenía) y lo tiene `contain: layout`, mientras que la página continúa desplazándose. Sin `container`, la ventana, abierta mientras el foco está dentro del bloque con `data-sf-overlay-container`, cierra dicho bloque; esto se vuelve a resolver cada vez que se produce un `open()`. Por ello, cuando la ventana debe permanecer en un bloque determinado, se debe transmitir `container`: así, el resultado no dependerá de dónde se encontraba el foco. Fuera de tales bloques no hay cambios. Asimismo, el bloque mantiene y [ventana inteligente `<sf-modal>`](/es/smart/overlays/modal/#ventana-dentro-de-un-contenedor).

```js
const modal = new Modal({
  id: 'preview',
  param: {container: '#editor-pane', title: 'Vista previa', text: 'La ventana cubre únicamente la zona del editor.'},
});
```

Métodos de la instancia: `open({animate})`, `close()`, `toggle()`, `setSrc(url)` y `reloadContent()` para el contenido cargado, `setOverlay(value)`, `destroy()`. Puedes buscar la instancia por su `id` en `Modal.registry`. Mientras se carga el contenido, la ventana muestra un [indicador de carga](/es/components/feedback/spinner/) de nivel 3 y la etiqueta en el idioma de la página: «Cargando…» en español, «Loading…» en inglés. El bloque de carga es la zona `role="status"` con esta etiqueta en `aria-label`. La ventana abierta previamente durante la carga (`preload`) también muestra este estado. Si la carga no se realiza correctamente, la ventana muestra el texto de error o «No se pudo cargar el contenido», para `iframe` — «No se pudo cargar la página incorporada». Los textos provienen del diccionario `sf-modal` ([lenguaje de interfaz](/es/guide/size-and-type/language/)), por lo que una sola actualización del idioma traduce tanto la ventana en las clases como `<sf-modal>`.

Los eventos surgen en el bloque de ventana, se propagan y se duplican en `window`: `modal:before-open` y `modal:before-close` hasta el cambio, siendo anulados por `preventDefault()` en el bloque; `modal:after-open` y `modal:after-close` después; `modal:before-content-upload` y `modal:after-content-upload` alrededor de la carga del contenido. `detail` lleva `modal`, `id` y `isOpen`.

En el ejemplo, la ventana del perfil no se cierra con el botón de cierre, tecla Escape o haciendo clic en la oscuridad, mientras el nombre aún no ha sido modificado ni guardado: la página anula `modal:before-close`.

:::example {id="components/modal/before-close" label="Ventana con cambios sin guardar" preview=sandbox log="modal:before-close modal:after-close" log_open=true}
:::

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-modal` |
| Partes | `sf-modal-close-button`, `sf-modal-close-button--inline-end`, `sf-modal-focus-guard`, `sf-modal-footer`, `sf-modal-header`, `sf-modal-header-action`, `sf-modal-header-content`, `sf-modal-hide-button`, `sf-modal-hide-button--inline-end`, `sf-modal-hide-icon`, `sf-modal-loading`, `sf-modal-skeleton`, `sf-modal-skeleton-line`, `sf-modal-spinner`, `sf-modal-surface`, `sf-modal-surface--elevated`, `sf-modal-title` |
| Modificadores | `sf-modal--inline` |
| Tamaños | `sf-modal--size-form`, `sf-modal--size-question`, `sf-modal--size-wide` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-modal-surface`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-modal-background-color` | Fondo del panel. La superposición que oscurece el fondo tiene su propio relleno. | `var(--sf-surface-popup)`; depende de la apariencia |
| `--sf-modal-border-color` | Color del borde del panel. | `var(--sf-outline-variant, transparent)` |
| `--sf-modal-border-width` | Grosor del borde del panel en sus cuatro lados. | `var(--sf-border-width, var(--sf-px))` |
| `--sf-modal-radius` | Redondeo de los bordes del panel; el panel en pantalla completa mantiene forma rectangular. | `var(--sf-radius--surface)` |
| `--sf-modal-padding-inline` | Espacio interior dentro del panel antes y después del contenido; el atributo `surface-padding` de la ventana es más importante. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-padding-block` | Espacio interior superior e inferior desde el contenido; el atributo `surface-padding` de la ventana es más importante. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-gap` | Espacio entre la cabecera, el cuerpo y el pie. | `var(--sf-space-1)` |
| `--sf-modal-footer-gap` | Distancia entre las acciones del pie, que están al final. | `var(--sf-gap--actions)` |

```css
.sf-modal-surface {
  --sf-modal-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-modal`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-modal--body-inset` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `[data-sf-modal-surface]`: `var(--sf-focus-room)` | `--sf-modal--body-outset`, `padding`, `--sf-modal--padding-end`, `--sf-modal-surface-padding`, `--sf-modal-surface-gap`, `padding-inline`, `gap`, `padding-bottom`, `padding-block-end`, `padding-block`, `margin-bottom`, `margin-block-end` |
| `--sf-modal--body-outset` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `[data-sf-modal-surface]`: `0` | `margin-left`, `margin-right`, `margin-inline` |
| `--sf-modal--frame` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-surface`: `var(--sf-space-2)` | `margin-top`, `margin-block`, `--sf-bar--inset`, `margin-inline`, `margin-block-start`, `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `--sf-modal-surface-padding`, `padding-top`, `padding-block-start`, `padding-inline`, `padding-bottom`, `padding-block-end`, `padding-block`, `padding-inline-end`, `padding-inline-start`, `--sf-modal--body-outset`, `--sf-modal--question-block`, `--sf-modal--question-inline`, `--sf-modal--padding-end`, `padding` |
| `--sf-modal--frame-block` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-surface`: `var(--sf-modal-padding-block, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `margin-top`, `margin-block-start`, `--sf-modal-surface-padding`, `--sf-modal--question-block` |
| `--sf-modal--frame-inline` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-surface`: `var(--sf-modal-padding-inline, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `--sf-bar--inset`, `margin-left`, `margin-right`, `margin-inline`, `--sf-modal-surface-padding`, `--sf-modal--body-outset`, `--sf-modal--question-inline`, `padding` |
| `--sf-modal--padding-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal--size-question [data-sf-modal-surface]`: `max(0px, calc(var(--sf-modal--question-block) - var(--sf-modal--body-inset)))` | `padding-bottom`, `padding-block-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-block` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-block)` | `--sf-modal--padding-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-inline` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-inline)` | `--sf-modal-surface-padding` |
| `--sf-modal-close-right` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-close-button`: `var(--sf-space-1/3)` | `inset-inline-end` |
| `--sf-modal-close-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-close-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-header-gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-header`: `var(--sf-space-1)` | `gap` |
| `--sf-modal-hide-right` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-hide-button`: `var(--sf-space-2)` | `inset-inline-end` |
| `--sf-modal-hide-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-hide-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-iframe-min-height` | `var(--sf-g2)` | — |
| `--sf-modal-overlay-background` | `var(--sf-scrim-color)` | `background-color` |
| `--sf-modal-overlay-opacity` | `var(--sf-scrim-opacity, 1)` | `opacity` |
| `--sf-modal-skeleton--bar` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-skeleton`: `calc(var(--sf-text-size-1) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-block-start` |
| `--sf-modal-surface-bg` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-surface`: `var(--sf-modal-background-color, var(--sf-surface-area))` | `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-modal-surface-border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-surface`: `var(--sf-modal-border-color, var(--sf-outline-variant, transparent))` | `border` |
| `--sf-modal-surface-border-style` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-surface`: `solid` | `border` |
| `--sf-modal-surface-border-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-surface`: `var(--sf-modal-border-width, var(--sf-border-width, var(--sf-px)))` | `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `border` |
| `--sf-modal-surface-gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-surface`: `var(--sf-modal-gap, var(--sf-space-1))` | `margin-bottom`, `margin-block`, `gap` |
| `--sf-modal-surface-padding` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-surface`: `var(--sf-modal--frame-block) var(--sf-modal--frame-inline)` | `padding` |
| `--sf-modal-surface-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-surface`: `var(--sf-modal-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-modal-surface-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-modal-surface`: `var(--sf-shadow-flat)` | `box-shadow` |

## Véase también

- [Ventana modal (componente Smart)](/es/smart/overlays/modal/)
- [Mensajes emergentes](/es/components/feedback/toast/)
