---
title: "Botones de opción"
description: "Selecciona exactamente una opción de un grupo de opciones mutuamente excluyentes."
profile: reference
---

# Botones de opción

:badge[sf-radio-button]{variant=outline scheme=on-surface size=1/2} :badge[1.6.2]{variant=outline scheme=on-surface size=1/2}

Los botones de opción permiten elegir un solo valor de un grupo y muestran todas las alternativas a la vez. Para opciones independientes, usa [casillas de verificación](/es/components/forms/checkbox/).

## Ejemplo

:::example {id="components/radio/overview" label="Grupo de botones de opción"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `label.sf-radio-button` → `sf-radio-button-box` con `<input type="radio">` y `sf-radio-button-mark` → `sf-radio-button-container` con la etiqueta.

- Contenedor — `<label class="sf-radio-button">` con clase de tamaño: proporciona un nombre accesible y una área clicables. El script del componente encuentra los botones de opción según `label.sf-radio-button`.
- Native `<input type="radio">` — fuente `name`, `value`, `checked`, `disabled`, foco y envío del formulario. Todas los botones del grupo reciben el mismo `name`. Input está directamente como descendiente `sf-radio-button-box`: CSS oculta solo este input.
- `sf-radio-button-mark` dibuja un punto en el botón seleccionado; es decorativo y obtiene `aria-hidden="true"`.
- Text — en `sf-radio-button-container`: etiqueta `sf-radio-button-text` dentro de `sf-radio-button-top` o directamente en el contenedor, explicación — `sf-radio-button-description`.
- Un botón de opción basado en clases ocupa una línea de texto. El contenedor determina la separación de las filas del grupo. Para obtener las dimensiones estándar (40 en el tamaño `1`, 60 con texto de ayuda y 32 en una región compacta), usa el [selector de opciones](/es/smart/forms/input-choice/) `sf-input-choice` con `appearance="list"` o los botones de opción Smart.

## Variantes

### Tamaño

`sf-radio-button--size-1/2`, `sf-radio-button--size-1`, `sf-radio-button--size-2` · [Referencia](#clases)

Tres niveles — `sf-radio-button--size-1/2`, `sf-radio-button--size-1` y `sf-radio-button--size-2`, como en los campos de formulario, el marcador y el interruptor. El tamaño cambia el indicador, la etiqueta y la explicación conjuntamente. Utilice el nivel de los campos y los botones de la misma forma.

:::example {id="components/radio/sizes" label="Tamaños del botón de opción"}
:::

### Composición

La etiqueta es obligatoria porque proporciona el nombre accesible del botón de opción. `sf-radio-button-description` añade una explicación. Para ofrecer ayuda, coloca un botón [«?»](/es/smart/feedback/help-mark/) `sf-help-mark` dentro de `sf-radio-button-top` junto a la etiqueta. El botón abre la ayuda sin cambiar la selección. El script asocia automáticamente la etiqueta y la explicación con el input.

:::example {id="components/radio/composition" label="Etiqueta, texto de ayuda e icono"}
:::

### Posición del indicador

La posición del indicador define el orden de las partes dentro de `<label>`. Al principio de la línea se adapta a formas normales; al final, a filas de configuración. Para la posición al final, coloque `sf-radio-button-container` primero y agregue la capa `content-main-between`.

:::example {id="components/radio/position" label="Posición del indicador"}
:::

## Estados

Todos los estados se definen mediante el input nativo; la clase en la capa solo es necesaria en caso de error. El script del componente sincroniza las clases `active` y `disabled` en la capa con el input. El estado de foco del componente se muestra solo.

### Seleccionado

El nativo `checked` rellena el borde con el color principal y coloca un punto. Seleccionar un botón quita ese estado de los demás botones del mismo `name`.

:::example {id="components/radio/state-checked" label="Sin seleccionar y seleccionado"}
:::

### Desactivada

El componente nativo `disabled` anula el indicador y el texto en cualquier estado de selección; el botón no recibe enfoque ni se envía con el formulario.

:::example {id="components/radio/state-disabled" label="Botones de opción deshabilitados"}
:::

### Error

La clase `error` en la capa colorea el borde del indicador con el color de error. El texto del error se coloca en la anotación: el script lo vinculará con el input por sí mismo. El input recibe `aria-invalid="true"`.

:::example {id="components/radio/state-error" label="Botón de opción con error"}
:::

### Foco

Al presionar las teclas Tab, el indicador recibe un anillo de foco según `:focus-visible`. En el ejemplo, el enfoque se muestra mediante la clase `focus-visible` en input, que el componente CSS lee igual que `:focus-visible`.

:::example {id="components/radio/state-focus" label="Botón de opción con foco"}
:::

## Accesibilidad

- Grupe con `<fieldset>` y `<legend>`: la leyenda menciona la pregunta general, como en el ejemplo anterior.
- La etiqueta visible está dentro del mismo `<label>` que el input.
- La tecla Tab traslada el foco a la agrupación hasta el botón seleccionado, las flechas cambian la selección dentro de la agrupación: este comportamiento es del navegador para un `name`.
- Explica el error con texto, además del color.
- El indicador en el principio de la línea se sitúa en el principio lógico y se refleja al escribir de derecha a izquierda. En modo de colores forzados, el indicador se dibuja con colores del sistema.

## JavaScript

`SF.Radio.setState(input, state)` modifica los campos `checked` y `disabled` del botón de radio nativo y actualiza todo el grupo:

```js
const input = document.querySelector('input[name="delivery"][value="download"]');
SF.Radio.setState(input, {checked: true});
```

La función acepta solo `<input type="radio">`; para otro elemento devuelve `false`. El evento `change` no lo crea. El script detecta el restablecimiento del formulario.

El componente registra la clase `Radio`. `SF.Loader` se muestra al evento `sf-loader-init` en `window`; `SF.Loader.ready('Radio', callback)` transmite la clase cuando está registrado.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Radio', (Radio) => {
  const option = new Radio({param: {name: 'delivery', value: 'courier', title: 'Entrega por mensajería', size: '1'}});
  document.querySelector('#delivery').append(option.render());
}));
```

Parámetros: `title`, `description`, `help` (nombre del icono de ayuda), `size` (`1/2`, `1`, `2`), `name`, `value`, `checked` y `disabled`. Con `type: 'font'`, la clase crea el grupo completo de muestras: `count` es el número de fichas, `text` la muestra, `value` y `description` los arrays de valores y descripciones, y `checked` el número de la ficha seleccionada. Los atributos `attrs` se trasladan al input y la clase de `attrs.class` al contenedor.

## Clases

**`sf-radio-button`**

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-radio-button` |
| Partes | `sf-radio-button-box`, `sf-radio-button-container`, `sf-radio-button-description`, `sf-radio-button-mark`, `sf-radio-button-text`, `sf-radio-button-top` |
| Tamaños | `sf-radio-button--size-1`, `sf-radio-button--size-1/2`, `sf-radio-button--size-2` |

