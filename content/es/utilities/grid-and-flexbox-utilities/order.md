---
title: "Orden visual"
description: "Cambia el orden visual de los elementos flex o de cuadrícula sin alterar el orden del marcado."
---

# Orden visual

Las clases `order-*` definen `order`, la posición visual de un elemento entre los elementos de un contenedor flex o de cuadrícula. Los elementos con valores más bajos aparecen primero. Úsalas para cambiar el orden visual según el ancho de pantalla sin alterar el marcado.

## Ejemplo

### Orden

Los elementos están numerados en orden de marcado; junto al número se indica la clase. Un elemento sin clase tiene el orden `0`.

:::example {id="utilities/grid-and-flexbox-utilities/order" label="order-1 … order-last y order-none"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: el elemento 1 ocupa el último lugar en pantallas estrechas y el primero a partir de `md`.

:::example {id="utilities/grid-and-flexbox-utilities/order-responsive" label="order-last md:order-first"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `order-1` | `order: 1` | — |
| `order-2` | `order: 2` | — |
| `order-3` | `order: 3` | — |
| `order-4` | `order: 4` | — |
| `order-5` | `order: 5` | — |
| `order-6` | `order: 6` | — |
| `order-7` | `order: 7` | — |
| `order-8` | `order: 8` | — |
| `order-9` | `order: 9` | — |
| `order-10` | `order: 10` | — |
| `order-11` | `order: 11` | — |
| `order-12` | `order: 12` | — |
| `order-first` | `order: -9999` | — |
| `order-last` | `order: 9999` | — |
| `order-none` | `order: 0` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:order-1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `order-1` … `order-12` — posición entre los vecinos; los elementos con el mismo número se ordenan según el marcado.
- `order-first` — antes que todos, `order-last` — después de todos.
- `order-none` — orden predeterminado (`0`); la clase es necesario para anular `order-*` en otra anchura de pantalla.

### Imagen debajo del texto en el teléfono

```html
<div class="flex flex-col md:flex-row gap-2">
  <img class="order-last md:order-first" src="photo.jpg" alt="Foto">
  <p>Texto, que aparece primero en el teléfono</p>
</div>
```

## Limitaciones

- Las clases modifican solo el aspecto. El foco del teclado y la navegación de pantalla se siguen según la jerarquía de marcado, por lo que los enlaces y los campos de formulario deben reorganizarse en la estructura de marcado.
- La clase se aplica solo al hijo directo de un contenedor flex o de una cuadrícula.

## Véase también

- [Dirección de los elementos flexibles](/es/utilities/flex/flex-direction/)
- [Colocación automática en la cuadrícula](/es/utilities/grid/grid-auto-flow/)
