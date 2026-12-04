---
title: "Ventana modal"
description: "Presenta una tarea sobre la página y devuelve al usuario a ella cuando se cierra la ventana."
profile: reference
---

# Ventana modal

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.11.2]{variant=outline scheme=on-surface size=1/2}

Una ventana modal permite realizar una tarea concreta, como confirmar una acción, completar un formulario breve o consultar una ficha. Mientras está abierta, el foco permanece en la ventana y la página de fondo queda fuera de uso. Al cerrarla, el foco vuelve a su posición anterior. La aplicación proporciona los datos y define las acciones. Para un proceso largo e independiente, usa otra página.

La [ventana modal basada en clases](/es/components/overlays-media/modal/) ofrece el mismo componente mediante un script que lo crea a partir de parámetros, sin etiqueta `<sf-modal>`.

## Ejemplo

:::example {id="components/modal/smart-overview" label="Resultado"}
:::

## Marcado

Asigna a la ventana un `modal-id`, un título y contenido en las ranuras. Un botón puede abrirla sin código adicional.

```html
<button type="button" data-sf-modal-open="confirm">Eliminar</button>
<sf-modal modal-id="confirm" heading="¿Eliminar el proyecto?" size="question">
  <p slot="content">Este proyecto se eliminará de forma permanente.</p>
  <button slot="footer" type="button" data-sf-modal-close>Cancelar</button>
</sf-modal>
```

En el control de apertura, asigna a `data-sf-modal-open` el `modal-id` de la ventana. Dentro de ella, los botones con `data-sf-modal-close` cierran esa instancia. Distribuye el contenido entre las ranuras `header`, `content` y `footer`. Define `heading` para el título predeterminado. Las acciones del pie comienzan al inicio de la fila: primero la principal, después las demás y al final Cancelar, con menor énfasis. Marca una acción independiente, como imprimir o eliminar una ficha, con `data-apart` para situarla en el extremo opuesto. En móviles, las acciones se reparten la fila a partes iguales, con la principal primero. Ajusta su separación con `--sf-modal-footer-gap` (por defecto, `--sf-space-1/3`). Una utilidad en `footer-class` puede modificar esta disposición.

## Variantes

### Posición

