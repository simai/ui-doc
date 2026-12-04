---
title: "Prefijo telefónico"
description: "Acepta el número de teléfono con código, bandera y máscara de país seleccionado."
profile: reference
---

# Prefijo telefónico

:badge[sf-country-code]{variant=outline scheme=on-surface size=1/2} :badge[1.13.1]{variant=outline scheme=on-surface size=1/2}

Este campo combina el número de teléfono y el prefijo internacional. La bandera identifica el país, la lista permite cambiarlo y la máscara da formato al número. Si conoces el país de antemano y solo admites números de ese país, basta con [un campo de texto](/es/components/forms/inputs/) con máscara.

## Ejemplo

:::example {id="components/country-code/overview" label="Teléfono con selector de país"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `label.sf-country-code` contiene la etiqueta `sf-country-code-label`, el marco `sf-country-code-field` con el botón de país `sf-country-code-left` y `<input type="tel">`, y el texto de ayuda `sf-country-code-hint`.

- Shell — `<label class="sf-country-code">` con clase de tamaño y utilidades `flex flex-col`; allí mismo, configuraciones en atributos `data-*`. El script del componente identifica los campos según `.sf-country-code`.
- `sf-country-code-left` con nombre vacío `sf-country-code-flag-icon` e flecha `<i class="sf-icon sf-country-code-caret">arrow_drop_down</i>` — botón de selección de país. El script dibuja el propio logo y asigna al botón el rol `button` y el nombre accesible.
- El componente nativo `<input type="tel">` almacena el número junto con el código, `name` y `required` y participa en `FormData`, validación y reinicio del formulario. El código del país se mantiene en el inicio del valor durante la carga.
- El script construye la lista de países `sf-country-code-list` con los datos de un directorio de 243 países. Los nombres se muestran en el idioma indicado por `data-locale` o en el idioma de la página.
- `data-iso2` define el país inicial (código ISO 3166-1, por ejemplo `RU`), `data-max-items` — cuántos países del directorio mostrar en la lista.

## Variantes

### Selección de país

`sf-country-code--fixed-dial-code` · [Referencia](#clases)

`data-multi-country="true"` (por defecto) abre la lista de países al hacer clic en el escudo. `data-multi-country="false"` fija el país de `data-iso2` o `data-dial-code`: el script quita la flecha, asigna la clase `sf-country-code--fixed-dial-code` al envoltorio, y el escudo deja de ser un botón. Utilice el país fijo cuando no sea posible seleccionar otro país.

:::example {id="components/country-code/modes" label="Selección de país"}
:::

Si el código introducido no nombrar ninguna nación, el script asigna a la envoltura `sf-country-code--unknown`: en el lugar de la bandera queda un marco vacío, y el botón de la nación indica un código desconocido.

### Tamaño

`sf-country-code--size-1/3`, `sf-country-code--size-1/2`, `sf-country-code--size-1`, `sf-country-code--size-2`, `sf-country-code--size-3` · [Referencia](#clases)

Hay cinco niveles, de `sf-country-code--size-1/3` a `sf-country-code--size-3`, como en los campos de texto. El campo tiene la misma altura que un botón de su nivel. El tamaño se aplica a la vez a la etiqueta, el marco, la bandera y la lista.

:::example {id="components/country-code/sizes" label="Tamaños del campo de prefijo telefónico"}
:::

### Máscara

Sin máscara, el número permanece tal como fue introducido. `data-use-mask="true"` formatea el número según la máscara de la país seleccionado; al cambiar de país, la máscara se actualiza, y la parte ingresada se conserva. `data-mask-style="brackets"` coloca al operador o al código de ciudad entre paréntesis. La máscara específica para todos los países se define en `data-mask-pattern` junto con `data-use-country-masks="false"`.

:::example {id="components/country-code/masks" label="Campo sin máscara y con máscara de país"}
:::

### Lista de países personalizada

Para limitar las opciones, incluye una lista propia dentro del contenedor: `sf-country-code-list` → `sf-country-code-items` → opciones `sf-country-code-item` con `data-iso2`, `data-code` y una máscara opcional `data-mask-pattern`. El texto visible de cada opción proporciona su nombre accesible. En la máscara, `0` representa un dígito. Escribe también con ceros los dígitos del prefijo de país, igual que en el directorio: la máscara sustituye los ceros por los dígitos del valor de izquierda a derecha. La lista limita la selección pero no valida el número. El servidor debe comprobar que el país esté permitido.

:::example {id="components/country-code/countries" label="Lista de dos países"}
:::

## Estados

La inaccessibilidad y el foco asignan el campo nativo, el error — la clase `error` en la capa, la lista abierta — la clase `open`, que el script coloca por sí mismo. El pasador del componente lo muestra.

### Lista desplegada

Al hacer clic en el indicador, Enter, espacio o flecha en el botón de país se abre la lista; la envoltura recibe la clase `open`. Se cierra la lista al seleccionar un país, al presionar Escape, al hacer clic fuera del campo o al perder el enfoque. En el ejemplo, la lista se abre mediante el script al hacer clic en el botón de país, como lo haría un usuario.

:::example {id="components/country-code/state-open" label="Lista de países desplegada"}
:::

### Desactivado

El `disabled` nativo en el campo enmascara el borde, el logo y el texto; el script asigna a la envoltura la clase `disabled` y desactiva el botón de país.

:::example {id="components/country-code/state-disabled" label="Campo deshabilitado"}
:::

### Error

La clase `error` en la capa colorea el borde del campo y la línea debajo de él `sf-country-code-hint` con el color de error: la sugerencia se convierte en un mensaje de error. Asocie su campo mediante `aria-describedby` y asigne al campo `aria-invalid="true"`.

:::example {id="components/country-code/state-error" label="Número incorrecto"}
:::

### Foco

El foco es el mismo al hacer clic con el ratón o al presionar la tecla Tab, como en los campos de texto: el borde del campo se vuelve el color de enfoque y tiene una grosor de 2 px hacia adentro. El botón de país y las filas del listado reciben su borde de foco al navegar con teclas. Haga clic en el campo de ejemplo o navegue hacia él con la tecla Tab.

:::example {id="components/country-code/state-focus" label="Campo con foco"}
:::

## Accesibilidad

- Botón de país — `role="button"` con `aria-haspopup="listbox"`, `aria-expanded` y nombre accesible «país: país seleccionado»; lista — `role="listbox"`, elementos — `role="option"` con `aria-selected`.
- Las flechas, Home y End transfieren el foco por la lista, el conjunto de letras busca el país por nombre, Enter o espacio lo selecciona, Escape cierra la lista y devuelve el foco al botón.
- La etiqueta visible da nombre al campo. El script asocia el campo con la etiqueta y el texto de ayuda.
- El campo obligatorio con un código de país considerado vacío por el navegador: el script coloca el mensaje de validación mientras en el número no hay dígitos después del código.
- * y la flecha están ocultos para tecnologías auxiliares.

## JavaScript

La selección del país cambia el valor del campo y genera eventos emergentes en él `input` y `change`. Resetear el formulario restablece el número y el país originales y cierra la lista sin eventos adicionales.

:::example {id="components/country-code/form" label="En un formulario" preview=sandbox log="input change" log_console=true log_open=false}
:::

`SF.CountryCode.setState(target, state)` cambia el campo: `target` — envoltura o elemento dentro de ella. Campos de estado: `value`, `disabled`, `open`, `iso2` o `dialCode` (seleccionar país). El cambio de `value` y el país crea `input` y `change`.

:::example {id="components/country-code/set-state" label="Determinar el país por su prefijo" preview=sandbox log="change" log_open=true}
:::

El componente registra la clase `CountryCode`. `SF.Loader` se muestra al evento `sf-loader-init` en `window`; `SF.Loader.ready('CountryCode', callback)` transmite la clase cuando está registrado.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('CountryCode', (CountryCode) => {
  const field = new CountryCode({
    param: {label: 'Teléfono', name: 'phone', iso2: 'RU', useMask: true, placeholder: ''},
  });
  document.querySelector('#contacts').append(field.render());
}));
```

Parámetros: `label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `required`, `disabled`, `open`, `locale`, `iso2`, `dialCode`, `multiCountry`, `useMask`, `useCountryMasks`, `maskPattern`, `maskStyle` (`native` o `brackets`), `showCode`, `maxItems`, `countries` (lista personalizada con `iso2`, `dialCode`, `maskPattern` y `label`) y `flagBase`. Por defecto, la clase usa la etiqueta `Label` y un ejemplo de número telefónico ruso. Define ambos de forma explícita para tu aplicación.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-country-code` |
| Partes | `sf-country-code-caret`, `sf-country-code-empty`, `sf-country-code-field`, `sf-country-code-flag`, `sf-country-code-flag-icon`, `sf-country-code-group`, `sf-country-code-hint`, `sf-country-code-item`, `sf-country-code-items`, `sf-country-code-label`, `sf-country-code-left`, `sf-country-code-list`, `sf-country-code-required`, `sf-country-code-search`, `sf-country-code-text` |
| Modificadores | `sf-country-code--fixed-dial-code`, `sf-country-code--unknown` |
| Tamaños | `sf-country-code--size-1`, `sf-country-code--size-1/2`, `sf-country-code--size-1/3`, `sf-country-code--size-2`, `sf-country-code--size-3` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-country-code`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-country-code-background-color` | Fondo del campo en reposo. | `var(--sf-transparent)` |
| `--sf-country-code-border-color` | Borde del campo en reposo. Los estados de puntero, foco, error y deshabilitado tienen su propio borde. | `var(--sf-outline)` |
| `--sf-country-code-radius` | Radio de las esquinas del campo. | `var(--sf-ui-radius-default)` |
| `--sf-country-code-color` | Color del número en reposo. El estado deshabilitado tiene su propio color. | `var(--sf-on-surface)` |
| `--sf-country-code-list-background-color` | Fondo de la lista de países desplegada. | `var(--sf-surface-popup)` |

```css
.sf-country-code {
  --sf-country-code-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-country-code`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-country-code--flag-height` | `var(--sf-space-1)` | `--sf-country-code-flag-icon--height`, `--sf-country-code-flag-icon--width`, `--sf-icon--width`, `--sf-country-code-flag--height`, `--sf-country-code-flag--width` |
| `--sf-country-code--inset` | `var(--sf-space-1)` | `--sf-country-code-field--padding-inline-end`, `--sf-country-code-field--padding-inline-start`, `--sf-country-code--flag-height`, `padding-inline`, `--sf-country-code-item--padding-inline-start`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-field--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-country-code-field--border` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-field`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-country-code-field--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-border-color, var(--sf-outline))` | `border-color` |
| `--sf-country-code-field--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-end-radius` |
| `--sf-country-code-field--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-start-radius` |
| `--sf-country-code-field--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-end-radius` |
| `--sf-country-code-field--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-field`: `var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-start-radius` |
| `--sf-country-code-field--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-country-code-field--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-end` |
| `--sf-country-code-field--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-start` |
| `--sf-country-code-field--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`: `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-country-code-flag--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-flag`: `transparent` | `background-color` |
| `--sf-country-code-flag--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-size-3)` | `font-size` |
| `--sf-country-code-flag--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-height-1/3)` | `height` |
| `--sf-country-code-flag--width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code--size-1 .sf-country-code-flag`: `var(--sf-text-size-3)` | `width` |
| `--sf-country-code-flag-icon--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-flag-icon`: `transparent` | `background-color` |
| `--sf-country-code-flag-icon--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `var(--sf-text-size-6)` | `font-size` |
| `--sf-country-code-flag-icon--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `var(--sf-country-code--flag-height)` | `height` |
| `--sf-country-code-flag-icon--opacity` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code:has(input:disabled) .sf-country-code-flag-icon`: `var(--sf-opacity-60)` | `opacity` |
| `--sf-country-code-flag-icon--width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`: `calc(var(--sf-country-code--flag-height) * 1.4)` | `width` |
| `--sf-country-code-hint--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-hint`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-hint--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-hint`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-hint--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-hint--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-hint`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-hint--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-input--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-field input`: `transparent` | `background-color` |
| `--sf-country-code-input--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code input`: `var(--sf-country-code-color, var(--sf-on-surface))` | `color`, `caret-color` |
| `--sf-country-code-input--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-input--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-input--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-input--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-input--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 input`: `calc(var(--sf-px) * 0)` | `padding-inline-end` |
| `--sf-country-code-input--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 input`: `var(--sf-space-1/4)` | `padding-inline-start` |
| `--sf-country-code-item--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-item`: `transparent` | `background-color`, `--sf-surface-place-fill` |
| `--sf-country-code-item--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-item`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-item--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-item--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-item--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-item--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-item`: `var(--sf-space-1/3)` | `gap` |
| `--sf-country-code-item--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-text-height-1)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height` |
| `--sf-country-code-item--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-bottom` |
| `--sf-country-code-item--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-inline-end` |
| `--sf-country-code-item--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-inline-start` |
| `--sf-country-code-item--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code--size-1 .sf-country-code-item`: `var(--sf-ui-1/2--space-y)` | `padding-top` |
| `--sf-country-code-label--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-label`: `transparent` | `background-color` |
| `--sf-country-code-label--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-label`: `var(--sf-space-1/4)` | `gap` |
| `--sf-country-code-left--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-left`: `transparent` | `background-color` |
| `--sf-country-code-list--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.open .sf-country-code-list`: `var(--sf-country-code-list-background-color, var(--sf-surface-popup))` | `background-color` |
| `--sf-country-code-list--box-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.open .sf-country-code-list`: `var(--sf-shadow-overlay)` | `box-shadow` |
| `--sf-country-code-list--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-bottom` |
| `--sf-country-code-list--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-inline-end`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-list--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-inline-start`, `padding-inline`, `--sf-country-code-item--padding-inline-start` |
| `--sf-country-code-list--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.open .sf-country-code-list`: `var(--sf-space-1/3)` | `padding-top` |
| `--sf-country-code-placeholder--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-placeholder--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-placeholder--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-placeholder--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-required--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-required`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-required--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-required`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-required--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-required--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-required`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-required--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-row--block-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1/2`: `var(--sf-ui-1/2--control-height)` | `height`, `block-size`, `max-height`, `max-block-size` |
| `--sf-country-code-text--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-text`: `var(--sf-on-surface)` | `color` |
| `--sf-country-code-text--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-country-code-text--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-text--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code .sf-country-code-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-text--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`: `var(--sf-text-height-1/2)` | `line-height` |

## Véase también

- [Campos de texto](/es/components/forms/inputs/)
- [Bandera](/es/components/content/flag/)
- [Prefijo telefónico (componente Smart)](/es/smart/forms/country-code/)
