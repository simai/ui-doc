---
title: "Color de las franjas"
description: "Aplica un color funcional del tema a las líneas de un fondo a rayas."
---

# Color de las franjas

Las clases `stripe-{color}` definen el color de las líneas que dibujan las clases [bandas](/es/utilities/stripes/stripes/). Usa colores suaves para el fondo y colores destacados para la zona resaltada.

## Ejemplo

Por cada ejemplo — clase de color; el diseño y el paso definen `stripe-3 stripe-size-4`.

:::example {id="utilities/stripes/stripes-color" label="Colores de las franjas"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `stripe-transparent` | `--sf-stripe--color: var(--sf-transparent)` | — |
| `stripe-current` | `--sf-stripe--color: var(--sf-current)` | — |
| `stripe-inherit` | `--sf-stripe--color: var(--sf-inherit)` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |

## Uso

| Tarea | Clases |
| :--- | :--- |
| Líneas destacadas | `stripe-on-surface`, `stripe-primary`, `stripe-secondary`, `stripe-tertiary` |
| Líneas sutiles | `stripe-surface-container-strong`, `stripe-primary-container`, `stripe-secondary-container`, `stripe-tertiary-container` |
| Color del texto | `stripe-current` |
| Quitar líneas, manteniendo la clase de patrón | `stripe-transparent` |

La clase cambia la variable `--sf-stripe--color`; sin clase, los colores de las líneas toman `surface-inverse`.

```html
<div class="stripe-4 stripe-size-4 stripe-primary-container h-e0"></div>
```

## Limitaciones

- `stripe-inherit` toma el valor de la variable del padre — lo mismo que hereda el elemento sin clase de color.
- No hay prefijos de ancho de pantalla ni de estado para este grupo.

## Véase también

- [Franjas](/es/utilities/stripes/stripes/)
- [Tamaño de las franjas](/es/utilities/stripes/stripes-size/)
