---
title: "Espaciado interior"
description: "Establece la distancia desde el contenido hasta el borde del elemento: en todas las direcciones, en una dirección o en un eje."
---

# Espaciado interior

Las clases `p-*` definen la propiedad `padding`, el espacio entre el contenido y el borde del elemento. Esta zona queda dentro del borde y muestra el fondo del elemento. Úsalas en tarjetas, botones, celdas y otros bloques que necesiten espacio entre el contenido y el borde.

## Ejemplo

### Escala de espaciado

Línea de puntos — elemento con clase, bloque oscuro — su contenido. Bandera clara entre ellos — margen interno.

:::example {id="utilities/indents/padding" label="p-0 … p-4"}
:::

### Un lado o un eje

`p-top-*` y `p-bottom-*` definen el margen superior e inferior, `p-inline-start-*` y `p-inline-end-*` — al principio y al final de la línea, `p-x-*` y `p-y-*` — inmediatamente a ambos lados del eje de línea o de bloque.

:::example {id="utilities/indents/padding-sides" label="Lados y ejes"}
:::

### Inicio y fin de la línea

Los lados `inline-start` y `inline-end` siguen la dirección del texto: cuando `dir="rtl"` el comienzo de la línea está a la derecha, el reborde también se traslada allí.

:::example {id="utilities/indents/padding-direction" label="p-inline-start en LTR y RTL"}
:::

### Escala fija

Las clases de apariencia `p-a4`, `p-c4` toman el tamaño de la escala `--sf-a0` … `--sf-i9` y no cambian con el ancho de la pantalla.

:::example {id="utilities/indents/padding-ext" label="p-a4 … p-d0"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: el relleno dentro del borde aumenta a partir de `md`.

:::example {id="utilities/indents/padding-responsive" label="p-1 md:p-5"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `p-{valor}` | `padding: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-top-{valor}` | `padding-top: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-end-{valor}` | `padding-inline-end: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-bottom-{valor}` | `padding-bottom: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-x-{valor}` | `padding-inline-start: var(--sf-space-{valor}); padding-inline-end: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-y-{valor}` | `padding-top: var(--sf-space-{valor}); padding-bottom: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-start-{valor}` | `padding-inline-start: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:p-0`.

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

### Cómo elegir la escala

Escala principal `p-0` … `p-8` lee tokens `--sf-space-*`. Están alineados con `m-*`, `gap-*` y `space-*` y crecen en función de la anchura `lg`. Los pasos de la escala en pantallas estrechas coinciden parcialmente: `1/3` y `1/2`, `2` y `3`, `5` y `6` proporcionan el mismo margen.

Escala fija (`p-a0` … `p-i9`) es necesaria cuando el margen debe coincidir con el tamaño de la misma escala y no debe cambiar con el ancho de la pantalla. Tiene `p-{tamaño}` y cuatro lados, pero no tiene clases axiales `p-x-*` y `p-y-*`.

### Lados

Para el reborde izquierdo y derecho usa `inline-start`, `inline-end` o `p-x-*`: entonces el marcado sin correcciones funciona en idiomas que escriben de derecha a izquierda.

```html
<div class="p-2">Tarjeta</div>
<button type="button" class="p-x-3 p-y-1">Botón</button>
<div class="p-top-4 p-inline-end-1/2">Lados distintos</div>
<div class="p-e2">Espaciado de la escala fija</div>
```

### Espaciado según el ancho de la ventana

```html
<section class="p-2 md:p-4">
  Disposición compacta en pantallas estrechas, más espacio a partir del ancho md
</section>
```

## Limitaciones

- No hay marginaciones internas negativas: el valor `padding` nunca es menor que cero.
- La familia no tiene prefijos de estado: `hover:p-1` y clases similares no existen.

## Véase también

- [Margen exterior](/es/utilities/indents/margin/)
- [Separación entre elementos contiguos](/es/utilities/indents/space/)
