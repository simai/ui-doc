---
title: "Casilla de verificación"
description: "Incluye un parámetro independiente o selecciona varios valores de la lista."
profile: reference
---

# Casilla de verificación

:badge[sf-checkbox]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

Una casilla de verificación activa una opción independiente o permite seleccionar varios valores de una lista. Para elegir una sola opción entre varias excluyentes, usa [botones de opción](/es/components/forms/radio/). Para aplicar un ajuste de inmediato, usa un [interruptor](/es/components/forms/switch/).

## Ejemplo

:::example {id="components/checkbox/overview" label="Casilla con etiqueta"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `label.sf-checkbox` → `sf-checkbox-box` con `<input type="checkbox">` y `sf-icon` → `sf-checkbox-container` con la etiqueta.

- Envelope — `<label class="sf-checkbox">`: proporciona un nombre accesible y una zona clicables. El script del componente busca los casillas según `label.sf-checkbox`.
- Elemento nativo `<input type="checkbox">` — fuente `name`, `value`, `checked`, `disabled`, foco y envío de formulario. Se encuentra como descendiente directo `sf-checkbox-box`: CSS oculta solo dicho input, en otro lugar permanece visible como marca del navegador.
- `sf-icon` después del input dibuja una marca: el script escribe en él `check` para el estado marcado y `remove` para el estado mixto. Sin él, el indicador está vacío.
- Text — en `sf-checkbox-container`: etiqueta `sf-checkbox-label` dentro de `sf-checkbox-top` o directamente en el contenedor, explicación — `sf-checkbox-description`.

## Variantes

### Tamaño

`sf-checkbox--size-1/2`, `sf-checkbox--size-1`, `sf-checkbox--size-2` · [Referencia](#clases)

Tres niveles — `sf-checkbox--size-1/2`, `sf-checkbox--size-1` y `sf-checkbox--size-2`, como los campos de formulario, botones de opción y switches. El tamaño cambia el indicador, la etiqueta y la explicación al mismo tiempo. Utilice el nivel de los campos y botones de la misma forma; en la lista, el marcado toma el tamaño de la lista.

:::example {id="components/checkbox/sizes" label="Tamaños de la casilla"}
:::

### Composición

La etiqueta es obligatoria porque proporciona el nombre accesible de la casilla. `sf-checkbox-description` añade una explicación. Para la ayuda, coloca un botón [«?»](/es/smart/feedback/help-mark/) `sf-help-mark` dentro de `sf-checkbox-top` junto a la etiqueta. Es un botón independiente que abre la ayuda sin marcar la casilla. Un icono `sf-icon` por sí solo dentro de la etiqueta no abre la ayuda. El script asocia la etiqueta y la explicación con el input (`aria-labelledby` y `aria-describedby`) y conserva los `id` que hayas definido.

:::example {id="components/checkbox/composition" label="Etiqueta, texto de ayuda e icono"}
:::

### Posición del indicador

La posición del indicador define el orden de dos partes dentro de `<label>`. Al principio de la línea, el indicador adopta formas habituales; al final, en las líneas de configuración, esta composición es uniforme para toda la interfaz.

:::example {id="components/checkbox/position" label="Posición del indicador"}
:::

## Estados

El input nativo determina todos los estados. Solo el estado de error necesita una clase en el contenedor. El componente muestra de forma automática los efectos al pasar el puntero y al pulsar.

### Marcada

El `checked` nativo rellena el indicador con el color principal y coloca una marca.

:::example {id="components/checkbox/state-checked" label="Sin marcar y marcada" preview=sandbox}
:::

### Estado mixto

El estado mixto indica que solo se han seleccionado algunas opciones secundarias. El indicador muestra un guion en lugar de una marca. No existe un atributo HTML nativo que active ese comportamiento ni se envía con el formulario un tercer valor. Establécelo mediante la propiedad `input.indeterminate = true` o el atributo `data-indeterminate`, que el script copia a la propiedad una vez durante la inicialización. A partir de entonces, cambia el estado con JavaScript.

:::example {id="components/checkbox/state-indeterminate" label="Estado mixto"}
:::

### Desactivado

El `disabled` nativo anula el indicador y el texto en cualquier estado de marcaje, incluido el mixto; el marcador no recibe enfoque ni se envía con el formulario.

:::example {id="components/checkbox/state-disabled" label="Casillas deshabilitadas"}
:::

### Error

La clase `error` en la capa colorea el borde del indicador con el color de error. El texto del error se coloca en la anotación: el script lo vinculará con el input por sí mismo. El input recibe `aria-invalid="true"`.

:::example {id="components/checkbox/state-error" label="Casilla con error"}
:::

### Foco

Al presionar las teclas Tab, el indicador recibe un anillo de foco según `:focus-visible`. En el ejemplo, el enfoque se muestra mediante la clase `focus-visible` en input, que el componente CSS lee igual que `:focus-visible`.

:::example {id="components/checkbox/state-focus" label="Casilla con foco"}
:::

## Accesibilidad

- La etiqueta visible está dentro del mismo `<label>` que el input.
- Envuelve el grupo de casillas en un `<fieldset>` con un `<legend>`. La leyenda indica la pregunta común y explica que se pueden marcar varias opciones. Cada casilla envía su propio valor.
- Explica el error con texto, además del color.
- Marca opciones de antemano solo cuando haya un motivo concreto.
- El interruptor cambia con un espacio; el foco visible dibuja el componente.
- El indicador en el principio de la línea se sitúa en el principio lógico y se refleja al escribir de derecha a izquierda.

:::example {id="components/checkbox/group" label="Grupo de casillas"}
:::

Una casilla basada en clases se comporta como una línea de texto. Su contenedor determina la separación entre filas del grupo. Para obtener un grupo con las dimensiones estándar (40 en el tamaño `1`, 60 con texto de ayuda y 32 en una zona compacta), usa el [selector de opciones](/es/smart/forms/input-choice/) `sf-input-choice` con `appearance="list"` o las casillas Smart.

## JavaScript

`SF.Checkbox.setState(input, state)` cambia el estado del marcador nativo y recarga el indicador:

```js
const input = document.querySelector('input[name="mixed"]');
SF.Checkbox.setState(input, {checked: false, indeterminate: true, disabled: false});
```

La función solo acepta un `<input type="checkbox">` y los campos `checked`, `indeterminate` y `disabled`. Para otros elementos devuelve `false`. No emite el evento `change`. Después de cambiar el valor, la aplicación debe emitir el evento correspondiente y actualizar su modelo de datos.

El componente registra la clase `Checkbox`, que agrega un indicador a partir de los parámetros. `SF.Loader` se muestra al evento `sf-loader-init` en `window`; `SF.Loader.ready('Checkbox', callback)` transmite la clase cuando se ha registrado.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Checkbox', (Checkbox) => {
  const checkbox = new Checkbox({
    param: {name: 'updates', value: 'yes', title: 'Recibir actualizaciones', size: '1'},
  });
  document.querySelector('#settings').append(checkbox.render());
}));
```

Parámetros: `title`, `description`, `help` (nombre del icono de la sugerencia), `size` (`1/2`, `1`, `2`), `name`, `value`, `checked`, `disabled`, `indeterminate`. `attrs` se traslada al input, la clase de `attrs.class` se aplica a la envoltura.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-checkbox` |
| Partes | `sf-checkbox-box`, `sf-checkbox-container`, `sf-checkbox-description`, `sf-checkbox-label`, `sf-checkbox-top` |
| Tamaños | `sf-checkbox--size-1`, `sf-checkbox--size-1/2`, `sf-checkbox--size-2` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-checkbox`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-checkbox-background-color` | Relleno de cuadrado sin marcado; para el marcado, errores y no accesible — propio. | `var(--sf-surface-place)` |
| `--sf-checkbox-border-color` | Frame de cuadrado sin marcado; para el marcado, el posicionamiento, el error y el no accesible — propio. | `var(--sf-outline)` |
| `--sf-checkbox-border-width` | Grosor del borde del cuadrado en los cuatro lados. | `var(--sf-px)` |
| `--sf-checkbox-radius` | Radio de las esquinas del cuadrado. | `var(--sf-radius--ui)` |
| `--sf-checkbox-size` | Ancho y alto del cuadrado. | `var(--sf-text-height-1)`; depende del tamaño |
| `--sf-checkbox-gap` | Espacio entre el cuadrado y la etiqueta: espacio en la línea, --sf-space-1/2 en cualquier tamaño (12; en versión compacta y en teléfono 8). | `var(--sf-space-1/2)` |
| `--sf-checkbox-checked-background-color` | Fondo y borde del cuadrado cuando está marcado, está en estado mixto o se pulsa. Los estados de error y deshabilitado tienen su propio aspecto. | `var(--sf-primary)` |
| `--sf-checkbox-invalid-border-color` | Borde del cuadrado en estado de error. | `var(--sf-error)` |

