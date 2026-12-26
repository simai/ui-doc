---
title: "Posicionamiento del elemento"
description: "Establece el modo de posicionamiento, las coordenadas del elemento según las direcciones lógicas y el desplazamiento en fracciones de anchura."
---

# Posicionamiento del elemento

Las clases de posición definen la propiedad `position` (`static`, `relative`, `absolute`, `fixed`, `sticky`) y las coordenadas desde los lados: arriba, abajo, inicio y final de la línea. Utilízalas para etiquetas en la tarjeta, capas superpuestas sobre el contenido y encabezados fijos, y `offset-*` para desplazar el bloque en la línea en una fracción de anchura.

## Ejemplo

### Esquema de posicionamiento

A cada ejemplo se le asignan coordenadas iguales `top-b6 inline-start-b6`. Para `static` no tienen efecto, `relative` desplaza el elemento y lo mantiene en su posición en el flujo, `absolute` extrae el elemento del flujo y lo coloca respecto al padre más cercano posicionado. Despliega el último ejemplo: el encabezado con `sticky top-0` permanece arriba.

:::example {id="utilities/layout/element-position-type" label="static, relative, absolute y sticky"}
:::

### Lados y esquinas

Dentro de cada marco con clase `relative` se encuentra un elemento con clase `absolute`. La etiqueta encima del marco son sus coordenadas.

:::example {id="utilities/layout/element-position" label="inset-0, inset-x-0, inset-y-0, esquinas y inset-center"}
:::

### Fracciones y escala de tamaños

A la izquierda, las etiquetas se posicionan en proporción a la anchura y altura del marco. A la derecha, el contador se muestra fuera del ángulo del botón mediante coordenadas negativas en la escala de dimensiones.

:::example {id="utilities/layout/element-position-scale" label="inline-start-1/4 … 3/4 y -top-b2 -inline-end-b2"}
:::

### Desplazamiento con offset según el ancho de la ventana

`offset-*` agrega un reborde externo al principio de la línea correspondiente a una fracción de la anchura del padre. Cambie el ancho de la ventana gráfica: el último ejemplo se desplaza solo en función del ancho `md`.

