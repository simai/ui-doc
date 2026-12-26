---
title: "Ancho"
description: "Establece la anchura del elemento: en pasos de la escala de tamaños, en fracciones o porcentajes del padre, según su contenido o según la anchura de la ventana."
---

# Ancho

Las clases de ancho definen la propiedad `width`. Úsalas para fijar un tamaño de la escala, una fracción del ancho del elemento padre, el ancho del contenido o el ancho de la ventana gráfica.

## Ejemplo

### Escala de tamaños

Las clases de `w-a0` a `w-i9` toman su valor de la escala de tamaños: la letra indica el grupo y el número el nivel dentro del grupo. Sobre cada franja aparece la clase que define su ancho.

:::example {id="utilities/sizes/width" label="Ancho según la escala de tamaños"}
:::

### Fracciones del elemento padre

La fracción — parte de la anchura del padre: las quintas, sextas y doceavas partes se combinan en filas de columnas.

:::example {id="utilities/sizes/width-fractions" label="Fracciones del ancho del elemento padre"}
:::

### Porcentajes

`w-1` … `w-99` definen la anchura en porcentajes respecto al padre con un paso de un punto porcentual.

:::example {id="utilities/sizes/width-percent" label="Ancho en porcentaje"}
:::

### Según el contenido

Línea de puntos — padre. `w-auto` ocupa toda su anchura, `w-fit` y `w-max` son iguales a la longitud del texto, `w-min` — al palabra más larga.

:::example {id="utilities/sizes/width-content" label="w-auto, w-fit, w-min y w-max"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: en pantallas estrechas, la franja ocupa todo el ancho. A partir de `md` ocupa la mitad y a partir de `xl`, un tercio.

:::example {id="utilities/sizes/width-responsive" label="Ancho según el ancho de pantalla"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `w-auto` | `width: auto` | — |
| `w-1/2` | `width: 50%` | — |
| `w-1/3` | `width: 33.333333%` | — |
| `w-2/3` | `width: 66.666667%` | — |
| `w-1/4` | `width: 25%` | — |
| `w-3/4` | `width: 75%` | — |
| `w-1/5` | `width: 20%` | — |
| `w-2/5` | `width: 40%` | — |
| `w-3/5` | `width: 60%` | — |
| `w-4/5` | `width: 80%` | — |
| `w-1/6` | `width: 16.666667%` | — |
| `w-5/6` | `width: 83.333333%` | — |
| `w-1/12` | `width: 8.333333%` | — |
| `w-5/12` | `width: 41.666667%` | — |
| `w-7/12` | `width: 58.333333%` | — |
| `w-11/12` | `width: 91.666667%` | — |
| `w-full` | `width: 100%` | — |
| `w-screen` | `width: 100vw` | — |
| `w-screen-{valor}` | `width: var(--sf-viewport-width-{valor})` | `small`, `large`, `dynamic` |
| `w-{valor}` | `width: -webkit-{valor}-content; width: -moz-{valor}-content; width: {valor}-content` | `min`, `max`, `fit` |
| `w-px` | `width: 1px` | — |
| `w-0` | `width: 0` | — |
| `w-measure-{valor}` | `width: var(--sf-measure-{valor})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `w-{valor}` | `width: var(--sf-{valor})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:w-auto`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-viewport-width-small` | `100vw` |
| `--sf-viewport-width-large` | `100vw` |
| `--sf-viewport-width-dynamic` | `100vw` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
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

### Cómo elegir un valor

- Anchura exacta del elemento de interfaz: iconos, avatar, campo, columna de anchura fija — clase de escala de tamaños, por ejemplo `w-e8`. Valores de pasos — en la página [Escala de tamaños](/es/guide/size-and-type/scales/#unidad-base-y-escala-de-primitivas).
- Las columnas en fila — porciones: `w-1/2`, `w-1/3`, `w-3/12`. `w-1/1` y `w-full` tienen el mismo valor.
- Porcentaje arbitrario — `w-1` … `w-99`; para toda la anchura — `w-full`.
- Anchura según el texto — `w-fit`: el elemento no es más ancho que su contenido ni que su padre. `w-max` muestra el texto en una sola línea y sale fuera del padre si el texto es más largo.
- `w-auto` devuelve la anchura por defecto, por ejemplo, para anular el valor con anchura menor de pantalla.

```html
<div class="flex">
  <aside class="w-3/12">Menú</aside>
  <main class="w-9/12">Contenido</main>
</div>

<img class="w-d6 h-d6" src="avatar.png" alt="">
```

### Ancho de la ventana gráfica

`w-screen` es igual a la anchura de la ventana gráfica. `w-screen-small`, `w-screen-large` y `w-screen-dynamic` adoptan valores pequeños, grandes y actuales de la anchura de la ventana (`svw`, `lvw`, `dvw`) de las variables del tema; en el navegador sin soporte para estas unidades, el valor es la anchura de la ventana.

### Ancho según el ancho de pantalla

La clase básica define la anchura en pantallas estrechas, la clase con prefijo establece una anchura igual o mayor que la especificada.

```html
<div class="w-full md:w-1/2 xl:w-1/3">Tarjeta</div>
```

## Limitaciones

- El ancho incluye los márgenes internos y el borde: el marco establece a todos los elementos `box-sizing: border-box`.
- Las partes y los porcentajes se calculan desde la anchura del padre. Para un elemento de línea, la anchura no tiene efecto: conviértelo en un elemento block, por ejemplo con la clase `inline-block`.
- Dentro del marco con barra vertical de desplazamiento `w-screen`, el área es más ancha que el contenido de la página y permite desplazamiento horizontal.
- La familia no tiene prefijos de estado ni valores negativos.

## Véase también

- [Ancho mínimo](/es/utilities/sizes/min-width/)
- [Ancho máximo](/es/utilities/sizes/max-width/)
- [Altura](/es/utilities/sizes/height/)
- [Escala de tamaños](/es/guide/size-and-type/scales/#unidad-base-y-escala-de-primitivas)
- [Modo de visualización](/es/utilities/layout/display/)
