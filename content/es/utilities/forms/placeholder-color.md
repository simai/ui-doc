---
title: "Color del texto de marcador de posición"
description: "Aplica un color del tema al texto de sugerencia de los campos vacíos, también al pasar el puntero o recibir el foco."
---

# Color del texto de marcador de posición

Las clases `placeholder-*` definen el color del texto de la sugerencia (`::placeholder`), que muestra el campo mientras esté vacío. Utilízalas cuando la sugerencia debe leerse sobre un fondo no habitual del campo o cuando deba diferenciarse por estado.

## Ejemplo

### Funciones

Por cada campo hay una clase de sugerencia. En el relleno `bg-primary` la sugerencia asume un papel par `placeholder-on-primary`.

:::example {id="utilities/forms/placeholder-color" label="Color del marcador de posición según el rol"}
:::

### Puntero y foco

El prefijo aplica el color solo en estado. Pase el puntero sobre el primer campo y haga clic en el segundo: la sugerencia desaparecerá.

:::example {id="utilities/forms/placeholder-color-states" label="hover:placeholder-* y focus:placeholder-*"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `placeholder-{valor}` | `.placeholder-{valor}::-webkit-input-placeholder { color: var(--sf-{valor}) }; .placeholder-{valor}::-moz-placeholder { color: var(--sf-{valor}) }; .placeholder-{valor}:-ms-input-placeholder { color: var(--sf-{valor}) }; .placeholder-{valor}::-ms-input-placeholder { color: var(--sf-{valor}) }; .placeholder-{valor}::placeholder { color: var(--sf-{valor}) }` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{valor}` | `.placeholder-on-{valor}::-webkit-input-placeholder { color: var(--sf-on-{valor}) }; .placeholder-on-{valor}::-moz-placeholder { color: var(--sf-on-{valor}) }; .placeholder-on-{valor}:-ms-input-placeholder { color: var(--sf-on-{valor}) }; .placeholder-on-{valor}::-ms-input-placeholder { color: var(--sf-on-{valor}) }; .placeholder-on-{valor}::placeholder { color: var(--sf-on-{valor}) }` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-surface-{valor}` | `.placeholder-on-surface-{valor}::-webkit-input-placeholder { color: var(--sf-on-surface-{valor}) }; .placeholder-on-surface-{valor}::-moz-placeholder { color: var(--sf-on-surface-{valor}) }; .placeholder-on-surface-{valor}:-ms-input-placeholder { color: var(--sf-on-surface-{valor}) }; .placeholder-on-surface-{valor}::-ms-input-placeholder { color: var(--sf-on-surface-{valor}) }; .placeholder-on-surface-{valor}::placeholder { color: var(--sf-on-surface-{valor}) }` | `fixed`, `variant`, `inverse`, `disabled` |
| `placeholder-on-surface-inverse-fixed` | `.placeholder-on-surface-inverse-fixed::-webkit-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-moz-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed:-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::placeholder { color: var(--sf-on-surface-inverse-fixed) }` | — |
| `placeholder-on-{valor}-container` | `.placeholder-on-{valor}-container::-webkit-input-placeholder { color: var(--sf-on-{valor}-container) }; .placeholder-on-{valor}-container::-moz-placeholder { color: var(--sf-on-{valor}-container) }; .placeholder-on-{valor}-container:-ms-input-placeholder { color: var(--sf-on-{valor}-container) }; .placeholder-on-{valor}-container::-ms-input-placeholder { color: var(--sf-on-{valor}-container) }; .placeholder-on-{valor}-container::placeholder { color: var(--sf-on-{valor}-container) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{valor}-container-graphic` | `.placeholder-on-{valor}-container-graphic::-webkit-input-placeholder { color: var(--sf-on-{valor}-container-graphic) }; .placeholder-on-{valor}-container-graphic::-moz-placeholder { color: var(--sf-on-{valor}-container-graphic) }; .placeholder-on-{valor}-container-graphic:-ms-input-placeholder { color: var(--sf-on-{valor}-container-graphic) }; .placeholder-on-{valor}-container-graphic::-ms-input-placeholder { color: var(--sf-on-{valor}-container-graphic) }; .placeholder-on-{valor}-container-graphic::placeholder { color: var(--sf-on-{valor}-container-graphic) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estados: `focus:` y `hover:`. Ejemplo: `focus:placeholder-transparent`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-on-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-on-primary` | `light-dark(var(--sf-white), var(--sf-primary-20))` |
| `--sf-on-primary-container` | `light-dark(var(--sf-primary-10), var(--sf-primary-90))` |
| `--sf-on-primary-container-graphic` | `light-dark(var(--sf-primary-50), var(--sf-primary-70))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-on-secondary` | `light-dark(var(--sf-white), var(--sf-secondary-20))` |
| `--sf-on-secondary-container` | `light-dark(var(--sf-secondary-10), var(--sf-secondary-90))` |
| `--sf-on-secondary-container-graphic` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-70))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-on-tertiary` | `light-dark(var(--sf-white), var(--sf-tertiary-20))` |
| `--sf-on-tertiary-container` | `light-dark(var(--sf-tertiary-10), var(--sf-tertiary-90))` |
| `--sf-on-tertiary-container-graphic` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-70))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-on-error` | `light-dark(var(--sf-white), var(--sf-error-20))` |
| `--sf-on-error-container` | `light-dark(var(--sf-error-10), var(--sf-error-90))` |
| `--sf-on-error-container-graphic` | `light-dark(var(--sf-error-50), var(--sf-error-70))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-on-warning` | `light-dark(var(--sf-white), var(--sf-warning-20))` |
| `--sf-on-warning-container` | `light-dark(var(--sf-warning-10), var(--sf-warning-90))` |
| `--sf-on-warning-container-graphic` | `light-dark(var(--sf-warning-50), var(--sf-warning-70))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-on-success` | `light-dark(var(--sf-white), var(--sf-success-20))` |
| `--sf-on-success-container` | `light-dark(var(--sf-success-10), var(--sf-success-90))` |
| `--sf-on-success-container-graphic` | `light-dark(var(--sf-success-50), var(--sf-success-70))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-info` | `light-dark(var(--sf-white), var(--sf-info-20))` |
| `--sf-on-info-container` | `light-dark(var(--sf-info-10), var(--sf-info-90))` |
| `--sf-on-info-container-graphic` | `light-dark(var(--sf-info-50), var(--sf-info-70))` |