:::example {id="utilities/layout/element-position-offset" label="offset-2/12, offset-6/12 y md:offset-3/12"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `top-0` | `top: 0` | — |
| `inline-end-0` | `inset-inline-end: 0` | — |
| `bottom-0` | `bottom: 0` | — |
| `inline-start-0` | `inset-inline-start: 0` | — |
| `top-auto` | `top: auto` | — |
| `inline-end-auto` | `inset-inline-end: auto` | — |
| `bottom-auto` | `bottom: auto` | — |
| `inline-start-auto` | `inset-inline-start: auto` | — |
| `top-1/2` | `top: 50%` | — |
| `inline-end-1/2` | `inset-inline-end: 50%` | — |
| `bottom-1/2` | `bottom: 50%` | — |
| `inline-start-1/2` | `inset-inline-start: 50%` | — |
| `top-1/3` | `top: 33.333333%` | — |
| `inline-end-1/3` | `inset-inline-end: 33.333333%` | — |
| `bottom-1/3` | `bottom: 33.333333%` | — |
| `inline-start-1/3` | `inset-inline-start: 33.333333%` | — |
| `top-2/3` | `top: 66.666667%` | — |
| `inline-end-2/3` | `inset-inline-end: 66.666667%` | — |
| `bottom-2/3` | `bottom: 66.666667%` | — |
| `inline-start-2/3` | `inset-inline-start: 66.666667%` | — |
| `top-1/4` | `top: 25%` | — |
| `inline-end-1/4` | `inset-inline-end: 25%` | — |
| `bottom-1/4` | `bottom: 25%` | — |
| `inline-start-1/4` | `inset-inline-start: 25%` | — |
| `top-3/4` | `top: 75%` | — |
| `inline-end-3/4` | `inset-inline-end: 75%` | — |
| `bottom-3/4` | `bottom: 75%` | — |
| `inline-start-3/4` | `inset-inline-start: 75%` | — |
| `top-1/5` | `top: 20%` | — |
| `inline-end-1/5` | `inset-inline-end: 20%` | — |
| `bottom-1/5` | `bottom: 20%` | — |
| `inline-start-1/5` | `inset-inline-start: 20%` | — |
| `top-2/5` | `top: 40%` | — |
| `inline-end-2/5` | `inset-inline-end: 40%` | — |
| `bottom-2/5` | `bottom: 40%` | — |
| `inline-start-2/5` | `inset-inline-start: 40%` | — |
| `top-3/5` | `top: 60%` | — |
| `inline-end-3/5` | `inset-inline-end: 60%` | — |
| `bottom-3/5` | `bottom: 60%` | — |
| `inline-start-3/5` | `inset-inline-start: 60%` | — |
| `top-4/5` | `top: 80%` | — |
| `inline-end-4/5` | `inset-inline-end: 80%` | — |
| `bottom-4/5` | `bottom: 80%` | — |
| `inline-start-4/5` | `inset-inline-start: 80%` | — |
| `top-1/6` | `top: 16.666667%` | — |
| `inline-end-1/6` | `inset-inline-end: 16.666667%` | — |
| `bottom-1/6` | `bottom: 16.666667%` | — |
| `inline-start-1/6` | `inset-inline-start: 16.666667%` | — |
| `top-5/6` | `top: 83.333333%` | — |
| `inline-end-5/6` | `inset-inline-end: 83.333333%` | — |
| `bottom-5/6` | `bottom: 83.333333%` | — |
| `inline-start-5/6` | `inset-inline-start: 83.333333%` | — |
| `top-1/12` | `top: 8.333333%` | — |
| `inline-end-1/12` | `inset-inline-end: 8.333333%` | — |
| `bottom-1/12` | `bottom: 8.333333%` | — |
| `inline-start-1/12` | `inset-inline-start: 8.333333%` | — |
| `top-5/12` | `top: 41.666667%` | — |
| `inline-end-5/12` | `inset-inline-end: 41.666667%` | — |
| `bottom-5/12` | `bottom: 41.666667%` | — |
| `inline-start-5/12` | `inset-inline-start: 41.666667%` | — |
| `top-7/12` | `top: 58.333333%` | — |
| `inline-end-7/12` | `inset-inline-end: 58.333333%` | — |
| `bottom-7/12` | `bottom: 58.333333%` | — |
| `inline-start-7/12` | `inset-inline-start: 58.333333%` | — |
| `top-11/12` | `top: 91.666667%` | — |
| `inline-end-11/12` | `inset-inline-end: 91.666667%` | — |
| `bottom-11/12` | `bottom: 91.666667%` | — |
| `inline-start-11/12` | `inset-inline-start: 91.666667%` | — |
| `top-full` | `top: 100%` | — |
| `inline-end-full` | `inset-inline-end: 100%` | — |
| `bottom-full` | `bottom: 100%` | — |
| `inline-start-full` | `inset-inline-start: 100%` | — |
| `inset-0` | `top: 0; inset-inline-end: 0; bottom: 0; inset-inline-start: 0` | — |
| `inset-x-0` | `inset-inline-end: 0; inset-inline-start: 0` | — |
| `inset-y-0` | `top: 0; bottom: 0` | — |
| `inset-center` | `inset-inline-start: 50%; top: 50%` | — |
| `top-{valor}` | `top: var(--sf-{valor})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-top-{valor}` | `top: calc(0rem - var(--sf-{valor}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `inline-end-{valor}` | `inset-inline-end: var(--sf-{valor})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-inline-end-{valor}` | `inset-inline-end: calc(0rem - var(--sf-{valor}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `bottom-{valor}` | `bottom: var(--sf-{valor})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-bottom-{valor}` | `bottom: calc(0rem - var(--sf-{valor}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `inline-start-{valor}` | `inset-inline-start: var(--sf-{valor})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-inline-start-{valor}` | `inset-inline-start: calc(0rem - var(--sf-{valor}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `block-start-{valor}` | `top: var(--sf-{valor}); inset-block-start: var(--sf-{valor})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-block-start-{valor}` | `top: calc(0rem - var(--sf-{valor})); inset-block-start: calc(0rem - var(--sf-{valor}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `block-end-{valor}` | `bottom: var(--sf-{valor}); inset-block-end: var(--sf-{valor})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-block-end-{valor}` | `bottom: calc(0rem - var(--sf-{valor})); inset-block-end: calc(0rem - var(--sf-{valor}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `offset-1/12` | `margin-inline-start: 8.333333%` | — |
| `offset-2/12` | `margin-inline-start: 16.666667%` | — |
| `offset-3/12` | `margin-inline-start: 25%` | — |
| `offset-4/12` | `margin-inline-start: 33.333333%` | — |
| `offset-5/12` | `margin-inline-start: 41.666667%` | — |
| `offset-6/12` | `margin-inline-start: 50%` | — |
| `offset-7/12` | `margin-inline-start: 58.333333%` | — |
| `offset-8/12` | `margin-inline-start: 66.666667%` | — |
| `offset-9/12` | `margin-inline-start: 75%` | — |
| `offset-10/12` | `margin-inline-start: 83.333333%` | — |
| `offset-11/12` | `margin-inline-start: 91.666667%` | — |
| `static` | `position: static` | — |
| `fixed` | `position: fixed` | — |
| `absolute` | `position: absolute` | — |
| `relative` | `position: relative` | — |
| `sticky` | `position: sticky` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:top-0`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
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
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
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

### Esquema de posicionamiento

- `relative` — el elemento permanece en el flujo, sus coordenadas lo desplazan desde su posición. Normalmente, `relative` se coloca sobre el padre para que las coordenadas del anidado `absolute` se calculen respecto a él.
- `absolute` — el elemento sale del flujo y se coloca en las coordenadas relativas al padre más cercano con una posición distinta de `static`.
- `fixed` — el elemento se posiciona relativo a la ventana y no se desplaza junto con la página.
- `sticky` — el elemento se desplaza junto con su contenido hasta llegar a las coordenadas y allí se detiene dentro de su padre.
- `static` — flujo normal, las coordenadas no tienen efecto. Se requiere para anular la posición con prefijo de anchura: `absolute md:static`.

### Coordenadas

Los lados se denominan lógicamente: `inline-start` — inicio de la línea, `inline-end` — fin de la línea; `top` y `bottom` — arriba y abajo. `block-start` y `block-end` definen el inicio y el fin del bloque y en el escritura horizontal coinciden con `top` y `bottom`.

| Valor | Ejemplo | Distancia |
| :--- | :--- | :--- |
| `0`, `auto`, `full` | `top-0`, `inline-end-full` | cero, automático, `100%` |
| fracción | `top-1/2`, `inline-start-3/12` | fracción del tamaño del padre posicionante |
| escala de tamaños | `bottom-b2`, `block-start-c6` | token `--sf-{valor}` |
| escala negativa | `-top-b2`, `-inline-end-a8` | token con signo negativo |

Abreviaturas: `inset-0` — todas las cuatro direcciones, `inset-x-0` — inicio y fin de la línea, `inset-y-0` — arriba y abajo.

```html
<div class="relative">
  <img src="photo.jpg" alt="">
  <span class="absolute top-b2 inline-end-b2">Nuevo</span>
</div>
```

### Centrado

`inset-center` coloca el corner superior del elemento desde el inicio de la línea en el centro de la caja. Para que el elemento esté centrado, desplace su posición en la mitad de su tamaño:

```html
<div class="absolute inset-center -translate-x-half -translate-y-half">…</div>
```

### Desplazamiento con offset

`offset-1/12` … `offset-11/12` definen `margin-inline-start` en doceavos de la anchura del padre. Juntos con la anchura `w-*/12` colocan el bloque en una cuadrícula de doce columnas.

```html
<div class="flex">
  <div class="offset-3/12 w-6/12">Centrado en una cuadrícula de doce columnas</div>
</div>
```

### Ancho de la ventana

Con el prefijo de ancho, la clase actúa a partir de la anchura indicada y más ancha: `md:absolute`, `md:top-0`, `md:offset-3/12`. Para valores negativos, el signo menos se coloca antes del prefijo: `-md:top-b2`.

## Limitaciones

- Las coordenadas no tienen efecto sobre el elemento con `static`, y para `absolute` se calculan desde el padre más cercano posicionado — en su ausencia, desde el bloque inicial de la página.
- `sticky` se fija en el antecesor más cercano, cuyo `overflow` difiera de `visible`. Si este antecesor no se desplaza, el elemento no se fijará.
- `inset-center` lógico, y `-translate-x-half` — físico. En dirección de derecha a izquierda para centrar, tome `translate-x-half`.
- No existen partes negativas: `-top-1/2` no existe.
- Las clases no tienen prefijos de estado.

## Véase también

- [Orden de apilamiento](/es/utilities/layout/z-index/)
- [Traslación](/es/utilities/transform/transform-translate/)
- [Ancho](/es/utilities/sizes/width/)
- [Margen exterior](/es/utilities/indents/margin/)
