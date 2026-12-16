---
title: "Margen exterior"
description: "Establece la distancia alrededor del elemento: en todas las direcciones, por un solo lado o eje, negativa y automática."
---

# Margen exterior

Las clases `m-*` definen la propiedad `margin`, el espacio exterior que separa el elemento de sus vecinos y de los bordes de su contenedor. Úsalas para separar un bloque de su entorno, alinearlo con un borde mediante `auto` o desplazarlo con un margen negativo.

## Ejemplo

### Escala de espaciado

El bloque oscuro está dentro de un marco de puntos; la franja clara entre ellos es el margen externo. La etiqueta sobre el ejemplo es la clase en el bloque oscuro.

:::example {id="utilities/indents/margin" label="m-0 … m-4"}
:::

### Un lado o un eje

`m-top-*` y `m-bottom-*` definen el margen superior e inferior, `m-inline-start-*` y `m-inline-end-*` — al principio y al final de la línea, `m-inline-*` y `m-block-*` — inmediatamente a ambos lados del eje de línea o de bloque.

:::example {id="utilities/indents/margin-sides" label="Lados y ejes"}
:::

### Inicio y fin de la línea

Los lados `inline-start` y `inline-end` siguen la dirección del texto: cuando `dir="rtl"` el comienzo de la línea está a la derecha, el reborde también se traslada allí.

:::example {id="utilities/indents/margin-direction" label="m-inline-start en LTR y RTL"}
:::

### Margen negativo

La clase con un signo menos al frente empuja el elemento hacia afuera: hacia el bloque vecino o fuera del borde del padre.

:::example {id="utilities/indents/margin-negative" label="-m-top-3 y -m-inline-start-3"}
:::

### Margen automático

`auto` recupera todo el espacio disponible por su lado: centra el bloque de ancho especificado o empuja el elemento del contenedor flex hasta el borde opuesto.

:::example {id="utilities/indents/margin-auto" label="m-inline-auto, m-inline-start-auto, m-top-auto"}
:::

### Escala fija

Las clases de apariencia `m-a4`, `m-c4` toman el tamaño de la escala `--sf-a0` … `--sf-i9` y no cambian con el ancho de la pantalla.

:::example {id="utilities/indents/margin-ext" label="m-a4 … m-d0"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: el margen alrededor del bloque aumenta a partir de `md`.

:::example {id="utilities/indents/margin-responsive" label="m-1 md:m-5"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `m-{valor}` | `margin: var(--sf-space-{valor})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-top-{valor}` | `margin-top: var(--sf-space-{valor})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-end-{valor}` | `margin-inline-end: var(--sf-space-{valor})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-bottom-{valor}` | `margin-bottom: var(--sf-space-{valor})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-start-{valor}` | `margin-inline-start: var(--sf-space-{valor})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-{valor}` | `margin-left: var(--sf-space-{valor}); margin-right: var(--sf-space-{valor}); margin-inline: var(--sf-space-{valor})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-block-{valor}` | `margin-top: var(--sf-space-{valor}); margin-bottom: var(--sf-space-{valor}); margin-block: var(--sf-space-{valor})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-0` | `margin: calc(0rem - var(--sf-space-0))` | — |
| `-m-top-0` | `margin-top: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-end-0` | `margin-inline-end: calc(0rem - var(--sf-space-0))` | — |
| `-m-bottom-0` | `margin-bottom: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-start-0` | `margin-inline-start: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-0` | `margin-left: calc(0rem - var(--sf-space-0)); margin-right: calc(0rem - var(--sf-space-0)); margin-inline: calc(0rem - var(--sf-space-0))` | — |
| `-m-block-0` | `margin-top: calc(0rem - var(--sf-space-0)); margin-bottom: calc(0rem - var(--sf-space-0)); margin-block: calc(0rem - var(--sf-space-0))` | — |
| `-m-{valor}` | `margin: calc(0rem - var(--sf-space-{valor}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-top-{valor}` | `margin-top: calc(0rem - var(--sf-space-{valor}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-end-{valor}` | `margin-inline-end: calc(0rem - var(--sf-space-{valor}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-bottom-{valor}` | `margin-bottom: calc(0rem - var(--sf-space-{valor}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-start-{valor}` | `margin-inline-start: calc(0rem - var(--sf-space-{valor}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-{valor}` | `margin-left: calc(0rem - var(--sf-space-{valor})); margin-right: calc(0rem - var(--sf-space-{valor})); margin-inline: calc(0rem - var(--sf-space-{valor}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-block-{valor}` | `margin-top: calc(0rem - var(--sf-space-{valor})); margin-bottom: calc(0rem - var(--sf-space-{valor})); margin-block: calc(0rem - var(--sf-space-{valor}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:m-auto`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-space-auto` | `auto` |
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

### Cómo elegir la escala

La escala principal de `m-0` a `m-8` utiliza los tokens `--sf-space-*`, coordinados con `p-*`, `gap-*` y `space-*`. Sus valores aumentan a partir de `lg` para dar más espacio a la interfaz en pantallas anchas sin añadir prefijos. En pantallas estrechas, algunos niveles coinciden: `1/3` y `1/2`, `2` y `3`, y `5` y `6` generan el mismo margen.

La escala fija (de `m-a0` a `m-i9`) sirve cuando el margen debe coincidir con el ancho, la altura o el radio de la misma escala y mantenerse al cambiar el ancho de pantalla. Ofrece clases para todos los lados y variantes negativas, pero carece de las clases por eje `m-inline-*` y `m-block-*`.

### Lados

Para el reborde izquierdo y derecho usa `inline-start` y `inline-end`, no los lados físicos: así, el marcado sin correcciones funciona en idiomas que escriben de derecha a izquierda.

```html
<div class="m-bottom-3">Párrafo con margen inferior</div>
<span class="m-inline-start-1">Icono después del texto</span>
<section class="m-block-4">Sección con márgenes superior e inferior</section>
```

### Centrar y alinear con un borde

```html
<div class="w-f4 m-inline-auto">Bloque centrado</div>

<div class="flex gap-1">
  <a href="#">Sección</a>
  <a href="#">Sección</a>
  <button type="button" class="m-inline-start-auto">Iniciar sesión</button>
</div>
```

### Margen negativo

Un margen negativo permite que un elemento sobrepase el relleno de su contenedor, como una imagen que ocupa todo el ancho de una tarjeta. También permite superponer elementos. Escribe el prefijo de ancho antes del signo menos: `md:-m-top-2`.

```html
<div class="p-3">
  <img class="-m-inline-3 -m-top-3" src="cover.jpg" alt="">
  <p>Texto de la tarjeta</p>
</div>
```

## Limitaciones

- Las clases `-m-auto`, `-m-top-auto`, `-m-inline-auto` y otros negativos `auto` están en CSS, pero su valor es inválido, y el navegador omite la declaración: el margen resulta nulo. No los utilice.
- Los márgenes verticales de bloques adyacentes en flujo normal se combinan: entre ellos queda el mayor de los dos márgenes, no su suma. En contenedores de flex y de cuadrícula, los márgenes no se combinan.
- La familia no tiene prefijos de estado: `hover:m-1` y clases similares no existen.

## Véase también

- [Espaciado interior](/es/utilities/indents/padding/)
- [Separación entre elementos contiguos](/es/utilities/indents/space/)
- [Modo de visualización](/es/utilities/layout/display/)
