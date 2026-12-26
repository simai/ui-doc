---
title: "Separación entre elementos"
description: "Establece los espacios entre los elementos de una cuadrícula o contenedor flex según la escala de espaciado del framework."
---

# Separación entre elementos

Las clases `gap-*`, `col-gap-*` y `row-gap-*` definen los espacios entre los elementos de una cuadrícula o contenedor flex, según la escala de espaciado: en ambas direcciones o en una sola. Utilízalas en lugar de los márgenes externos de los elementos: el espacio existe únicamente entre elementos adyacentes y no aparece en los bordes del contenedor.

## Ejemplo

### Escala

Cuadrícula de cuatro columnas en dos filas. La etiqueta sobre el ejemplo indica la clase del contenedor.

:::example {id="utilities/grid-and-flexbox-utilities/gap" label="gap-0 … gap-8"}
:::

### Ejes

`col-gap-*` define la separación entre columnas y `row-gap-*`, entre filas. Si usas `gap-*`, la clase específica de un eje permite ajustar solo ese eje. La separación funciona igual en los contenedores flex de varias líneas.

:::example {id="utilities/grid-and-flexbox-utilities/gap-axes" label="col-gap-4, row-gap-4, gap-1 col-gap-6 y contenedor flex"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: la separación aumenta a partir de `md` y vuelve a aumentar a partir de `lg`.

:::example {id="utilities/grid-and-flexbox-utilities/gap-responsive" label="gap-1/4 md:gap-2 lg:gap-6"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `gap-{valor}` | `gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-x-{valor}` | `column-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-y-{valor}` | `row-gap: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:gap-0`.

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

### Escala

Los niveles toman los valores de los tokens `--sf-space-*`. En cuanto a anchura `lg`, la mayoría de los niveles son más anchos.

| Clase | Por debajo de `lg` | A partir de `lg` |
| :--- | ---: | ---: |
| `gap-0` | 0 | 0 |
| `gap-1/4` | 4px | 4px |
| `gap-1/3` | 8px | 8px |
| `gap-1/2` | 8px | 12px |
| `gap-1` | 12px | 16px |
| `gap-2` | 16px | 20px |
| `gap-3` | 16px | 24px |
| `gap-4` | 24px | 32px |
| `gap-5` | 32px | 40px |
| `gap-6` | 32px | 48px |
| `gap-7` | 40px | 64px |
| `gap-8` | 48px | 80px |

Los valores se indican en `1rem = 16px`. Hasta la anchura `lg`, los niveles `1/3` y `1/2`, `2` y `3`, `5` y `6` coinciden.

### Separación común o por eje

En una condición, el nivel de tamaño de la clase de eje es más fuerte que el general: `gap-1 col-gap-6` asigna un nivel de tamaño `1` entre filas, un nivel de tamaño `6` entre columnas, independientemente del orden en que aparezcan las clases. No coloque dos clases en el mismo eje con valores diferentes, por ejemplo `col-gap-2 col-gap-6`.

```html
<div class="grid grid-col-3 gap-2 row-gap-4">
  <!-- columnas separadas por un nivel de la escala 2, filas separadas por un nivel de la escala 4 -->
</div>
```

### Otros nombres

- `g-*` equivale a `gap-*`.
- `gap-x-*` y `g-x-*` equivalen a `col-gap-*`.
- `gap-y-*` y `g-y-*` equivalen a `row-gap-*`.

En el marcado, usa `gap-*`, `col-gap-*` y `row-gap-*`.

## Limitaciones

- El espacio existe solo entre elementos. El margen desde los bordes del contenedor se define mediante clases de margen interno `p-*`.
- No existen valores negativos. Los intervalos no dependen de la dirección del texto y son iguales en `dir="rtl"`.
- `col-gap-*` define `column-gap` y también afecta al espacio entre las columnas de texto de múltiples columnas.

## Véase también

- [Plantilla de columnas](/es/utilities/grid/grid-template-columns/)
- [Ajuste de elementos en varias líneas](/es/utilities/flex/flex-wrap/)
- [Espaciado](/es/guide/size-and-type/spacing/)
