---
title: "Área de texto"
description: "Acepta comentario, descripción u otro texto en varias líneas."
profile: reference
---

# Área de texto

:badge[sf-textarea]{variant=outline scheme=on-surface size=1/2} :badge[1.9.2]{variant=outline scheme=on-surface size=1/2}

Un área de texto permite escribir comentarios, descripciones u otro texto libre en varias líneas. Para un valor breve de una sola línea, usa un [campo de texto](/es/components/forms/inputs/).

## Ejemplo

:::example {id="components/textarea/overview" label="Campo de comentarios con texto de ayuda"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `label.sf-textarea` contiene la etiqueta `sf-textarea-label`, el elemento nativo `<textarea>` y el texto de ayuda `sf-textarea-hint-text-wrap`.

- Envoltura — `<label class="sf-textarea">` con la clase de tamaño y la clase de apariencia (`sf-textarea--bordered` o `sf-textarea--filled`) y con utilidades `flex flex-col`. El script del componente busca los campos según `label.sf-textarea`.
- Etiqueta — `sf-textarea-text` dentro de `sf-textarea-label`. El script la vincula con el campo a través de `aria-labelledby` y con la sugerencia a través de `aria-describedby`, y proporciona al campo `id` si este no existe.
- El nativo `<textarea>` almacena el valor, `name`, `rows`, `maxlength`, `minlength`, `placeholder`, `autocomplete`, `inputmode`, `spellcheck` y `wrap`; el navegador los verifica y los envía sin código adicional. El número de filas visibles está definido por `rows`.
- La sugerencia no es obligatoria. El placeholder no reemplaza la etiqueta: desaparece al introducirse.

## Variantes

### Apariencia

`sf-textarea--bordered`, `sf-textarea--filled` · [Referencia](#clases)

`sf-textarea--bordered` separa el campo con una línea delgada — para formularios en fondo de página. `sf-textarea--filled` lo separa con una superficie tonal — para formas densas dentro de tarjetas. Mientras el foco está dentro del campo con relleno, este adquiere fondo de superficie, como el campo con borde. El comportamiento y los estados de los tipos son iguales; en una forma, mantén un solo tipo.

:::example {id="components/textarea/variants" label="Campo con borde y campo con relleno"}
:::

### Sin borde

`sf-textarea--flush` · [Referencia](#clases)

`sf-textarea--flush` es un campo integrado en un control compuesto, por ejemplo al redactar un mensaje. El bloque contenedor proporciona el borde, el fondo, la sombra y el foco. El campo carece de borde, fondo, sombra, esquinas redondeadas, espaciado lateral, control de cambio de tamaño y anillo de foco propios, incluso al pasar el puntero o pulsar. Su espaciado vertical equivale al de un campo con borde, incluido el grosor del borde. Así el texto queda a la misma altura que en un campo de texto o un botón del mismo tamaño y una sola línea tiene la altura de esos controles. El ajuste de altura al texto (`data-auto-grow`, `data-min-rows`, `data-max-rows`) funciona igual que en las demás variantes.

El foco muestra un bloque compuesto: especifique su contorno mediante `:has(:focus-visible)`, como en el ejemplo — el campo no dibuja el foco por sí mismo. Al bloque se le debe asignar un nombre accesible: la etiqueta visible o `aria-label`. Los márgenes alrededor del texto los define el bloque; `--sf-textarea-padding-block` y `--sf-textarea-padding-inline` modifican aún así los márgenes del campo.

:::example {id="components/textarea/flush" label="Sin borde"}
:::

### Tamaño

`sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2`, `sf-textarea--size-3` · [Referencia](#clases)

Cinco niveles — `sf-textarea--size-1/3`, `sf-textarea--size-1/2`, `sf-textarea--size-1`, `sf-textarea--size-2` y `sf-textarea--size-3`, como en el campo de entrada y los botones: una línea del campo coincide con el campo de entrada del mismo nivel (28, 32, 40, 48 y 56 px en computadora). El tamaño cambia la etiqueta, el texto, la sugerencia y los márgenes conjuntamente. Utiliza el nivel de los campos y botones de la misma forma.

En un teléfono táctil, el texto del campo no debe ser menor a 16 px, para que Safari iOS no amplíe la página al obtener el foco; la altura de la línea y la altura del campo permanecen en el nivel de tamaño. Esta regla se aplica a todos los campos del Framework y a sus `input`, `textarea` y `select` en la página.

:::example {id="components/textarea/sizes" label="Tamaños del área de texto"}
:::

### Ancho

`sf-field--width-short`, `sf-field--width-medium`, `sf-field--width-long` · [Referencia](#clases)

Elige el ancho del campo según el valor que va a recibir. La escala `short` admite 20 caracteres para fechas, números o códigos. `medium` admite 28 para nombres o teléfonos y `long` admite 44 para rutas, correos electrónicos o direcciones. Aplica la clase a la raíz (`.sf-textarea`). El campo no supera el ancho de ese nivel ni el de su contenedor. Los anchos se ajustan al tamaño del texto, la densidad y el teléfono: 160, 224 y 352 px con texto de 16 px, o 140, 196 y 308 px con densidad compacta o en el teléfono. Sin la clase, el campo ocupa todo el ancho del contenedor. El componente Smart `sf-input-textarea` genera la misma clase mediante `width="short | medium | long"`, por lo que el ancho es correcto desde el primer fotograma.

:::example {id="components/textarea/width" label="Ancho del área de texto"}
:::

### Composición

La etiqueta es obligatoria. El asterisco `sf-textarea-required` en la etiqueta indica un campo obligatorio y está oculto para tecnologías de asistencia: la obligatoriedad se transmite como atributo `required` a `<textarea>`. Si en la etiqueta hay un asterisco, el script coloca automáticamente `required`. La aclaración permanente bajo el campo es `sf-textarea-hint-text-wrap`.

:::example {id="components/textarea/composition" label="Composición"}
:::

### Cambio de tamaño

`sf-textarea--resize` · [Referencia](#clases)

Por defecto, el campo no tiene manija: en formularios, el campo crece junto con el texto (véase «Altura según texto»). `sf-textarea--resize` agrega una manija, mediante la cual el campo se estira en altura — solo para campos de altura fija y solo por solicitud. En pantallas táctiles nunca hay manija: no es posible tocar el ángulo con el dedo en varios píxeles.

:::example {id="components/textarea/resize" label="Modos de cambio de tamaño"}
:::

### Altura según el texto

`sf-textarea--auto-grow` · [Referencia](#clases)

`data-auto-grow` en `<textarea>` (o la clase `sf-textarea--auto-grow` en el origen) hace que la altura del campo sea igual a la del texto. `data-min-rows` (por defecto 1) y `data-max-rows` (sin él no hay límite) lo limitan: después del máximo, el campo se desplaza dentro, y al eliminar texto vuelve a reducirse. Una línea equivale a la altura del campo de entrada del mismo tamaño, cada línea siguiente suma la altura de la línea del texto de ese tamaño. Este campo no se estira manualmente, sino que `Enter` realiza el salto de línea. Desde el script, esas mismas configuraciones establecen `autoGrow`, `minRows` y `maxRows`.

:::example {id="components/textarea/auto-grow" label="Altura según el texto"}
:::

### Contador de caracteres

`sf-textarea--over` · [Referencia](#clases)

El contador aparece al final de la línea situada debajo del campo. `sf-textarea-message` agrupa la explicación `sf-textarea-hint-text-wrap` y el contador `sf-textarea-count`, que usa dígitos de ancho uniforme. Oculta el contador visible al lector de pantalla. Para que anuncie el número de caracteres, escríbelo en un `sf-textarea-count-said` oculto visualmente con `aria-live="polite"`, justo después del contenedor. Si el texto supera el límite, añade `sf-textarea--over` y `error` al contenedor: el primero aplica el color de error al contador y el segundo añade el borde de error. El campo Smart muestra automáticamente el contador al llegar al 80 % del límite y aplica ambas clases cuando procede.

:::example {id="components/textarea/counter" label="Contador de caracteres"}
:::

### Código

`sf-textarea--code` · [Referencia](#clases)

`sf-textarea--code` escribe el texto en una fuente de ancho fijo, sin salto de línea: una larga cadena se desplaza horizontalmente dentro del campo. El control ortográfico no se desactiva en la clase — añada `<textarea>` atributo `spellcheck="false"`.

:::example {id="components/textarea/code" label="Campo de código"}
:::

### Máscara

La máscara es necesaria para formatos múltiples de líneas. `data-mask="true"` y `data-mask-pattern` en `<textarea>` la incluyen: `0` en el modelo — dígito, otros caracteres, incluido el salto de línea `&#10;`, la máscara se inserta automáticamente. Para texto libre, no se necesita máscara.

:::example {id="components/textarea/mask" label="Campo con una máscara de dos líneas"}
:::

## Estados

Los estados definen atributos nativos `<textarea>`; la clase en la capa se requiere solo en error. El enfoque del componente muestra él mismo.

### Desactivado

El elemento nativo `disabled` atenúa el campo y el texto; el campo no recibe enfoque y no se envía con el formulario.

:::example {id="components/textarea/state-disabled" label="Campo deshabilitado en ambas variantes"}
:::

### Solo lectura

El elemento nativo `readonly` mantiene el campo en estado de foco y permite seleccionar y copiar el texto; el valor se envía con el formulario. No tiene fondo en ninguno de los dos estilos, el borde es más claro (`--sf-outline-variant`), el estado de pasada no lo modifica.

:::example {id="components/textarea/state-readonly" label="Solo lectura"}
:::

### Error

La clase `error` en la capa y en `<textarea>` colorea el borde y la sugerencia con el color de error. El texto del error se coloca en la sugerencia con `data-field-message="error"`: el script marcará el campo `aria-invalid="true"` y conectará el mensaje a través de `aria-errormessage`.

:::example {id="components/textarea/state-error" label="Error en ambas variantes del campo"}
:::

### Foco

El foco es igual tras hacer clic y tras la tecla Tab: el borde del campo se vuelve el color de foco y de 2 px hacia adentro, sin anillo exterior. El campo con relleno en foco obtiene el fondo de la superficie, como el campo con borde. Haga clic en el campo de ejemplo o navegue hacia él con la tecla Tab.

:::example {id="components/textarea/state-focus" label="Campo con foco"}
:::

## Accesibilidad

- La etiqueta visible es obligatoria: el script la vincula con el campo. Si no hay etiqueta, establezca `aria-label` en `<textarea>`.
- La sugerencia y el error del script se vinculan con el campo a través de `aria-describedby`; formule el error de manera que explique cómo corregir el valor.
- El límite de longitud debe mostrarse en la sugerencia, no solo mediante `maxlength`: el navegador recorta silenciosamente la entrada.
- Informe el error como texto: un solo color no es suficiente. En modo de colores forzados, el anillo de foco se dibuja con el color sistema.
- Intro inserta un salto de línea y permite seguir escribiendo sin enviar el formulario.

## JavaScript

`SF.Textarea.setState(target, state)` cambia el estado del campo. `target` puede ser el contenedor o cualquier elemento de su interior. Los campos de estado son `value`, `disabled`, `error` (o `invalid`) y `errorMessage`. El script muestra el texto del error en el texto de ayuda y crea ese elemento si aún no existe. Una cadena vacía borra la ayuda. La aplicación puede restaurar su contenido anterior. Al cambiar `value`, el campo recibe el evento `input`.

En el ejemplo, la página verifica la longitud del comentario al enviarlo y elimina el error cuando el texto alcanza una longitud suficiente.

:::example {id="components/textarea/set-state" label="Indicar un error desde el código" preview=sandbox}
:::

La función devuelve `false` si el contenedor no contiene `<textarea>`.

El componente registra la clase `Textarea`. `SF.Loader` se muestra al evento `sf-loader-init` en `window`; `SF.Loader.ready('Textarea', callback)` transmite la clase cuando está registrado.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Textarea', (Textarea) => {
  const field = new Textarea({
    param: {label: 'Comentario', name: 'comment', required: false, placeholder: '', hint: 'Hasta 500 caracteres', maxLength: 500},
  });
  document.querySelector('#form').append(field.render());
}));
```

Parámetros: `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `type` (`bordered` o `filled`), `rows`, `required`, `disabled`, `readonly`, `error` (o `invalid`) con `errorMessage`, `autocomplete`, `inputMode`, `minLength`, `maxLength`, `spellcheck`, `wrap`, `mask` con `maskPattern` o `maskOptions`. Sin parámetros, el campo no es obligatorio, sin etiqueta ni sugerencia interna: especifique `label`, y `required` y `placeholder` cuando sean necesarios.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-textarea` |
| Partes | `sf-textarea-count`, `sf-textarea-count-said`, `sf-textarea-hint-text-wrap`, `sf-textarea-label`, `sf-textarea-message`, `sf-textarea-required`, `sf-textarea-text` |
| Modificadores | `sf-textarea--auto-grow`, `sf-textarea--bordered`, `sf-textarea--code`, `sf-textarea--filled`, `sf-textarea--flush`, `sf-textarea--over`, `sf-textarea--resize` |
| Tamaños | `sf-textarea--size-1`, `sf-textarea--size-1/2`, `sf-textarea--size-1/3`, `sf-textarea--size-2`, `sf-textarea--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-textarea`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-textarea-background-color` | Relleno del campo en estado inactivo; al pasar el cursor, al enfocar, al solo lectura, a errores y cuando no es accesible — propio. | `var(--sf-transparent)`; depende de la apariencia |
| `--sf-textarea-border-color` | Borde del campo en reposo. | `var(--sf-outline)`; depende de la apariencia |
| `--sf-textarea-color` | Color del texto introducido. El estado deshabilitado tiene su propio color. | `var(--sf-on-surface)` |
| `--sf-textarea-radius` | Radio de las esquinas del campo. | `var(--sf-radius--ui)` |
| `--sf-textarea-padding-inline` | Espacio antes y después del texto dentro del campo. | `calc(var(--sf-space-1) - var(--sf-px))`; depende del tamaño |
| `--sf-textarea-padding-block` | Espacio por encima y por debajo del texto dentro del campo. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))`; depende del tamaño |
| `--sf-textarea-invalid-border-color` | Borde del campo en estado de error (variante con borde). | `var(--sf-error)` |

```css
.sf-textarea {
  --sf-textarea-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-textarea`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-textarea--inset` | `var(--sf-space-1)` | `--sf-textarea--value-inset` |
| `--sf-textarea--line` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea textarea`: `max(var(--sf-textarea-textarea--line-height), var(--sf-textarea--touch-line, var(--sf-textarea-textarea--line-height)))` | `line-height`, `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--place-variant` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--filled`: `var(--sf-place--fill-placeholder, var(--sf-on-surface-variant))` | `--sf-textarea-placeholder--color` |
| `--sf-textarea--radius` | `var(--sf-textarea-radius, var(--sf-radius--ui))` | `--sf-textarea-textarea--border-end-end-radius`, `--sf-textarea-textarea--border-end-start-radius`, `--sf-textarea-textarea--border-start-end-radius`, `--sf-textarea-textarea--border-start-start-radius`, `--sf-textarea--value-inset` |
| `--sf-textarea--row-frame` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--auto-grow textarea[rows]`: `calc(var(--sf-textarea-textarea--padding-top) + var(--sf-textarea-textarea--padding-bottom) + 2 * var(--sf-px))` | `min-height`, `min-block-size`, `max-height`, `max-block-size` |
| `--sf-textarea--touch-line` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea:not(.sf-textarea--size-3):not(.sf-textarea--auto-grow) textarea:not([rows="1"])`: `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea--value-inset` | `calc(var(--sf-textarea--inset) + max(calc(var(--sf-px) * 0), var(--sf-textarea--radius) - var(--sf-radius-1/2)) / 2)` | `--sf-textarea-textarea--padding-inline-start`, `--sf-textarea-textarea--padding-inline-end` |
| `--sf-textarea-hint-text-wrap--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea .sf-textarea-hint-text-wrap`: `transparent` | `background-color` |
| `--sf-textarea-hint-text-wrap--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-hint-text-wrap--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-hint-text-wrap--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-hint-text-wrap--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-hint-text-wrap--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered .sf-textarea-hint-text-wrap`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-label--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea .sf-textarea-label`: `transparent` | `background-color` |
| `--sf-textarea-label--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea .sf-textarea-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-textarea-placeholder--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea textarea::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-textarea-placeholder--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea textarea::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-placeholder--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-placeholder--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1 textarea::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-textarea-required--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea .sf-textarea-required`: `var(--sf-on-surface)` | `color` |
| `--sf-textarea-required--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea .sf-textarea-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-required--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-required--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea .sf-textarea-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-required--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1 .sf-textarea-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea .sf-textarea-text`: `var(--sf-on-surface)` | `color` |
| `--sf-textarea-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea .sf-textarea-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-textarea-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea .sf-textarea-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1 .sf-textarea-text`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-textarea-textarea--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-textarea-textarea--border` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea textarea`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-border-color, var(--sf-outline))` | `--sf-textarea-textarea--line-color`, `border-color`, `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-end-end-radius` |
| `--sf-textarea-textarea--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-end-start-radius` |
| `--sf-textarea-textarea--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-start-end-radius` |
| `--sf-textarea-textarea--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea textarea`: `var(--sf-textarea--radius)` | `border-start-start-radius` |
| `--sf-textarea-textarea--box-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea textarea:not(:disabled):not(.disabled):focus`: `none` | `box-shadow` |
| `--sf-textarea-textarea--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--bordered textarea`: `var(--sf-textarea-color, var(--sf-on-surface))` | `color` |
| `--sf-textarea-textarea--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text--family)` | `font-family` |
| `--sf-textarea-textarea--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-textarea-textarea--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-textarea-textarea--line-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea:not(.error).sf-textarea--filled:not(:has(textarea:disabled)) textarea`: `var(--sf-textarea-border-color, var(--sf-outline))` | `border-bottom-color`, `border-block-end-color` |
| `--sf-textarea-textarea--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1.sf-textarea--bordered textarea`: `var(--sf-text-height-1)` | `--sf-textarea--line` |
| `--sf-textarea-textarea--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-bottom`, `--sf-textarea--row-frame` |
| `--sf-textarea-textarea--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-end` |
| `--sf-textarea-textarea--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-inline, calc(var(--sf-ui-1--space-x) + var(--sf-ui-1--text-space-x)))` | `padding-inline-start` |
| `--sf-textarea-textarea--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-textarea.sf-textarea--size-1 textarea`: `var(--sf-textarea-padding-block, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)))` | `padding-top`, `--sf-textarea--row-frame` |

## Véase también

- [Campo de texto](/es/components/forms/inputs/)
- [Área de texto (componente Smart)](/es/smart/forms/textarea/)
