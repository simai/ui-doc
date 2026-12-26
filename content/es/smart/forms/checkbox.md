---
title: "Casilla de verificación"
description: "Permite marcar una o más opciones independientes y envía sus valores con el formulario."
---

# Casilla de verificación

:badge[sf-checkbox]{value=1.6.2 variant=outline scheme=on-surface size=1/2}

Las casillas permiten seleccionar o desmarcar varias opciones de forma independiente. Para elegir una sola opción de un grupo, utiliza [Botones de opción](/es/smart/forms/radio/). Para aplicar un ajuste de inmediato, utiliza un [interruptor](/es/smart/forms/switch/).

`<sf-checkbox>` genera a partir de sus atributos el marcado de la [casilla con clases CSS](/es/components/forms/checkbox/).

## Ejemplo

:::example {id="smart-components/checkbox/overview" label="Resultado" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcado

Se debe especificar el nombre del valor y, para el formulario, el nombre y el valor:

```html
<sf-checkbox name="terms" value="accepted" label="Acepto los términos"></sf-checkbox>
```

`label` — nombre visible del variante. Sin firma visible, por ejemplo en un marcador de selección de fila en una tabla, el nombre se asigna a `aria-label`. En lugar de las filas `label` y `description` se puede transmitir el marcado a los slots correspondientes.

## Variantes

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

`size` elige el nivel de la escala de tamaños: `1/2`, `1` o `2`.

:::example {id="smart-components/checkbox/sizes" label="Tamaños de la casilla"}
:::

### Estructura

`description`, `help` · [Referencia](#atributos)

`description` — explicación bajo el nombre. El nombre y la explicación están dentro de un `<label>` con un indicador, por lo que hacer clic en el texto también cambia el modo. `help` coloca después del nombre el signo «?» con la explicación, que no es necesaria para todos: se abre al hacer clic, y el signo se llama por etiqueta («Más información: …»).

:::example {id="smart-components/checkbox/composition" label="Nombre, descripción e icono de ayuda"}
:::

### Posición del indicador

`position` • por defecto `start` • [guía](#atributos)

`position="end"` coloca la marca al final del texto, al final de la línea; por defecto (`start`) se coloca al principio.

:::example {id="smart-components/checkbox/position" label="Posición del indicador"}
:::

## Estados

### Marcado

`checked`, `indeterminate` · [Referencia](#atributos)

`checked` marca el indicador. Los atributos `checked` y `indeterminate` en el elemento siguen el estado del indicador.

:::example {id="smart-components/checkbox/state-checked" label="Sin marcar y marcada"}
:::

### Estado mixto

`controls`, `indeterminate` · [Referencia](#atributos)

El marcador que resume un grupo obtiene en `controls` id de sus marcadores separados por espacios. Su estado lo determina él mismo: marcado cuando todos están marcados, mixto cuando solo parte lo está, vacío cuando ninguno lo está. Al hacer clic, marca todos o elimina todos, si todos estaban marcados, y cada marcador modificado envía `change`. No es necesario código de la página para esto.

`indeterminate` solo cambia el aspecto de una casilla sin `controls` para indicar un estado mixto. No modifica su valor y el siguiente clic elimina ese estado.

:::example {id="smart-components/checkbox/select-all" label="Estado mixto"}
:::

### Deshabilitado

`disabled` · [Referencia](#atributos)

`disabled` desactiva la marca en cualquier estado de marcado.

:::example {id="smart-components/checkbox/state-disabled" label="Casillas deshabilitadas"}
:::

### Error

`invalid` · [Referencia](#atributos)

`invalid` muestra un estado no válido y coloca `aria-invalid` en el indicador interno. El texto de error del componente no se muestra: ústalo junto al grupo y asocíalo con él mediante `aria-describedby`.

:::example {id="smart-components/checkbox/state-error" label="Casilla con error"}
:::

## Comportamiento

### Grupo de opciones

Agrupa las casillas relacionadas en un `<fieldset>`: la pregunta común va en
`<legend>` y cada casilla conserva su propio nombre. El mismo `name` en las
casillas del grupo (`notifications[]` en el ejemplo) reúne los valores marcados
en una sola lista al enviar el formulario. Marca opciones y pulsa «Guardar»: el
registro mostrará la lista que se enviará con el formulario.

:::example {id="smart-components/checkbox/group" label="Grupo en un formulario" preview=sandbox log_console=true log_open=false}
:::

### Valor en el formulario

Dentro de `<sf-checkbox>` se encuentra un `<input type="checkbox">` con los `name` y `value` pasados, por lo que el marcado de la casilla se asigna a `FormData` y envía el formulario sin código adicional. Sin `value`, la casilla marcada envía `on` como nativo. El restablecimiento del formulario devuelve el estado definido por el atributo `checked` en el marcado.

### Cambiar el estado desde el código y escuchar el evento

El cambio realizado por el usuario emite el evento nativo `change` de la casilla interna. Se propaga a través de `<sf-checkbox>` y no contiene `detail`. Lee el estado desde `event.target.checked` o mediante `isChecked()`.

`setChecked()`, `setIndeterminate()` y `setDisabled()` cambian el estado desde el código y los eventos `change` no los envían. El elemento creado a través de `SF.createAsync` está listo para estos llamados tras insertarse en la página y `whenRendered()`.

```js
const terms = await SF.createAsync('checkbox', {
  name: 'terms',
  value: 'accepted',
  label: 'Acepto los términos',
  onChange: (event) => submit.toggleAttribute('disabled', !event.target.checked),
});
form.append(terms);
await terms.whenRendered();
terms.setChecked(false);
```

En el ejemplo, el marcador se creó mediante script: la marca abre el botón «Continuar» por el evento `change`, mientras que la eliminación de la marca desde el código del evento no lo envía, por lo que la página cierra el botón por sí misma.

:::example {id="smart-components/checkbox/from-code" label="Marcar de script" preview=sandbox log="change" log_open=false}
:::

## Accesibilidad

- A cada marca debe tener un nombre accesible: visible `label` o, en caso de que no haya etiqueta, `aria-label` — por ejemplo, en el marcador de selección de una fila en una tabla. El nombre se asigna al marcador interno.
- Cada casilla es una detención `Tab`; `Space` marca y quita la casilla. El foco se ve en la casilla misma.
- La pregunta general del grupo establece `<legend>`: el dictador visual la lee antes de la primera versión.
- Estado mixto: el dictador de pantalla anuncia como «parcialmente marcado».

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/2`, `1`, `2` | Tamaño del marcador: cuanto mayor sea el número, más grande será. |
| `label` | cadena | vacío | — | — |
| `description` | cadena | vacío | — | — |
| `help` | cadena | vacío | — | Explicación de el botón «?» (sf-help-mark) después del texto de la etiqueta: a partir de --sf-space-1/4 después del último carácter de la etiqueta, en la última línea de ésta, si la etiqueta se rompe en varias líneas (y en caso de position end); al hacer clic en el botón se muestra la explicación y nunca modifica el elemento. En el slot help se puede colocar tu propio sf-help-mark. |
| `position` | cadena | `start` | `start`, `end` | Ubicación lógica del indicador en relación con el texto. |
| `controls` | cadena | vacío | — | Casilla principal (C165 (2)). Indica los id de las casillas que controla, separados por espacios, como en `aria-controls`. Se marca si todas están seleccionadas, queda en estado mixto si solo algunas lo están y se desmarca si no hay ninguna. Sigue automáticamente sus cambios. Al pulsarla se marcan las casillas editables o se desmarcan si ya estaban todas marcadas. Cada casilla modificada emite `change` igual que al pulsarla directamente. Las casillas deshabilitadas se tienen en cuenta al calcular el estado, pero conservan su valor. El `input` interno recibe `aria-controls`. Un valor vacío crea una casilla independiente. |
| `disabled` | sí/no | ninguno | — | — |
| `name` | cadena | vacío | — | — |
| `value` | cadena | `on` | — | Lo que envía el marcado de la casilla; sin valor — "on", como en la casilla original. |
| `invalid` | sí/no | ninguno | — | Estado mostrado de error: apariencia del error y `aria-invalid` en el campo de entrada original. |
| `error-message` | cadena | vacío | — | El texto bajo el elemento mientras este está en estado de error, en color de error: qué está mal, como lo indican todos los campos del grupo (`sf-input`, `sf-input-choice`); describe el elemento de control original. Sin `invalid` no se dibuja nada. |
| `checked` | sí/no | ninguno | — | — |
| `indeterminate` | sí/no | ninguno | — | Estado visual mixto de un checkbox que resume opciones relacionadas. |
| `aria-label` | cadena | vacío | — | Nombre accesible del checkbox sin etiqueta visible. |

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
| `getInputElement()` | objeto o vacío | Devuelve el marcador dentro del elemento o `null` mientras no esté dibujado. |
| `isChecked()` | sí/no | Devuelve si está marcado el indicador. |
| `setChecked(nextValue?: boolean\|string)` | objeto | Marca o quita la marca. Devuelve la etiqueta. |
| `setIndeterminate(nextValue?: boolean\|string)` | objeto | Pone o quita el estado intermedio «parcialmente marcado». Devuelve la etiqueta. |
| `setDisabled(nextValue?: boolean\|string)` | objeto | Hace que la marca sea no accesible o nuevamente accesible. Devuelve la etiqueta. |
| `setBooleanStateAttribute(name: string, value: boolean)` | vacío | Agrega el atributo especificado del elemento como atributo vacío si value es verdadero, y lo elimina en caso contrario. |
| `setState(nextState?: object)` | objeto | Establece inmediatamente `checked`, `indeterminate` y `disabled`; otros claves se convierten en atributos del elemento. Devuelve el elemento. |
| `onChange(handler: function, options?: object\|boolean)` | objeto | Anota en `change` del elemento. Devuelve el elemento. |
| `onFocus(handler: function, options?: object\|boolean)` | objeto | Anota en `focusin` del elemento. Devuelve el elemento. |
| `onBlur(handler: function, options?: object\|boolean)` | objeto | Anota en `focusout` del elemento. Devuelve el elemento. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `null` | Marcar o quitar la marca; `detail` no. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-checkbox>`, contrato `smart.checkbox` versión `1.6.2` |
| Distribución | Lanzamiento de Framework `ui-87018fb0417e` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como un marcador; se necesita una etiqueta o `aria-label`; desde el teclado: `Tab`, `Barra espaciadora`. |
| Código fuente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/checkbox` |
| Regla de clases | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-checkbox` |

## Véase también

- [Botones de opción](/es/smart/forms/radio/): elegir una sola alternativa.
- [Interruptor](/es/smart/forms/switch/) — configuración que actúa inmediatamente.
- [Indicador en las clases](/es/components/forms/checkbox/) — el mismo indicador en el marcado estática.
- Recetas: [Formulario en un diálogo](/es/recipes/edit/dialog-form/), [Finalización de la compra](/es/recipes/edit/checkout/), [Filtros en un panel lateral](/es/recipes/find/filter-drawer/)
