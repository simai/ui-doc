---
title: "Origen de la transformación"
description: "Define el punto alrededor del cual se gira, se escala o se inclina un elemento: su centro, un lado o una esquina."
---

# Origen de la transformación

Las clases `origin-*` definen `transform-origin`, el punto que permanece fijo al girar, escalar o inclinar el elemento. El valor predeterminado es el centro. Cambia el origen para girar alrededor de una esquina o abrir un elemento desde un borde, como un menú que se despliega desde un botón.

## Ejemplo

### Rotación

Todos los ejemplos están girados 15° (`rotate-15`). La línea discontinua indica la posición original y la etiqueta muestra la clase de origen, que determina qué esquina o lado permanece fijo.

:::example {id="utilities/transform/transform-origin" label="Punto de rotación"}
:::

### Escala

Los ejemplos se reducen (`scale-1/4`) hacia distintos puntos de origen.

:::example {id="utilities/transform/transform-origin-scale" label="Origen del escalado"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `origin-center` | `transform-origin: center` | — |
| `origin-top` | `transform-origin: top` | — |
| `origin-top-inline-end` | `transform-origin: top right` | — |
| `origin-inline-end` | `transform-origin: right` | — |
| `origin-bottom-inline-end` | `transform-origin: bottom right` | — |
| `origin-bottom` | `transform-origin: bottom` | — |
| `origin-bottom-inline-start` | `transform-origin: bottom left` | — |
| `origin-inline-start` | `transform-origin: left` | — |
| `origin-top-inline-start` | `transform-origin: top left` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir el origen

| Clase | Punto |
| :--- | :--- |
| `origin-center` | centro (valor predeterminado) |
| `origin-top`, `origin-bottom` | punto medio del lado superior o inferior |
| `origin-inline-start`, `origin-inline-end` | punto medio del lado izquierdo o derecho |
| `origin-top-inline-start`, `origin-top-inline-end` | esquina superior izquierda o derecha |
| `origin-bottom-inline-start`, `origin-bottom-inline-end` | esquina inferior izquierda o derecha |

### Menú que se despliega desde un botón

En un menú situado debajo de un botón, coloca el origen de la escala en el borde superior para que el menú se abra hacia abajo desde el botón:

```html
<div class="origin-top transition-transform scale-1/2">…</div>
```

## Limitaciones

- Las clases `inline-start` y `inline-end` representan los lados físicos `left` y `right`. Mantienen su posición incluso en documentos con escritura de derecha a izquierda.
- Definir el origen por sí solo mantiene el elemento en su posición. Combínalo con una clase de rotación, escala o inclinación.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Rotación](/es/utilities/transform/transform-rotate/)
- [Escala](/es/utilities/transform/transform-scale/)
- [Inclinación](/es/utilities/transform/transform-skew/)
