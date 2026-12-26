---
title: "Altura de línea"
description: "Define el interlineado como un múltiplo del tamaño de la fuente o un valor de la escala."
---

# Altura de línea

Las clases `line-*` definen el interlineado. Los valores con nombre (`line-tight`, `line-relaxed`…) son múltiplos del tamaño de la fuente. Los numéricos (de `line-1` a `line-12`) corresponden a niveles de la escala de texto. Úsalos para compactar títulos o dar más aire a párrafos largos.

## Ejemplo

### Multiplicador

Con un multiplicador, el interlineado crece con el tamaño de la fuente. El fondo muestra la altura de las líneas.

:::example {id="utilities/typography/line-height" label="line-none … line-loose"}
:::

### Escala

Cada nivel de la escala define un interlineado independiente del tamaño de la fuente.

:::example {id="utilities/typography/line-height-scale" label="line-1/2 … line-8"}
:::

### Ancho de la ventana

Cambia el ancho de la ventana gráfica: el interlineado aumenta a partir de `md`.

:::example {id="utilities/typography/line-height-responsive" label="line-tight md:line-loose"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `line-1/4` | `line-height: var(--sf-text--height-1/4)` | — |
| `line-1/3` | `line-height: var(--sf-text--height-1/3)` | — |
| `line-1/2` | `line-height: var(--sf-text--height-1/2)` | — |
| `line-1` | `line-height: var(--sf-text--height-1)` | — |
| `line-2` | `line-height: var(--sf-text--height-2)` | — |
| `line-3` | `line-height: var(--sf-text--height-3)` | — |
| `line-4` | `line-height: var(--sf-text--height-4)` | — |
| `line-5` | `line-height: var(--sf-text--height-5)` | — |
| `line-6` | `line-height: var(--sf-text--height-6)` | — |
| `line-7` | `line-height: var(--sf-text--height-7)` | — |
| `line-8` | `line-height: var(--sf-text--height-8)` | — |
| `line-9` | `line-height: var(--sf-text--height-9)` | — |
| `line-10` | `line-height: var(--sf-text--height-10)` | — |
| `line-11` | `line-height: var(--sf-text--height-11)` | — |
| `line-12` | `line-height: var(--sf-text--height-12)` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:line-1/4`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-text--height-1/4` | `0.75rem; a partir del ancho lg: var(--sf-b2)` |
| `--sf-text--height-1/3` | `1rem; a partir del ancho lg: var(--sf-b6)` |
| `--sf-text--height-1/2` | `1rem; a partir del ancho lg: 1.25rem` |
| `--sf-text--height-1` | `var(--sf-c0); a partir del ancho lg: var(--sf-c2)` |
| `--sf-text--height-2` | `var(--sf-c2); a partir del ancho lg: var(--sf-c4)` |
| `--sf-text--height-3` | `var(--sf-c2); a partir del ancho lg: var(--sf-c8)` |
| `--sf-text--height-4` | `var(--sf-c4); a partir del ancho lg: var(--sf-d0)` |
| `--sf-text--height-5` | `var(--sf-c6); a partir del ancho lg: var(--sf-d2)` |
| `--sf-text--height-6` | `var(--sf-c8); a partir del ancho lg: var(--sf-d3)` |
| `--sf-text--height-7` | `var(--sf-d0); a partir del ancho lg: var(--sf-d5)` |
| `--sf-text--height-8` | `var(--sf-d2); a partir del ancho lg: var(--sf-d8)` |
| `--sf-text--height-9` | `var(--sf-d3); a partir del ancho lg: var(--sf-e0)` |
| `--sf-text--height-10` | `var(--sf-d5); a partir del ancho lg: var(--sf-e2)` |
| `--sf-text--height-11` | `var(--sf-d6); a partir del ancho lg: var(--sf-e3)` |
| `--sf-text--height-12` | `var(--sf-d8); a partir del ancho lg: var(--sf-e5)` |
| `--sf-text-height-1/4` | `var(--sf-text--height-1\/4)` |
| `--sf-text-height-1/3` | `var(--sf-text--height-1\/3)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-text-height-2` | `var(--sf-text--height-2)` |
| `--sf-text-height-3` | `var(--sf-text--height-3)` |
| `--sf-text-height-4` | `var(--sf-text--height-4)` |
| `--sf-text-height-5` | `var(--sf-text--height-5)` |
| `--sf-text-height-6` | `var(--sf-text--height-6)` |
| `--sf-text-height-7` | `var(--sf-text--height-7)` |
| `--sf-text-height-8` | `var(--sf-text--height-8)` |
| `--sf-text-height-9` | `var(--sf-text--height-9)` |
| `--sf-text-height-10` | `var(--sf-text--height-10)` |
| `--sf-text-height-11` | `var(--sf-text--height-11)` |
| `--sf-text-height-12` | `var(--sf-text--height-12)` |

En CSS, escapa la barra del nombre de la clase: `var(--sf-text--height-1\/4)`.

## Uso

| Clase | Multiplicador | Dónde se usa |
| :--- | :--- | :--- |
| `line-none` | 1 | una sola línea: iconos, cifras y botones |
| `line-tight` | 1,25 | títulos grandes |
| `line-snug` | 1,375 | subtítulos |
| `line-normal` | 1,5 | texto normal |
| `line-relaxed` | 1,625 | párrafos largos |
| `line-loose` | 2 | texto espaciado y etiquetas con más espacio |

La clase de tamaño `text-*` define el interlineado junto con el tamaño de la fuente. El nivel `line-*` con el mismo número tiene el mismo interlineado que `text-*`.

```html
<h1 class="text-10 line-tight">Título de varias líneas</h1>
<p class="line-relaxed measure">Párrafo largo de un artículo…</p>
```

## Limitaciones

- `text-*` y `line-*` definen `line-height` en la misma capa de la cascada. A igual especificidad prevalece la regla que se carga después. Para títulos que tienen interlineado compacto, usa `title-*` o `text-* heading`.
- Algunos niveles coinciden: `line-1/3` y `line-1/2` dan el mismo interlineado, al igual que `line-2` y `line-3`.

## Véase también

- [Tamaño del texto](/es/utilities/typography/text-size/)
- [Tamaño de los encabezados](/es/utilities/typography/title-size/)
- [Tipografía](/es/guide/size-and-type/typography/)
