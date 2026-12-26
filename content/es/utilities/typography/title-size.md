---
title: "Tamaño de los encabezados"
description: "Aplica a cualquier elemento el tamaño de un título con un interlineado compacto."
---

# Tamaño de los encabezados

Las utilidades de `title-1` a `title-12` usan el mismo tamaño de fuente que el nivel correspondiente de `text-*`, con un interlineado más compacto para texto grande de varias líneas. Los niveles de `title-7` a `title-12` superan a `h1` y se usan para títulos destacados en banners y portadas. Para aplicar el aspecto completo de un título, con tamaño, familia, grosor y márgenes, usa las clases de `sf-h-1` a `sf-h-6`.

## Ejemplo

### Escala

La etiqueta de la izquierda indica la clase del ejemplo.

:::example {id="utilities/typography/title-size" label="title-1 … title-12"}
:::

### Comparación con el tamaño del texto

Ambos ejemplos tienen el mismo tamaño de fuente. Con `title-5` las líneas quedan más juntas.

:::example {id="utilities/typography/title-size-compare" label="text-5 y title-5"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `title-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-title--height-1)` | — |
| `title-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-title--height-2)` | — |
| `title-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-title--height-3)` | — |
| `title-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-title--height-4)` | — |
| `title-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-title--height-5)` | — |
| `title-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-title--height-6)` | — |
| `title-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-title--height-7)` | — |
| `title-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-title--height-8)` | — |
| `title-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-title--height-9)` | — |
| `title-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-title--height-10)` | — |
| `title-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-title--height-11)` | — |
| `title-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-title--height-12)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-text--size-1` | `var(--sf-b4); a partir del ancho lg: var(--sf-b6)` |
| `--sf-title--height-1` | `var(--sf-b6); a partir del ancho lg: var(--sf-b8)` |
| `--sf-text--size-2` | `var(--sf-b6); a partir del ancho lg: var(--sf-c0)` |
| `--sf-title--height-2` | `var(--sf-b8); a partir del ancho lg: var(--sf-c2)` |
| `--sf-text--size-3` | `var(--sf-b8); a partir del ancho lg: var(--sf-c2)` |
| `--sf-title--height-3` | `var(--sf-c0); a partir del ancho lg: var(--sf-c4)` |
| `--sf-text--size-4` | `var(--sf-c0); a partir del ancho lg: var(--sf-c4)` |
| `--sf-title--height-4` | `var(--sf-c2); a partir del ancho lg: var(--sf-c6)` |
| `--sf-text--size-5` | `var(--sf-c1); a partir del ancho lg: var(--sf-c6)` |
| `--sf-title--height-5` | `var(--sf-c3); a partir del ancho lg: var(--sf-c8)` |
| `--sf-text--size-6` | `var(--sf-c2); a partir del ancho lg: var(--sf-c8)` |
| `--sf-title--height-6` | `var(--sf-c4); a partir del ancho lg: var(--sf-d0)` |
| `--sf-text--size-7` | `var(--sf-c4); a partir del ancho lg: var(--sf-d0)` |
| `--sf-title--height-7` | `var(--sf-c6); a partir del ancho lg: var(--sf-d2)` |
| `--sf-text--size-8` | `var(--sf-c6); a partir del ancho lg: var(--sf-d2)` |
| `--sf-title--height-8` | `var(--sf-c8); a partir del ancho lg: var(--sf-d4)` |
| `--sf-text--size-9` | `var(--sf-c8); a partir del ancho lg: var(--sf-d4)` |
| `--sf-title--height-9` | `var(--sf-d0); a partir del ancho lg: var(--sf-d6)` |
| `--sf-text--size-10` | `var(--sf-d0); a partir del ancho lg: var(--sf-d6)` |
| `--sf-title--height-10` | `var(--sf-d2); a partir del ancho lg: var(--sf-d9)` |
| `--sf-text--size-11` | `var(--sf-d1); a partir del ancho lg: var(--sf-d8)` |
| `--sf-title--height-11` | `var(--sf-d3); a partir del ancho lg: var(--sf-e0)` |
| `--sf-text--size-12` | `var(--sf-d2); a partir del ancho lg: var(--sf-e0)` |
| `--sf-title--height-12` | `var(--sf-d4); a partir del ancho lg: var(--sf-e2)` |

## Uso

Los elementos de `h1` a `h6` ya tienen un tamaño predeterminado: `h1` equivale a `title-6`, `h2` a `title-5`, `h3` a `title-3`, `h4` a `title-2`, y tanto `h5` como `h6` a `title-1` ([Escala de títulos](/es/guide/size-and-type/typography/#escala-de-títulos)). Elige el nivel según la estructura del documento. Para dar a un elemento el aspecto de otro nivel, usa las clases de `sf-h-1` a `sf-h-6`. `title-*` solo cambia el tamaño y el interlineado, por ejemplo para un título grande en un banner:

```html
<h2 class="title-8 weight-bold">Título de sección de una página de destino</h2>
<p class="sf-h-3">Etiqueta con aspecto de título de tercer nivel</p>
```

Los tokens `--sf-heading-{N}--size` y `--sf-heading-{N}--height` definen el tamaño y el interlineado de `h1` a `h6`. Redefínelos en el tema para cambiar los títulos de todo el proyecto. Las clases de los estilos base, de `sf-h-1` a `sf-h-6`, aplican el aspecto completo del nivel correspondiente: tamaño, familia, grosor y márgenes.

## Limitaciones

- Estas clases solo cambian el aspecto. Los lectores de pantalla identifican un título por su etiqueta, de `h1` a `h6`.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Tamaño del texto](/es/utilities/typography/text-size/)
- [Altura de línea](/es/utilities/typography/line-height/)
- [Tipografía](/es/guide/size-and-type/typography/)
