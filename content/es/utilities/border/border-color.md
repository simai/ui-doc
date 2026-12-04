---
title: "Color del borde"
description: "Colorea el borde del elemento con el color de rol del tema para que se adapte a los temas claro y oscuro."
---

# Color del borde

Las clases `border-{color}` definen `border-color` a través de roles de color del tema. Usa `border-outline-variant` para marcos separadores normales, `border-outline` para el marco del campo, y roles destacados y de estado cuando el marco comunica una selección, un error o un éxito.

## Ejemplo

### Funciones

Roles principales de la caja. Debajo de cada ejemplo — clase de color; la grosor lo define `border-4`.

:::example {id="utilities/border/border-color" label="Roles de color del borde"}
:::

### Colores suaves y de superficie

`-container` y `-transparent-overlay` proporcionan un borde tenue de su rol. Los colores de la superficie coinciden con el fondo de la página: en la carga, este borde parece un recorte.

:::example {id="utilities/border/border-color-soft" label="-container, -transparent-overlay y colores de superficie"}
:::

### Estados

El prefijo aplica el color solo en estado. Pase el puntero por encima del campo, luego haga clic en él; haga clic y mantenga presionada la tecla.

:::example {id="utilities/border/border-color-states" label="hover:, focus: y active:"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `border-{valor}` | `border-color: var(--sf-{valor})` | `transparent`, `current`, `outline` |
| `border-outline-variant` | `border-color: var(--sf-outline-variant)` | — |
| `border-surface-{valor}` | `border-color: var(--sf-surface-{valor})` | `page`, `area`, `veil`, `inverse` |
| `border-{valor}-container` | `border-color: var(--sf-{valor}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-{valor}-container-strong` | `border-color: var(--sf-{valor}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-on-surface` | `border-color: var(--sf-on-surface)` | — |
| `border-on-surface-variant` | `border-color: var(--sf-on-surface-variant)` | — |
| `border-{valor}` | `border-color: var(--sf-{valor}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Las demás clases recogidas en la entrada `utility-c17-legacy-palette-classes` del registro se retirarán el 2027-01-01. En el marcado nuevo, utiliza la clase de rol de tono más cercano, por ejemplo `border-on-surface`. Consulta [Cómo actualizar un proyecto](/es/guide/connection/updating/).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estados: `active:`, `focus:` y `hover:`. Ejemplo: `active:border-transparent`.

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
| `--sf-hue-outline` | lo define el tema |

## Uso

### Cómo elegir

| Tarea | Clase |
| :--- | :--- |
| Borde discreto de tarjeta o separador | `border-outline-variant` |
| Borde de campo o contorno visible | `border-outline` |
| Elemento seleccionado o con foco | `border-primary` |
| Error, advertencia, éxito, detalles | `border-error`, `border-warning`, `border-success`, `border-info` |
| Borde del color del texto | `border-current` |
| Recorte alrededor del avatar sobre un fondo de color | `border-surface-area`, `border-surface-page` |
| Una cuadrícula invisible que mantiene el tamaño | `border-transparent` |

Las clases de color no incluyen el borde: la grosor lo define la clase [grosor del borde](/es/utilities/border/border-width/). La clase `border` del núcleo incluye un borde de 1px del color `outline-variant`, mientras que la clase de color la reemplaza.

```html
<div class="border border-primary radius-surface p-3">Plan seleccionado</div>
<input class="border-1 border-outline hover:border-on-surface-variant focus:border-primary">
```

### Marco que no desplaza a los vecinos

Si la cuadricula aparece solo en un estado, establezca su transparencia previamente: el tamaño del elemento no cambiará.

```html
<button class="border-2 border-transparent hover:border-primary">Tarifa</button>
```

## Limitaciones

- No existe un prefijo de ancho de pantalla para este grupo; existen estados `hover:`, `focus:` y `active:`.
- El color del borde no transmite el estado a los programas de acceso a pantallas: errores del campo deben asociarse con el texto del mensaje.

## Véase también

- [Grosor del borde](/es/utilities/border/border-width/)
- [Estilo del borde](/es/utilities/border/border-style/)
- [Radio del borde](/es/utilities/border/border-radius/)
- [Bordes](/es/guide/size-and-type/borders-and-radii/#bordes)
