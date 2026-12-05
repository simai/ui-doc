---
title: "Interruptor"
description: "Activa o desactiva un ajuste al pulsarlo, sin un paso de confirmación adicional."
---

# Interruptor

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.10.3]{variant=outline scheme=on-surface size=1/2}

El interruptor aplica un ajuste en cuanto se pulsa. Identifica la opción con una etiqueta como «Notificaciones» o «Modo compacto». Su posición ya indica si está activada. Si el cambio solo se envía al confirmar el formulario, utiliza una [casilla](/es/smart/forms/checkbox/).

`<sf-switch>` genera a partir de sus atributos el marcado del [interruptor con clases CSS](/es/components/forms/switch/).

## Ejemplo

:::example {id="smart-components/switch/overview" label="Resultado" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Marcado

Al el switch le hace falta un nombre, y a la forma — un nombre y un valor:

```html
<sf-switch name="compact" value="on" label="Modo compacto"></sf-switch>
```

- Nombre obligatorio: visible en `label` o, si la etiqueta muestra la página, en `aria-label`. Explicación asignada a `description`; en lugar de cadenas se puede proporcionar marcado en los slots `label` y `description`.
- Si la página ya muestra la etiqueta, por ejemplo junto al interruptor en un panel de registro, omite `label` y pasa `aria-label`. Así, el input nativo recibe un nombre sin repetir la etiqueta visible. Si hay una etiqueta visible, se ignora `aria-label`.
- Para que el valor se retire de la forma, establezca `name` y `value`; sin `value`, el interruptor activado envía `on`.
- Dentro del componente dibuja un `<input type="checkbox" role="switch">` normal con estos `name` y `value`; la trayectoria y el deslizador son su diseño.

## Variantes

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

`size` elige el nivel de la escala de tamaños: `1/2`, `1` o `2`. Tome el nivel de campos y botones de la misma forma.

:::example {id="smart-components/switch/sizes" label="Tamaños 1/2, 1 y 2"}
:::

### Longitud de la pista

`short` • por defecto no hay • [guía](#atributos)

En la lista de barras, la pista corta de 1,5 pies en lugar de dos de 4,7 en la línea es inferior.

:::example {id="smart-components/switch/track" label="Pista normal y corta"}
:::

### Estructura

`label`, `description`, `help` · [Referencia](#atributos)

`label` indica la configuración, `description` explica que cambia esta. `help` coloca después del signo «?» una explicación que no es necesaria para todos: se abre al hacer clic, y el signo se llama por etiqueta («Más detalles: …»).

:::example {id="smart-components/switch/labels" label="Estructura"}
:::

## Estados

### Activado

`checked` · [Referencia](#atributos)

`checked` incluye un interruptor. El atributo se actualiza según el estado: después de un clic se establece o se quita.

:::example {id="smart-components/switch/state-checked" label="Apagado y encendido"}
:::

### Deshabilitado

`disabled` · [Referencia](#atributos)

`disabled` prohíbe cambiar el estado; el interruptor no accesible no se incluye en el envío del formulario.

:::example {id="smart-components/switch/state-disabled" label="Deshabilitado"}
:::

## Comportamiento

### Valor en el formulario

El interruptor activado se incorpora en `FormData` y el envío del formulario; el desactivado — no. El restablecimiento del formulario vuelve al estado definido por el atributo `checked` en el marcado.

### Aplicación de la configuración y el evento

El clic envía el evento nativo `change` del input interno; aparece a través de `<sf-switch>`, `detail` no lo tiene. La nueva posición la lees en `event.target.checked` y aplicas la configuración inmediatamente.

`setChecked()` e `setDisabled()` modifican la posición y la accesibilidad desde el código, los eventos `change` no se activan. Si no se pudo guardar la configuración, devuelva el interruptor a su posición anterior.

```js
const compact = document.querySelector('sf-switch[name="compact"]');
compact.addEventListener('change', async (event) => {
  const enabled = event.target.checked;
  try {
    await saveSetting('compact', enabled);
  } catch {
    compact.setChecked(!enabled);
  }
});
```

En el ejemplo, el modo compacto acomoda inmediatamente la lista. Actívelo "Servidor no responde": la conservación no será posible, y el interruptor de la lista volverá a su estado anterior.

:::example {id="smart-components/switch/apply" label="Configuración con deshacer" preview=sandbox}
:::

## Accesibilidad

- Al interruptor se le debe asignar un nombre: visible según `label` o, si la etiqueta se muestra en la página, `aria-label`, que se aplica al input interno.
- El input interno con `role="switch"` informa al hablador visual que este es un interruptor, y su estado — «encendido» o «apagado».
- Cada interruptor es una parada independiente `Tab`; `Space` cambia la posición.
- El desplazamiento está oculto para tecnologías de asistencia: el estado transmite input.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/2`, `1`, `2` | Tamaño del interruptor: cuanto mayor sea el número, más grande será. |
| `short` | sí/no | ninguno | — | Un camino corto — la altura de un punto en lugar de dos — para una línea densa. Lo mismo que la clase `sf-switch--short` en el marcado por clases. |
| `label` | cadena | vacío | — | — |
| `description` | cadena | vacío | — | — |
| `help` | cadena | vacío | — | Explicación de el botón «?» (sf-help-mark) después del texto de la etiqueta: a partir de --sf-space-1/4 después del último término de la etiqueta, en la última línea de ésta, si la etiqueta se lleva a otra línea; al hacer clic en el botón se muestra la explicación y nunca modifica el elemento. En el slot help se puede colocar tu sf-help-mark. |
| `position` | cadena | `start` | `start`, `end` | El lugar lógico del indicador en relación con el texto, como en sf-checkbox (C251): `end` lo coloca después de la columna de texto, al final de la línea; hacia la derecha a la izquierda sigue la dirección del documento. |
| `icon` | cadena | vacío | — | Icono decorativo en el deslizador — nivel de marcado `.sf-switch-inner .sf-icon` (C251): uno permanece en ambos estados; con `icon-on` este es el icono del estado apagado, y dos iconos cambian cuando el deslizador llega a los bordes. La configuración se mantiene llamada etiqueta. |
| `icon-on` | cadena | vacío | — | Ícono en el deslizador mientras el interruptor esté encendido — clase de marcado `.sf-switch-icon--on` (C251); `icon` en ese caso — icono del estado apagado (`.sf-switch-icon--off`). |
| `disabled` | sí/no | ninguno | — | — |
| `name` | cadena | vacío | — | — |
| `value` | cadena | `on` | — | Lo que envía el interruptor activado; sin valor — "on", como en el marcador original (simai/ui-source#38). |
| `invalid` | sí/no | ninguno | — | Estado mostrado de error: borde del camino en color de error y `aria-invalid` del conmutador original. |
| `error-message` | cadena | vacío | — | El texto bajo el elemento mientras este está en estado de error, en color de error: qué está mal, como lo indican todos los campos del grupo (`sf-input`, `sf-input-choice`); describe el elemento de control original. Sin `invalid` no se dibuja nada. |
| `checked` | sí/no | ninguno | — | — |
| `aria-label` | cadena | vacío | — | Nombre accesible del interruptor sin etiqueta visible — por ejemplo, en el panel de registro que muestra la etiqueta por sí mismo. |
| `inherited-value` | cadena | vacío | — | ¿El interruptor está activado mientras no tiene un valor propio: true/encendido o false/apagado? El deslizador se encuentra en la posición indicada, con un nivel de intensidad reducido y la etiqueta «heredada», mientras que el indicador no envía ninguna señal. Cuando el atributo se establece, la opción elegida por el usuario «apagado» se almacena como checked="false" — valor propio — y la ausencia de `checked` indica el estado heredado; el botón de restablecimiento lo devuelve. |
| `inherited-text` | cadena | vacío | — | Las palabras de la etiqueta, que son visibles mientras se aplica el valor heredado. Si no se especifica — en el idioma de la página ("heredado", "inherited"). |
| `reset-label` | cadena | vacío | — | Nombre accesible del botón que restaura el campo al valor heredado. Si no se especifica — en el idioma de la página ("Restablecer al heredado", "Reset to inherited"). |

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
| `getInputElement()` | objeto o vacío | Devuelve el interruptor dentro del elemento o `null`, mientras no esté dibujado. |
| `setChecked(nextValue?: boolean)` | objeto | Establece la propiedad y el estado checked del input interno; no envía un cambio. |
| `setDisabled(nextValue?: boolean)` | objeto | Establece o quita disabled en el elemento y en el input interno. |
| `setState(nextState: object)` | objeto | Establece `checked` y `disabled`. |
| `onChange(handler: function, options?: object\|boolean)` | objeto | Etiqueta en `change` del botón de radio. |
| `onFocus(handler: function, options?: object\|boolean)` | objeto | Etiqueta en `focusin` del elemento. |
| `onBlur(handler: function, options?: object\|boolean)` | objeto | Etiqueta en `focusout` del elemento. |
| `resetToInherited()` | sí/no | Devuelve el campo al valor heredado, como un botón de reset: envía el `sf-field-reset` revesable, limpia su valor y coloca el foco en el campo. Devuelve `false` si no hay nada que resetear, el campo no está accesible o es solo de lectura, o si el evento fue cancelado. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `null` | El interruptor está encendido o apagado. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | La persona pulsó «resetear a heredable». Este evento es común para todos los campos: la forma los detecta inmediatamente y los distingue según `detail.tag`. Llega hasta la limpieza; `preventDefault()` conserva el valor. De lo contrario, el campo se limpia, envía un `change` normal, vuelve a mostrar el valor heredable y obtiene el foco. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-switch>`, contrato `smart.switch` versión `1.10.3` |
| Distribución | Lanzamiento de Framework `ui-22467e65a6a9` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como un interruptor; se necesita una etiqueta o `aria-label`; desde teclado: `Tab`, `Barra espaciadora`. |
| Código fuente | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/switch` |
| Regla de clases | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-switch` |

## Véase también

- [Casilla](/es/smart/forms/checkbox/): se envía con el formulario después de confirmar.
- [Interruptor por clases](/es/components/forms/switch/) — el mismo interruptor en marcado estático.
- Recetas: [Formulario de configuración](/es/recipes/edit/settings-form/)
