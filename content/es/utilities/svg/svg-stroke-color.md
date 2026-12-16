---
title: "Color del trazo"
description: "Define el color del trazo de las figuras SVG según los colores de borde del tema."
---

# Color del trazo

Las clases `stroke-*` definen `stroke`, el color del trazo de las figuras SVG, a partir de los colores de borde del tema. Úsalas en iconos lineales, diagramas y gráficos.

## Ejemplo

### Funciones

:::example {id="utilities/svg/svg-stroke-color" label="Colores del trazo"}
:::

### Al pasar el cursor

Pasa el puntero sobre el círculo para que el trazo adopte el color `primary`.

:::example {id="utilities/svg/svg-stroke-color-hover" label="hover:stroke-primary"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `stroke-transparent` | `stroke: var(--sf-transparent)` | — |
| `stroke-current` | `stroke: var(--sf-current)` | — |
| `stroke` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-outline` | `stroke: var(--sf-outline)` | — |
| `stroke-outline-variant` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-primary` | `stroke: var(--sf-primary)` | — |
| `stroke-secondary` | `stroke: var(--sf-secondary)` | — |
| `stroke-tertiary` | `stroke: var(--sf-tertiary)` | — |
| `stroke-error` | `stroke: var(--sf-error)` | — |
| `stroke-warning` | `stroke: var(--sf-warning)` | — |
| `stroke-success` | `stroke: var(--sf-success)` | — |
| `stroke-info` | `stroke: var(--sf-info)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estado: `hover:`. Ejemplo: `hover:stroke-transparent`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Uso

### Cómo elegir el color según su función

| Clase | Función |
| :--- | :--- |
| `stroke`, `stroke-outline-variant` | borde sutil: `--sf-outline-variant` |
| `stroke-outline` | borde destacado: `--sf-outline` |
| `stroke-primary`, `stroke-secondary`, `stroke-tertiary` | borde de acento: `--sf-primary-outline` … |
| `stroke-error`, `stroke-warning`, `stroke-success` | borde de estado |
| `stroke-current` | color del texto |
| `stroke-transparent` | sin trazo visible |

Los colores de trazo corresponden a las funciones de los bordes (`--sf-outline-*`). Por ejemplo, `stroke-primary` coincide con el color del borde de un campo de acento, que difiere de su relleno `fill-primary`.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## Limitaciones

- No existe un prefijo de ancho de pantalla para este grupo.

## Véase también

- [Grosor del trazo](/es/utilities/svg/svg-stroke-width/)
- [Color de relleno](/es/utilities/svg/svg-fill-color/)
- [Color del borde](/es/utilities/border/border-color/)
