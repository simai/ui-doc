---
title: "Color de relleno"
description: "Establece el relleno de la forma SVG con el color del tema."
---

# Color de relleno

Las clases `fill-*` definen `fill` — el relleno de figuras SVG según el rol del tema. El color del rol cambia junto con la temática, por lo que el icono se lee de forma idéntica en los temas claro y oscuro.

## Ejemplo

### Acento y estado

:::example {id="utilities/svg/svg-fill-color" label="Roles de acento y de estado"}
:::

### Contenedores

Los tonos suaves sirven para figuras grandes y para el fondo de ilustraciones.

:::example {id="utilities/svg/svg-fill-color-container" label="fill-*-container"}
:::

### Superficie y texto

Colores de los fondos y del texto. El borde muestra las fronteras de las figuras claras.

:::example {id="utilities/svg/svg-fill-color-surface" label="Funciones de los colores de superficie y texto"}
:::

### Semitransparentes

Roles parcialmente transparentes de selección (`-select`) y capa (`-overlay`) sobre el fondo.

:::example {id="utilities/svg/svg-fill-color-transparent" label="fill-*-state-select, fill-*-container-strong"}
:::

### Valores auxiliares

`fill-current` toma el color del texto, `fill-transparent` elimina el relleno.

:::example {id="utilities/svg/svg-fill-color-keywords" label="fill-current y fill-transparent"}
:::

### Al pasar el cursor

Pase el puntero sobre las figuras. La clase `hover:fill-{función}` proporciona el color al pasar el puntero — es más oscuro o más claro que el color principal.

