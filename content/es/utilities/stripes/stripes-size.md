---
title: "Tamaño de las franjas"
description: "Define la separación entre las líneas de un fondo a franjas en una escala de 2 a 5 píxeles."
---

# Tamaño de las franjas

Las clases `stripe-size-{n}` definen la separación entre líneas adyacentes en el patrón que dibujan las clases de [franjas](/es/utilities/stripes/stripes/). El trazo mantiene un grosor de 1px. Aumenta la separación para una cuadrícula más visible o redúcela para crear una textura densa.

## Ejemplo

### Escala

Bajo cada ejemplo aparece la clase de separación. `stripe-1 stripe-primary` define el patrón y el color.

:::example {id="utilities/stripes/stripes-size" label="stripe-size-1 … stripe-size-4"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: la separación entre las líneas de la cuadrícula aumenta a partir de `md`.

:::example {id="utilities/stripes/stripes-size-responsive" label="Separación según el ancho de pantalla"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `stripe-size-1` | `--sf-stripe--size: var(--sf-space-1/4)` | — |
| `stripe-size-2` | `--sf-stripe--size: var(--sf-space-1/3)` | — |
| `stripe-size-3` | `--sf-stripe--size: var(--sf-space-1/2)` | — |
| `stripe-size-4` | `--sf-stripe--size: var(--sf-space-1)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:stripe-size-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-space-1/4` | `0.25rem; a partir del ancho lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; a partir del ancho lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; a partir del ancho lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); a partir del ancho lg: var(--sf-b6)` |

En CSS, escapa la barra del nombre de la clase: `var(--sf-space-1\/4)`.

## Uso

| Clase | Separación en `1rem = 16px` |
| :--- | :--- |
| `stripe-size-1` | 2px |
| `stripe-size-2` | 3px |
| `stripe-size-3` | 4px |
| `stripe-size-4` | 5px |

La separación se expresa en `rem` y aumenta con el tamaño de la fuente. La clase modifica la variable `--sf-stripe--size`.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0"></div>
```

## Limitaciones

- Sin clase de separación, la distancia entre líneas coincide con su grosor (1px), por lo que las franjas forman un relleno continuo.
- Esta familia no admite prefijos de estado.

## Véase también

- [Franjas](/es/utilities/stripes/stripes/)
- [Color de las franjas](/es/utilities/stripes/stripes-color/)
