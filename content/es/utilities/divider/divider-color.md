---
title: "Color del separador"
description: "Colorea las líneas entre elementos adyacentes del contenedor con el color de rol de tema."
---

# Color del separador

Las clases `divider-{color}` se aplican al contenedor y definen el color de las líneas que representan las clases [espesor del separador](/es/utilities/divider/divider-width/). Utiliza `divider-outline-variant` para listas sutiles, `divider-outline` para listas notorias, roles destacados y de estado — cuando la línea transmite significado.

## Ejemplo

### Funciones

Listas con `divider-y-2`; bajo cada uno — clase de color.

:::example {id="utilities/divider/divider-color" label="Roles de color del separador"}
:::

### Al pasar el puntero

Con prefijo `hover:` el color cambia al pasar el puntero sobre el contenedor. Pasa el puntero sobre la lista.

:::example {id="utilities/divider/divider-color-hover" label="hover:divider-primary"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `divide-transparent` (`.divide-transparent > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-transparent) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-current` (`.divide-current > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-current) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline` (`.divide-outline > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline-variant` (`.divide-outline-variant > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline-variant) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-primary` (`.divide-primary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-primary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-secondary` (`.divide-secondary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-secondary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-tertiary` (`.divide-tertiary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-tertiary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-error` (`.divide-error > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-error-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-warning` (`.divide-warning > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-warning-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-success` (`.divide-success > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-success-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-info` (`.divide-info > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-info-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estado: `hover:`. Ejemplo: `hover:divider-transparent`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-divider--alfa` | `1` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |

## Uso

| Tarea | Clase |
| :--- | :--- |
| Líneas discretas en listas o menús | `divider-outline-variant` |
| Líneas destacadas | `divider-outline` |
| Acento | `divider-primary`, `divider-secondary`, `divider-tertiary` |
| Estado | `divider-error`, `divider-warning`, `divider-success` |
| Color del texto del contenedor | `divider-current` |
| La línea ocupa espacio pero es invisible | `divider-transparent` |

La clase de color no dibuja la línea por sí sola: se necesita la clase de grosor.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">Recibidos</li>
  <li class="p-y-2">Enviados</li>
</ul>
```

Cada clase tiene un segundo nombre con `divide-` en lugar de `divider-`: `divide-primary` — lo mismo que `divider-primary`. En el marcado escribe `divider-`.

## Limitaciones

- `hover:` se activa al pasar el cursor sobre el contenedor, no sobre un elemento individual.
- No existe un prefijo de ancho de pantalla para este grupo.

## Véase también

- [Grosor del separador](/es/utilities/divider/divider-width/)
- [Opacidad del separador](/es/utilities/divider/divider-opacity/)
- [Color del borde](/es/utilities/border/border-color/)