:::example {id="utilities/svg/svg-fill-color-hover" label="hover:fill-*"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `fill-{valor}` | `fill: var(--sf-{valor})` | `transparent`, `current`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-surface-{valor}` | `fill: var(--sf-surface-{valor})` | `page`, `area`, `2`, `3`, `4`, `inverse`, `disabled` |
| `fill-surface-inverse-fixed` | `fill: var(--sf-surface-inverse-fixed)` | — |
| `fill-{valor}-container` | `fill: var(--sf-{valor}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-on-surface` | `fill: var(--sf-on-surface)` | — |
| `fill-on-surface-variant` | `fill: var(--sf-on-surface-variant)` | — |
| `fill-{valor}-state-select` | `fill: var(--sf-{valor}-state-select)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-{valor}-container-strong` | `fill: var(--sf-{valor}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-hue-container-graphic` | `fill: var(--sf-on-hue-container-graphic)` | — |
| `hover:fill-{valor}-container` (`.hover:fill-{valor}-container:hover`) | `fill: var(--sf-{valor}-container-hover)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `hover:fill-on-surface` (`.hover:fill-on-surface:hover`) | `fill: var(--sf-on-surface-hover)` | — |
| `hover:fill-{valor}-state` (`.hover:fill-{valor}-state:hover`) | `fill: var(--sf-{valor}-state-hover)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `hover:fill-{valor}` (`.hover:fill-{valor}:hover`) | `fill: var(--sf-{valor}-hover)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estado: `hover:`. Ejemplo: `hover:fill-surface-container`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-surface-3` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-20))` |
| `--sf-surface-4` | `light-dark(var(--sf-neutral-85), var(--sf-neutral-25))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-surface-inverse-fixed` | `var(--sf-neutral-20)` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-surface-state-select` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-state-select` | `light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-90--alfa-8))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-state-select` | `light-dark(var(--sf-secondary-50--alfa-8), var(--sf-secondary-90--alfa-8))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-state-select` | `light-dark(var(--sf-tertiary-50--alfa-8), var(--sf-tertiary-90--alfa-8))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-state-select` | `light-dark(var(--sf-error-50--alfa-8), var(--sf-error-90--alfa-8))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-state-select` | `light-dark(var(--sf-warning-50--alfa-8), var(--sf-warning-90--alfa-8))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-state-select` | `light-dark(var(--sf-success-50--alfa-8), var(--sf-success-90--alfa-8))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-state-select` | `light-dark(var(--sf-info-50--alfa-8), var(--sf-info-90--alfa-8))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-on-hue-container-graphic` | lo define el tema |
| `--sf-surface-container-hover` | `light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16))` |
| `--sf-on-surface-hover` | `light-dark(var(--sf-neutral-15), var(--sf-neutral-85))` |
| `--sf-surface-state-hover` | `light-dark(var(--sf-neutral-50--alfa-4), var(--sf-neutral-90--alfa-4))` |
| `--sf-primary-hover` | `light-dark(var(--sf-primary-35), var(--sf-primary-85))` |
| `--sf-primary-container-hover` | `light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-28))` |
| `--sf-primary-state-hover` | `light-dark(var(--sf-primary-50--alfa-4), var(--sf-primary-90--alfa-4))` |
| `--sf-secondary-hover` | `light-dark(var(--sf-secondary-35), var(--sf-secondary-85))` |
| `--sf-secondary-container-hover` | `light-dark(var(--sf-secondary-50--alfa-16), var(--sf-secondary-50--alfa-28))` |
| `--sf-secondary-state-hover` | `light-dark(var(--sf-secondary-50--alfa-4), var(--sf-secondary-90--alfa-4))` |
| `--sf-tertiary-hover` | `light-dark(var(--sf-tertiary-35), var(--sf-tertiary-85))` |
| `--sf-tertiary-container-hover` | `light-dark(var(--sf-tertiary-50--alfa-16), var(--sf-tertiary-50--alfa-28))` |
| `--sf-tertiary-state-hover` | `light-dark(var(--sf-tertiary-50--alfa-4), var(--sf-tertiary-90--alfa-4))` |
| `--sf-error-hover` | `light-dark(var(--sf-error-35), var(--sf-error-85))` |
| `--sf-error-container-hover` | `light-dark(var(--sf-error-50--alfa-16), var(--sf-error-50--alfa-28))` |
| `--sf-error-state-hover` | `light-dark(var(--sf-error-50--alfa-4), var(--sf-error-90--alfa-4))` |
| `--sf-warning-hover` | `light-dark(var(--sf-warning-35), var(--sf-warning-85))` |
| `--sf-warning-container-hover` | `light-dark(var(--sf-warning-50--alfa-16), var(--sf-warning-50--alfa-28))` |
| `--sf-warning-state-hover` | `light-dark(var(--sf-warning-50--alfa-4), var(--sf-warning-90--alfa-4))` |
| `--sf-success-hover` | `light-dark(var(--sf-success-35), var(--sf-success-85))` |
| `--sf-success-container-hover` | `light-dark(var(--sf-success-50--alfa-16), var(--sf-success-50--alfa-28))` |
| `--sf-success-state-hover` | `light-dark(var(--sf-success-50--alfa-4), var(--sf-success-90--alfa-4))` |
| `--sf-info-hover` | `light-dark(var(--sf-info-35), var(--sf-info-85))` |
| `--sf-info-container-hover` | `light-dark(var(--sf-info-50--alfa-16), var(--sf-info-50--alfa-28))` |
| `--sf-info-state-hover` | `light-dark(var(--sf-info-50--alfa-4), var(--sf-info-90--alfa-4))` |

## Uso

### Cómo elegir el color según su función

| Tarea | Clases |
| :--- | :--- |
| icono del mismo color que el texto adyacente | `fill-current` |
| icono de acento o de estado | `fill-primary`, `fill-secondary`, `fill-tertiary`, `fill-error`, `fill-warning`, `fill-success` |
| figura grande o fondo de una ilustración | `fill-*-container` |
| gráficos neutros | `fill-on-surface`, `fill-on-surface-variant`, `fill-surface-*` |
| resaltado sobre otro gráfico | `fill-*-state-select`, `fill-*-container-strong` |

### Icono del color del texto

`fill-current` toma el color del texto del elemento: el icono cambia de color junto con el texto, incluyendo al pasar el cursor sobre un enlace.

```html
<a class="flex items-center gap-1 color-primary" href="#">
  <svg class="svg-1 fill-current" viewBox="0 0 24 24" aria-hidden="true">…</svg>
  Descargar
</a>
```

### Al pasar el cursor

Las clases `hover:fill-*` están disponibles para `surface-container`, `on-surface`, `primary`, `secondary`, `tertiary`, `error`, `warning` y `success`, sus contenedores (`hover:fill-primary-container`…) y los colores semitransparentes (`hover:fill-primary-state`…). Toman el color de cada función en el estado bajo el puntero (`--sf-primary-hover`…). Por ejemplo, `fill-primary hover:fill-primary` cambia de tono al pasar el puntero. Consulta la tabla de clases para ver la lista completa.

## Limitaciones

- La línea de condiciones bajo la tabla de clases no menciona `hover:`: las reglas de enfoque de este grupo se encuentran en su archivo CSS principal. Las clases `hover:fill-*` de la tabla funcionan.
- `hover:fill-surface-state` y otros `hover:fill-*-state` no tienen pareja sin prefijo: la clase común de rol semitransparente se llama `fill-*-state-select` o `fill-*-container-strong`.
- La clase de relleno no tiene efecto en la figura cuyo color está definido por el atributo `style`; el atributo `fill` de clase lo sobrescribe.

## Véase también

- [Color del trazo](/es/utilities/svg/svg-stroke-color/)
- [Relleno SVG con colores de marca](/es/utilities/svg/svg-fill-brand/)
- [Color del texto](/es/utilities/text-formatting/text-color/)
