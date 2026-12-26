---
title: "Longitud de línea"
description: "Limita el ancho del bloque de texto a una cantidad de caracteres que facilite la lectura."
---

# Longitud de línea

Las clases `measure-*` limitan el ancho máximo de un bloque a uno de tres niveles medidos en caracteres: 52, 80 o 96. Úsalas en artículos, descripciones y formularios para que las líneas sigan siendo legibles en pantallas anchas.

## Ejemplo

### Valores

El fondo muestra el ancho del bloque.

:::example {id="utilities/typography/text-max-width" label="measure-narrow, measure, measure-wide"}
:::

### Ancho de la ventana

Cambia el ancho de la ventana gráfica: la línea admite más caracteres a partir de `lg`.

:::example {id="utilities/typography/text-max-width-responsive" label="measure-narrow lg:measure-wide"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `measure` | `max-width: var(--sf-measure-80)` | — |
| `measure-wide` | `max-width: var(--sf-measure-96)` | — |
| `measure-narrow` | `max-width: var(--sf-measure-52)` | — |
| `measure-20` | `max-width: var(--sf-measure-20)` | — |
| `measure-28` | `max-width: var(--sf-measure-28)` | — |
| `measure-36` | `max-width: var(--sf-measure-36)` | — |
| `measure-44` | `max-width: var(--sf-measure-44)` | — |
| `measure-52` | `max-width: var(--sf-measure-52)` | — |
| `measure-64` | `max-width: var(--sf-measure-64)` | — |
| `measure-80` | `max-width: var(--sf-measure-80)` | — |
| `measure-96` | `max-width: var(--sf-measure-96)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:measure`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |

## Uso

El ancho corresponde a un nivel de la escala `--sf-measure-*`. Cada carácter de referencia equivale a la mitad del tamaño del texto base (`--sf-measure--char`) y cada nivel representa N caracteres. El límite se ajusta al tamaño del texto, a la densidad y al tamaño de fuente del navegador para mantener aproximadamente el mismo número de caracteres por línea.

| Clase | Ancho | Con texto de 16 | Dónde se usa |
| :--- | :--- | :--- | :--- |
| `measure-narrow` | `--sf-measure-52` | 416 px | columnas estrechas, pies de ilustración y texto junto a una imagen |
| `measure` | `--sf-measure-80` | 640 px | texto principal |
| `measure-wide` | `--sf-measure-96` | 768 px | texto de consulta y tablas dentro del texto |

Para los demás niveles (20, 28, 36, 44 y 64 caracteres), define el ancho del bloque con las clases [`w-measure-*`, `max-w-measure-*` y `min-w-measure-*`](/es/utilities/sizes/width/).

```html
<article class="measure">
  <p>Párrafo de un artículo…</p>
</article>
```

## Limitaciones

- La clase solo define `max-width`. Para centrar el bloque, añade los márgenes `m-inline-auto` o ajusta el diseño del contenedor.
- Con letras anchas o una fuente monoespaciada, el número real de caracteres por línea puede diferir del indicado.

## Véase también

- [Tamaño del texto](/es/utilities/typography/text-size/)
- [Ancho máximo](/es/utilities/sizes/max-width/)
