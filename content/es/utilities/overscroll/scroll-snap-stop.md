---
title: "Parada de ajuste de desplazamiento"
description: "No permite que un elemento se salte durante el desplazamiento rápido: la cinta se detiene en cada elemento por orden."
---

# Parada de ajuste de desplazamiento

Las clases `snap-always` y `snap-normal` definen `scroll-snap-stop` — si el desplazamiento rápido puede saltar un elemento con enlace. Usa `snap-always` para bandas paso a paso y desplazamientos donde no se puede omitir un paso.

## Ejemplo

Desplazamiento de las pestañas con un movimiento rápido — deslizamiento en el touchpad o con el dedo. Tarjetas con ancho completo de la pestaña; con `snap-normal` la pestaña puede pasar varias tarjetas, con `snap-always` se detiene en la siguiente.

:::example {id="utilities/overscroll/scroll-snap-stop" label="Permitir saltos o exigir la parada"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `snap-normal` | `scroll-snap-stop: normal` | — |
| `snap-always` | `scroll-snap-stop: always` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Selección

| Clase | Desplazamiento rápido |
| :--- | :--- |
| `snap-normal` | Puede ocurrir que un elemento se salte — comportamiento predeterminado |
| `snap-always` | Se detiene en cada elemento |

La clase se aplica a los elementos junto con la clase de alineación:

```html
<div class="flex overflow-auto snap-x snap-mandatory">
  <section class="snap-start snap-always shrink-none w-full">Paso 1</section>
  <section class="snap-start snap-always shrink-none w-full">Paso 2</section>
</div>
```

## Limitaciones

- Las clases se aplican solo a elementos con alineación de enlace dentro de un contenedor con tipo de enlace.
- El desplazamiento con el volante del ratón avanza en pasos y normalmente no salta elementos; la diferencia es visible en el táctil y en pantallas sensibles.
- `snap-always` en una larga lista hace desplazar un elemento a la vez. Para catálogo o galería, mantenga `snap-normal`.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Tipo de ajuste de desplazamiento](/es/utilities/overscroll/scroll-snap-type/)
- [Alineación del ajuste de desplazamiento](/es/utilities/overscroll/scroll-snap-align/)
