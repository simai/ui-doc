---
title: "Botones de opción"
description: "Permite elegir una sola opción de un grupo visible y envía su valor con el formulario."
---

# Botones de opción

:badge[sf-radio]{variant=outline scheme=on-surface size=1/2} :badge[1.4.6]{variant=outline scheme=on-surface size=1/2}

Los botones de opción permiten elegir una alternativa de un grupo de opciones mutuamente excluyentes, todas visibles. Para opciones independientes, utiliza [Casillas](/es/smart/forms/checkbox/). Para una lista larga, utiliza una [lista desplegable](/es/smart/navigation/dropdown/).

`<sf-radio>` genera a partir de sus atributos el marcado de los [botones de opción con clases CSS](/es/components/forms/radio/).

## Ejemplo

:::example {id="smart-components/radio/overview" label="Resultado" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcado

A la radiobutton le son necesarios un nombre común para el grupo, su propio valor y un nombre:

```html
<sf-radio name="publish" value="now" label="Ahora"></sf-radio>
```

`label` — nombre visible del variante; hacer clic en el texto también selecciona el variante. En lugar de las filas `label` y `description` se puede transmitir el marcado a los slots correspondientes.

## Variantes

### Tamaño

`size` • por defecto `1` • [guía](#atributos)

`size` elige el nivel de la escala de tamaños: `1/2`, `1` o `2`.

:::example {id="smart-components/radio/sizes" label="Tamaños del botón de opción"}
:::

### Estructura

`description`, `help` · [Referencia](#atributos)

`description` — explicación bajo el nombre. `help` coloca después del nombre el signo «?» con una explicación que no debe mostrarse a todos: se abre al hacer clic, y el signo se llama según la etiqueta («Más detalles: …»).

:::example {id="smart-components/radio/composition" label="Nombre, descripción e icono de ayuda"}
:::

## Estados

### Seleccionado

`checked`, `name` · [Referencia](#atributos)

`checked` indica la opción; la marca de una radiobutton quita la selección de las demás del mismo `name`. El atributo `checked` se actualiza según la selección en todas las radiobuttons del grupo.

:::example {id="smart-components/radio/state-checked" label="Sin seleccionar y seleccionado"}
:::

### Deshabilitada

`disabled` · [Referencia](#atributos)

`disabled` desactiva la opción.

:::example {id="smart-components/radio/state-disabled" label="Botones de opción deshabilitados"}
:::

### Error

`invalid` · [Referencia](#atributos)

`invalid` muestra un estado no válido únicamente mediante el color y coloca `aria-invalid` en el botón de radio interno. Coloque el texto de error junto al grupo.

:::example {id="smart-components/radio/state-error" label="Grupo con error"}
:::

## Comportamiento

### Grupo y valor

Los botones de opción que comparten `name` dentro de un formulario forman un grupo. Al marcar uno se desmarcan los demás. `value` define el valor que se envía al seleccionar esa opción. Si se omite `value`, se envía `on`, como en un botón de opción nativo. Asigna el mismo nombre a todas las opciones de una pregunta y uno distinto a cada pregunta.

Gruppo en `<fieldset>`: la pregunta general se escribe en `<legend>`, y no se repite en el nombre de cada opción. Una opción se marca previamente con el atributo `checked` si la pregunta tiene una respuesta razonable por defecto.

### Valor en el formulario

Dentro de `<sf-radio>` se encuentra un `<input type="radio">` normal, por lo que la opción marcada se asigna a `FormData` y a la envío del formulario. El restablecimiento del formulario devuelve la marca definida en el marcado.

### Selección desde el código y evento

La selección del usuario envía un evento nativo `change` de el botón de radio interno; aparece a través de `<sf-radio>`, `detail` no lo tiene. Escuche en `<fieldset>` o en la forma y lea `event.target.value`.

`setChecked(true)` marca la variante del código, `setDisabled()` la desactiva; el evento `change` no se envía en este caso.

```js
const publish = document.querySelector('fieldset');
publish.addEventListener('change', (event) => {
  showSchedule(event.target.value === 'later');
});
document.querySelector('sf-radio[value="draft"]').setChecked(true);
```

En el ejemplo «Según el horario» muestra un campo de fecha. El botón dentro del grupo marca el borrador del código: `change` en este caso no hay, y el campo oculta la propia página.

:::example {id="smart-components/radio/schedule" label="Campo de selección" preview=sandbox log="change" log_open=false}
:::

## Accesibilidad

- Cada botón de opción necesita un nombre visible en `label`: el componente no tiene un `aria-label` independiente.
- El grupo necesita un nombre común — `<legend>` dentro de `<fieldset>`.
- El grupo ocupa una sola parada de `Tab`. El foco llega a la opción marcada o, en su ausencia, a la primera. Las flechas enfocan y seleccionan las opciones. `Space` marca la que tiene el foco.
- El error se muestra solo en color; el texto del error debe vincularse con el grupo a través de `aria-describedby`.

## Referencia

### Atributos

| Atributo | Tipo | Valor predeterminado | Valores | Función |
| :--- | :--- | :--- | :--- | :--- |
| `size` | cadena | `1` | `1/2`, `1`, `2` | Tamaño de el botón de radio: cuanto mayor sea el número, más grande será. |
| `label` | cadena | vacío | — | — |
| `description` | cadena | vacío | — | — |
| `help` | cadena | vacío | — | Explicación de el botón «?» (sf-help-mark) después del texto de la etiqueta: a partir de --sf-space-1/4 después del último término de la etiqueta, en la última línea de ésta, si la etiqueta se lleva a otra línea; al hacer clic en el botón se muestra la explicación y nunca modifica el elemento. En el slot help se puede colocar tu sf-help-mark. |
| `position` | cadena | `start` | `start`, `end` | El lugar lógico del indicador en relación con el texto, como en sf-checkbox (C251): `end` lo coloca después de la columna de texto, al final de la línea; hacia la derecha a la izquierda sigue la dirección del documento. |
| `disabled` | sí/no | ninguno | — | — |
| `name` | cadena | vacío | — | — |
| `value` | cadena | `on` | — | Lo que envía el botón de radio seleccionado; sin valor — "on", como en el botón de radio original. |
| `invalid` | sí/no | ninguno | — | Estado mostrado de error: apariencia del error y `aria-invalid` en el campo de entrada original. |
| `checked` | sí/no | ninguno | — | — |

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
| `getInputElement()` | objeto o vacío | Devuelve un botón de opción dentro del elemento o `null`, mientras no esté dibujada. |
| `setChecked(nextValue?: boolean)` | objeto | Establece la propiedad y el estado checked del input interno; no envía un cambio. |
| `setDisabled(nextValue?: boolean)` | objeto | Establece o quita disabled en el elemento y en el input interno. |
| `setState(nextState: object)` | objeto | Establece `checked` e `disabled`; la marca quita la selección de los demás botones de opción del grupo. |
| `onChange(handler: function, options?: object\|boolean)` | objeto | Etiqueta en `change` del botón de radio. |
| `onFocus(handler: function, options?: object\|boolean)` | objeto | Etiqueta en `focusin` del elemento. |
| `onBlur(handler: function, options?: object\|boolean)` | objeto | Etiqueta en `focusout` del elemento. |

### Eventos

Los eventos llegan al propio elemento y se propagan; los verbos en los nombres provienen de [el diccionario general](/es/guide/smart-components/names/). Los eventos generales del elemento básico se describen en el capítulo [Modelo de componente](/es/guide/smart-components/model/#interfaz-base).

| Evento | `detail` | Cuándo se emite |
| :--- | :--- | :--- |
| `change` | `null` | El valor cambió. Suscríbete a este evento. |

### Acerca del componente

| | |
| :--- | :--- |
| Etiqueta | `<sf-radio>`, contrato `smart.radio` versión `1.4.6` |
| Distribución | Lanzamiento de Framework `ui-da57c86bfa12` |
| [Grado de preparación](/es/guide/smart-components/quality/#grado-de-preparación-del-componente) | Experimental. Puede cambiar en versiones futuras. Su comportamiento está documentado y se ha probado en un escenario propio. Queda pendiente probarlo en productos. |
| Antes de cargar el código | No hay marcador de posición. Consulta [Reservar espacio antes de cargar el código](/es/guide/smart-components/first-paint/#reservar-espacio-antes-de-cargar-el-código). |
| Accesibilidad | Se lee como botón de radio; se necesita una etiqueta o `aria-label`; desde teclado: `Tab`; flechas; `Barra espaciadora`. |
| Código fuente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/radio` |
| Regla de clases | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-radio` |

## Véase también

- [Casilla](/es/smart/forms/checkbox/): opciones que se pueden seleccionar independientemente.
- [Lista desplegable](/es/smart/navigation/dropdown/): elegir una opción entre muchas.
- [Botones de radio basados en clases](/es/components/forms/radio/) para el mismo control en el marcado estático.
- Recetas: [Filtros en un panel lateral](/es/recipes/find/filter-drawer/), [Formulario de configuración](/es/recipes/edit/settings-form/)
