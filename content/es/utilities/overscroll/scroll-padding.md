---
title: "Espaciado interior de desplazamiento"
description: "Reserva espacio dentro del área de desplazamiento para que, por ejemplo, una cabecera fija no tape el destino."
---

# Espaciado interior de desplazamiento

Las clases `scroll-p*` definen `scroll-padding`, el espacio interior que el navegador tiene en cuenta al desplazarse hasta un elemento mediante un enlace de ancla, `scrollIntoView` o un punto de ajuste. Aplícalas al contenedor para dejar espacio alrededor de todos sus elementos, por ejemplo bajo una cabecera fija.

## Ejemplo

Desplaza las dos listas horizontalmente. En la primera, cada tarjeta se ajusta al borde de la lista. En la segunda, `scroll-p-inline-start-4` reserva un espacio entre ese borde y la tarjeta.

:::example {id="utilities/overscroll/scroll-padding" label="Espacio de ajuste en el borde de la pista"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `scroll-p-{valor}` | `scroll-padding: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-top-{valor}` | `scroll-padding-top: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-inline-end-{valor}` | `scroll-padding-inline-end: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-bottom-{valor}` | `scroll-padding-bottom: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-inline-start-{valor}` | `scroll-padding-inline-start: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-x-{valor}` | `scroll-padding-inline-end: var(--sf-space-{valor}); scroll-padding-inline-start: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-p-y-{valor}` | `scroll-padding-top: var(--sf-space-{valor}); scroll-padding-bottom: var(--sf-space-{valor})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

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

### Margen en el contenedor o en el elemento

Aplica `scroll-padding` al área desplazable para que afecte a todos sus elementos. El [margen de desplazamiento](/es/utilities/overscroll/scroll-margin/) se aplica a un solo elemento. En una página con cabecera fija, es más sencillo aplicar una clase al elemento raíz:

```html
<html class="scroll-p-top-8">
```

### Lados y escala

| Patrón | Lado |
| :--- | :--- |
| `scroll-p-{valor}` | todos los lados |
| `scroll-p-top-{valor}`, `scroll-p-bottom-{valor}` | arriba, abajo |
| `scroll-p-y-{valor}` | arriba y abajo |
| `scroll-p-inline-start-{valor}`, `scroll-p-inline-end-{valor}` | al inicio y al final de la línea |
| `scroll-p-x-{valor}` | al inicio y al final de la línea |

Los nombres siguen las convenciones del espaciado normal `p-*`. Las formas breves `scroll-pt-*`, `scroll-pb-*`, `scroll-py-*`, `scroll-pl-*`, `scroll-pr-*` y `scroll-px-*` son nombres antiguos de la escala principal y seguirán funcionando hasta el 2027-01-01.

La escala principal utiliza los niveles de espaciado `0`, `1/4`, `1/3`, `1/2` y de `1` a `8` (tokens `--sf-space-*`, que aumentan en pantallas anchas). La escala ampliada utiliza los tokens de tamaño exacto de `a0` a `i9` e incluye las clases negativas `-scroll-p-*`. Los lados del eje de línea se llaman `scroll-p-inline-start-*` y `scroll-p-inline-end-*`. Esta escala carece de las clases `scroll-py-*` y `scroll-px-*`.

```html
<div class="overflow-auto snap-x snap-mandatory scroll-p-inline-start-c6">…</div>
```

## Limitaciones

- `scroll-p-inline-start-*` e `scroll-p-inline-end-*` definen los lados lógicos (`scroll-padding-inline-start` y `-end`), y no el izquierdo y el derecho: al escribir de derecha a izquierda, se intercambian.
- El espacio solo se aplica al desplazarse hasta un elemento. La disposición del contenido permanece igual. Para crear espacio dentro del bloque, usa el [relleno](/es/utilities/indents/padding/).
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Margen de desplazamiento](/es/utilities/overscroll/scroll-margin/)
- [Tipo de ajuste de desplazamiento](/es/utilities/overscroll/scroll-snap-type/)
