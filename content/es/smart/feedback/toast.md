---
title: "Notificaciones emergentes"
description: "Comunica brevemente el resultado de una acción sobre la interfaz sin interrumpir la tarea."
---

# Notificaciones emergentes

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.4.10]{variant=outline scheme=on-surface size=1/2}

La notificación emergente confirma brevemente una acción del usuario, por ejemplo, «Cambios guardados» o «Archivo eliminado · Deshacer». Aparece en una esquina de la pantalla y puede desaparecer automáticamente.

Para un estado de página o sección que permanece hasta resolverse, utiliza un [aviso](/es/smart/feedback/alert/). Para un estado general del producto, utiliza una [barra de avisos](/es/smart/feedback/alert-bar/) sobre la cabecera. Si el usuario debe tomar una decisión antes de continuar, utiliza un diálogo de confirmación.

[Notificaciones emergentes](/es/components/feedback/toast/) describe la variante basada en clases y la región de notificaciones de la página `SF.notify`.

## Ejemplo

:::example {id="smart-components/toast/overview" label="Resultado"}
:::

## Marcado

Asigna un título. Añade una explicación, un icono y una acción cuando sean necesarios:

```html
<sf-toast status="success" icon="check_circle" heading="Cambios guardados"
  supporting-text="La nueva versión está disponible para los miembros del proyecto."></sf-toast>
```

`heading` resume el resultado, `supporting-text` añade una explicación con el tamaño de texto normal y `icon` indica un icono decorativo.

## Variantes

### Estado

