---
title: "Interruptor"
description: "Habilita o deshabilita la configuración inmediatamente, sin enviar el formulario."
profile: reference
---

# Interruptor

:badge[sf-switch]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

El interruptor activa o desactiva un ajuste en cuanto se pulsa. Si el valor solo se envía al confirmar el formulario, usa una [casilla de verificación](/es/components/forms/checkbox/).

## Ejemplo

:::example {id="components/switch/overview" label="Interruptor con etiqueta"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `label.sf-switch` → `sf-switch-toggler` con `<input type="checkbox">` y `sf-switch-inner` → `sf-switch-container-wrap` con la etiqueta y la explicación.

- Envoltura — `<label class="sf-switch">` con clase de tamaño: proporciona un nombre accesible y una área clicables. El script del componente encuentra los interruptores según `label.sf-switch`.
- El nativo `<input type="checkbox" role="switch">` dentro de `sf-switch-toggler` — fuente de `name`, `value`, `checked`, `disabled`, foco y envío del formulario. CSS lo vuelve transparente y lo estira hasta llenar toda la trayectoria.
- `sf-switch-inner` es el control de arrastre. Es decorativo y recibe `aria-hidden="true"`.
- Texto — en `sf-switch-container-wrap`: etiqueta `sf-switch-text` dentro de `sf-switch-container` e `sf-switch-top`, explicación — `sf-switch-description`.
- Un interruptor basado en clases ocupa una línea de texto. El contenedor determina la separación entre filas de la lista de ajustes. Para usar la altura estándar (40 en el tamaño `1`, 60 con texto de ayuda y 32 en una región compacta), coloca los [interruptores Smart](/es/smart/forms/switch/) `sf-switch` en una columna sin espacio entre ellos.

:::example {id="components/switch/settings-list" label="Lista de ajustes"}
:::

## Variantes

### Tamaño

`sf-switch--size-1/2`, `sf-switch--size-1`, `sf-switch--size-2` · [Referencia](#clases)

Tres niveles — `sf-switch--size-1/2`, `sf-switch--size-1` y `sf-switch--size-2`, como en los campos de formulario, el marcador y el botón de radio. La altura de la ruta coincide con la altura de la línea de etiqueta del tamaño correspondiente. Utilice el nivel de los campos y los botones de la misma forma.

:::example {id="components/switch/sizes" label="Tamaños del interruptor"}
:::

### Longitud de la pista

`sf-switch--short` · [Referencia](#clases)

Un camino normal es dos veces más largo que su altura. `sf-switch--short` lo acorta hasta 1,5 veces la altura — para listas densas de configuraciones.

:::example {id="components/switch/track" label="Pista normal y corta"}
:::

### Icono del control de arrastre

`sf-switch-icon--off`, `sf-switch-icon--on` · [Referencia](#clases)

El icono se coloca en `sf-switch-inner`, no se necesita un modificador. Un `sf-icon` es visible en ambas posiciones. Dos iconos con clases `sf-switch-icon--off` y `sf-switch-icon--on` intercambian sus posiciones cuando se activa el interruptor. Ícono decorativo: el nombre de la configuración se llama etiqueta.

:::example {id="components/switch/icons" label="Icono del control de arrastre"}
:::

### Composición

La etiqueta es obligatoria porque proporciona el nombre accesible del interruptor. `sf-switch-description` añade una explicación. Para ofrecer ayuda, coloca un botón [«?»](/es/smart/feedback/help-mark/) `sf-help-mark` dentro de `sf-switch-top` junto a la etiqueta. El botón abre la ayuda sin modificar el ajuste. El script asocia la etiqueta y la explicación con el input. Los atributos `data-sf-switch-on-text` y `data-sf-switch-off-text` del contenedor definen el texto explicativo para cada uno de los dos estados. Debes indicar ambos. El script muestra el texto correspondiente cada vez que cambia el estado.

:::example {id="components/switch/composition" label="Composición"}
:::

### Posición

La posición del interruptor define el orden de las partes dentro de `<label>`. Al principio de la línea se adapta a formas normales; al final, a filas de configuración. Para la posición al final, coloque `sf-switch-container-wrap` primero y agregue al envoltorio `content-main-between`.

:::example {id="components/switch/position" label="Posición"}
:::

## Estados

Los estados se definen mediante el input nativo. El script del componente sincroniza las clases `active` y `disabled` en la capa: según `active`, el deslizador se desplaza y cambian los iconos. El estado de pasada por encima y el clic en el componente se muestran directamente.

### Activado

El nativo `checked` rellena la trayectoria con el color principal y desplaza el deslizador al final lógico.

:::example {id="components/switch/state-checked" label="Desactivado y activado"}
:::

### Desactivado

El elemento nativo `disabled` atenúa la pista, el deslizador y el texto en cualquier posición; el interruptor no recibe enfoque ni se envía fuera del formulario.

:::example {id="components/switch/state-disabled" label="Interruptores deshabilitados"}
:::

### Foco

Al pasar por teclas Tab, el camino obtiene un anillo de foco según `:focus-visible`. En el ejemplo, el enfoque se muestra mediante la clase `focus-visible` en input, que el componente CSS lee igual que `:focus-visible`.

:::example {id="components/switch/state-focus" label="Interruptor con foco"}
:::

## Accesibilidad

- `role="switch"` en el input indica que es un interruptor: el lector de pantalla nombra el estado como «encendido» o «apagado».
- La etiqueta indica la configuración, no la acción: «Notificaciones», no «Habilitar notificaciones». Se encuentra dentro del mismo `<label>` que el input.
- El interruptor cambia la configuración inmediatamente. Si el cambio debe confirmarse o enviarse mediante el formulario, usa el indicador.
- Se cambia con la tecla Espacio; el foco visible dibuja el componente. En modo de colores forzados, la trayectoria y el deslizador se dibujan con colores del sistema.
- El desplazamiento y los iconos están ocultos para las tecnologías de asistencia: el estado transmite input.
- En `prefers-reduced-motion`, el botón se desplaza sin animación. Al escribir de derecha a izquierda, se mueve en dirección contraria.

## JavaScript

`SF.Switch.setState(input, state)` cambia el estado del interruptor nativo y vuelve a dibujar la capa:

```js
const input = document.querySelector('input[name="notifications"]');
SF.Switch.setState(input, {checked: true, disabled: false});
```

La función acepta solo `<input type="checkbox">` y los campos `checked`, `disabled`; para otro elemento devuelve `false`. No crea el evento `change`. El script detecta el reset de la forma.

El componente registra la clase `Switch`, que compila el interruptor a partir de los parámetros. `SF.Loader` se muestra al evento `sf-loader-init` en `window`; `SF.Loader.ready('Switch', callback)` transmite la clase cuando se registra.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Switch', (Switch) => {
  const control = new Switch({
    param: {name: 'autosave', title: 'Guardado automático', on: 'Activado', off: 'Desactivado', size: '1'},
  });
  document.querySelector('#settings').append(control.render());
}));
```

Parámetros: `title` (o `label`), `description`, `help` (nombre del icono de la sugerencia), `size` (`1/2`, `1`, `2`), `name`, `value`, `checked`, `disabled`, `on` y `off` (textos explicativos para dos estados, se definen juntos). `attrs` se transfieren al input, la clase de `attrs.class` se aplica a la capa.

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-switch` |
| Partes | `sf-switch-container`, `sf-switch-container-wrap`, `sf-switch-description`, `sf-switch-icon--off`, `sf-switch-icon--on`, `sf-switch-inner`, `sf-switch-text`, `sf-switch-toggler`, `sf-switch-top` |
| Modificadores | `sf-switch--short` |
| Tamaños | `sf-switch--size-1`, `sf-switch--size-1/2`, `sf-switch--size-2` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-switch`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-switch-background-color` | Relleno de la vía en posición apagada; en posición encendida, pulsada y no accesible — propio. | `var(--sf-surface-place)` |
| `--sf-switch-border-color` | Contorno de la pista en estado inactivo; al pasar el cursor y en estado no accesible — propio. | `var(--sf-outline)` |
| `--sf-switch-border-width` | Grosor de la línea del deslizador; la posición del deslizador se mide desde el borde externo, por lo que permanece en el mismo lugar. | `var(--sf-px)` |
| `--sf-switch-radius` | Radio de las esquinas de la pista. | `var(--sf-radius-circle)` |
| `--sf-switch-color` | Color de la etiqueta. El estado deshabilitado tiene su propio color. | `var(--sf-on-surface)` |
| `--sf-switch-gap` | Espacio entre la trayectoria y la etiqueta: espacio en la línea, --sf-space-1/2 en cualquier tamaño (12; en versión compacta y en teléfono 8). | `var(--sf-space-1/2)` |

```css
.sf-switch {
  --sf-switch-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-switch`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-switch--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-switch--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-switch--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch--size-1/2`: `var(--sf-switch-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-switch--ratio` | `2` | `--sf-switch-toggler--width`, `--sf-switch-inner--travel` |
| `--sf-switch--seat` | `var(--sf-a2)` | `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `--sf-switch-inner--height`, `--sf-switch-inner--width` |
| `--sf-switch--track-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch.sf-switch--size-1/2`: `var(--sf-text-height-1/2)` | `--sf-switch-toggler--height`, `--sf-switch-toggler--width`, `--sf-switch-inner--height`, `--sf-switch-inner--width`, `--sf-switch-inner--travel` |
| `--sf-switch-container--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-container`: `transparent` | `background-color` |
| `--sf-switch-container--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-container`: `var(--sf-switch-color, var(--sf-on-surface))` | `color` |
| `--sf-switch-container--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch.sf-switch--size-1/2 .sf-switch-container`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-switch-container--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-container--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-container`: `var(--sf-a0)` | `gap` |
| `--sf-switch-container--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch.sf-switch--size-1/2 .sf-switch-container`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-switch-container-wrap--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-container-wrap`: `transparent` | `background-color` |
| `--sf-switch-container-wrap--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-container-wrap`: `var(--sf-space-0)` | `gap` |
| `--sf-switch-description--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-description`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-switch-description--font-family` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-description`: `var(--sf-text--family)` | `font-family` |
| `--sf-switch-description--font-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch.sf-switch--size-1/2 .sf-switch-description`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-switch-description--font-weight` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-description`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-switch-description--line-height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch.sf-switch--size-1/2 .sf-switch-description`: `var(--sf-text-height-1/3)` | `line-height` |
| `--sf-switch-inner--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-inner`: `var(--sf-on-surface-variant)` | `background-color` |
| `--sf-switch-inner--border-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-inner`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-switch-inner--direction` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `[dir=rtl] .sf-switch .sf-switch-inner`: `-1` | `transform` |
| `--sf-switch-inner--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-inner`: `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-switch-inner--travel` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-inner`: `0px` | `transform` |
| `--sf-switch-inner--width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-inner`: `calc(var(--sf-switch--track-height) - 2 * var(--sf-switch--seat))` | `width` |
| `--sf-switch-toggler--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-toggler`: `var(--sf-switch-background-color, var(--sf-surface-place))` | `--sf-icon--color`, `background-color` |
| `--sf-switch-toggler--border` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-toggler`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top`, `border-color` |
| `--sf-switch-toggler--border-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-toggler`: `var(--sf-switch-border-color, var(--sf-outline))` | `border-color` |
| `--sf-switch-toggler--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-end-radius` |
| `--sf-switch-toggler--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-end-start-radius` |
| `--sf-switch-toggler--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-end-radius` |
| `--sf-switch-toggler--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-toggler`: `var(--sf-switch-radius, var(--sf-radius-circle))` | `border-start-start-radius` |
| `--sf-switch-toggler--border-style` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-toggler`: `solid` | `border-style` |
| `--sf-switch-toggler--border-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-toggler`: `var(--sf-switch-border-width, var(--sf-px))` | `border-width`, `--sf-switch-toggler--padding-bottom`, `--sf-switch-toggler--padding-inline-end`, `--sf-switch-toggler--padding-inline-start`, `--sf-switch-toggler--padding-top` |
| `--sf-switch-toggler--box-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch:has(input:not(:disabled):not(.disabled).focus-visible) .sf-switch-toggler`: `none` | `box-shadow` |
| `--sf-switch-toggler--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-toggler`: `var(--sf-switch--track-height)` | `height` |
| `--sf-switch-toggler--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-bottom` |
| `--sf-switch-toggler--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-end` |
| `--sf-switch-toggler--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-inline-start` |
| `--sf-switch-toggler--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--seat) - var(--sf-switch-toggler--border-width))` | `padding-top` |
| `--sf-switch-toggler--width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-toggler`: `calc(var(--sf-switch--track-height) * var(--sf-switch--ratio))` | `width` |
| `--sf-switch-top--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch .sf-switch-top`: `transparent` | `background-color` |
| `--sf-switch-top--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-switch.sf-switch--size-1/2 .sf-switch-top`: `var(--sf-space-1/4)` | `gap` |

## Véase también

- [Casilla de verificación](/es/components/forms/checkbox/)
- [Interruptor (componente Smart)](/es/smart/forms/switch/)
