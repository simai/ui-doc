---
title: "Altura"
description: "Establece la altura del elemento: en pasos de la escala de tamaños, en fracciones del padre, según su contenido o en fracciones de la altura de la ventana."
---

# Altura

Las clases de altura definen la propiedad `height`. Utilízalas cuando al elemento le es necesario un valor de altura: exacto según la escala de tamaños, fracción del padre con altura especificada, altura basada en el contenido o altura del marco de visualización.

## Ejemplo

### Escala de tamaños

Las clases `h-a0` … `h-i9` toman el valor de la escala de tamaños: la letra — grupo, el número — paso dentro de él. Debajo de cada columna está la clase que define su altura.

:::example {id="utilities/sizes/height" label="Altura según la escala de tamaños"}
:::

### Fracciones del elemento padre

La fracción — es una parte de la altura del padre. La fracción se aplica solo cuando al padre le ha sido asignada una altura: aquí en el borde punteado — `h-f0`.

:::example {id="utilities/sizes/height-fractions" label="Fracciones de la altura del elemento padre"}
:::

### Según el contenido

En un flex-row, el elemento con `h-auto` se estira hasta la altura del grupo. `h-fit`, `h-min` y `h-max` definen la altura según el contenido, y el elemento no se estira.

:::example {id="utilities/sizes/height-content" label="h-auto, h-fit, h-min y h-max"}
:::

### Fracciones de la ventana gráfica

`h-screen-1/4` … `h-screen-3/4` — fracciones de la altura de la ventana gráfica. Cambie la altura de la ventana: los paneles se modifican junto con ella.

:::example {id="utilities/sizes/height-screen" label="Fracciones de la altura de la ventana gráfica"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: la franja gana altura a partir de `md` y vuelve a crecer a partir de `xl`.

:::example {id="utilities/sizes/height-responsive" label="Altura según el ancho de pantalla"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `h-auto` | `height: auto` | — |
| `h-1/2` | `height: 50%` | — |
| `h-1/3` | `height: 33.333333%` | — |
| `h-2/3` | `height: 66.666667%` | — |
| `h-1/4` | `height: 25%` | — |
| `h-3/4` | `height: 75%` | — |
| `h-1/5` | `height: 20%` | — |
| `h-2/5` | `height: 40%` | — |
| `h-3/5` | `height: 60%` | — |
| `h-4/5` | `height: 80%` | — |
| `h-1/6` | `height: 16.666667%` | — |
| `h-5/6` | `height: 83.333333%` | — |
| `h-full` | `height: 100%` | — |
| `h-screen` | `height: 100vh` | — |
| `h-screen-{valor}` | `height: var(--sf-viewport-height-{valor})` | `small`, `large`, `dynamic` |
| `h-screen-1/2` | `height: 50vh` | — |
| `h-screen-1/3` | `height: 33.333333vh` | — |
| `h-screen-2/3` | `height: 66.666667vh` | — |
| `h-screen-1/4` | `height: 25vh` | — |
| `h-screen-3/4` | `height: 75vh` | — |
| `h-{valor}` | `height: -webkit-{valor}-content; height: -moz-{valor}-content; height: {valor}-content` | `min`, `max`, `fit` |
| `h-px` | `height: 1px` | — |
| `h-0` | `height: 0` | — |
| `h-{valor}` | `height: var(--sf-{valor})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:h-auto`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-viewport-height-small` | `100vh` |
| `--sf-viewport-height-large` | `100vh` |
| `--sf-viewport-height-dynamic` | `100vh` |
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

- La altura exacta del elemento de interfaz — las barras, iconos, previsualizaciones — corresponde a la clase de escala de tamaños, por ejemplo `h-d6`. Los valores de pasos se encuentran en la página [Escala de tamaños](/es/guide/size-and-type/scales/#unidad-base-y-escala-de-primitivas).
- La altura dentro del bloque con altura especificada — fracciones `h-1/2` … `h-5/6` o `h-full`.
- Altura según el contenido — `h-auto`, valor predeterminado. `h-fit`, `h-min` y `h-max` son necesarios allí donde la altura se estire de otra forma: en flex y grid.
- `h-min` y `h-max` — nombres principales; `h-content-min` y `h-content-max` proporcionan los mismos valores.

```html
<div class="h-f0">
  <div class="h-1/2">La mitad de la altura del elemento padre</div>
</div>
```

### Altura de la ventana gráfica

`h-screen` es igual a la altura de la ventana gráfica (`100vh`), `h-screen-1/2` y otros fragmentos — partes de esta altura. En navegadores móviles, la altura de la ventana cambia cuando aparece y desaparece la barra de direcciones. `h-screen-small`, `h-screen-large` y `h-screen-dynamic` toman una pequeña, grande y altura actual de la ventana (`svh`, `lvh`, `dvh`) de las variables del tema; en navegadores sin soporte para estas unidades, el valor es la altura de la ventana.

```html
<section class="h-screen-dynamic">Primera pantalla</section>
```

Si el contenido puede quedar por encima de la ventana, especifique la altura mínima, no la altura — [`min-h-screen`](/es/utilities/sizes/min-height/).

### Altura según el ancho de pantalla

```html
<div class="h-d6 md:h-e6">Banner</div>
```

## Limitaciones

- El porcentaje del padre (`h-1/2`, `h-full`) no se aplica si la altura del padre no está definida: en ese caso, el elemento obtiene la altura según su contenido.
- La altura incluye los márgenes internos y el borde: el marco establece un `box-sizing: border-box` para todos los elementos.
- El contenido superior a la altura especificada sale del elemento. Para habilitar su desplazamiento o recorte, agrega la clase [overflow](/es/utilities/layout/overflow/).
- La familia no tiene prefijos de estado ni valores negativos.

## Véase también

- [Altura mínima](/es/utilities/sizes/min-height/)
- [Altura máxima](/es/utilities/sizes/max-height/)
- [Ancho](/es/utilities/sizes/width/)
- [Escala de tamaños](/es/guide/size-and-type/scales/#unidad-base-y-escala-de-primitivas)
- [Desbordamiento](/es/utilities/layout/overflow/)
