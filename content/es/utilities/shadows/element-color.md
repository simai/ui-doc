---
title: "Color de la sombra del elemento"
description: "SIMAI Framework retirará las sombras de color el 2027-01-01. Consulta qué usar en su lugar cuando la sombra deba indicar elevación."
---

# Color de la sombra del elemento

Las clases `shadow-{color}` se retirarán de SIMAI Framework después del **2027-01-01**, sin sustitución. Las sombras del sistema son neutras. Como un resplandor de color puede sugerir foco o estado, usa el [anillo de foco](/es/utilities/outline/ring/) para el foco y el color del elemento para su estado. Hasta esa fecha, la clase seguirá coloreando las dos sombras dibujadas por las clases de [sombra del elemento](/es/utilities/shadows/element-shadow/). Evita aplicarla en elementos nuevos.

## Ejemplo

### Color aplicado sobre la sombra de la superficie

Por cada ejemplo — clase de color; la sombra define `shadow-overlay`.

:::example {id="utilities/shadows/element-color" label="Colores de la sombra"}
:::

### Estados

El prefijo cambia el color del sombreado solo en el estado. Pase el puntero sobre el botón, luego haga clic y mantenga presionado.

:::example {id="utilities/shadows/element-color-states" label="hover: y active:"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `shadow-primary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-secondary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-tertiary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-error` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-shade))` | — |
| `shadow-warning` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-shade))` | — |
| `shadow-success` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-shade))` | — |
| `shadow-info` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-shade))` | — |
| `shadow-on-surface` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-shade))` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estados: `active:` y `hover:`. Ejemplo: `active:shadow-primary`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-shadow--alfa-fill` | `24%` |
| `--sf-shadow--alfa-shade` | `8%` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |

## Uso

Alternativas a una sombra de color:

| Objetivo | Qué componente usar |
| :--- | :--- |
| destacar la tarjeta seleccionada | relleno `primary-container` o borde con el color del rol |
| indicar el foco | [anillo](/es/utilities/outline/ring/) |
| indicar un estado (error, éxito) | Color del propio elemento: fondo, borde, icono |
| elevar el botón principal | sombra del nivel `shadow-raised` sin color |

¿Cómo reescribir las páginas con nuevos nombres de sombras — en la tabla de la página [¿Cómo actualizar el proyecto](/es/guide/connection/updating/#nuevos-nombres-de-sombras).

## Limitaciones

- La clase modifica solo los colores `--sf-shadow-key-color` y `--sf-shadow-ambient-color` en su elemento; sin clase, no dibuja sombras.
- El color del sombreado no se aplica a [la sombra proyectada](/es/utilities/shadows/drop-shadow/): tiene sus propias clases de color, que se actualizan en la misma fecha.

## Véase también

- [Sombra del elemento](/es/utilities/shadows/element-shadow/)
- [Superficie y sombra](/es/guide/colour/elevation/)
