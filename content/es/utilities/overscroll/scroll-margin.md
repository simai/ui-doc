---
title: "Margen de desplazamiento"
description: "Deja un margen alrededor del elemento cuando se desplaza hacia él por medio de un ancla, un script o un enlace de desplazamiento."
---

# Margen de desplazamiento

Las clases `scroll-m*` definen `scroll-margin` — el reborde alrededor del elemento que el navegador deja cuando desplaza hacia él: por un enlace de fijación, a través de `scrollIntoView` o al vincular el desplazamiento. El propio elemento en la página no se desplaza. Utilízalas para secciones con cabecera fija y para tarjetas de la barra que deben detenerse no pegadas al borde.

## Ejemplo

Desplaza ambas cintas horizontalmente. Las tarjetas se unen al inicio de la cinta: sin margen — pegadas al borde, con `scroll-m-inline-start-4` — con un espacio, en el que se ve la tarjeta anterior.

:::example {id="utilities/overscroll/scroll-margin" label="Separación en el punto de ajuste"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `scroll-m-{valor}` | `scroll-margin: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-top-{valor}` | `scroll-margin-top: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-inline-end-{valor}` | `scroll-margin-inline-end: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-bottom-{valor}` | `scroll-margin-bottom: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-inline-start-{valor}` | `scroll-margin-inline-start: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-inline-{valor}` | `scroll-margin-inline-end: var(--sf-space-{valor}); scroll-margin-inline-start: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-block-{valor}` | `scroll-margin-top: var(--sf-space-{valor}); scroll-margin-bottom: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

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

En CSS, escapa la barra del nombre de la clase: `var(--sf-space-1\/4)`.

## Uso

### Sección bajo una cabecera fija

La cabecera fija cierra el inicio del apartado al que se ha navegado por el enlace. El reborde superior baja el apartado bajo ella:

```html
<header class="sticky top-0">…</header>
<section id="price" class="scroll-m-top-8">…</section>
```

### Lados y escala

| Patrón | Lado |
| :--- | :--- |
| `scroll-m-{valor}` | todos los lados |
| `scroll-m-top-{valor}`, `scroll-m-bottom-{valor}` | arriba, abajo |
| `scroll-m-block-{valor}` | arriba y abajo |
| `scroll-m-inline-start-{valor}`, `scroll-m-inline-end-{valor}` | al inicio y al final de la línea |
| `scroll-m-inline-{valor}` | al inicio y al final de la línea |

Los nombres siguen las convenciones de los márgenes normales `m-*`. Las formas breves `scroll-mt-*`, `scroll-mb-*` y `scroll-my-*` son nombres antiguos de la escala principal y seguirán funcionando hasta el 2027-01-01.

Escala principal — pasos de márgenes `0`, `1/4`, `1/3`, `1/2`, `1` … `8` (tokens `--sf-space-*`, crecen en pantallas amplias). Escala extendida — tokens de tamaño `a0` … `i9` con valor exacto, incluidos clases negativas `-scroll-m-*`; en ella no hay clases `scroll-my-*` y `scroll-m-inline-*`.

```html
<div class="scroll-mt-c6">Distancia 2rem en cualquier ancho</div>
```

## Limitaciones

- El margen funciona solo al desplazarse hacia el elemento; no afecta al marcado ni a los vecinos. Para los espacios entre elementos, usa los [margenes externos](/es/utilities/indents/margin/).
- Las clases `inline-start` y `inline-end` son lógicas: al escribir de derecha a izquierda, los lados cambian de posición.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Espaciado interior de desplazamiento](/es/utilities/overscroll/scroll-padding/)
- [Alineación del ajuste de desplazamiento](/es/utilities/overscroll/scroll-snap-align/)
- [Desplazamiento suave](/es/utilities/overscroll/overscroll-behavior-smooth/)
