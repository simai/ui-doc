---
title: "Aviso"
description: "Muestra un aviso persistente en el flujo de la página con un estado, un mensaje, hasta dos acciones y un botón de cierre."
---

# Aviso

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

Un aviso permanece en la página hasta que se cierra. Sirve para advertir antes de una acción, explicar un error de formulario o comunicar el resultado de una verificación. Si el resultado debe aparecer brevemente sobre la interfaz y desaparecer por sí solo, utiliza [Notificaciones emergentes](/es/smart/feedback/toast/).

El elemento utiliza las clases de [Avisos](/es/components/feedback/alerts/), que también permiten crear un aviso estático sin JavaScript.

## Ejemplo

:::example {id="smart-components/alert/overview" label="Advertencia y éxito" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

## Marcado

Define el estado y el título del aviso:

```html
<sf-alert status="info" heading="Actualización disponible"
  supporting-text="Guarda los cambios antes de actualizar la página."></sf-alert>
```

`heading` resume el mensaje y `supporting-text` añade una explicación con el tamaño de texto normal. El slot `supporting-text` admite marcado, por ejemplo, un enlace a la ayuda al final del texto:

```html
<sf-alert status="warning" heading="No se ha entregado el correo">
  <span slot="supporting-text">Comprueba la dirección. <a href="/help/mail">Cómo hacerlo</a></span>
</sf-alert>
```

## Variantes

### Estado

`status` · Predeterminado: `neutral` · [Referencia](#atributos)

`status` expresa uno de los estados del vocabulario común: `neutral`, `info`, `success`, `warning` o `error`. Elige el estado según lo que comunica el mensaje. Cada estado tiene un icono asociado.

:::example {id="smart-components/alert/status" label="Estados del aviso"}
:::

### Apariencia

`appearance` · Predeterminado: `default` · [Referencia](#atributos)

`appearance` define cómo se distingue el aviso de su entorno. `default` aplica un fondo y un borde, `outlined` solo un borde y `flat` solo un fondo cuando el contenedor ya delimita el aviso.

:::example {id="smart-components/alert/appearance" label="Variantes del aviso"}
:::

### Composición

`icon`, `action-text`, `secondary-action-text` · [Referencia](#atributos)

Solo el título es obligatorio. `icon` sustituye el icono de estado y `icon="none"` lo oculta. `action-text` muestra la acción principal, `secondary-action-text` la secundaria y `closable` el botón para cerrar el aviso.

:::example {id="smart-components/alert/composition" label="Partes del aviso"}
:::

### Acciones junto al texto o debajo

`actions-layout` · Predeterminado: `auto` · [Referencia](#atributos)

Si hay espacio, los botones se sitúan junto al texto. Si el aviso se estrecha, pasan debajo (`auto`). Con `actions-layout="under"` quedan siempre debajo, por ejemplo, si hay una explicación larga y dos acciones. Bajo el último botón queda el mismo espacio que sobre el icono de estado.

Reserva el enlace en el texto para la ayuda, por ejemplo, «Más información». Presenta las demás acciones como botones.

:::example {id="smart-components/alert/actions-layout" label="Botón junto al texto y debajo"}
:::

## Comportamiento

### Acciones

`action` y `secondary-action` identifican las acciones de los botones. Sus valores predeterminados son `action` y `secondary`. Al pulsar un botón se emite `sf-alert-action`, que se propaga y lleva el identificador en `event.detail.action`. El aviso permanece visible y la aplicación ejecuta la acción.

### Cierre

Al pulsar el botón de cierre se emite `sf-alert-close` con `event.detail.reason`. `close` indica que se ha usado el botón y `api` que se ha llamado al método desde un script. El elemento se elimina tras la animación de salida, o inmediatamente si el usuario ha reducido el movimiento. `preventDefault()` conserva el aviso en la página. Para cerrarlo desde JavaScript, utiliza `close()`.

```js
const alert = document.querySelector('sf-alert');
alert.onAction((action) => {
  if (action === 'edit-address') openAddressForm();
});
alert.onClose(() => saveDismissed('delivery-warning'));
```

`onAction(handler)` pasa al controlador el valor de la acción, `detail` y el evento. `onClose(handler)` pasa `detail` y el evento.

:::example {id="smart-components/alert/actions" label="Acción y cierre" preview=sandbox log="sf-alert-action sf-alert-close" log_open=true}
:::

### Crear un aviso desde JavaScript

```js
const alert = await SF.createAsync('alert', {
  status: 'error',
  heading: 'No se han podido guardar los cambios',
  supportingText: 'Comprueba la conexión y vuelve a intentarlo.',
  role: 'alert',
});
form.prepend(alert);
```

## Accesibilidad

- Un aviso presente desde la primera carga se lee como texto normal. Para uno que se inserta después de una acción, usa `role="status"`. Para un error urgente utiliza `role="alert"`, de modo que el lector lo anuncie de inmediato.
- El icono es decorativo. Explica la situación en `heading` para que el significado se entienda también sin percibir el color.
- Los botones de acción y cierre son botones nativos y siguen el orden habitual de `Tab`. El control de cierre tiene un nombre predeterminado en el idioma de la página. `close-label` permite personalizarlo.
- Si el aviso contiene el foco al cerrarse, devuélvelo a un elemento relacionado, por ejemplo, al campo al que se refería. La página controla ese movimiento del foco.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `status` | cadena | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | Estado semántico: `neutral`, `info`, `success`, `warning` o `error`. También se admiten `clear` y `danger` como equivalentes de `neutral` y `error`. |
| `appearance` | cadena | `default` | `default`, `outlined`, `flat` | Aspecto del aviso. default combina borde y fondo de estado, outlined aplica solo borde y flat aplica un fondo sin borde con sombra de tarjeta. |
| `icon` | cadena | vacío | — | Icono personalizado que sustituye al de estado. `none` lo oculta. |
| `heading` | cadena | vacío | — | — |
| `supporting-text` | cadena | vacío | — | Texto explicativo adicional de tamaño normal. |
| `action-text` | cadena | vacío | — | Etiqueta visible de la acción principal opcional. |
| `action` | cadena | `action` | — | Identificador estable de la acción que se envía en sf-alert-action. |
| `secondary-action-text` | cadena | vacío | — | Etiqueta visible de la acción secundaria opcional. |
| `secondary-action` | cadena | `secondary` | — | Identificador estable de la acción secundaria que se envía en sf-alert-action. |
| `actions-layout` | cadena | `auto` | `auto`, `under` | Posición de las acciones. auto las coloca junto al texto cuando caben y debajo cuando falta ancho. under las coloca siempre debajo, por ejemplo, para texto largo. Un valor desconocido equivale a auto. |
| `closable` | booleano | ninguno | — | Muestra un botón de cierre con nombre accesible. |
| `close-label` | cadena | — | — | Nombre accesible del botón de cierre. Si se omite se utiliza la etiqueta del idioma de la página («Close alert» en inglés). |
| `aria-label` | cadena | vacío | — | — |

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
| `onAction(handler: function, options?: object\|boolean)` | objeto | Registra un controlador de sf-alert-action que recibe (action, detail, event). Devuelve el elemento. |
| `onClose(handler: function, options?: object\|boolean)` | objeto | Registra un controlador de sf-alert-close que recibe (detail, event). Devuelve el elemento. |
| `dismiss()` | objeto | Emite sf-alert-close y retira el aviso del DOM tras la animación de salida, o inmediatamente si se reduce el movimiento. Devuelve el elemento. |

### Actividad

Los eventos se emiten desde el elemento y se propagan. Sus nombres usan los verbos del [vocabulario común](/es/guide/smart-components/names/). Consulta los eventos del elemento base en [Modelo de componentes](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-alert-action` | `{ action: string }` | Se ha activado un botón de acción ([data-action] o [data-alert-action]) dentro del aviso. El evento se propaga con composed: true y no es cancelable. El aviso sigue visible. |
| `sf-alert-close` | `{ reason: "close" \| "api" }` | El botón de cierre y los métodos `dismiss()` y `close()` solicitan cerrar el aviso. El evento se propaga y tiene `composed: true`. Llama a `event.preventDefault()` para mantener el aviso abierto. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-alert>`, contrato `smart.alert`, versión `1.5.5` |
| Distribución | Versión de SIMAI Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | Durante la carga, el servidor reserva el espacio con un marcador de tipo bloque (`data-sf-skeleton="block"`). Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como región de estado con un nombre proporcionado por el componente. Teclado: `Tab`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/alert` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-alert` |

## Véase también

- [Avisos](/es/components/feedback/alerts/): variante basada en clases.
- [Notificaciones emergentes](/es/smart/feedback/toast/): mensaje temporal sobre la interfaz.
- Recetas: [Opciones en tarjetas](/es/recipes/find/choice-cards/), [Formulario en un diálogo](/es/recipes/edit/dialog-form/), [Colores y temas](/es/recipes/edit/brand-theme/), [Guardado y errores de formulario](/es/recipes/edit/save-and-errors/) y [Estado de pedidos y solicitudes](/es/recipes/progress/order-status/)
