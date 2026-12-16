---
title: "Uniones del trazo"
description: "Define la forma de los ángulos donde convergen los segmentos del borde SVG."
---

# Uniones del trazo

Las clases `linejoin-*` definen `stroke-linejoin`, la forma de las uniones entre segmentos de un trazo SVG. Usa `linejoin-round` para iconos lineales con uniones suaves y `linejoin-bevel` para que las esquinas agudas no sobresalgan.

## Ejemplo

### Formularios

Un ángulo agudo idéntico con trazo grueso.

:::example {id="utilities/svg/svg-stroke-line-join" label="Formas de las uniones del trazo"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `linejoin-miter` | `stroke-linejoin: miter` | — |
| `linejoin-arcs` | `stroke-linejoin: arcs` | — |
| `linejoin-bevel` | `stroke-linejoin: bevel` | — |
| `linejoin-miter-clip` | `stroke-linejoin: miter-clip` | — |
| `linejoin-round` | `stroke-linejoin: round` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Qué forma elegir

| Clase | Ángulo |
| :--- | :--- |
| `linejoin-miter` | en punta (valor predeterminado) |
| `linejoin-round` | redondeada |
| `linejoin-bevel` | biselada |
| `linejoin-miter-clip` | Agudo, cuando el filo es demasiado largo se recorta. |
| `linejoin-arcs` | Continúa la curvatura de los segmentos con arcos. |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

La propiedad se hereda: la clase de `<svg>` se aplica a todas las figuras dentro.

## Limitaciones

- `linejoin-miter-clip` y `linejoin-arcs` no son compatibles con todos los navegadores; en Chromium no funcionan y el ángulo se dibuja como con `linejoin-miter`.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Extremos del trazo](/es/utilities/svg/svg-stroke-line-cap/)
- [Grosor del trazo](/es/utilities/svg/svg-stroke-width/)