`position` • valor predeterminado `center` • [referencia](#atributos)

Sitúa la ventana en el centro (`center`) o arriba (`top`). Para un panel que se desliza desde un borde, incluido el panel inferior, usa un [panel lateral](/es/smart/overlays/drawer/).

:::example {id="components/modal/smart-positions" label="En el centro o en la parte superior"}
:::

### Tamaño

`size` • valor predeterminado `form` • [referencia](#atributos)

Elige el tamaño según la tarea: `question` para una única pregunta, `form` para un formulario breve de hasta cinco a siete campos, `wide` para una tabla, una comparación o un texto largo y `full` para ocupar toda la pantalla. Un valor explícito de `width` prevalece sobre el tamaño con nombre. En móviles, las ventanas centradas de hasta `form` pasan a ser paneles inferiores que ocupan toda la anchura. Una ventana `wide` o un formulario de más de tres campos ocupa toda la pantalla.

:::example {id="components/modal/smart-sizes" label="Ventanas de confirmación, de formulario y anchas"}
:::

### Fondo

`overlay-preset="default"` aplica una atenuación uniforme. La variante `focus` desenfoca también el fondo. Reserva `fullscreen` para una tarea delimitada que requiera toda la ventana del navegador.

:::example {id="components/modal/smart-overlay" label="Resultado"}
:::

### Ventana en el flujo de la página

`display="inline"` mantiene la superficie en el flujo normal de la página. No crea otra capa ni bloquea la página. Tampoco retiene ni restablece el foco.

Una ventana en línea aparece de inmediato sin `open`. Llama a `close()` para retirarla de la página y a `open()` para restaurarla en su lugar. Usa `toggle()` para alternar entre los dos estados. Si se muestra, su botón de cierre también la oculta. El ejemplo omite `open`.

:::example {id="components/modal/smart-inline" label="Resultado"}
:::

## Estados

### Minimizada

Añade `minimizable` para mostrar la acción de minimizar. La instancia minimizada permanece abierta, pero su capa deja de ser visible e interactiva. Proporciona un botón externo con `data-sf-modal-show` para restaurarla, ya que su propio contenido no es accesible mientras está minimizada.

:::example {id="components/modal/smart-minimized" label="Resultado"}
:::

## Comportamiento

### Cierre

De forma predeterminada, la ventana se cierra al pulsar `Escape`, hacer clic en el fondo o usar el botón de cierre. Cuando sea obligatorio tomar una decisión, usa `dismissible="false"` y ofrece acciones claras dentro de la ventana. Si hay varias ventanas abiertas, solo la superior gestiona `Escape`, `Tab` y el bloqueo de la página.

### Origen del contenido

El modo predeterminado `mode="inline"` utiliza las ranuras. Para `mode="ajax"`, indica en `src` una URL o el selector de un elemento de la página. Si usas un selector, no se realiza ninguna petición de red. `mode="iframe"` crea un documento independiente. Durante la carga, la ventana muestra un [indicador de carga](/es/smart/feedback/spinner/) de tamaño 3 encima del texto localizado «Cargando…». La región de carga lleva `role="status"` y el mismo texto en `aria-label`, para que los lectores de pantalla anuncien la espera. Este estado también aparece al abrir la ventana mientras `preload` sigue en curso.

Si falla la petición, la ventana muestra el texto del error. Si no hay mensaje, indica que no se pudo cargar el contenido o la página incrustada. Los mensajes siguen el [idioma de la página](/es/guide/size-and-type/language/). Registra otro idioma con `SF.language.register('sf-modal', …)`.

:::example {id="components/modal/smart-local-content" label="Resultado"}
:::

El marcado de `<sf-modal>` que no lleve el atributo `slot` también forma parte del contenido. Aparece después de la ranura `content`, como en `sf-drawer`. Por ejemplo, `<sf-modal modal-id="about" heading="About"><p>…</p></sf-modal>` muestra el párrafo dentro de la ventana.

Para orígenes remotos, la aplicación define los permisos, la política CSP, la gestión de errores y qué contenido considera de confianza. Un documento incrustado ocupa una parada en el recorrido con `Tab`. La ventana no lee documentos de otro origen y conserva su propio botón de cierre.

### Las ranuras se renderizan como copias

Al conectarse, `<sf-modal>` recoge tanto los elementos con ranura como el contenido sin ranura de su marcado y renderiza copias. Una ventana normal las renderiza en un contenedor `[data-sf-modal-portal]` independiente al final de `body`. Una ventana en línea las renderiza dentro del propio elemento. Si se vuelve a renderizar, las copias pueden sustituirse. Por eso, una referencia capturada antes de renderizar apunta a un nodo desconectado, y un manejador `addEventListener` asociado a él no se ejecutará en la ventana visible.

Delega los eventos de la ventana: escucha `submit` o `click` en `document` y comprueba `event.target`. Si necesitas el elemento renderizado, búscalo después de `await modal.whenRendered()`.

:::example {id="components/modal/smart-form" label="Resultado"}
:::

Aplica el mismo criterio a la validación de campos. Escucha `focusout` y `submit` en `document` y obtén el campo a partir del evento. `SF.Input.setState` actualiza la copia visible del campo. Llamar a `close()` desde el manejador devuelve el foco al elemento que abrió la ventana.

### Validación de formularios en una ventana

:::example {id="smart-components/modal/validation" label="Resultado"}
:::

### Personalizar la superficie

`show-header`, `show-close`, `show-footer`, `close-on-esc`, `close-on-overlay`, `overlay`, `position`, `fullscreen`, `width` y `height` controlan aspectos independientes de la ventana. Aplica estilos a sus partes mediante `root-class`, `overlay-class`, `surface-class`, `panel-class`, `header-class`, `body-class`, `content-class` y `footer-class`. Usa los tokens de SIMAI Framework para las dimensiones. La superficie usa el radio de bloques grandes `--sf-radius--surface`. Los controles de cierre y minimización son botones de icono compactos con su propio radio.

### Ventana dentro de un contenedor

De forma predeterminada, la ventana se renderiza al final de `body` y cubre el área visible del navegador. Si `<sf-modal>` está dentro de un elemento con `data-sf-overlay-container`, tanto el fondo como la superficie se renderizan dentro de ese elemento y solo cubren sus límites. El contenedor recibe `contain: layout` y la página se puede seguir desplazando. Así, una región del editor o un ejemplo de documentación puede contener su propia ventana. Esta página usa ese patrón en los ejemplos de formulario, origen de contenido y validación. El mismo atributo permite contener un [panel lateral](/es/smart/overlays/drawer/#panel-dentro-de-un-contenedor).

```html
<div data-sf-overlay-container class="h-e6">
  <sf-modal modal-id="preview" heading="Ejemplo">…</sf-modal>
</div>
```

Define en la página la altura del contenedor. La ventana se ajusta a sus límites.

### Métodos y eventos

`open()`, `close()`, `toggle()`, `hide()`, `show()`, `setSrc()` y `reloadContent()` controlan la misma instancia. Los eventos `sf-modal-open`, `sf-modal-close`, `sf-modal-minimize` y `sf-modal-expand` se pueden cancelar. Sus correspondientes `sf-modal-opened`, `sf-modal-closed`, `sf-modal-minimized` y `sf-modal-expanded` se emiten únicamente una vez aceptada y completada la transición. `sf-modal-content-upload` y `sf-modal-content-uploaded` informan sobre la carga del contenido.

Los eventos se propagan hasta `document`, como en `sf-drawer`. Consulta `event.detail.modalId` para identificar su origen. `modal:ready` y `modal:update` informan de la renderización. Los métodos auxiliares como `onBeforeOpen()` y `onAfterOpen()`, así como los manejadores que se pasan a `SF.create`, reciben únicamente los eventos de la ventana actual. Un manejador ordinario en la ventana exterior también recibe los eventos de las ventanas anidadas, por lo que debe comprobar `event.detail.modalId`. El segundo argumento del método admite las opciones de `addEventListener`. Por ejemplo, `modal.onAfterClose(handler, {once: true})` se ejecuta la próxima vez que se cierra esa ventana y cancela la suscripción.

```js
const modal = await SF.createAsync('modal', {
  modalId: 'confirm-delete',
  heading: '¿Eliminar el proyecto?',
  html: '<p slot="content">Este proyecto y sus archivos se eliminarán de forma permanente.</p>',
  onAfterClose: () => refreshList(),
});
document.body.append(modal);
await modal.whenRendered();
modal.open();
```

## Accesibilidad

- Asigna un nombre accesible a la ventana mediante un `heading` visible o `aria-label`. Si faltan ambos, la ventana usa un nombre genérico en el idioma de la página («Dialog» en inglés).
- Una ventana abierta tiene el rol `dialog` y `aria-modal="true"`. El foco pasa al panel. `Tab` y `Shift+Tab` permanecen dentro de él, y el resto de la página queda fuera de uso. Al cerrar mediante un botón, `Escape` o `close()`, el foco vuelve al elemento que abrió la ventana. Pulsa `Tab` para llegar al primer campo del formulario.
- `Escape` cierra la ventana superior salvo que se use `dismissible="false"` o `close-on-esc="false"`. Si hay un `sf-popover` abierto dentro de la ventana, se cierra primero. Cada pulsación cierra únicamente la capa más interna, como un calendario, una lista o una ayuda emergente. Si se usa `dismissible="false"`, proporciona acciones visibles para completar la tarea.
- Los botones de cierre y minimización tienen nombres localizados («Close» y «Minimize» en una página en inglés).
- Una ventana en línea (`display="inline"`) tiene el rol `region` y permite que el foco salga de ella.
- SIMAI Framework no establece `aria-haspopup`, `aria-expanded` ni `aria-controls` en un control de apertura `data-sf-modal-open`. Asigna a tu botón los atributos que necesite, por ejemplo `aria-haspopup="dialog"`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `modal-id` | string | vacío | — | `id` de la ventana que utilizan los botones con `data-sf-modal-close` y `data-sf-modal-hide`. En su ausencia, el componente recurre al `id` de la etiqueta y, por último, a un nombre basado en la posición de la ventana en la página. |
| `heading` | string | — | — | Título de la cabecera estándar. Si está vacío, se usa el título predeterminado del idioma de la página («Dialog» en inglés). |
| `text` | string | vacío | — | Texto simple del cuerpo cuando no se proporciona contenido. |
| `autoload` | boolean | false | — | Abre la ventana una sola vez, sin animación, inmediatamente después de renderizarla. |
| `minimizable` | boolean | false | — | Muestra un botón para minimizar en la cabecera, excepto en las ventanas en línea. `minimize()` y `minimized` ocultan la instancia sin cerrarla. |
| `hide-modifier` | string | vacío | — | Clases del botón de minimizar. |
| `overlay` | boolean | true | — | Dibuja un fondo detrás de la ventana. Las ventanas en línea nunca tienen fondo de superposición. |
| `show-header` | boolean | true | — | Muestra la cabecera con el título (o la ranura de cabecera) y los botones. |
| `show-close` | boolean | true | — | Muestra el botón de cierre de la cabecera si la ventana admite el cierre. |
| `show-footer` | boolean | true | — | Renderiza la ranura del pie. |
| `close-on-esc` | boolean | true | — | Permite que Escape cierre la ventana superior que admita el cierre. |
| `close-on-overlay` | boolean | true | — | Al hacer clic en el fondo, se cierra la ventana superior si admite el cierre y no contiene campos de formulario (C159 (6)). |
| `initial-focus` | string | `auto` | `auto`, `safe`, `first`, `panel` | Foco inicial (C25, C39). Con `auto` se busca, en este orden, el elemento `[autofocus]` de la página, la acción segura Cancelar en un diálogo de confirmación con acción destructiva o en sf-confirm, el primer campo del formulario (C159 (9)) y el propio panel. Usa `safe` para la acción segura cuando exista, `first` para el primer elemento del contenido (sin contar la × de la cabecera) o `panel` para el panel. |
| `preserve-scroll-gap` | boolean | true | — | Mientras la página está bloqueada, suma la anchura de la barra de desplazamiento al espacio interior final para evitar que el contenido se desplace. Con `false`, conserva el espacio interior. |
| `position` | string | `center` | `center`, `left`, `right`, `inline-start`, `inline-end`, `top`, `bottom` | Sitúa la ventana en `center` o `top`. Los paneles laterales (`inline-start`, `inline-end` o los lados físicos `left` y `right`) y los paneles inferiores corresponden a sf-drawer (C157 (1)). Las posiciones antiguas funcionan hasta el 1 de enero de 2027 y quedan registradas en `SF.deprecations`. Los paneles laterales usan el tamaño `1` (24rem). El panel inferior estándar mide como máximo 44rem, tiene un tirador y se cierra al deslizar hacia abajo. |
| `size` | string | `form` | `form`, `question`, `wide`, `full`, `auto` | Anchura con nombre (C159 (1), C39 para preguntas). `form`, el valor predeterminado, mide 36rem (32rem en densidad compacta) para tareas con hasta cinco a siete campos. `question` mide 28rem (26rem en densidad compacta). El marco, el título, el contenido y el pie se alinean al inicio, con la × en la esquina del marco y las acciones al inicio de la fila. `wide` mide 48rem (44rem en densidad compacta) para lectura, tablas y comparaciones. `full` ocupa toda la pantalla. `auto` es el antiguo valor predeterminado. Por debajo de `sm` (32rem), las ventanas centradas pasan a ser paneles inferiores de anchura completa, con un nivel de espacio arriba y acciones de la misma anchura. Una ventana `wide` o `full`, o un formulario con más de tres campos, ocupa la pantalla (C159 (2)). `width` explícito tiene prioridad. Los paneles laterales (`position` `inline-*`) conservan su propia anchura. |
| `mode` | string | `inline` | `inline`, `ajax`, `iframe` | Origen del contenido: `inline` para el contenido del elemento, `ajax` para una URL de `src` o el contenido de un elemento `#id` y `iframe` para mostrar `src` en un marco. |
| `display` | string | `modal` | `modal`, `inline` | `modal` muestra la ventana sobre la página. `inline` muestra una región en el flujo normal sin necesidad de `open`. |
| `src` | string | vacío | — | Para `ajax`, la URL que se debe solicitar o el `#id` del elemento de origen. Para `iframe`, la URL del marco. |
| `preload` | boolean | true | — | Carga `src` antes de abrir. Con `false`, espera a la primera apertura. |
| `fullscreen` | boolean | false | — | Ocupa toda el área visible del navegador. |
| `width` | string | vacío | — | Anchura del panel como longitud CSS. Define `--sf-modal-width`. |
| `height` | string | vacío | — | Altura del panel como longitud CSS. Define `--sf-modal-height`. |
| `backdrop-blur` | string | vacío | — | Desenfoca la página situada detrás del fondo. El atributo sin valor o con `true` usa `blur-type`. También puedes indicar `none`, `small`, `medium` o `large`. |
| `blur-type` | string | `medium` | `none`, `small`, `medium`, `large` | Intensidad que usa `backdrop-blur`. |
| `overlay-preset` | string | `default` | `default`, `focus` | La opción predeterminada usa un fondo negro compartido con un 64 % de opacidad. La variante de foco también desenfoca ligeramente la página. |
| `overlay-class` | string | vacío | — | Clases del fondo. Se aplican al final y prevalecen sobre el estilo predeterminado. |
| `close-class` | string | vacío | — | Clases del botón de cierre. |
| `surface-class` | string | vacío | — | Clases de la superficie de la ventana. |
| `surface-padding` | string | vacío | — | Espacio interior de la superficie como longitud CSS. Define `--sf-modal-surface-padding`. |
| `panel-class` | string | vacío | — | Clases del panel que contiene la superficie. |
| `header-class` | string | vacío | — | Clases de la cabecera. |
| `body-class` | string | vacío | — | Clases del cuerpo desplazable. |
| `content-class` | string | vacío | — | Clases del contenedor de contenido de la ranura. |
| `footer-class` | string | vacío | — | Clases del pie. Los botones del pie se alinean al final con una pequeña separación. Las clases personalizadas tienen prioridad. |
| `unsaved` | boolean | false | — | Indica que hay cambios sin guardar. Editar un campo activa también este indicador, que `sf-modal-close` transmite en `detail.unsaved`. Si el manejador permite el cierre, una ventana con campos pide confirmación antes de cerrarse con Escape, ×, Cancelar o un clic en el fondo (C159 (6)). La primera acción, «No guardar» en rojo, cierra la ventana. «Seguir editando», con menor énfasis y foco inicial, la mantiene abierta. La acción principal, una respuesta aceptada o una llamada a `close()` desde código omiten esta confirmación. |
| `dismissible` | boolean | true | — | Con `false`, ni Escape ni el fondo ni el botón de cierre cierran la ventana. Usa `close()` o los botones de acción de la página. |
| `open` | boolean | false | — | — |
| `minimized` | boolean | false | — | — |
| `aria-label` | string | vacío | — | — |

#### Común a todos los componentes

| Atributo | Tipo | Valor predeterminado | Valores | Descripción |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Nombre de la plantilla de renderización. La plantilla integrada es `default`. |
| `root-class` | string | vacío | — | Clases CSS personalizadas del elemento renderizado. |
| `root-style` | string | vacío | — | Estilos personalizados del elemento renderizado, como `max-width: 20rem`. |

Cada atributo tiene una propiedad equivalente en camelCase en el elemento. Por ejemplo, `icon-start` corresponde a `iconStart`. La propiedad de `template` es `templateName`.

### Métodos

| Método | Devuelve | Descripción |
|:---|:---|:---|
| `open(args?: object\|boolean)` | object | Abre la ventana o trae al frente una instancia abierta. Emite sf-modal-open (cancelable) y, después de proyectar el contenido, sf-modal-opened. Si se indica src, carga el contenido remoto. options.animate (o un argumento booleano) controla la animación de apertura. Devuelve el elemento. |
| `close(args?: object)` | object | Tras sf-modal-close (cancelable), anima el cierre, restablece el foco y emite sf-modal-closed. Ambos eventos incluyen options.reason (close, escape, outside, cancelled o api, con api como valor predeterminado). Devuelve el elemento. |
| `minimize()` | object | Minimiza la ventana. |
| `expand()` | object | Expande la ventana. |
| `toggle()` | object | Llama a close() si está abierto o a open() si está cerrado. Devuelve el elemento. |
| `reloadContent()` | object | Borra el contenido remoto y vuelve a cargar src, incluso con la ventana cerrada y la precarga desactivada. Devuelve el elemento. |
| `confirm(args?: object)` | object | Ejecuta la acción de confirmación. |
| `getSlotHtml(name: string)` | string | Devuelve el HTML capturado de la ranura indicada para su inspección. Al renderizar, la ventana coloca los nodos de la propia página. |
| `hide()` | object | Tras sf-modal-minimize (cancelable), minimiza la ventana abierta y emite sf-modal-minimized. No tiene efecto en el modo en línea. Devuelve el elemento. |
| `show()` | object | Tras sf-modal-expand (cancelable), restaura la ventana minimizada y emite sf-modal-expanded. Devuelve el elemento. |
| `setSrc(src: string)` | object | Define el atributo src, cancela la carga y borra el contenido remoto actual. Si se permite cargar contenido en ese momento, carga el nuevo origen. Devuelve el elemento. |
| `getModalRoot()` | object o null | Devuelve el elemento .sf-modal renderizado o null si aún no se ha renderizado. |
| `onKeyDown(event: KeyboardEvent)` | vacío | Manejador de keydown del documento registrado por la propia ventana. Escape cierra la ventana superior abierta si lo permite close-on-esc. Tab mantiene el foco dentro. Las aplicaciones no deben llamar directamente a este manejador. |
| `resetRemoteContent()` | vacío | Borra el HTML remoto, los errores y el estado de carga. Cancela las peticiones pendientes. |
| `clearPortal()` | vacío | Desmonta el contenido renderizado y elimina la raíz del portal si existe. |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | object | Se suscribe a `sf-modal-open` únicamente en esta instancia. Devuelve el elemento. |
| `onAfterOpen(handler: function, options?: object\|boolean)` | object | Se suscribe a `sf-modal-opened` únicamente en esta instancia. Devuelve el elemento. |
| `onBeforeClose(handler: function, options?: object\|boolean)` | object | Se suscribe a `sf-modal-close` únicamente en esta instancia. Devuelve el elemento. |
| `onAfterClose(handler: function, options?: object\|boolean)` | object | Se suscribe a `sf-modal-closed` únicamente en esta instancia. Devuelve el elemento. |
| `onBeforeHide(handler: function, options?: object\|boolean)` | object | Se suscribe a `sf-modal-minimize` únicamente en esta instancia. Devuelve el elemento. |
| `onAfterHide(handler: function, options?: object\|boolean)` | object | Se suscribe a `sf-modal-minimized` únicamente en esta instancia. Devuelve el elemento. |
| `onBeforeShow(handler: function, options?: object\|boolean)` | object | Se suscribe a `sf-modal-expand` únicamente en esta instancia. Devuelve el elemento. |
| `onAfterShow(handler: function, options?: object\|boolean)` | object | Se suscribe a `sf-modal-expanded` únicamente en esta instancia. Devuelve el elemento. |
| `onModalReady(handler: function, options?: object\|boolean)` | object | Si la ventana ya se ha renderizado, llama al manejador de inmediato con modal:ready. Si no, lo suscribe al evento modal:ready de esta ventana. Devuelve el elemento. |
| `onModalUpdate(handler: function, options?: object\|boolean)` | object | Se suscribe a `modal:update` únicamente en esta instancia. Devuelve el elemento. |

### Eventos

Los eventos se emiten en el elemento y se propagan. Sus nombres usan verbos del [vocabulario compartido](/es/guide/smart-components/names/). Consulta el [modelo de componentes](/es/guide/smart-components/model/#interfaz-base) para ver los eventos comunes a todos los componentes.

| Evento | `detail` | Cuándo se emite |
|:---|:---|:---|
| `sf-modal-open` | `{ modalId: string, phase: string }` | — |
| `sf-modal-opened` | `{ modalId: string, phase: string }` | — |
| `sf-modal-close` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-modal-closed` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", accepted: boolean }` | — |
| `sf-modal-minimize` | `{ modalId: string, phase: string }` | — |
| `sf-modal-minimized` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expand` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expanded` | `{ modalId: string, phase: string }` | — |
| `sf-modal-content-upload` | `{ modalId: string, src: string, remote: object }` | — |
| `sf-modal-content-uploaded` | `{ modalId: string, src: string, remote: object }` | — |
| `modal:ready` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | Se emite tras la primera renderización. Se propaga con composed: true. detail.modal identifica el sf-modal que lo emitió. |
| `modal:update` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | Se emite tras cada renderización posterior. Se propaga con composed: true. detail.modal identifica el sf-modal que lo emitió. |

### Acerca del componente

| | |
|:---|:---|
| Etiqueta | `<sf-modal>`, contrato `smart.modal`, versión `1.11.2` |
| Distribución | Versión del framework `ui-da57c86bfa12` |
| [Estado](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Está documentado y probado en su propio escenario. Sigue pendiente su validación en productos y puede cambiar en versiones futuras. |
| Antes de cargar el código | Sin marcador de posición. Véase [Espacio reservado antes de que se cargue el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como un diálogo. Proporciona una etiqueta o `aria-label`. Admite las teclas `Tab`, `Shift+Tab` y `Esc`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/modal` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-modal` |

## Véase también

- [Panel lateral](/es/smart/overlays/drawer/) — paneles en los bordes: modales con fondo, no modales, acoplados e inferiores.
- [Panel emergente](/es/smart/overlays/popover/) — un panel pequeño junto a un botón.
- [Ventana modal basada en clases](/es/components/overlays-media/modal/) — la misma ventana sin la etiqueta `<sf-modal>`.
- Recetas: [Selección de filas y acciones en lote](/es/recipes/remove/bulk-actions/), [Ventana con un formulario](/es/recipes/edit/dialog-form/) y [Eliminación](/es/recipes/remove/delete/)