## Uso

Sugerencia — texto secundario, por lo tanto, su color en una superficie normal es `placeholder-on-surface-variant`. Asigne los roles `placeholder-on-*` a los campos en un relleno o contenedor de la misma clase: `placeholder-on-primary` en `bg-primary`, `placeholder-on-error-container` en `bg-error-container`.

```html
<input class="bg-surface-area color-on-surface placeholder-on-surface-variant focus:placeholder-transparent"
       placeholder="Nombre y apellidos">
```

`focus:placeholder-transparent` oculta la sugerencia en cuanto el campo recibe el foco. La transparencia de la sugerencia, independientemente del color, se define mediante clases [`placeholder-opacity-*`](/es/utilities/forms/placeholder-opacity/).

## Limitaciones

- El texto de ejemplo desaparece al escribir y algunos lectores de pantalla no lo anuncian. Identifica el campo con una etiqueta mediante `label` o `aria-label`.
- Una sugerencia clara en un fondo claro puede no alcanzar un contraste de 4,5:1; verifícala en ambas temáticas.
- No existe un prefijo de ancho de pantalla para este grupo.

## Véase también

- [Opacidad del texto de marcador de posición](/es/utilities/forms/placeholder-opacity/)
- [Color del texto](/es/utilities/text-formatting/text-color/)
- [Campos de texto](/es/components/forms/inputs/)
