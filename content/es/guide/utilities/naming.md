---
title: "Nombres de las utilidades"
description: "Las utilidades siguen una convención de nombres común."
---

# Nombres de las utilidades

Las utilidades siguen una convención de nombres común. Puedes leer el nombre de una clase para identificar qué propiedad cambia y en qué condiciones, incluso sin consultar la referencia.

## Estructura general

El nombre se compone de varias partes. Solo la propiedad y el valor son obligatorios. Las demás partes se añaden cuando se necesitan.

```text
[-][condición:][límite-]propiedad[-parámetro]-valor
```

| Parte | Ejemplo | Significado |
|:---|:---|:---|
| Signo menos | `-m-2` | Valor negativo |
| Condición | `md:`, `hover:`, `cq-md:` | Cuándo se aplica la regla. Consulta [Condiciones de aplicación](/es/guide/utilities/conditions/) |
| Límite | `min-`, `max-` | Límite inferior o superior de la propiedad |
| Propiedad | `p`, `w`, `bg`, `gap` | Propiedad que cambia |
| Parámetro | `x`, `top`, `inline-start` | Eje, lado o esquina |
| Valor | `2`, `1/2`, `c4`, `primary` | Valor que se aplica. Consulta [Valores](/es/guide/utilities/values/) |

Ejemplos de interpretación:

| Clase | Significado |
|:---|:---|
| `p-2` | Espaciado interior por todos los lados, nivel `2` de la escala de espaciado |
| `md:p-x-4` | A partir de `md`, espaciado interior de nivel `4` en el eje en línea |
| `max-w-screen` | Ancho máximo igual al ancho de la ventana |
| `radius-top-inline-end-2` | Redondeo de nivel `2` en la esquina superior del final de línea |
| `hover:bg-primary` | Fondo de color `primary` al pasar el puntero |
| `-lg:m-2` | A partir de `lg`, margen negativo de nivel `2` |

## Propiedad completa o abreviada

Por defecto se utiliza el nombre de la propiedad CSS o una parte reconocible, como en `overflow-y-auto`, `opacity-5`, `rotate-45` y `order-first`. Las propiedades más frecuentes tienen abreviaturas.

| Abreviatura | Propiedad | Ejemplo |
|:---|:---|:---|
| `m`, `p` | `margin`, `padding` | `m-auto`, `p-2` |
| `w`, `h` | `width`, `height` | `w-full`, `h-screen` |
| `bg` | Fondo | `bg-primary`, `bg-cover` |
| `color` | Color del texto | `color-on-surface` |
| `z` | `z-index` | `z-8`, `z--1` |
| `col`, `row` | Colocación y espaciado en la cuadrícula | `col-span-2`, `row-gap-1` |
| `items`, `self`, `content` | Alineación en Flex y Grid | `items-cross-center` |

Cuando el valor identifica por sí mismo la propiedad, se omite el nombre de esta. Así funcionan las clases de visualización (`block`, `flex`, `grid`, `hidden`), posición (`static`, `relative`, `absolute`, `sticky`, `fixed`), familia tipográfica (`sans`, `serif`, `mono`), estilo y peso (`bold`, `italic`) y truncamiento de texto (`truncate`).

Cada abreviatura se define de forma explícita. Para el ancho existe `w-`, pero la opacidad solo admite `opacity-`, sin una versión `o-`. Comprueba el nombre exacto en la referencia de utilidades.

## Parámetros de eje, lado y esquina

El parámetro indica a qué parte del elemento afecta la propiedad. Se escribe justo después del nombre de la propiedad.

**Ejes.** `x` representa el eje horizontal e `y` el vertical, como en `overflow-x-auto`, `gap-y-2` y `scale-x-2`. Para la alineación en Flex y Grid se utilizan los ejes de la disposición. `main` es el principal, en la dirección del flujo, y `cross` es el transversal. Por ejemplo, `items-cross-center` y `self-main-end`.

**Lados.** Los lados verticales tienen nombres físicos, `top` y `bottom`. Los horizontales tienen nombres **lógicos**, `inline-start` (inicio de línea) e `inline-end` (final de línea). En un documento que se escribe de izquierda a derecha, el inicio está a la izquierda. Con escritura de derecha a izquierda, está a la derecha.

```html
<p class="p-inline-start-2 m-bottom-1">…</p>
```

Para los lados horizontales y la alineación se utilizan nombres lógicos, como `p-inline-start-*`, `m-inline-end-*`, `inline-start-0`, `text-start` y `float-inline-start`. Estas utilidades no tienen variantes `left` ni `right`. Consulta [Tema y dirección de escritura](/es/guide/utilities/conditions/#tema-y-dirección-de-escritura).

Un parámetro puede aplicar la propiedad a ambos extremos de un eje. Para el espaciado interior se usan `x` e `y` (`p-x-2`, `p-y-2`). Para el margen exterior se usan `inline` y `block` (`m-inline-auto`, `m-block-2`). Ambos pares son lógicos. Por ejemplo, `p-x-2` establece `padding-inline-start` y `padding-inline-end`. Las familias `m-x-*` y `p-inline-*` no existen.

**Esquinas.** Para nombrar una esquina, indica primero el lado vertical y luego el horizontal lógico, como en `radius-top-inline-start-2` y `radius-bottom-inline-end-1/2`. Para un lado completo basta una palabra, como en `radius-top-2` y `radius-inline-end-2`.

El parámetro siempre va seguido de un valor. En `p-top-2`, `top` es el parámetro. En `bg-top` y `text-start`, la última palabra es el valor.

## Límites `min-` y `max-`

El límite se escribe **antes** de la propiedad, como en `min-w-0`, `min-w-fit`, `max-w-full`, `max-w-screen` y `max-h-screen`.

```text
max-w-screen
│ │ └──── valor
│ └────── propiedad
└────────── límite
```

La posición lo distingue de un valor de nombre parecido. En `w-min`, `min` es el valor y representa el ancho mínimo del contenido. En `min-w-0` introduce el límite.

## Valores negativos

Para indicar un valor negativo, antepón el signo menos **a toda la clase**, incluida la condición: `-m-2`, `-m-top-1`, `-translate-x-1`, `-lg:m-2`. Solo se admiten valores negativos cuando tienen sentido, por ejemplo para márgenes, posiciones o desplazamientos. No hay espaciado interior negativo.

`-` tiene una posición especial en `z--1`. El signo forma parte del valor (`z-index` igual a `-1`), por lo que va después del guion.

## Caracteres especiales en los nombres

Un nombre puede contener dos puntos (`md:p-2`) o una barra (`w-1/2`). Escríbelos tal cual en el atributo `class`. En un selector CSS o en `querySelector`, escápalos como `.md\:p-2` y `.w-1\/2`.

**Consulta también:** [Valores](/es/guide/utilities/values/), [Condiciones de aplicación](/es/guide/utilities/conditions/) y [Tema y dirección de escritura](/es/guide/utilities/conditions/#tema-y-dirección-de-escritura).
