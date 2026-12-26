---
title: "Alineación del ajuste de desplazamiento"
description: "Elige qué parte del elemento se alinea con el contenedor al detenerse el desplazamiento: inicio, centro o final."
---

# Alineación del ajuste de desplazamiento

Las clases `snap-start`, `snap-center`, `snap-end` y `snap-align-none` definen `scroll-snap-align`, el punto del elemento que se alinea con el contenedor al ajustar el desplazamiento. Aplícalas a los elementos de un contenedor con un [tipo de ajuste](/es/utilities/overscroll/scroll-snap-type/).

## Ejemplo

Desplaza las tiras hacia un lado y suéltalas. La etiqueta indica la clase de sus tarjetas. Según la clase, la tarjeta se detiene al inicio, en el centro o al final de la tira.

:::example {id="utilities/overscroll/scroll-snap-align" label="Inicio, centro y final"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `snap-start` | `scroll-snap-align: start` | — |
| `snap-end` | `scroll-snap-align: end` | — |
| `snap-center` | `scroll-snap-align: center` | — |
| `snap-align-none` | `scroll-snap-align: none` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir la alineación

| Clase | La tarjeta se detiene |
| :--- | :--- |
| `snap-start` | Al principio del contenedor — para las pestañas que leen de izquierda a derecha |
| `snap-center` | Al centro — para carousels con una tarjeta en foco |
| `snap-end` | al final del contenedor |
| `snap-align-none` | no está vinculado — para elementos individuales en la cinta |

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <figure class="snap-center shrink-none w-f6">…</figure>
  <figure class="snap-center shrink-none w-f6">…</figure>
</div>
```

El clearance entre el borde del contenedor y la tarjeta define el [interior](/es/utilities/overscroll/scroll-padding/) y el [exterior](/es/utilities/overscroll/scroll-margin/) margen de desplazamiento.

## Limitaciones

- Sin tipo de enlace al contenedor, las clases no realizan ninguna acción.
- `start` y `end` — bordes lógicos: en la barra horizontal al escribir de derecha a izquierda, el inicio se encuentra a la derecha.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Tipo de ajuste de desplazamiento](/es/utilities/overscroll/scroll-snap-type/)
- [Parada de ajuste de desplazamiento](/es/utilities/overscroll/scroll-snap-stop/)
