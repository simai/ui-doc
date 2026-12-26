---
title: "Color del cursor de inserción"
description: "Aplica un color del tema al cursor de inserción de los campos y áreas de texto."
---

# Color del cursor de inserción

Las clases `caret-*` definen la propiedad `caret-color` — el color del cursor que cambia, que indica la posición de entrada. Úsalas cuando la tecla debe alinearse con el enfoque del campo o resaltar el campo con error.

## Ejemplo

Haga clic en el campo: la tecla cambia de color según la clase. Desde `caret-transparent` no es visible.

:::example {id="utilities/forms/caret-color" label="Color del cursor de inserción"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `caret-transparent` | `caret-color: var(--sf-transparent)` | — |
| `caret-current` | `caret-color: var(--sf-current)` | — |
| `caret-on-surface` | `caret-color: var(--sf-on-surface)` | — |
| `caret-primary` | `caret-color: var(--sf-primary)` | — |
| `caret-secondary` | `caret-color: var(--sf-secondary)` | — |
| `caret-tertiary` | `caret-color: var(--sf-tertiary)` | — |
| `caret-error` | `caret-color: var(--sf-error)` | — |
| `caret-warning` | `caret-color: var(--sf-warning)` | — |
| `caret-success` | `caret-color: var(--sf-success)` | — |
| `caret-info` | `caret-color: var(--sf-info)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Uso

La carretilla se pinta normalmente con el color de la línea de enfoque o del estado del campo:

```html
<input class="border border-error caret-error" aria-invalid="true">
```

Sin clase, el cursor toma el color del texto del campo. `caret-current` establece lo mismo explícitamente — por ejemplo, para restablecer el color del texto dentro de un bloque donde el cursor ha sido recolorado.

## Limitaciones

- No hay prefijos de ancho de pantalla ni de estado para este grupo: la tecla solo es visible en el campo con enfoque, por lo que `focus:` no es necesario.
- `caret-transparent` oculta el lugar de entrada. Deje que esté solo allí donde otra cosa muestre la posición — por ejemplo, en un campo con su propio cursor.

## Véase también

- [Color de acento](/es/utilities/forms/accent-color/)
- [Color del texto de marcador de posición](/es/utilities/forms/placeholder-color/)
- [Campos de texto](/es/components/forms/inputs/)
