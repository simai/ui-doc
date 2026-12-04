---
title: "Cantidad"
description: "Introduce un número directamente o cambia su valor con botones en pasos definidos."
profile: reference
---

# Cantidad

:badge[sf-quantity]{variant=outline scheme=on-surface size=1/2} :badge[1.10.1]{variant=outline scheme=on-surface size=1/2}

El campo de cantidad acepta números con el teclado y permite aumentarlos o reducirlos con los botones «+» y «−» según el incremento definido. Úsalo para la cantidad de productos, plazas, participantes u otras magnitudes acotadas. Para texto libre, usa un [campo de texto](/es/components/forms/inputs/). Las clases `sf-quantity--steppers-none` muestran un campo numérico sencillo sin botones, con la unidad dentro del campo (fila `sf-quantity-row` y unidad `sf-quantity-unit` después del número). El [campo de cantidad Smart](/es/smart/forms/quantity/) (`steppers="none"`) genera ese marcado. También ofrece el modo de fila de carrito `removable`: al llegar al mínimo, el botón «−» se sustituye por una papelera y la página permite deshacer la eliminación.

## Ejemplo

:::example {id="components/quantity/overview" label="Campo para el número de plazas" preview=sandbox log="change" log_console=true log_open=false}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `label.sf-quantity` contiene la etiqueta `sf-quantity-label` y `sf-quantity-wrap`, que agrupa el botón de reducción, el campo nativo `<input>` y el botón de incremento.

- Envoltura — `<label class="sf-quantity">` con clase de tamaño y utilidades `flex flex-col`. El script del componente encuentra los campos según `.sf-quantity`.
- Etiqueta — `sf-quantity-text` dentro de `sf-quantity-label`; la estrella `sf-quantity-required` marca un campo obligatorio. El script vincula la etiqueta con el campo a través de `aria-labelledby`.
- Dos botones `sf-quantity-count`: el primero disminuye, el segundo aumenta. Son botones neutros silenciosos con icono y sin fondo: `sf-icon-button--icon sf-icon-button--ghost sf-icon-button--on-surface sf-icon-button--on-surface-variant`, con `type="button"` y su propio `aria-label`. El fondo aparece solo bajo el cursor. El tamaño de los botones se define según `sf-quantity`: están un nivel más pequeños que el campo, independientemente del tamaño de clase establecido en el marcado.
- `<input type="text">` con `inputmode="numeric"` o `"decimal"` almacena el valor y `name`; `min`, `max` y `step` definen el rango y el paso. El tipo `text` se seleccionó porque el campo muestra un número en formato del idioma de la página.

## Variantes

### Tamaño

