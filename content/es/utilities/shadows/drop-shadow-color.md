---
title: "Color de la sombra proyectada"
description: "SIMAI Framework retirará las sombras proyectadas de color el 2027-01-01. Consulta qué usar en su lugar cuando la sombra deba indicar elevación."
---

# Color de la sombra proyectada

Las clases `drop-shadow-{color}` se retirarán de SIMAI Framework después del **2027-01-01**, sin sustitución. El sistema representa la elevación con sombras neutras. Hasta esa fecha, las clases seguirán coloreando las [sombras proyectadas](/es/utilities/shadows/drop-shadow/). Evita aplicarlas en elementos nuevos: para los iconos y los logotipos basta con la sombra neutra de su nivel de elevación.

## Ejemplo

### Color aplicado sobre la sombra de la superficie

Por cada ejemplo — clase de color; la sombra define `drop-shadow-overlay`.

:::example {id="utilities/shadows/drop-shadow-color" label="Colores de la sombra proyectada"}
:::

### Al pasar el puntero

Con prefijo `hover:` el color cambia al pasar el puntero. Pase el puntero por encima de la estrella.

:::example {id="utilities/shadows/drop-shadow-color-hover" label="hover:drop-shadow-primary"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `drop-shadow-transparent` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-transparent) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-transparent) var(--sf-shadow--alfa-shade))` | — |
| `drop-shadow-{valor}` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{valor}) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{valor}) var(--sf-shadow--alfa-shade))` | `current`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `drop-shadow-surface-{valor}` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-surface-{valor}) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-surface-{valor}) var(--sf-shadow--alfa-shade))` | `page`, `area`, `2`, `3`, `4`, `inverse` |
| `drop-shadow-{valor}-container` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{valor}-container) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{valor}-container) var(--sf-shadow--alfa-shade))` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `drop-shadow-surface-inverse-fixed` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-surface-inverse-fixed) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-surface-inverse-fixed) var(--sf-shadow--alfa-shade))` | — |
| `drop-shadow-on-surface-variant` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface-variant) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface-variant) var(--sf-shadow--alfa-shade))` | — |
| `drop-shadow-{valor}-state-select` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{valor}-state-select) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{valor}-state-select) var(--sf-shadow--alfa-shade))` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `drop-shadow-{valor}-container-strong` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{valor}-container-strong) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-{valor}-container-strong) var(--sf-shadow--alfa-shade))` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `drop-shadow-on-surface` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-shade))` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estado: `hover:`. Ejemplo: `hover:drop-shadow-transparent`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-shadow--alfa-fill` | `24%` |
| `--sf-shadow--alfa-shade` | `8%` |
| `--sf-current` | `currentColor` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-surface-3` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-20))` |
| `--sf-surface-4` | `light-dark(var(--sf-neutral-85), var(--sf-neutral-25))` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-surface-inverse-fixed` | `var(--sf-neutral-20)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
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
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |

## Uso

Sustituye la sombra proyectada de color por la sombra neutra del nivel correspondiente (`drop-shadow-raised` o `drop-shadow-overlay`). Usa el propio icono o la imagen para mostrar el color. Consulta las equivalencias para los nuevos nombres en la tabla de [Cómo actualizar el proyecto](/es/guide/connection/updating/#nuevos-nombres-de-sombras).

## Limitaciones

- La clase modifica solo los colores `--sf-shadow-key-color` y `--sf-shadow-ambient-color` en su elemento; sin la clase de sombra, no dibuja nada.
- No existe prefijo de anchura de pantalla para la familia; de los estados solo hay `hover:`.

## Véase también

- [Sombra proyectada](/es/utilities/shadows/drop-shadow/)
- [Superficie y sombra](/es/guide/colour/elevation/)