```css
.sf-checkbox {
  --sf-checkbox-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-checkbox`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-checkbox--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition`, `transition-duration` |
| `--sf-checkbox--easing` | `var(--sf-ease-move)` | `transition`, `transition-timing-function` |
| `--sf-checkbox--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox--size-1/2`: `var(--sf-checkbox-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-checkbox-box--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-background-color, var(--sf-surface-place))` | `background-color` |
| `--sf-checkbox-box--border` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-border-width, var(--sf-px)) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-checkbox-box--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-border-color, var(--sf-outline))` | `border-color` |
| `--sf-checkbox-box--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-checkbox-box--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-checkbox-box--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-checkbox-box--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-box`: `var(--sf-checkbox-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-checkbox-box--box-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox:has(input:not(:disabled):not(.disabled).focus-visible) .sf-checkbox-box`: `none` | `box-shadow` |
| `--sf-checkbox-box--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`: `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `height` |
| `--sf-checkbox-box--width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-box`: `var(--sf-checkbox-size, var(--sf-text-height-1/2))` | `width` |
| `--sf-checkbox-container--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-container`: `transparent` | `background-color` |
| `--sf-checkbox-description--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-checkbox-description--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-description--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-checkbox-description--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-description--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-checkbox-label--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-label`: `transparent` | `background-color` |
| `--sf-checkbox-label--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-label`: `var(--sf-on-surface)` | `color` |
| `--sf-checkbox-label--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-label`: `var(--sf-text--family)` | `font-family` |
| `--sf-checkbox-label--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-checkbox-label--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-label`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-checkbox-label--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox.sf-checkbox--size-1/2 .sf-checkbox-label`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-checkbox-top--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-top`: `transparent` | `background-color` |
| `--sf-checkbox-top--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-checkbox .sf-checkbox-top`: `var(--sf-space-1/4)` | `gap` |

## Véase también

- [Botones de opción](/es/components/forms/radio/)
- [Interruptor](/es/components/forms/switch/)
- [Casilla de verificación (componente Smart)](/es/smart/forms/checkbox/)
