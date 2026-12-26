---
title: "Color del contorno"
description: "Aplica un color del tema al contorno, también al pasar el puntero, al recibir el foco o mientras se pulsa el elemento."
---

# Color del contorno

Las clases `outline-{color}` definen `outline-color` — el color del contorno, que se dibuja fuera del borde y no ocupa espacio en la distribución. Utilízalas junto con las clases de grosor y estilo del contorno para resaltar el elemento sin desplazar a los vecinos.

## Ejemplo

### Funciones

Bajo cada ejemplo — clase de color; el contorno incluye `outline outline-2` y desplaza `outline-offset-2`.

:::example {id="utilities/outline/outline-color" label="Roles de color del contorno"}
:::

### Estados

El prefijo aplica el color solo en el estado. Pasa el puntero sobre la primera botón, transfiera el foco a la segunda usando la tecla Tab, haga clic y mantenga presionada la tercera.

:::example {id="utilities/outline/outline-color-states" label="hover:, focus-visible: y active:"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `outline-transparent` | `outline-color: var(--sf-transparent)` | — |
| `outline-current` | `outline-color: var(--sf-current)` | — |
| `outline-outline` | `outline-color: var(--sf-outline)` | — |
| `outline-outline-variant` | `outline-color: var(--sf-outline-variant)` | — |
| `outline-primary` | `outline-color: var(--sf-primary-outline)` | — |
| `outline-secondary` | `outline-color: var(--sf-secondary-outline)` | — |
| `outline-tertiary` | `outline-color: var(--sf-tertiary-outline)` | — |
| `outline-error` | `outline-color: var(--sf-error-outline)` | — |
| `outline-warning` | `outline-color: var(--sf-warning-outline)` | — |
| `outline-success` | `outline-color: var(--sf-success-outline)` | — |
| `outline-info` | `outline-color: var(--sf-info-outline)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estados: `active:`, `focus-visible:`, `focus:` y `hover:`. Ejemplo: `active:outline-transparent`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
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
| Contorno discreto | `outline-outline-variant` |
| Contorno neutro destacado | `outline-outline` |
| Resaltado o selección | `outline-primary` |
| Estado | `outline-error`, `outline-warning`, `outline-success` |
| Color del texto | `outline-current` |
| El contorno ocupa espacio pero es invisible | `outline-transparent` |

La clase de color de borde no dibuja: por defecto, el estilo del borde del elemento es `none`. La clase `outline` del núcleo incluye un borde sólido de 1px de color `outline-variant`; la clase de color la reemplaza, la clase [de grosor](/es/utilities/outline/outline-width/) cambia el grosor.

```html
<div class="outline outline-2 outline-offset-2 outline-primary radius-surface">Tarjeta seleccionada</div>
```

### Foco

El núcleo dibuja el foco desde teclado (`:focus-visible`) con contornos de tokens `--sf-focus--*`. La clase `focus-visible:outline-*` recolorea este contorno en un elemento; para todo el proyecto, cambia los tokens.

## Limitaciones

- `focus:` se activa al hacer clic con el ratón; para el foco desde teclado use `focus-visible:`.
- No existe un prefijo de ancho de pantalla para este grupo.
- El contorno replica el redondeo del elemento en los navegadores modernos; en los antiguos permanece rectangular.

## Véase también

- [Grosor del contorno](/es/utilities/outline/outline-width/)
- [Estilo del contorno](/es/utilities/outline/outline-style/)
- [Separación del contorno](/es/utilities/outline/outline-offset/)
- [Foco](/es/guide/size-and-type/focus/)
