---
title: "Anillo de selección"
description: "Dibuja un anillo alrededor del elemento con sombra, sin modificar su tamaño, y establece el grosor y el color del anillo."
---

# Anillo de selección

Las clases `ring-{n}` dibujan un anillo continuo alrededor del elemento con `box-shadow`, y las clases `ring-{color}` le dan color. El anillo no ocupa espacio ni desplaza los elementos cercanos. Úsalo para destacar una selección, como un plan de precios, una tarjeta o una muestra de color.

El foco con teclado no se dibuja con estos clases: el marco lo dibuja él mismo, de forma uniforme en todos los elementos (véase [Foco](/es/guide/size-and-type/focus/)).

## Ejemplo

### Grosor

Para cada ejemplo — una clase de grosor; el color define `ring-primary`.

:::example {id="utilities/outline/ring" label="ring-0 … ring-4"}
:::

### Color

Por cada ejemplo — la clase de color; el grosor lo define `ring-2`.

:::example {id="utilities/outline/ring-color" label="Colores del anillo"}
:::

### Estados

Un anillo sin prefijo marca el elemento seleccionado. Con el prefijo `hover:`, el anillo aparece solo al pasar el puntero. Pruébalo en la segunda tarjeta.

:::example {id="utilities/outline/ring-states" label="Selección y hover:"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `ring-{valor}` | `--sf-ring-color: var(--sf-{valor})` | `transparent`, `current`, `outline` |
| `ring-outline-variant` | `--sf-ring-color: var(--sf-outline-variant)` | — |
| `ring-surface-{valor}` | `--sf-ring-color: var(--sf-surface-{valor})` | `page`, `area`, `veil`, `inverse` |
| `ring-{valor}-container` | `--sf-ring-color: var(--sf-{valor}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-{valor}-container-strong` | `--sf-ring-color: var(--sf-{valor}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-on-surface` | `--sf-ring-color: var(--sf-on-surface)` | — |
| `ring-on-surface-variant` | `--sf-ring-color: var(--sf-on-surface-variant)` | — |
| `ring-{valor}` | `--sf-ring-color: var(--sf-{valor}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{valor}` | `--sf-ring-offset-color: var(--sf-{valor})` | `transparent`, `current`, `outline` |
| `ring-offset-outline-variant` | `--sf-ring-offset-color: var(--sf-outline-variant)` | — |
| `ring-offset-surface-{valor}` | `--sf-ring-offset-color: var(--sf-surface-{valor})` | `page`, `area`, `veil`, `inverse` |
| `ring-offset-{valor}-container` | `--sf-ring-offset-color: var(--sf-{valor}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{valor}-container-strong` | `--sf-ring-offset-color: var(--sf-{valor}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-on-surface` | `--sf-ring-offset-color: var(--sf-on-surface)` | — |
| `ring-offset-on-surface-variant` | `--sf-ring-offset-color: var(--sf-on-surface-variant)` | — |
| `ring-offset-{valor}` | `--sf-ring-offset-color: var(--sf-{valor}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-1` | `--sf-ring-offset-width: var(--sf-line--border)` | — |
| `ring-offset-2` | `--sf-ring-offset-width: var(--sf-line--indicator)` | — |
| `ring-offset-3` | `--sf-ring-offset-width: var(--sf-a3)` | — |
| `ring-offset-4` | `--sf-ring-offset-width: var(--sf-a4)` | — |
| `ring-offset-0` | `--sf-ring-offset-width: var(--sf-0)` | — |
| `ring-1` | `--sf-ring-width: var(--sf-line--border); --sf-ring-shadow: 
var(--sf-ring-inset, ) 0 0 0 calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px)) color-mix( in srgb, transparent, var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus))) calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%) ), 0 0 0 var(--sf-ring-offset-width, 0px) var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |
| `ring-2` | `--sf-ring-width: var(--sf-line--indicator); --sf-ring-shadow: 
var(--sf-ring-inset, ) 0 0 0 calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px)) color-mix( in srgb, transparent, var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus))) calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%) ), 0 0 0 var(--sf-ring-offset-width, 0px) var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |
| `ring-0` | `--sf-ring-width: var(--sf-0); --sf-ring-shadow: 
var(--sf-ring-inset, ) 0 0 0 calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px)) color-mix( in srgb, transparent, var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus))) calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%) ), 0 0 0 var(--sf-ring-offset-width, 0px) var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estados: `focus-visible:`, `focus:` y `hover:`. Ejemplo: `focus-visible:ring-transparent`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-surface-veil` | `light-dark(var(--sf-black--alfa-8), var(--sf-white--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |
| `--sf-ring-inset` | lo define el tema |
| `--sf-focus--color` | `var(--sf-focus)` |
| `--sf-focus` | `light-dark(var(--sf-primary-50), var(--sf-primary-90))` |
| `--sf-ring--alpha` | lo define el tema |
| `--sf-ring--alfa` | lo define el tema |
| `--sf-place-shadow` | lo define el tema |

## Uso

### Cómo definir el anillo

| Tarea | Clases |
| :--- | :--- |
| Grosor | `ring-1` … `ring-4` — de 1 a 4px; `ring-0` elimina el anillo |
| Color | `ring-primary`, `ring-error`, `ring-outline` y otros roles |
| Anillo dentro del elemento | [`ring-inset`](/es/utilities/outline/ring-inset/) |
| Opacidad | [`ring-opacity-*`](/es/utilities/outline/ring-opacity/) |

Establezca la grosor y el color juntos: sin la clase de color, el anillo no se dibuja.

```html
<div class="ring-2 ring-primary radius-surface">Plan seleccionado</div>
```

### Cuándo aparece el anillo

| Prefijo | Cuándo se aplica |
| :--- | :--- |
| `hover:` | al pasar el puntero |
| `focus-visible:`, `focus:` | al obtener el foco; el marco de trabajo dibuja solo él, no coloque un anillo sobre él |

### Anillo y sombra

El anillo usa `box-shadow`. Si aplicas a un mismo elemento una clase de anillo y una de [sombra del elemento](/es/utilities/shadows/element-shadow/), prevalece la que se define más tarde en el CSS. Para que una tarjeta con sombra tenga también un anillo de selección, añade un contenedor o usa un contorno con [`outline-*`](/es/utilities/outline/outline-color/).

## Limitaciones

- Sin la clase de color, el anillo no se dibuja: la variable del color del anillo en el núcleo está definida como vacía, y el color de reserva del texto no se asigna.
- En esta versión, las clases `ring-offset-{n}` aumentan el grosor del anillo en el valor de separación indicado. El color `ring-offset-{color}` queda oculto bajo el anillo y no aparece ningún espacio. `ring-offset-0` elimina todo el anillo. Para obtener un espacio visible, usa un contorno con [`outline-offset-*`](/es/utilities/outline/outline-offset/).
- No existe un prefijo de ancho de pantalla para este grupo.

## Véase también

- [Anillo interior](/es/utilities/outline/ring-inset/)
- [Opacidad del anillo](/es/utilities/outline/ring-opacity/)
- [Color del contorno](/es/utilities/outline/outline-color/)
- [Foco](/es/guide/size-and-type/focus/)
