---
title: "Ancho máximo"
description: "Limita la anchura del elemento desde arriba: por pasos de la escala de tamaños, anchura de la pantalla, longitud de la línea de texto o anchura del padre."
---

# Ancho máximo

Las clases de ancho máximo definen la propiedad `max-width`. El elemento puede ser más estrecho, pero nunca superar el valor indicado. Úsalas para limitar el ancho de un bloque en pantallas anchas, mantener una longitud de línea legible o impedir que una imagen desborde su contenedor.

## Ejemplo

### Escala de tamaños

Las clases de `max-w-a0` a `max-w-i9` toman el límite de la escala de tamaños. Cada franja intenta ocupar todo el ancho (`w-full`) hasta alcanzar su límite. Si el límite supera el ancho de la columna, la franja ocupa toda la columna.

:::example {id="utilities/sizes/max-width" label="Límite según la escala de tamaños"}
:::

### Límites según los nombres de los puntos de interrupción

Los límites de `max-w-sm` a `max-w-xxl` toman sus nombres de los anchos de pantalla. Si el límite de la franja supera el ancho de la columna, ocupa toda la columna. Cambia el ancho de la ventana gráfica para ver la diferencia entre los valores.

:::example {id="utilities/sizes/max-width-container" label="max-w-sm … max-w-xxl"}
:::

### Longitud de línea

`max-w-prose` limita la longitud de la línea de texto a una adecuada para la lectura. `max-w-none` elimina esta restricción.

:::example {id="utilities/sizes/max-width-prose" label="max-w-prose y max-w-none"}
:::

### Ancho del elemento padre y del contenido

El borde discontinuo delimita el elemento padre. Con `max-w-full`, el elemento de ancho fijo se mantiene dentro del padre. `max-w-min` reduce el bloque al ancho de la palabra más larga y `max-w-fit`, al ancho del texto.

:::example {id="utilities/sizes/max-width-content" label="max-w-full, max-w-min y max-w-fit"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: la franja ocupa todo el ancho en pantallas estrechas y su ancho queda limitado a partir de `md`.

:::example {id="utilities/sizes/max-width-responsive" label="Límite según el ancho de pantalla"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `max-w-full` | `max-width: 100%` | — |
| `max-w-screen` | `max-width: 100vw` | — |
| `max-w-min` | `max-width: -webkit-min-content; max-width: -moz-min-content; max-width: min-content` | — |
| `max-w-max` | `max-width: -webkit-max-content; max-width: -moz-max-content; max-width: max-content` | — |
| `max-w-fit` | `max-width: -webkit-fit-content; max-width: -moz-fit-content; max-width: fit-content` | — |
| `max-w-0` | `max-width: 0` | — |
| `max-w-none` | `max-width: none` | — |
| `max-w-measure-{valor}` | `max-width: var(--sf-measure-{valor})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `max-w-sm` | `max-width: var(--sf-g6)` | — |
| `max-w-md` | `max-width: var(--sf-h1)` | — |
| `max-w-lg` | `max-width: var(--sf-h5)` | — |
| `max-w-xl` | `max-width: var(--sf-h8)` | — |
| `max-w-xxl` | `max-width: var(--sf-i0)` | — |
| `max-w-{valor}` | `max-width: var(--sf-{valor})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:max-w-full`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-g6` | `32rem` |
| `--sf-h1` | `44rem` |
| `--sf-h5` | `60rem` |
| `--sf-h8` | `72rem` |
| `--sf-i0` | `80rem` |
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h9` | `76rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

## Uso

### Cómo elegir un valor

- Para limitar un bloque en pantallas anchas, como un formulario, una tarjeta o un diálogo, combina `w-full` con un límite de la escala de tamaños como `max-w-h0` o con un ancho de pantalla con nombre como `max-w-md`.
- Texto del artículo: `max-w-prose`.
- Imagen y otro elemento con ancho propio — `max-w-full`, para que se reduzca junto con el padre.
- `max-w-none` elimina el límite, por ejemplo en una pantalla amplia.

```html
<form class="w-full max-w-g0">…</form>

<article class="max-w-prose">…</article>

<img class="max-w-full" src="photo.jpg" alt="">
```

### Bloque centrado

Para que el bloque limitado esté centrado, añádele márgenes externos automáticos horizontalmente.

```html
<main class="w-full max-w-lg m-inline-auto">…</main>
```

### Límite según el ancho de pantalla

```html
<div class="max-w-none md:max-w-f6">…</div>
```

## Limitaciones

- Los límites `max-w-sm` … `max-w-xxl` — valores fijos en píxeles del CSS; los temas variables no los modifican.
- `max-w-screen` es igual a la anchura de la ventana gráfica junto con la barra vertical de desplazamiento.
- El ancho máximo prevalece sobre el ancho: con `w-full max-w-f6`, el elemento no supera `max-w-f6`. El ancho mínimo, a su vez, prevalece sobre el máximo.
- La familia no tiene prefijos de estado ni valores negativos.

## Véase también

- [Ancho](/es/utilities/sizes/width/)
- [Ancho mínimo](/es/utilities/sizes/min-width/)
- [Contenedor](/es/utilities/layout/container/)
- [Ancho máximo del contenedor](/es/utilities/layout/max-container/)
- [Escala de tamaños](/es/guide/size-and-type/scales/#unidad-base-y-escala-de-primitivas)