`sf-quantity--size-1/3`, `sf-quantity--size-1/2`, `sf-quantity--size-1`, `sf-quantity--size-2`, `sf-quantity--size-3` · [Referencia](#clases)

Cinco niveles, como en un campo de texto: en ordenador 28, 32, 40, 48 y 56 px. La altura del campo coincide con el campo de texto del mismo nivel; el tamaño cambia la etiqueta, el campo y el botón conjuntamente.

:::example {id="components/quantity/sizes" label="Tamaños del campo de cantidad"}
:::

### Ancho

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` · [Referencia](#clases)

Elige el ancho del campo según el valor que va a recibir. La escala `short` admite 20 caracteres para fechas, números o códigos. `medium` admite 28 para nombres o teléfonos y `long` admite 44 para rutas, correos electrónicos o direcciones. Aplica la clase a la raíz (`.sf-quantity`). El campo no supera el ancho de ese nivel ni el de su contenedor. Los anchos se ajustan al tamaño del texto, la densidad y el teléfono: 160, 224 y 352 px con texto de 16 px, o 140, 196 y 308 px con densidad compacta o en el teléfono. Sin la clase, el campo ocupa todo el ancho del contenedor. El componente Smart `sf-input-quantity` genera la misma clase mediante `width="short | medium | long"`, por lo que el ancho es correcto desde el primer fotograma.

:::example {id="components/quantity/width" label="Ancho del campo de cantidad"}
:::

### Apariencia

`sf-quantity--filled` · [Referencia](#clases)

Por defecto, el campo está separado por una delgada línea. `sf-quantity--filled` lo separa mediante una superficie tonal sin marco, con una línea desde abajo — como `sf-input--filled`: para formas sólidas y paneles. Al pasar el cursor, el relleno se oscurece en un paso mientras se escribe en el campo; mientras tanto, el campo obtiene una línea normal, mientras el error y el campo no accesible reciben sus rellenos. En una misma forma, mantén un solo aspecto.

:::example {id="components/quantity/variants" label="Campo con borde y campo con relleno"}
:::

### Límites e incremento

`min`, `max` y `step` en input definen rango y paso de los botones. El botón se vuelve no accesible cuando el valor alcanza su frontera. El valor introducido manualmente al perder el foco se limita al rango, pero no se redondea al paso. Un campo vacío permanece vacío. El número de dígitos después del separador se toma por defecto de `step`.

:::example {id="components/quantity/bounds" label="Incrementos enteros y decimales"}
:::

### Formato del número

El campo usa el formato numérico del idioma de la página. Puedes elegir otra configuración regional mediante `data-locale`, con los mismos códigos que acepta `Intl.NumberFormat`. Usa `data-precision` para indicar el número de decimales y `data-grouping="false"` para omitir el separador de millares.

:::example {id="components/quantity/formatting" label="Formatos numéricos en español e inglés"}
:::

### Modo de entrada

De forma predeterminada, el campo elimina de la entrada todo lo que no pueda formar parte de un número. `data-input-mode="strict"` impide escribir o pegar caracteres no válidos. `data-allow-negative="true"` permite los números negativos y `data-allow-decimal="true"` los decimales. Si se omite este último, los decimales se permiten cuando la precisión es mayor que cero. `data-mask="true"` activa la máscara numérica del framework, que mantiene el valor entre `min` y `max` con la precisión definida, sin agrupar los dígitos.

:::example {id="components/quantity/input-modes" label="Entrada estricta y máscara numérica"}
:::

## Estados

Los estados definen los atributos nativos del input; la clase en la capa solo se requiere en caso de error. La accesibilidad de los botones la establece el script basándose en el estado del input y en su valor. El estado de foco del componente se muestra por sí solo.

### Al alcanzar un límite

Cuando el valor es `min`, el botón de reducción no está disponible; cuando es `max`, el botón de aumento está disponible.

:::example {id="components/quantity/state-boundary" label="Al alcanzar un límite"}
:::

### Solo lectura

El nativo `readonly` mantiene el valor en orden de enfoque y accesible para copiar; ambas botones se vuelven inaccesibles.

:::example {id="components/quantity/state-readonly" label="Campo de solo lectura"}
:::

### Desactivado

El nativo `disabled` atenúa todo el campo y desactiva ambas botones; el valor no se envía con el formulario.

:::example {id="components/quantity/state-disabled" label="Campo deshabilitado"}
:::

### Error

La clase `error` en la capa colorea el borde con el color de error; los botones «menos» y «más» mantienen su color original. El texto del error se coloca en la línea debajo del campo `sf-quantity-hint-text-wrap` con `data-field-message="error"`: se colorea con el tono de error, y el script marca automáticamente el input `aria-invalid="true"` y lo asocia con el mensaje (`aria-describedby` y `aria-errormessage`). Sin error, la misma línea sirve como aclaración permanente debajo del campo.

:::example {id="components/quantity/state-error" label="Campo con error"}
:::

### Foco

El borde del campo o el botón al obtener el foco recibe un anillo de foco: se comporta de la misma manera al navegar con las teclas Tab o al hacer clic con el ratón. Mueva el enfoque al campo de ejemplo con las teclas Tab o haga clic en él.

:::example {id="components/quantity/state-focus" label="Campo con foco"}
:::

## Accesibilidad

- La etiqueta visible indica el campo, y cada botón recibe su `aria-label`, que indica que cambia: «Reducir el número de lugares».
- Los botones y el campo están en orden de enfoque; su valor cambia con la entrada desde el teclado o al presionar la tecla Espacio o Enter.
- El botón no accesible en el borde es anunciado como no accesible por el lector de pantalla; los límites del rango se indican en la etiqueta o en la sugerencia.
- Informe el error como texto: un solo color no es suficiente. La validación del servidor del valor permanece como responsabilidad de la aplicación.
- En modo de colores forzados, el anillo de foco se dibuja con el color sistema.

## JavaScript

Al hacer clic en el botón, el valor cambia a paso y se crea un evento emergente en el input `change`; la entrada desde teclado genera eventos normales `input` y `change`. Dentro del formulario, el botón de reinicio restaura el valor inicial del input; si el manejador de reinicio lo cancela, el valor no se actualiza.

:::example {id="components/quantity/reset" label="Restablecer el formulario"}
:::

En el ejemplo, la página recalcula el total del pedido según el evento `change`.

:::example {id="components/quantity/total" label="Importe según la cantidad" preview=sandbox log="change" log_open=false}
:::

El componente registra la clase `Quantity`. `SF.Loader` se muestra al evento `sf-loader-init` en `window`; `SF.Loader.ready('Quantity', callback)` transmite la clase cuando está registrado.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Quantity', (Quantity) => {
  const field = new Quantity({
    param: {label: 'Número de plazas', name: 'places', value: 2, min: 1, max: 10, required: false,
      decrementLabel: 'Reducir el número de plazas', incrementLabel: 'Aumentar el número de plazas'},
  });
  document.querySelector('#order').append(field.render());
}));
```

Parámetros: `label`, `name`, `value`, `placeholder`, `size` (`1/2`, `1`, `2`), `min`, `max`, `step`, `precision`, `grouping`, `locale`, `inputMode` (`soft` o `strict`), `allowNegative`, `allowDecimal`, `mask`, `required`, `disabled`, `readonly`, `decrementLabel`, `incrementLabel`, `decrementIcon` y `incrementIcon`. Sin parámetros, el campo es opcional y carece de etiqueta. Define `label` y añade `required` si necesitas un valor obligatorio. Los botones se llaman «Reducir valor» y «Aumentar valor» en el idioma de la página. Usa `decrementLabel` y `incrementLabel` para indicar qué cantidad modifican.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-quantity` |
| Partes | `sf-quantity-count`, `sf-quantity-hint-text-wrap`, `sf-quantity-inherited`, `sf-quantity-label`, `sf-quantity-required`, `sf-quantity-row`, `sf-quantity-text`, `sf-quantity-unit`, `sf-quantity-wrap` |
| Modificadores | `sf-quantity--filled`, `sf-quantity--steppers-none` |
| Tamaños | `sf-quantity--size-1`, `sf-quantity--size-1/2`, `sf-quantity--size-1/3`, `sf-quantity--size-2`, `sf-quantity--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-quantity`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-quantity-background-color` | Fondo del campo en reposo. El estado de error tiene su propio fondo. | `var(--sf-transparent)` |
| `--sf-quantity-border-color` | Contorno del campo en estado inactivo; propio durante el posicionamiento, el clic, el error y en el campo no accesible. | `var(--sf-outline)` |
| `--sf-quantity-border-width` | Grosor del borde del campo en sus cuatro lados. | `var(--sf-px)` |
| `--sf-quantity-radius` | Radio de las esquinas del campo. | `var(--sf-radius--ui)` |
| `--sf-quantity-color` | Color del número en el campo. El campo deshabilitado tiene su propio color. | `var(--sf-on-surface)` |
| `--sf-quantity-padding-inline` | El margen dentro del campo antes del «−» y después del «+»: por defecto es igual al espacio entre los botones arriba y abajo, por lo que se sitúan a la misma distancia de todos los bordes. | `calc((var(--sf-ui-1--control-height) - var(--sf-ui-1\/2--control-height)) / 2 - var(--sf-px))`; depende del tamaño |
| `--sf-quantity-padding-block` | Espaciado interior por encima y por debajo del contenido. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`; depende del tamaño |
| `--sf-quantity-gap` | Espacio entre los botones y el número. Valor del componente de clase; en sf-input-quantity — 0, los botones están pegadas al número. | `var(--sf-space-2)` |
| `--sf-quantity-stepper-radius` | Radio de las esquinas de los botones «−» y «+». | `var(--sf-radius-1\/2)` |
| `--sf-quantity-invalid-border-color` | Borde del campo en estado de error. | `var(--sf-error)` |

```css
.sf-quantity {
  --sf-quantity-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-quantity`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-quantity--inset` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`: `max(var(--sf-space-1/2), var(--sf-b2))` | `--sf-quantity--value-inset` |
| `--sf-quantity--line-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--steppers-none.sf-quantity--size-1/3`: `min(var(--sf-quantity-radius, var(--sf-radius--ui)), var(--sf-ui-1/3--control-height) / 2)` | `--sf-quantity--value-inset` |
| `--sf-quantity--number-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1`: `calc(var(--sf-ui-1--control-height) - 2 * var(--sf-space-1/4))` | `--sf-quantity-wrap--padding-inline-end`, `--sf-quantity-wrap--padding-inline-start`, `--sf-icon-button--padding-bottom`, `--sf-icon-button--padding-inline-end`, `--sf-icon-button--padding-inline-start`, `--sf-icon-button--padding-top`, `height`, `block-size` |
| `--sf-quantity--place-variant` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-quantity-placeholder--color` |
| `--sf-quantity--value-inset` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--steppers-none:is(.sf-quantity--size-1/3, .sf-quantity--size-1/2, .sf-quantity--size-1, .sf-quantity--size-2, .sf-quantity--size-3) .sf-quantity-row > .sf-quantity-wrap`: `calc(var(--sf-quantity--inset) + max(calc(var(--sf-px) * 0), var(--sf-quantity--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-quantity-wrap--padding-inline-start`, `--sf-quantity-wrap--padding-inline-end` |
| `--sf-quantity-hint-text-wrap--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-hint-text-wrap--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-hint-text-wrap--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 .sf-quantity-hint-text-wrap`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-input--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-wrap input`: `transparent` | `background-color` |
| `--sf-quantity-input--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity input`: `var(--sf-quantity-color, var(--sf-on-surface))` | `color` |
| `--sf-quantity-input--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-input--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-input--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-input--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-input--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-end`, `width`, `inline-size` |
| `--sf-quantity-input--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 input`: `var(--sf-ui-1--text-space-x)` | `padding-inline-start`, `width`, `inline-size` |
| `--sf-quantity-label--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-label`: `transparent` | `background-color` |
| `--sf-quantity-label--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-quantity-placeholder--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-quantity-placeholder--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-placeholder--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-quantity-placeholder--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity--size-1 .sf-quantity-wrap input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-quantity-required--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-required`: `var(--sf-on-surface)` | `color` |
| `--sf-quantity-required--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-required--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-required--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-required--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 .sf-quantity-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-text`: `var(--sf-on-surface)` | `color` |
| `--sf-quantity-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-quantity-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-quantity-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-quantity-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 .sf-quantity-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-quantity-wrap--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-quantity-wrap--block-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-ui-1--control-height)` | `height`, `block-size` |
| `--sf-quantity-wrap--border` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-border-color, var(--sf-outline))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-quantity-wrap--line-color` |
| `--sf-quantity-wrap--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-quantity-wrap--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-quantity-wrap--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-quantity-wrap--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-quantity-wrap--box-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity:has(input:not(:disabled):not(.disabled):focus) .sf-quantity-wrap`: `none` | `box-shadow` |
| `--sf-quantity-wrap--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity .sf-quantity-wrap`: `var(--sf-quantity-gap, var(--sf-space-2))` | `gap` |
| `--sf-quantity-wrap--line-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--filled:not(.error):has(input:enabled:not(:-moz-read-only)) .sf-quantity-wrap`: `var(--sf-quantity-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-quantity-wrap--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-quantity-wrap--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-end`, `inset-inline-end` |
| `--sf-quantity-wrap--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-inline, calc((var(--sf-ui-1--control-height) - var(--sf-quantity--number-height)) / 2 - var(--sf-px)))` | `padding-inline-start`, `top`, `bottom`, `inset-block`, `inset-inline-start` |
| `--sf-quantity-wrap--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-quantity.sf-quantity--size-1 .sf-quantity-wrap`: `var(--sf-quantity-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |

## Véase también

- [Campos de texto](/es/components/forms/inputs/)
- [Botones de icono](/es/components/actions/icon-buttons/)
