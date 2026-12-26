---
title: "Grosor del separador"
description: "Dibuja líneas entre elementos adyacentes de la lista o fila y define su grosor."
---

# Grosor del separador

Las clases `divider-y-{n}` y `divider-x-{n}` se aplican al contenedor y dibujan una línea entre sus descendientes vecinos: `divider-y-*` — entre elementos en columna, `divider-x-*` — entre elementos en fila. Utilízalas para listas, menús y filas de botones, para no colocar manualmente un borde en cada elemento.

## Ejemplo

### Entre los elementos de una columna

Delante de cada lista — clase de grosor en el contenedor; el color se define en `divider-outline`.

:::example {id="utilities/divider/divider-width" label="divider-y-1 … divider-y-4"}
:::

### Entre los elementos de una fila

:::example {id="utilities/divider/divider-width-x" label="divider-x-1 … divider-x-4"}
:::

### Orden inverso

En el contenedor con orden inverso (`flex-col-reverse`) la línea no se coloca al lado correcto: sobre el punto superior aparece una línea adicional. `divider-y-reverse` traslada las líneas al otro lado de los puntos.

:::example {id="utilities/divider/divider-width-reverse" label="divider-y-reverse"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `divide-x-1` (`.divide-x-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--border) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-1` (`.divide-y-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--border) * var(--sf-divide-y-reverse))` | — |
| `divide-x-2` (`.divide-x-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--indicator) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-2` (`.divide-y-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--indicator) * var(--sf-divide-y-reverse))` | — |
| `divide-x-3` (`.divide-x-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a4) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a4) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-3` (`.divide-y-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a4) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a4) * var(--sf-divide-y-reverse))` | — |
| `divide-x-4` (`.divide-x-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a8) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a8) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-4` (`.divide-y-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a8) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a8) * var(--sf-divide-y-reverse))` | — |
| `divide-x-0` (`.divide-x-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-0) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-0) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-0` (`.divide-y-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-0) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-0) * var(--sf-divide-y-reverse))` | — |
| `divide-y-reverse` (`.divide-y-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse: 1` | — |
| `divide-x-reverse` (`.divide-x-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse: 1` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

Las clases usan estos tokens del tema. Si cambias un token, el cambio se aplica en todas las clases, componentes y temas que lo utilizan. Defínelo en el tema del proyecto para mantener la coherencia. Consulta [Todos los tokens](/es/guide/colour/all-tokens/).

| Variable | Valor predeterminado |
| :--- | :--- |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a4` | `0.25rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-0` | `0` |

## Uso

### Escala

| Clase | Grosor con `1rem = 16px` |
| :--- | :--- |
| `divider-y-1`, `divider-x-1` | 1px |
| `divider-y-2`, `divider-x-2` | 2px |
| `divider-y-3`, `divider-x-3` | 4px |
| `divider-y-4`, `divider-x-4` | 8px |

### Posición de la línea

Línea: es el borde de cada descendiente visible, excepto el primero: superior en `divider-y-*`, al inicio de la línea en `divider-x-*`. Los descendientes ocultos por el atributo `hidden` se omiten. A partir de `divider-y-reverse` y `divider-x-reverse`, la línea aparece desde el otro lado — desde abajo o al final de la línea.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">Perfil</li>
  <li class="p-y-2">Avisos</li>
  <li class="p-y-2">Seguridad</li>
</ul>
```

### Color y estilo

Sin clase de color, la línea toma el color del texto. El color se define mediante las clases [color del separador](/es/utilities/divider/divider-color/), el estilo de la línea — [estilo del separador](/es/utilities/divider/divider-style/).

Cada clase tiene un segundo nombre con `divide-` en lugar de `divider-`: `divide-y-1` — lo mismo que `divider-y-1`. En el marcado escribe `divider-`.

### Clases del núcleo divider y divider-none

Dos clases incluyen y desactivan los separadores entre los elementos sin clases individuales para grosor y color. Al igual que las clases de la escala, se aplican al contenedor y actúan sobre cada hijo visible, excepto el primero.

| Clase | CSS de los elementos posteriores al primero |
| :--- | :--- |
| `divider` | `border: var(--sf-px) var(--sf-outline-variant) solid` |
| `divider-none` | `border-width: var(--sf-0)` |

`divider` asigna una línea de un píxel de color al borde del área. `divider-none` elimina el grosor de los bordes de puntos y los separadores. No hay prefijos de ancho de pantalla ni de estado para estos clases.

```html
<ul class="flex flex-col divider">
  <li class="p-y-2">Perfil</li>
  <li class="p-y-2">Avisos</li>
</ul>
```

## Limitaciones

- `divider-y-0` e `divider-x-0` en la compilación dibujan una línea de grosor medio del navegador (alrededor de 3px), en lugar de eliminarla: un valor sin unidad no es adecuado para el grosor del borde. Para eliminar las líneas, establezca `divider-none`.
- La clase `divider` del núcleo dibuja un borde de 1px en todas las partes de cada punto, excepto el primero, y no solo en el lado entre los puntos. Para una línea, solo entre los puntos, usa `divider-y-1` o `divider-x-1` con la clase de color.
- La línea ocupa el lugar en el punto: entra en su dimensión.
- No hay prefijos de ancho de pantalla ni de estado para este grupo.

## Véase también

- [Color del separador](/es/utilities/divider/divider-color/)
- [Estilo del separador](/es/utilities/divider/divider-style/)
- [Opacidad del separador](/es/utilities/divider/divider-opacity/)
- [Grosor del borde](/es/utilities/border/border-width/)
