---
title: "Extremos del trazo"
description: "Establece la forma de los extremos de una línea SVG no cerrada: recortada, redonda o cuadrada."
---

# Extremos del trazo

Las clases `linecap-*` definen `stroke-linecap` — la forma de los extremos de líneas no cerradas SVG. Usa `linecap-round` para iconos lineales suaves.

## Ejemplo

### Formularios

Las líneas rojas indican donde termina el camino.

:::example {id="utilities/svg/svg-stroke-line-cap" label="Formas de los extremos del trazo"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `linecap-butt` | `stroke-linecap: butt` | — |
| `linecap-round` | `stroke-linecap: round` | — |
| `linecap-square` | `stroke-linecap: square` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Qué forma elegir

| Clase | Extremo de la línea |
| :--- | :--- |
| `linecap-butt` | Cortado exactamente en el final del recorrido — valor predeterminado |
| `linecap-round` | Redondeado y saliente en la mitad de la grosor |
| `linecap-square` | Cuadrado y saliente en la mitad de la grosor |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

La propiedad se hereda: la clase en `<svg>` se aplica a todas las líneas dentro.

## Limitaciones

- La forma de los extremos es visible solo en líneas no cerradas; en un contorno cerrado no hay extremos.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Uniones del trazo](/es/utilities/svg/svg-stroke-line-join/)
- [Grosor del trazo](/es/utilities/svg/svg-stroke-width/)
