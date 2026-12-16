---
title: "Valores"
description: "El valor es la última parte del nombre de una utilidad."
---

# Valores

El valor es la última parte del nombre de una utilidad. Cada propiedad admite determinadas familias de valores. Esta página explica cómo elegir entre ellas.

## Escala de la interfaz: `0`, `1/4`, `1/3`, `1/2`, `1`…`8`

Los márgenes, el espaciado interior y la separación (`p-`, `m-`, `gap-`, `space-x-`) admiten los niveles de la escala semántica. Cada nivel hace referencia a un token `--sf-space-*`.

```css
.p-2 { padding: var(--sf-space-2); }
```

Estos valores son **proporcionales**. Importa su posición en la escala: `2` es mayor que `1` y `1/2` es menor que `1`. Se trata de los mismos niveles que se usan para el tamaño de los componentes. Las fracciones corresponden a los espacios pequeños y los enteros a los grandes. Consulta [Niveles proporcionales](/es/guide/size-and-type/scales/#niveles-proporcionales) y [Escala de espaciado](/es/guide/size-and-type/spacing/#escala-de-espaciado).

El valor del token depende del dispositivo. En pantallas estrechas `--sf-space-1` equivale a `--sf-b2` y a partir de `lg` equivale a `--sf-b6`. La clase `p-1` permanece igual y el espacio aumenta automáticamente. El espaciado habitual de una interfaz rara vez necesita condiciones de ancho. Consulta [Modos móvil y de escritorio](/es/guide/utilities/conditions/#modos-móvil-y-de-escritorio). La tabla de [valores de espaciado](/es/guide/size-and-type/spacing-scale/) muestra cada nivel en móvil y escritorio.

El tamaño del texto funciona del mismo modo. `text-1`…`text-12` y las fracciones `text-1/4`…`text-1/2` toman el tamaño y la altura de línea de los tokens tipográficos. Consulta [Tipografía](/es/guide/size-and-type/typography/).

## Valores absolutos: `a0`…`i9`

Para fijar un tamaño exacto, utiliza la escala base de tamaños. Cada valor combina una letra de intervalo y una cifra, desde `a0` hasta `i9`, y hace referencia a un primitivo en `rem` entre `--sf-a0` y `--sf-i9`.

```html
<div class="w-c4 h-b8">…</div>
<div class="p-b4">…</div>
```

Las utilidades de tamaño, espaciado, posición y desplazamiento admiten valores absolutos, como `p-a4`, `m-top-b2`, `top-c0` y `translate-x-a8`. Úsalos para un tamaño fijo, por ejemplo un icono, un avatar o una columna de ancho determinado. Para el espaciado general, utiliza la [escala de la interfaz](#escala-de-la-interfaz-0-1-4-1-3-1-2-1-8), que se adapta al dispositivo.

El valor especial `px` representa un píxel CSS para la línea más fina (`h-px`). Las utilidades no admiten otros valores en píxeles. Los píxeles de las tablas solo muestran la equivalencia para `1rem = 16px`. Utiliza los valores de la escala en tu código.

## Fracciones, porcentajes y ventana

Para definir un tamaño relativo al elemento padre, usa una **fracción**, como `w-1/2`, `w-2/3`, `w-3/4` o `w-5/12`. Los denominadores admitidos son 2, 3, 4, 5, 6 y 12. Los doceavos corresponden a una cuadrícula de doce columnas. `full` equivale al 100 % (`w-full`, `h-full`).

El ancho también admite **porcentajes** enteros entre 1 y 99. Por ejemplo, `w-23` corresponde a `width: 23%`.

Para los tamaños relativos a la ventana, usa `screen`, como en `w-screen`, `h-screen`, `h-screen-1/2` o `min-h-screen`. Para navegadores móviles cuya barra de direcciones modifica la altura disponible, utiliza `h-screen-small`, `h-screen-large` o `h-screen-dynamic`. Sus tokens utilizan las unidades de ventana correspondientes.

Para un tamaño basado en el contenido, utiliza `min`, `max` o `fit`, como en `w-min`, `w-fit` y `min-w-fit`. Para las pistas de una cuadrícula, utiliza `fr`, como en `auto-cols-fr` y `auto-rows-fr`.

## Valores con nombre y valores binarios

Muchas propiedades admiten palabras, como `auto`, `none`, `hidden`, `scroll`, `cover`, `contain` y `subgrid`. Otras tienen pares que habilitan o deshabilitan una propiedad, como `italic` e `italic-none`, `visible` e `invisible`, `grow` y `grow-none`, o `shrink` y `shrink-none`.

## Valores numéricos con unidades propias

En algunas propiedades, el número expresa una cantidad en las unidades de la propiedad. Estas utilidades admiten un conjunto reducido y fijo de valores.

- Rotación e inclinación en grados: `rotate-45` (45°), `rotate-90` o `skew-x-3`. Se admiten 0, 1, 2, 3, 5, 15, 45, 90 y 180. Para la inclinación, el máximo es 15.
- Opacidad en décimas: `opacity-5` equivale a 0.5 y `opacity-full` a 1.
- Orden numérico: `order-1`…`order-12`, además de `order-first` y `order-last`.
- Nivel de apilamiento: `z-0`…`z-9`, `z--1` y `z-auto`.
- Relación de aspecto: `aspect-16x9` y `aspect-1x1`.

## Colores

El valor de color de una utilidad representa un **rol de color**. El rol determina el tono apropiado para el tema claro y el oscuro. Consulta [Roles de color](/es/guide/colour/colour-roles/).

```html
<div class="bg-primary color-on-primary">…</div>
<div class="bg-surface-container border-1 border-outline-variant">…</div>
```

Combina pares de roles. Usa un rol para el fondo (`bg-primary`, `bg-surface-container`) y su pareja `on-` para el texto sobre él (`color-on-primary`, `color-on-surface`). Usa `border-outline` para los controles y `border-outline-variant` para las regiones.

También puedes usar `inherit` para heredar el color del elemento padre, `current` para usar el color actual del texto (útil en bordes e iconos) y `transparent` para la transparencia.

No hay clases para los tonos individuales de la paleta. Utiliza roles para la interfaz. Para un tono que no corresponda a un rol, consulta la [paleta estática](/es/guide/colour/palettes/#paleta-estática).

## Dirección y alineación

La dirección y la alineación también pueden ocupar la posición del valor.

| Valor | Uso |
|:---|:---|
| `row`, `col` | Dirección de Flex: `flex-row`, `flex-col` |
| `x`, `y` | Eje de repetición o desplazamiento: `bg-repeat-x`, `resize-y`, `snap-x` |
| `start`, `end`, `center` | Alineación en el eje según la dirección de escritura |
| `between`, `around`, `evenly` | Distribución del espacio libre |
| `stretch`, `baseline` | Estiramiento y alineación por la línea base |
| `top`, `middle`, `bottom` | Alineación vertical en la línea, como `text-middle` |

`start` y `end` son valores lógicos. En un documento RTL, `text-start` alinea el texto a la derecha.

**Consulta también:** [Roles de color](/es/guide/colour/colour-roles/), [Niveles proporcionales](/es/guide/size-and-type/scales/#niveles-proporcionales), [Escala de espaciado](/es/guide/size-and-type/spacing/#escala-de-espaciado) y [Tipografía](/es/guide/size-and-type/typography/).
