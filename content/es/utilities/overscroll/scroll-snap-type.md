---
title: "Tipo de ajuste de desplazamiento"
description: "Define el eje de ajuste del desplazamiento y si el ajuste a cada elemento es obligatorio o solo se aplica al acercarse."
---

# Tipo de ajuste de desplazamiento

Las clases `snap-x`, `snap-y`, `snap-both`, `snap-mandatory`, `snap-proximity` y `snap-none` definen `scroll-snap-type`, que ajusta el desplazamiento del contenedor a sus elementos. Úsalas en carruseles, galerías y secuencias por pasos para que el desplazamiento se detenga en un elemento completo.

## Ejemplo

### Grado de ajuste

Desplaza las listas horizontalmente y suéltalas entre dos tarjetas. Con `snap-mandatory` la lista siempre se ajusta a una tarjeta, con `snap-proximity` solo si la tarjeta está cerca, con `snap-none` se detiene en cualquier lugar. A las tarjetas les corresponde `snap-start`.

:::example {id="utilities/overscroll/scroll-snap-type" label="Ajuste obligatorio, por proximidad y desactivado"}
:::

### Eje vertical

`snap-y` vincula el desplazamiento vertical. Desplaza la lista y suelta cerca del comienzo del elemento.

:::example {id="utilities/overscroll/scroll-snap-type-axis" label="Ajuste vertical"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `snap-x` | `scroll-snap-type: x var(--sf-snap-strictness, proximity)` | — |
| `snap-y` | `scroll-snap-type: y var(--sf-snap-strictness, proximity)` | — |
| `snap-both` | `scroll-snap-type: both var(--sf-snap-strictness, proximity)` | — |
| `snap-mandatory` | `--sf-snap-strictness: mandatory` | — |
| `snap-proximity` | `--sf-snap-strictness: proximity` | — |
| `snap-none` | `scroll-snap-type: none` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): no hay variantes por ancho de la ventana ni por estado.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Contenedor y elementos

El tipo de fijación se establece en el contenedor desplazable, y el punto de fijación — en sus elementos con clases de [alineación de fijación](/es/utilities/overscroll/scroll-snap-align/). Sin la clase de alineación, los elementos de fijación no tienen alineación.

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <div class="snap-start shrink-none w-f4">…</div>
  <div class="snap-start shrink-none w-f4">…</div>
</div>
```

### Elegir el eje y el grado de ajuste

| Clase | ¿Cuándo tomar? |
| :--- | :--- |
| `snap-x` | Barrilla horizontal; estrictitud — valor predeterminado del navegador (suave) |
| `snap-y` | lista vertical o diapositivas en pantalla completa |
| `snap-both` | zona que se desplaza en ambas direcciones |
| `snap-mandatory` | Barrilla horizontal que siempre se detiene en el elemento |
| `snap-proximity` | Barrilla horizontal con enlace solo junto al elemento |
| `snap-none` | desactivar el ajuste |

## Limitaciones

- `snap-mandatory` e `snap-proximity` definen el eje por sí mismos — siempre `x`. No se combinan con `snap-y` ni con `snap-both`: la clase reemplazará el eje por horizontal. Para una fijación estricta en vertical, establezca `scroll-snap-type: y mandatory` en los estilos del proyecto.
- Esta familia no admite prefijos de ancho de ventana ni de estado.

## Véase también

- [Alineación del ajuste de desplazamiento](/es/utilities/overscroll/scroll-snap-align/)
- [Parada de ajuste de desplazamiento](/es/utilities/overscroll/scroll-snap-stop/)
- [Espaciado interior de desplazamiento](/es/utilities/overscroll/scroll-padding/)
