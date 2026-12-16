---
title: "Bordes y espaciado de tabla"
description: "Une los bordes de celdas adyacentes o separa las celdas y define el espacio entre ellas."
---

# Bordes y espaciado de tabla

Las clases `border-collapse` y `border-separate` controlan si los bordes de las celdas adyacentes se unen en una sola línea. `border-spacing-*` ajusta la distancia entre celdas según la escala de espaciado. Úsalas para crear una cuadrícula de líneas continuas o para separar las celdas como fichas independientes.

## Ejemplo

### Bordes contraídos y separados

Cada celda tiene su propio borde. Con `border-collapse`, los bordes adyacentes se unen en una línea. Con `border-separate`, cada celda conserva su borde.

:::example {id="utilities/tables/table-border-spacing" label="border-collapse y border-separate"}
:::

### Escala de separación

Separación entre celdas según la escala. La clase aparece bajo cada tabla.

:::example {id="utilities/tables/table-border-spacing-scale" label="Escala de border-spacing"}
:::

### En un solo eje

`border-spacing-x-*` separa las columnas y `border-spacing-y-*` separa las filas.

:::example {id="utilities/tables/table-border-spacing-axis" label="border-spacing-x y border-spacing-y"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `border-collapse` | `border-collapse: collapse` | — |
| `border-separate` | `border-collapse: separate` | — |
| `border-spacing-{valor}` | `border-spacing: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-x-0` | `border-spacing: var(--sf-space-0) 0` | — |
| `border-spacing-y-0` | `border-spacing: 0 var(--sf-space-0)` | — |
| `border-spacing-x-{valor}` | `border-spacing: var(--sf-space-{valor}) 0` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-y-{valor}` | `border-spacing: 0 var(--sf-space-{valor})` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; a partir del ancho lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; a partir del ancho lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; a partir del ancho lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); a partir del ancho lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); a partir del ancho lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); a partir del ancho lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); a partir del ancho lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); a partir del ancho lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); a partir del ancho lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); a partir del ancho lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); a partir del ancho lg: var(--sf-e0)` |

En CSS, escapa la barra del nombre de la clase: `var(--sf-space-1\/4)`.

## Uso

La separación solo tiene efecto con bordes separados. Combina `border-spacing-*` con `border-separate`:

```html
<table class="border-separate border-spacing-2">…</table>
```

Cuando hay una tabla con la clase [`table`](/es/utilities/tables/tables-default-parameters/) en la página, todos los elementos `table` reciben `border-collapse: collapse`. `border-separate` activa el modelo de bordes separados para la tabla.

La separación usa la misma escala que el espaciado y aumenta en pantallas anchas:

| Clase | Por debajo de `lg` | A partir de `lg` |
| :--- | ---: | ---: |
| `border-spacing-0` | 0 | 0 |
| `border-spacing-1/4` | 4px | 4px |
| `border-spacing-1/3` | 8px | 8px |
| `border-spacing-1/2` | 8px | 12px |
| `border-spacing-1` | 12px | 16px |
| `border-spacing-2` | 16px | 20px |
| `border-spacing-3` | 16px | 24px |
| `border-spacing-4` | 24px | 32px |
| `border-spacing-5` | 32px | 40px |
| `border-spacing-6` | 32px | 48px |
| `border-spacing-7` | 40px | 56px |
| `border-spacing-8` | 48px | 64px |

Los valores corresponden a `1rem = 16px`.

## Limitaciones

- `border-spacing-x-*` aplica la separación horizontal y pone a cero la vertical. `border-spacing-y-*` hace lo contrario. Si combinas `border-spacing-x-4 border-spacing-y-2`, solo una clase tendrá efecto. Para usar separaciones distintas en los dos ejes, define `border-spacing` con tu propia regla.
- Por debajo de `lg`, los niveles adyacentes `1/3` y `1/2`, `2` y `3`, y `5` y `6` producen la misma separación.
- Estas clases solo tienen efecto en tablas y elementos con `display: table` y `inline-table`.
- Estas familias de clases carecen de prefijos de ancho de pantalla y de estado.

## Véase también

- [Bordes de tabla](/es/utilities/tables/table-border/)
- [Valores predeterminados de las tablas](/es/utilities/tables/tables-default-parameters/)
- [Distribución de la tabla](/es/utilities/tables/table-layout/)