`status` · Predeterminado: `neutral` · [Referencia](#atributos)

`status` utiliza el vocabulario de estados: `neutral`, `info`, `success`, `warning` o `error`. Elige el estado según el mensaje. Si quieres incluir un icono, especifícalo con `icon`.

:::example {id="smart-components/toast/status" label="Estados del mensaje"}
:::

## Comportamiento

### Duración

Por defecto, la notificación permanece hasta que se cierra. `duration` establece su duración en milisegundos. El contador se pausa mientras el puntero o el foco estén dentro. Si ofreces una acción, omite `duration` para que haya tiempo de ejecutarla.

```html
<sf-toast status="success" heading="Enlace copiado" duration="5000" role="status"></sf-toast>
```

### Acción y cierre

`action-text`, `action`, `actions-layout`, `closable` · [Referencia](#atributos)

`action-text` muestra el botón de acción y `action` identifica la acción en el evento. El botón usa un fondo tonal acorde con el estado. Reserva las confirmaciones de eliminación para un diálogo y ofrece «Deshacer» en la notificación.

Cuando hay una sola acción y el ancho supera 20 rem, el botón se sitúa junto al texto. Si falta espacio, pasa debajo. `actions-layout="under"` lo coloca siempre debajo. Una segunda acción (`secondary-action-text`) sitúa ambas debajo del texto.

Reserva el enlace del cuerpo para la ayuda, como «Más información». Presenta las demás acciones en sus controles correspondientes.

:::example {id="smart-components/toast/actions" label="Acción junto al texto o debajo" log="sf-toast-action sf-toast-close" log_open=false}
:::

Al pulsar se emite `sf-toast-action` con `detail.action`. Al cerrar, se emite `sf-toast-close` y se elimina el elemento. La aplicación ejecuta la acción solicitada.

```js
const toast = document.querySelector('sf-toast');
toast.onAction((action) => {
  if (action === 'undo') restoreFile();
});
toast.onClose(() => console.log('Notificación cerrada'));
```

En el ejemplo, pulsa «Deshacer» mientras se muestra la notificación para recuperar el archivo eliminado.

:::example {id="smart-components/toast/undo" label="Deshacer una eliminación" preview=sandbox log="sf-toast-action sf-toast-close" log_console=true log_open=true}
:::

`closable="false"` oculta el botón de cierre. En ese caso la notificación se cierra al vencer el temporizador o mediante `close()`.

### Ubicación

Para mostrar el resultado de una acción, utiliza [`SF.notify`](/es/guide/functions/actions/notify/). La página comparte una región de notificaciones situada incluso por encima del diálogo abierto. Un contenedor propio con `<sf-toast>` permite controlar la ubicación y la colección de mensajes.

El componente representa una notificación. El contenedor de la aplicación determina su posición, orden y cantidad visible. Una opción habitual es una columna fija en una esquina: `fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2`. Añade los mensajes con `append()`. Se eliminan al cerrarlos o cuando vence `duration`.

En el ejemplo, un marco de 12 rem de altura representa la pantalla. `contain: layout` lo convierte en el límite del contenedor de posición fija, así que el mensaje aparece en su esquina. En una página normal, el contenedor se fija a la ventana y no necesita ese marco.

:::example {id="smart-components/toast/container" label="Ubicación"}
:::

Un diálogo abierto queda por encima de la capa `z-9` de un contenedor personalizado. Muestra el resultado tras `close()` si el mensaje está en ese contenedor. `SF.notify` dispone de una región sobre el diálogo y puede utilizarse con él abierto.

## Accesibilidad

- Para mensajes dinámicos, utiliza preferentemente un contenedor presente desde la carga inicial con `role="status"`, como en el ejemplo. Al insertar un mensaje, el lector lo anuncia sin un rol adicional en el mensaje. Algunos lectores omiten las regiones que aparecen ya llenas de texto. Sin contenedor, añade `role="status"` al mensaje ordinario o `role="alert"` a un error urgente. Un mensaje presente desde la carga inicial se lee como texto normal.
- `close-label` permite personalizar el nombre accesible del botón de cierre. Si se omite, se utiliza la etiqueta predeterminada del idioma de la página.
- Evita incluir pasos obligatorios o información imprescindible en un mensaje temporal. El temporizador se pausa al recibir el puntero o el foco, pero puede terminar antes de que el usuario llegue al mensaje.
- Los botones de acción y cierre son botones nativos y siguen el orden de `Tab`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `status` | cadena | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | Color semántico, por ejemplo, `success` o `error`. También se admiten `default` y `primary` como equivalentes de `neutral` y `info`. |
| `icon` | cadena | vacío | — | Nombre opcional del icono decorativo. |
| `heading` | cadena | vacío | — | — |
| `supporting-text` | cadena | vacío | — | Texto explicativo breve con el tamaño normal del cuerpo. |
| `action-text` | cadena | vacío | — | Etiqueta de la primera acción opcional. Normalmente se presenta como botón. Si se define action-href y no hay una segunda acción, funciona como enlace. |
| `action` | cadena | `action` | — | Identificador estable de la acción que se envía en sf-toast-action. |
| `action-href` | cadena | vacío | — | Dirección de una acción de navegación, como «Abrir», «Ver» o «Más información». Si es la única acción, se presenta como enlace con aspecto de botón, conserva la navegación nativa e incluye la dirección en sf-toast-action. |
| `secondary-action-text` | cadena | vacío | — | Etiqueta de la segunda acción. Cuando se define, ambas acciones son botones debajo del texto y se ignora action-href. |
| `secondary-action` | cadena | `secondary` | — | Identificador estable de la segunda acción que se envía en sf-toast-action. |
| `actions-layout` | cadena | `auto` | `auto`, `under` | Posición de la acción. auto la coloca junto al texto si cabe y debajo cuando falta ancho. under la sitúa siempre debajo. Un valor desconocido equivale a auto. |
| `closable` | booleano | sí | — | Muestra un botón de cierre con nombre accesible. |
| `close-label` | cadena | — | — | Nombre accesible del botón de cierre. Si se omite, se utiliza el del idioma de la página («Close message» en inglés). |
| `duration` | número | `0` | a partir de 0 | Duración explícita en milisegundos. Con cero, la notificación permanece hasta que se cierra. |
| `role` | cadena | vacío | vacío, `status`, `alert` | Rol de región activa para los mensajes insertados dinámicamente. |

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
| `close()` | objeto | Equivale a dismiss. Emite sf-toast-close y elimina la notificación. |
| `show(args?: object\|string)` | objeto | Acción show. |
| `setState(nextState: object)` | objeto | Asigna las claves como atributos en kebab-case. false, null, undefined y los valores vacíos eliminan el atributo. true añade un atributo vacío. Los demás valores se convierten en cadenas. |
| `onAction(handler: function, options?: object\|boolean)` | objeto | Registra un controlador de sf-toast-action que recibe (action, detail, event). Se ignoran los valores que no sean funciones. |
| `onClose(handler: function, options?: object\|boolean)` | objeto | Registra un controlador de sf-toast-close que recibe (detail, event). Se ignoran los valores que no sean funciones. |

### Actividad

Los eventos se emiten desde el elemento y se propagan. Sus nombres usan los verbos del [vocabulario común](/es/guide/smart-components/names/). Consulta los eventos del elemento base en [Modelo de componentes](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `sf-toast-action` | `{ action: string }` | Se emite una vez al activar una acción opcional disponible. |
| `sf-toast-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Se emite una vez antes de cerrar la notificación desde JavaScript. |
| `sf-toast-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-toast>`, contrato `smart.toast`, versión `1.4.10` |
| Distribución | Versión de SIMAI Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No reserva espacio. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se anuncia como región de estado con un nombre proporcionado por el componente. Teclado: `Tab`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/toast` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-toast` |

## Véase también

- [Notificaciones emergentes](/es/components/feedback/toast/): variante basada en clases.
- [Aviso](/es/smart/feedback/alert/): mensaje persistente integrado en la página.
- Recetas: [Finalización de compra](/es/recipes/edit/checkout/), [Eliminación](/es/recipes/remove/delete/) y [Formulario de ajustes](/es/recipes/edit/settings-form/)
