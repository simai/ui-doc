---
title: "Escala"
description: "Reduce o amplía todo el elemento o un solo eje para responder al puntero o animar su aparición."
---

# Escala

Las clases `scale-*` reducen o amplían el elemento a partir de su centro sin alterar el espacio que ocupa en el diseño. Úsalas en tarjetas y botones para responder al puntero, animar la aparición o comprimir un solo eje.

## Ejemplo

### Escala

La línea discontinua marca el tamaño original del elemento. La etiqueta indica la clase.

:::example {id="utilities/transform/transform-scale" label="Escala de factores"}
:::

### Un eje

`scale-x-*` cambia solo el ancho y `scale-y-*` cambia solo la altura.

:::example {id="utilities/transform/transform-scale-axis" label="Escalado en un eje"}
:::

### Al pasar el cursor

El prefijo `hover:` cambia la escala mientras el puntero está sobre el elemento. Pasa el puntero sobre los ejemplos. La clase `transition-transform` suaviza la transición.

:::example {id="utilities/transform/transform-scale-hover" label="Escalado al pasar el puntero"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `scale-0` | `transform: scale(0)` | — |
| `scale-x-0` | `transform: scaleX(0)` | — |
| `scale-y-0` | `transform: scaleY(0)` | — |
| `scale-80` | `transform: scale(0.8)` | — |
| `scale-x-80` | `transform: scaleX(0.8)` | — |
| `scale-y-80` | `transform: scaleY(0.8)` | — |
| `scale-90` | `transform: scale(0.9)` | — |
| `scale-x-90` | `transform: scaleX(0.9)` | — |
| `scale-y-90` | `transform: scaleY(0.9)` | — |
| `scale-95` | `transform: scale(0.95)` | — |
| `scale-x-95` | `transform: scaleX(0.95)` | — |
| `scale-y-95` | `transform: scaleY(0.95)` | — |
| `scale-100` | `transform: scale(1)` | — |
| `scale-x-100` | `transform: scaleX(1)` | — |
| `scale-y-100` | `transform: scaleY(1)` | — |
| `scale-105` | `transform: scale(1.05)` | — |
| `scale-x-105` | `transform: scaleX(1.05)` | — |
| `scale-y-105` | `transform: scaleY(1.05)` | — |
| `scale-110` | `transform: scale(1.1)` | — |
| `scale-x-110` | `transform: scaleX(1.1)` | — |
| `scale-y-110` | `transform: scaleY(1.1)` | — |
| `scale-120` | `transform: scale(1.2)` | — |
| `scale-x-120` | `transform: scaleX(1.2)` | — |
| `scale-y-120` | `transform: scaleY(1.2)` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estado: `hover:`. Ejemplo: `hover:scale-0`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Escala

El número del nivel no es el factor de escala. Un factor inferior a 1 reduce el elemento y uno superior a 1 lo amplía.

| Nivel | Escala |
| :--- | ---: |
| `0` | 0 |
| `1/4` | 0,8 |
| `1/3` | 0,9 |
| `1/2` | 0,95 |
| `1` | 1 |
| `2` | 1,05 |
| `3` | 1,1 |
| `4` | 1,2 |

`scale-*`, `scale-x-*` y `scale-y-*` comparten la misma escala. Para responder al puntero, suele bastar `scale-2` o `scale-3`. `scale-1/2` sirve para simular una pulsación.

```html
<div class="transition-transform hover:scale-2">Tarjeta</div>
```

### Ocultar y mostrar

`scale-0` reduce el elemento a un punto, pero este conserva su espacio en el diseño y sigue accesible para los lectores de pantalla. Para ocultarlo por completo, combina la transformación con una clase de [visibilidad](/es/utilities/layout/visibility/).

## Limitaciones

- Las clases de rotación, escala, inclinación y traslación asignan un valor completo a `transform`. En un mismo elemento, solo prevalece una: `rotate-45 scale-2` no combina rotación y escala. La única combinación admitida es la traslación por los ejes `x` y `y`.
- La transformación conserva la posición de los elementos vecinos en el diseño. El elemento que se amplía o gira puede superponerse a ellos.
- Al ampliarse, el elemento ya está renderizado. Con `scale-4`, el texto pequeño y las líneas finas pueden perder nitidez.
- El único prefijo disponible es `hover:`. Esta familia carece de prefijos de ancho de pantalla.

## Véase también

- [Origen de la transformación](/es/utilities/transform/transform-origin/)
- [Rotación](/es/utilities/transform/transform-rotate/)
- [Propiedad abreviada de transición](/es/utilities/animation/animation-transition-property/)