**`sf-radio-wrap`**

| Tipo | Clases |
| :--- | :--- |

**`sf-radio-group`**

| Tipo | Clases |
| :--- | :--- |

**`sf-radio-text`**

| Tipo | Clases |
| :--- | :--- |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-radio-button`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-radio-button-background-color` | Relleno del anillo. El estado de foco tiene su propio relleno. | `transparent` |
| `--sf-radio-button-border-color` | Color del anillo sin marcado; para el marcado, el pasador, el error y el no accesible — propiedad. | `var(--sf-outline)` |
| `--sf-radio-button-border-width` | Grosor del anillo. | `var(--sf-px)` |
| `--sf-radio-button-color` | Color de la etiqueta en reposo. El estado deshabilitado tiene su propio color. | `var(--sf-on-surface)` |
| `--sf-radio-button-size` | Ancho y alto del anillo. | `var(--sf-text-height-1)`; depende del tamaño |
| `--sf-radio-button-gap` | Espacio entre el anillo y la etiqueta: espacio en la línea, --sf-space-1/2 en cualquier tamaño (12; en versión compacta y en teléfono 8). | `var(--sf-space-1/2)` |
| `--sf-radio-button-checked-color` | Anillo y etiqueta en estado seleccionado (trama del anillo, relleno de la etiqueta); distintos en estado apagado. | `var(--sf-primary)` |
| `--sf-radio-button-invalid-border-color` | Anillo del botón de opción en estado de error. | `var(--sf-error)` |

