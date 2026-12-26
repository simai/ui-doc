---
title: "Rotación"
description: "Gira el elemento entre 1° y 180°. Úsala en etiquetas inclinadas, flechas e iconos."
---

# Rotación

Las clases `rotate-*` giran el elemento en el sentido de las agujas del reloj el número de grados indicado. Úsalas para flechas que cambian de dirección, etiquetas inclinadas o tarjetas con una ligera inclinación informal.

## Ejemplo

### Escala

La línea discontinua indica la posición original del elemento. El elemento gira alrededor de su centro y la etiqueta indica la clase.

:::example {id="utilities/transform/transform-rotate" label="Ángulos de rotación"}
:::

### Al pasar el cursor

El prefijo `hover:` gira el elemento mientras el puntero está encima. Pasa el puntero sobre los ejemplos. La clase `transition-transform` suaviza la transición.

:::example {id="utilities/transform/transform-rotate-hover" label="Rotación al pasar el puntero"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `rotate-0` | `transform: rotate(0deg)` | — |
| `rotate-1` | `transform: rotate(1deg)` | — |
| `-rotate-1` | `transform: rotate(-1deg)` | — |
| `rotate-2` | `transform: rotate(2deg)` | — |
| `-rotate-2` | `transform: rotate(-2deg)` | — |
| `rotate-3` | `transform: rotate(3deg)` | — |
| `-rotate-3` | `transform: rotate(-3deg)` | — |
| `rotate-5` | `transform: rotate(5deg)` | — |
| `-rotate-5` | `transform: rotate(-5deg)` | — |
| `rotate-15` | `transform: rotate(15deg)` | — |
| `-rotate-15` | `transform: rotate(-15deg)` | — |
| `rotate-45` | `transform: rotate(45deg)` | — |
| `-rotate-45` | `transform: rotate(-45deg)` | — |
| `rotate-90` | `transform: rotate(90deg)` | — |
| `-rotate-90` | `transform: rotate(-90deg)` | — |
| `rotate-180` | `transform: rotate(180deg)` | — |
| `-rotate-180` | `transform: rotate(-180deg)` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana. Estado: `hover:`. Ejemplo: `hover:rotate-0`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir el ángulo

Los ángulos pequeños de `rotate-1` a `rotate-5` producen una inclinación leve. `rotate-15` y `rotate-45` dan una inclinación más visible, y `rotate-90` y `rotate-180` reorientan el icono. El número del nombre de la clase indica el ángulo en grados.

### Flecha que gira

Puedes girar la flecha de un bloque desplegable al pasar el puntero o al añadir una clase desde un script:

```html
<span class="sf-icon transition-transform hover:rotate-180" aria-hidden="true">expand_more</span>
```

Las clases de [origen de transformación](/es/utilities/transform/transform-origin/) definen el punto alrededor del que gira el elemento.

## Limitaciones

- Las clases de rotación, escala, inclinación y traslación asignan un valor completo a `transform`. En un mismo elemento, solo prevalece una: `rotate-45 scale-2` no combina rotación y escala. La única combinación admitida es la traslación por los ejes `x` y `y`.
- La transformación conserva la posición de los elementos vecinos en el diseño. El elemento que se amplía o gira puede superponerse a ellos.
- Para girar el elemento en sentido contrario a las agujas del reloj, define un ángulo negativo en los estilos del proyecto.
- El único prefijo disponible es `hover:`. Esta familia carece de prefijos de ancho de pantalla.

## Véase también

- [Origen de la transformación](/es/utilities/transform/transform-origin/)
- [Escala](/es/utilities/transform/transform-scale/)
- [Propiedad abreviada de transición](/es/utilities/animation/animation-transition-property/)
