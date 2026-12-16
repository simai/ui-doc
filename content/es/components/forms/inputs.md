---
title: "Campos de texto"
description: "Acepta un valor breve de una sola línea: nombre, correo, contraseña, consulta de búsqueda."
profile: reference
---

# Campos de texto

:badge[sf-input]{variant=outline scheme=on-surface size=1/2} :badge[1.14.3]{variant=outline scheme=on-surface size=1/2}

Un campo de texto recibe un valor breve en una sola línea, como un nombre, un correo electrónico, una contraseña o una búsqueda. Para texto de varias líneas, usa un [área de texto](/es/components/forms/textarea/). Para introducir un número con controles de incremento y reducción, usa un [campo de cantidad](/es/components/forms/quantity/).

## Ejemplo

:::example {id="components/inputs/overview" label="Campo de correo electrónico con ayuda"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `label.sf-input` contiene la etiqueta `sf-input-label`, el marco `sf-input-field` con el elemento nativo `<input>` y el texto de ayuda `sf-input-hint-text-wrap`. Para incluir un signo «?» en la etiqueta, consulta [Campo con texto de ayuda para la etiqueta](#campo-con-texto-de-ayuda-para-la-etiqueta).

- Envoltura — `<label class="sf-input">` con la clase de tamaño, la clase de apariencia (`sf-input--bordered` o `sf-input--filled`) y herramientas `flex flex-col`. El script del componente busca los campos según `label.sf-input`.
- Etiqueta — `sf-input-text` dentro de `sf-input-label`. El script la vincula con el campo a través de `aria-labelledby`, con la sugerencia a través de `aria-describedby` y proporciona al campo `id` si no existe.
- `sf-input-field` dibuja un marco y mantiene todo lo que está en la misma fila que input: icono al principio, texto `sf-input-right` al final, icono de sugerencia.
- El nativo `<input>` almacena el valor, `name`, tipo, `required`, `readonly`, `disabled`, `autocomplete`, `inputmode`, `minlength`, `maxlength` y `pattern`; el navegador lo verifica y lo envía sin código adicional.
- Placeholder muestra un ejemplo de formato, pero no reemplaza la etiqueta.

## Variantes

### Apariencia

`sf-input--bordered`, `sf-input--filled` · [Referencia](#clases)

`sf-input--bordered` separa el campo con una línea delgada — para formularios en fondo de página. `sf-input--filled` lo separa con una superficie tonal — para formas densas y paneles. Mientras el foco está dentro del campo con relleno, este adquiere fondo de superficie, como el campo con borde. El comportamiento y los estados de los tipos son iguales; en una forma, mantén un solo tipo.

:::example {id="components/inputs/variants" label="Campo con borde y campo con relleno"}
:::

### Tamaño

`sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2`, `sf-input--size-3` · [Referencia](#clases)

Cinco niveles — `sf-input--size-1/3`, `sf-input--size-1/2`, `sf-input--size-1`, `sf-input--size-2` y `sf-input--size-3`: en el ordenador 28, 32, 40, 48 y 56 px, como en los botones de los mismos niveles. La altura del campo coincide con el botón del mismo nivel; el tamaño afecta a la etiqueta, el texto, los iconos y la sugerencia conjuntamente.

En un teléfono táctil, el texto del campo no debe ser menor a 16 px, para que Safari iOS no amplíe la página al obtener el foco; la altura de la línea y la altura del campo permanecen en el nivel de tamaño. Esta regla se aplica a todos los campos del Framework y a sus `input`, `textarea` y `select` en la página.

:::example {id="components/inputs/sizes" label="Tamaños del campo de texto"}
:::

### Ancho

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` · [Referencia](#clases)

Elige el ancho del campo según el valor que va a recibir. La escala `short` admite 20 caracteres para fechas, números o códigos. `medium` admite 28 para nombres o teléfonos y `long` admite 44 para rutas, correos electrónicos o direcciones. Aplica la clase a la raíz (`.sf-input`). El campo no supera el ancho de ese nivel ni el de su contenedor. Los anchos se ajustan al tamaño del texto, la densidad y el teléfono: 160, 224 y 352 px con texto de 16 px, o 140, 196 y 308 px con densidad compacta o en el teléfono. Sin la clase, el campo ocupa todo el ancho del contenedor. El componente Smart `sf-input` genera la misma clase mediante `width="short | medium | long"`, por lo que el ancho es correcto desde el primer fotograma.

:::example {id="components/inputs/width" label="Ancho del campo según el valor"}
:::

### Tipo de valor

El tipo establece el atributo nativo `type`: `text`, `email`, `password`, `search`, `tel` o `url`. En conjunto con `autocomplete` y `inputmode`, selecciona el teclado en el teléfono y las sugerencias de relleno automático; el aspecto del campo no cambia según el tipo.

:::example {id="components/inputs/types" label="Correo electrónico, contraseña, búsqueda y teléfono"}
:::

### Composición

La etiqueta es obligatoria. El asterisco `sf-input-required` identifica visualmente un campo obligatorio y se oculta a las tecnologías de asistencia. El atributo `required` del input comunica que el campo es obligatorio. Si hay un asterisco, el script añade el atributo automáticamente. El icono `sf-icon` antes del input indica para qué sirve. Dentro de `sf-input-right`, coloca un prefijo como «+34» o «https://» en `sf-input-start` y un sufijo, como una unidad o moneda, en `sf-input-text`. Ambos usan el color del texto de ayuda. `sf-input-shortcut` muestra un atajo al final del campo. `sf-icon sf-icon-hint` es el icono de ayuda al final del borde y `sf-input-hint` es su contenedor. `sf-input-hint-text-wrap` muestra una explicación permanente bajo el campo.

El redondeo del campo cambia `sf-input--radius-rounded` (bordes completamente redondeados, el icono permanece en su desplazamiento) y `sf-input--radius-square` (ángulos rectos).

:::example {id="components/inputs/composition" label="Composición"}
:::

### Contador de caracteres

El contador se sitúa al final de la línea, junto al campo: la línea la compone `sf-input-message`, contiene la anotación `sf-input-hint-text-wrap` y el contador `sf-input-count` con dígitos de anchura uniforme. El contador visible está oculto para el lector de pantalla (`aria-hidden="true"`); para el lector de pantalla, el número de caracteres se escribe en un `sf-input-count-said` invisible desde `aria-live="polite"` inmediatamente después de la envoltura. El campo inteligente lo actualiza por sí mismo, en su marcado, esto lo hace su script. Cuando el texto sea más largo que el límite, coloque a la envoltura `sf-input--over` junto con `error`: el primero colorea el contador con el color de error, el segundo añade un marco de error. El campo inteligente asigna ambos estilos por sí mismo.

:::example {id="components/inputs/counter" label="Contador de caracteres"}
:::

### Máscara

`data-mask="true"` en `label.sf-input` o en su input activa la máscara, el template define `data-mask-pattern`, y las configuraciones completas — JSON en `data-mask-options` (`{"mask": "+{34} 000 000 000"}`). Las configuraciones del input son más importantes que las del fondo, y `data-mask-options` es más importante que `data-mask-pattern`.

La plantilla se interpreta así:

- `0` representa un dígito, `a` una letra y `*` cualquier carácter.
- `{…}` — parte fija que forma el valor: `+{34}` muestra `+34`, y el valor sin máscara comienza en `7`;
- `\` encapsula al símbolo siguiente; cualquier otro símbolo — parte constante que solo se muestra y que no tiene valor.
- `[` e `]` se aceptan y no se consideran: mientras la máscara sea perezosa, cualquier posición es opcional.

`data-mask-lazy="false"` muestra toda la plantilla y `data-mask-placeholder-char` define el carácter para una posición vacía (`_`). Para una máscara numérica, usa `{"mask": "Number"}` con `scale` (número de decimales, 2 por defecto), `radix` (por defecto `,`), `thousandsSeparator`, `signed`, `min`, `max`, `padFractionalZeros` y `normalizeZeros`. El valor se agrupa en cifras durante la entrada. Al salir del campo, se ajusta a los límites y se completa con ceros.

La máscara no reemplaza un `type` adecuado, la validación nativa y del servidor.

:::example {id="components/inputs/mask" label="Teléfono con máscara"}
:::

### Campo con texto de ayuda para la etiqueta

Explicación de la etiqueta al hacer clic — [signo «?»](/es/smart/feedback/help-mark/) junto a la etiqueta. Dentro de `<label>`, el signo sería un elemento de control, y al hacer clic en la etiqueta se mostraría la explicación en lugar de pasar al campo. Por eso, la capa del campo es `<div class="sf-input">`, la etiqueta es `<label for>` con clase `sf-input-text`, y el signo se sitúa junto a ella en `sf-input-label`.

El script del campo encuentra solo `label.sf-input`, por lo tanto, vincula la envoltura `div` al llamado `SF.Input.setState(contenedor, {})` después de `sf-loader-ready`: él proporciona al campo `aria-labelledby` y `aria-describedby` al tooltip y también muestra el error. Pásale la envoltura misma: el elemento dentro de `div` la función no lo eleva a la envoltura. El campo no recibe la máscara.

:::example {id="components/inputs/help-mark" label="Campo con el signo «?» junto a la etiqueta"}
:::

### Campo con botones de acción

Las botones después del campo — «Copiar», «Actualizar», «Eliminar» — se sitúan en la misma línea que él y adoptan el nivel del campo: el campo y el botón de tamaño 1 tienen nivel `sf-input--size-1`. La línea `flex flex-wrap items-cross-end gap-1` se rompe, y el campo con `grow basis-60` crece y comienza desde una fracción de la línea. Los botones están en un grupo común `flex gap-1`, por lo que cuando no hay suficiente espacio, todos se desplazan bajo el campo en conjunto, no uno por uno; `items-cross-end` los coloca en el borde inferior del campo, no del texto.

:::example {id="components/inputs/with-actions" label="Clave de API con botones"}
:::

## Estados

Los estados definen los atributos nativos de input; la clase en la capa solo es necesaria en error. El estado de pasador y presionar del componente se muestra directamente.

### Desactivado

El elemento nativo `disabled` atenúa el marco, el texto y la etiqueta; el campo no recibe enfoque ni se envía con el formulario.

:::example {id="components/inputs/state-disabled" label="Campo deshabilitado en ambas variantes"}
:::

### Solo lectura

El elemento nativo `readonly` mantiene el campo en estado de foco y permite seleccionarlo y copiar su valor; se envía junto con el formulario. No tiene fondo en ninguno de los dos estilos, el borde es más claro (`--sf-outline-variant`): el campo no parece un lugar para ingreso. El pasaje y el clic no lo modifican.

:::example {id="components/inputs/state-readonly" label="Solo lectura"}
:::

### Error

La clase `error` en el envoltorio y en input colorea el borde y la sugerencia con el color de error. El texto del error se coloca en la sugerencia con `data-field-message="error"`: el script marcará el campo `aria-invalid="true"` y asociará el mensaje a través de `aria-errormessage`.

:::example {id="components/inputs/state-error" label="Error en ambas variantes del campo"}
:::

### Foco

El foco es igual tras hacer clic con el ratón o tras presionar la tecla Tab: el borde del campo se vuelve el color de foco y de 2 px hacia adentro, sin anillos alrededor, por lo que el contenedor desplazable no lo recorta y los vecinos no se desplazan. El campo con relleno en foco obtiene el fondo del fondo, como el campo con borde. Haga clic en el campo de ejemplo o navegue hacia él con la tecla Tab.

:::example {id="components/inputs/state-focus" label="Campo con foco"}
:::

## Accesibilidad

- La etiqueta visible es obligatoria: el script la vincula con el campo. En el panel compacto sin etiqueta visible, establezca `aria-label` en el input.
- Los iconos en el marco son decorativos y obtienen `aria-hidden="true"`; su significado lo transmiten la etiqueta y la sugerencia.
- Informe el error con un texto que explique cómo corregir el valor: un solo color no es suficiente.
- No coloque dentro `<label>` el botón, cuyo clic no debe transferir el foco al campo.
- En modo de colores forzados, el anillo de foco se dibuja con el color sistema. El icono al principio y el texto al final están ordenados según el marcado y, al escribir de derecha a izquierda, se intercambian de posición.

## JavaScript

`SF.Input.setState(target, state)` cambia el estado del campo: `target` — la envoltura `label.sf-input` o cualquier elemento dentro de ella, y para la envoltura `div` — la propia envoltura. Estados del campo: `value`, `disabled`, `error` (o `invalid`) y `errorMessage`. `value` cambia también el campo con `readonly`: la persona no lo controla, pero el código sí. El script escribe el texto de error en la sugerencia y lo crea si no hay sugerencia; una cadena vacía limpia la sugerencia, y el texto anterior de la sugerencia se vuelve a mostrar en la aplicación. Después del cambio de `value`, el campo recibe el evento emergente `input`.

En el ejemplo, la página verifica la dirección y muestra un error en la sugerencia del campo, mientras que la segunda botón cambia el valor desde el código.

:::example {id="components/inputs/set-state" label="Cambiar el estado del campo desde el código" preview=sandbox log="input" log_open=false}
:::

La función devuelve `false` si dentro del envoltorio no hay input.

El componente registra la clase `Inputs`. `SF.Loader` se muestra al evento `sf-loader-init` en `window`; `SF.Loader.ready('Inputs', callback)` transmite la clase cuando está registrado.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Inputs', (Inputs) => {
  const field = new Inputs({
    param: {label: 'Correo electrónico del trabajo', name: 'email', inputType: 'email', autocomplete: 'email', required: false, placeholder: '', leftIcon: 'mail'},
  });
  document.querySelector('#form').append(field.render());
}));
```

Parámetros: `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` o `filled`), `inputType`, `required`, `disabled`, `readonly`, `error` (o `invalid`) con `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `pattern`, `leftIcon`, `rightText`, `hintIcon`, `mask` con `maskPattern` o `maskOptions`. El clase por defecto hace que el campo sea obligatorio y establece la etiqueta `Label` y el placeholder `placeholder`: especifique explícitamente `label`, `required` y `placeholder`.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-input` |
| Partes | `sf-input-count`, `sf-input-count-said`, `sf-input-field`, `sf-input-hint`, `sf-input-hint-text-wrap`, `sf-input-label`, `sf-input-left`, `sf-input-message`, `sf-input-required`, `sf-input-right`, `sf-input-shortcut`, `sf-input-start`, `sf-input-text` |
| Modificadores | `sf-input--bordered`, `sf-input--filled`, `sf-input--over`, `sf-input--plain`, `sf-input--radius-rounded`, `sf-input--radius-square` |
| Tamaños | `sf-input--size-1`, `sf-input--size-1/2`, `sf-input--size-1/3`, `sf-input--size-2`, `sf-input--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-input`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-input-background-color` | Relleno del campo en estado normal; con foco, errores y cuando está deshabilitado. | `var(--sf-transparent)`; depende de la apariencia |
| `--sf-input-border-color` | Borde del campo en reposo. | `var(--sf-outline)`; depende de la apariencia |
| `--sf-input-color` | Color del texto introducido. | `inherit` |
| `--sf-input-radius` | Radio de las esquinas del campo. | `var(--sf-radius--ui)` |
| `--sf-input-padding-inline` | Espacio interior del campo antes y después del contenido según el eje de línea. | `calc(var(--sf-space-1) - var(--sf-px))`; depende del tamaño |
| `--sf-input-padding-block` | Espaciado interior por encima y por debajo del contenido. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`; depende del tamaño |
| `--sf-input-invalid-border-color` | Borde del campo en estado de error (variante con borde). | `var(--sf-error)` |

```css
.sf-input {
  --sf-input-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-input`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-input--inset` | `var(--sf-space-1)` | `--sf-input--value-inset`, `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end`, `--sf-field-action--inset` |
| `--sf-input--line-radius` | `min(var(--sf-input--radius), var(--sf-ui-1--control-height) / 2)` | `--sf-input--value-inset` |
| `--sf-input--place-variant` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-input-placeholder--color` |
| `--sf-input--radius` | `var(--sf-input-radius, var(--sf-radius--ui))` | `--sf-input-field--border-end-end-radius`, `--sf-input-field--border-end-start-radius`, `--sf-input-field--border-start-end-radius`, `--sf-input-field--border-start-start-radius`, `--sf-input--line-radius` |
| `--sf-input--value-inset` | `calc(var(--sf-input--inset) + max(calc(var(--sf-px) * 0), var(--sf-input--line-radius) - var(--sf-radius-1/2)) / 2)` | `--sf-input-field--padding-inline-start`, `--sf-input-field--padding-inline-end` |
| `--sf-input-field--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.error.sf-input--bordered .sf-input-field`: `var(--sf-transparent-for-focus)` | `background-color` |
| `--sf-input-field--border` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.error.sf-input--bordered .sf-input-field`: `var(--sf-input-invalid-border-color, var(--sf-error))` | `border-color`, `border-bottom-color`, `border-block-end-color`, `--sf-input-field--line-color` |
| `--sf-input-field--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-end-end-radius` |
| `--sf-input-field--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-end-start-radius` |
| `--sf-input-field--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-start-end-radius` |
| `--sf-input-field--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-field`: `var(--sf-input--radius)` | `border-start-start-radius` |
| `--sf-input-field--box-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input:has(input:not(:disabled):not(.disabled):focus) .sf-input-field`: `none` | `box-shadow` |
| `--sf-input-field--line-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input:not(.error).sf-input--filled:not(:has(input:disabled)) .sf-input-field`: `var(--sf-input-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-input-field--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom` |
| `--sf-input-field--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-end` |
| `--sf-input-field--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-inline, var(--sf-ui-1/3--space-x))` | `padding-inline-start` |
| `--sf-input-field--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-field`: `var(--sf-input-padding-block, calc(var(--sf-ui-1/3--space-y-tightness-default) - var(--sf-px)))` | `padding-top` |
| `--sf-input-hint--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-hint`: `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-hint-text-wrap`: `transparent` | `background-color` |
| `--sf-input-hint-text-wrap--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--bordered .sf-input-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-hint-text-wrap--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-hint-text-wrap--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-hint-text-wrap--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-hint-text-wrap--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-hint-text-wrap`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-field input`: `transparent` | `background-color` |
| `--sf-input-input--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--bordered input`: `var(--sf-on-surface)` | `color`, `caret-color` |
| `--sf-input-input--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 input`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-input--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 input`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-input--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 input`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-input--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-field input`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-input--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-field input`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-label--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-label`: `transparent` | `background-color` |
| `--sf-input-label--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-label`: `var(--sf-space-1/4)` | `margin-inline-start`, `gap` |
| `--sf-input-label--line` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-label`: `var(--sf-text-height-1/3)` | `height`, `block-size` |
| `--sf-input-left--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-left`: `transparent` | `background-color` |
| `--sf-input-placeholder--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-placeholder--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-placeholder--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-placeholder--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-field input::-webkit-input-placeholder`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-required--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-required`: `var(--sf-on-surface)` | `color` |
| `--sf-input-required--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-required--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-required`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-required--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-required--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-required`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-input-right--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-right`: `transparent` | `background-color` |
| `--sf-input-right--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-right`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-end` |
| `--sf-input-right--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-right`: `var(--sf-ui-1/3--text-space-x)` | `padding-inline-start` |
| `--sf-input-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-text`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-input-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-input-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-input-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input .sf-input-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-input-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-input.sf-input--size-1/3 .sf-input-field .sf-input-right .sf-input-text`: `var(--sf-text-height-1/3)` | `line-height` |

## Véase también

- [Área de texto](/es/components/forms/textarea/)
- [Cantidad](/es/components/forms/quantity/)
- [Campo de texto (componente Smart)](/es/smart/forms/inputs/)