```css
.sf-radio-button {
  --sf-radio-button-background-color: transparent;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de las reglas base del bloque (`.sf-radio-button`, `.sf-radio-wrap`, `.sf-radio-group` y `.sf-radio-text`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-radio-button--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-wrap--type-font:hover`: `transparent` | `background-color` |
| `--sf-radio-button--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition-duration`, `transition` |
| `--sf-radio-button--easing` | `var(--sf-ease-move)` | `transition-timing-function`, `transition` |
| `--sf-radio-button--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button--size-1/2`: `var(--sf-radio-button-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-radio-button-box--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-background-color, transparent)` | `background-color` |
| `--sf-radio-button-box--border` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-box`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color`, `inset-inline-end` |
| `--sf-radio-button-box--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-border-color, var(--sf-outline))` | `border-color` |
| `--sf-radio-button-box--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-radio-button-box--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-radio-button-box--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-radio-button-box--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-box`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-radio-button-box--border-style` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-box`: `solid` | `border-style` |
| `--sf-radio-button-box--border-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-box`: `var(--sf-radio-button-border-width, var(--sf-px))` | `border-width`, `inset-inline-end` |
| `--sf-radio-button-box--box-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button:has(input:not(:disabled):not(.disabled).focus-visible) .sf-radio-button-box`: `none` | `box-shadow` |
| `--sf-radio-button-box--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-box`: `var(--sf-a0)` | `gap` |
| `--sf-radio-button-box--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`: `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `height`, `--sf-radio-button-mark--height` |
| `--sf-radio-button-box--width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-box`: `var(--sf-radio-button-size, var(--sf-text-height-1/2))` | `width`, `--sf-radio-button-mark--width` |
| `--sf-radio-button-container--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-container`: `transparent` | `background-color` |
| `--sf-radio-button-description--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-radio-button-description--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-description--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-radio-button-description--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-description--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-radio-button-mark--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button:has(input:checked):not(:has(input:disabled)) .sf-radio-button-mark`: `var(--sf-radio-button-checked-color, var(--sf-primary))` | `background-color` |
| `--sf-radio-button-mark--border-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-mark`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-radio-button-mark--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`: `calc(var(--sf-radio-button-box--height) / 2)` | `height` |
| `--sf-radio-button-mark--width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-mark`: `calc(var(--sf-radio-button-box--width) / 2)` | `width` |
| `--sf-radio-button-text--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-text`: `transparent` | `background-color` |
| `--sf-radio-button-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-text`: `var(--sf-radio-button-color, var(--sf-on-surface))` | `color` |
| `--sf-radio-button-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-radio-button-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-radio-button-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-radio-button-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-radio-button-top--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button .sf-radio-button-top`: `transparent` | `background-color` |
| `--sf-radio-button-top--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-radio-button.sf-radio-button--size-1/2 .sf-radio-button-top`: `var(--sf-space-1/4)` | `gap` |

## Véase también

- [Selector segmentado](/es/smart/actions/segmented/) para elegir un estilo de trazo u otras opciones breves mediante fichas.
- [Casilla de verificación](/es/components/forms/checkbox/)
- [Interruptor](/es/components/forms/switch/)
- [Botones de opción (componente Smart)](/es/smart/forms/radio/)
