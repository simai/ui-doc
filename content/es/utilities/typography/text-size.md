---
title: "Tamaño del texto"
description: "Define el tamaño de la fuente y el interlineado según la escala de texto."
---

# Tamaño del texto

Las clases `text-*` definen el tamaño de la fuente y el interlineado de una vez mediante la escala de texto de `text-1/4` a `text-12`. `text-1` corresponde al tamaño del texto normal.

## Ejemplo

### Escala de tamaños de texto

La etiqueta de la izquierda indica la clase del ejemplo.

:::example {id="utilities/typography/text-size" label="text-1/4 … text-12"}
:::

### Título

Al combinar `heading` con las clases de `text-1` a `text-12`, se aplica el interlineado más compacto del título del mismo nivel.

:::example {id="utilities/typography/text-size-heading" label="text-6 y text-6 heading"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `text-1/4` | `font-size: var(--sf-text--size-1/4); line-height: var(--sf-text--height-1/4)` | — |
| `text-1/3` | `font-size: var(--sf-text--size-1/3); line-height: var(--sf-text--height-1/3)` | — |
| `text-1/2` | `font-size: var(--sf-text--size-1/2); line-height: var(--sf-text--height-1/2)` | — |
| `text-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-text--height-1); .text-1.heading { line-height: var(--sf-title--height-1) }` | — |
| `text-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-text--height-2); .text-2.heading { line-height: var(--sf-title--height-2) }` | — |
| `text-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-text--height-3); .text-3.heading { line-height: var(--sf-title--height-3) }` | — |
| `text-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-text--height-4); .text-4.heading { line-height: var(--sf-title--height-4) }` | — |
| `text-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-text--height-5); .text-5.heading { line-height: var(--sf-title--height-5) }` | — |
| `text-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-text--height-6); .text-6.heading { line-height: var(--sf-title--height-6) }` | — |
| `text-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-text--height-7); .text-7.heading { line-height: var(--sf-title--height-7) }` | — |
| `text-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-text--height-8); .text-8.heading { line-height: var(--sf-title--height-8) }` | — |
| `text-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-text--height-9); .text-9.heading { line-height: var(--sf-title--height-9) }` | — |
| `text-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-text--height-10); .text-10.heading { line-height: var(--sf-title--height-10) }` | — |
| `text-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-text--height-11); .text-11.heading { line-height: var(--sf-title--height-11) }` | — |
| `text-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-text--height-12); .text-12.heading { line-height: var(--sf-title--height-12) }` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-text--size-1/4` | `0.625rem; a partir del ancho lg: var(--sf-b0)` |
| `--sf-text--height-1/4` | `0.75rem; a partir del ancho lg: var(--sf-b2)` |
| `--sf-text--size-1/3` | `0.75rem; a partir del ancho lg: var(--sf-b2)` |
| `--sf-text--height-1/3` | `1rem; a partir del ancho lg: var(--sf-b6)` |
| `--sf-text--size-1/2` | `0.75rem; a partir del ancho lg: 0.875rem` |
| `--sf-text--height-1/2` | `1rem; a partir del ancho lg: 1.25rem` |
| `--sf-text--size-1` | `var(--sf-b4); a partir del ancho lg: var(--sf-b6)` |
| `--sf-text--height-1` | `var(--sf-c0); a partir del ancho lg: var(--sf-c2)` |
| `--sf-text--size-2` | `var(--sf-b6); a partir del ancho lg: var(--sf-c0)` |
| `--sf-text--height-2` | `var(--sf-c2); a partir del ancho lg: var(--sf-c4)` |
| `--sf-text--size-3` | `var(--sf-b8); a partir del ancho lg: var(--sf-c2)` |
| `--sf-text--height-3` | `var(--sf-c2); a partir del ancho lg: var(--sf-c8)` |
| `--sf-text--size-4` | `var(--sf-c0); a partir del ancho lg: var(--sf-c4)` |
| `--sf-text--height-4` | `var(--sf-c4); a partir del ancho lg: var(--sf-d0)` |
| `--sf-text--size-5` | `var(--sf-c1); a partir del ancho lg: var(--sf-c6)` |
| `--sf-text--height-5` | `var(--sf-c6); a partir del ancho lg: var(--sf-d2)` |
| `--sf-text--size-6` | `var(--sf-c2); a partir del ancho lg: var(--sf-c8)` |
| `--sf-text--height-6` | `var(--sf-c8); a partir del ancho lg: var(--sf-d3)` |
| `--sf-text--size-7` | `var(--sf-c4); a partir del ancho lg: var(--sf-d0)` |
| `--sf-text--height-7` | `var(--sf-d0); a partir del ancho lg: var(--sf-d5)` |
| `--sf-text--size-8` | `var(--sf-c6); a partir del ancho lg: var(--sf-d2)` |
| `--sf-text--height-8` | `var(--sf-d2); a partir del ancho lg: var(--sf-d8)` |
| `--sf-text--size-9` | `var(--sf-c8); a partir del ancho lg: var(--sf-d4)` |
| `--sf-text--height-9` | `var(--sf-d3); a partir del ancho lg: var(--sf-e0)` |
| `--sf-text--size-10` | `var(--sf-d0); a partir del ancho lg: var(--sf-d6)` |
| `--sf-text--height-10` | `var(--sf-d5); a partir del ancho lg: var(--sf-e2)` |
| `--sf-text--size-11` | `var(--sf-d1); a partir del ancho lg: var(--sf-d8)` |
| `--sf-text--height-11` | `var(--sf-d6); a partir del ancho lg: var(--sf-e3)` |
| `--sf-text--size-12` | `var(--sf-d2); a partir del ancho lg: var(--sf-e0)` |
| `--sf-text--height-12` | `var(--sf-d8); a partir del ancho lg: var(--sf-e5)` |
| `--sf-title--height-1` | `var(--sf-b6); a partir del ancho lg: var(--sf-b8)` |
| `--sf-title--height-2` | `var(--sf-b8); a partir del ancho lg: var(--sf-c2)` |
| `--sf-title--height-3` | `var(--sf-c0); a partir del ancho lg: var(--sf-c4)` |
| `--sf-title--height-4` | `var(--sf-c2); a partir del ancho lg: var(--sf-c6)` |
| `--sf-title--height-5` | `var(--sf-c3); a partir del ancho lg: var(--sf-c8)` |
| `--sf-title--height-6` | `var(--sf-c4); a partir del ancho lg: var(--sf-d0)` |
| `--sf-title--height-7` | `var(--sf-c6); a partir del ancho lg: var(--sf-d2)` |
| `--sf-title--height-8` | `var(--sf-c8); a partir del ancho lg: var(--sf-d4)` |
| `--sf-title--height-9` | `var(--sf-d0); a partir del ancho lg: var(--sf-d6)` |
| `--sf-title--height-10` | `var(--sf-d2); a partir del ancho lg: var(--sf-d9)` |
| `--sf-title--height-11` | `var(--sf-d3); a partir del ancho lg: var(--sf-e0)` |
| `--sf-title--height-12` | `var(--sf-d4); a partir del ancho lg: var(--sf-e2)` |

En CSS, escapa la barra del nombre de la clase: `var(--sf-text--size-1\/4)`.

## Uso

Niveles de la escala de texto:

| Clase | Dónde se usa |
| :--- | :--- |
| `text-1/4` … `text-1/2` | etiquetas pequeñas, contadores y notas al pie |
| `text-1` | texto normal |
| `text-2` … `text-4` | texto grande y subtítulos |
| `text-5` … `text-8` | títulos |
| `text-9` … `text-12` | títulos grandes y cifras destacadas en catálogos |

Para los títulos, resulta más práctico ajustar el tamaño, el interlineado y el grosor juntos:

```html
<h2 class="text-6 heading weight-bold">Título de la sección</h2>
<p class="text-1">Texto normal de un párrafo.</p>
<span class="text-1/2 color-on-surface-variant">Etiqueta</span>
```

Para cambiar los tamaños de la escala en todo el proyecto, redefine los tokens `--sf-text--size-*` y `--sf-text--height-*` en el tema.

## Limitaciones

- `text-*` carece de prefijos de ancho de pantalla. La variante `md:text-6` no existe.
- `text-1/3` y `text-1/2` aplican el mismo tamaño e interlineado.
- `text-*` y `line-*` definen `line-height` en la misma capa de la cascada. Al combinarlas, prevalece la regla que se carga en último lugar.

## Véase también

- [Tamaño de los encabezados](/es/utilities/typography/title-size/)
- [Altura de línea](/es/utilities/typography/line-height/)
- [Tipografía](/es/guide/size-and-type/typography/)
- [Escala de tamaños](/es/guide/size-and-type/scales/#unidad-base-y-escala-de-primitivas)
