---
title: "Alineación de un elemento en ambos ejes"
description: "Alinea un elemento de cuadrícula en los dos ejes de su celda con una sola clase."
---

# Alineación de un elemento en ambos ejes

Las clases `self-*` definen `place-self` — `align-self` y `justify-self` con un solo valor: donde un elemento se coloca en su celda de cuadrícula, independientemente de [`items-*`](/es/utilities/grid-and-flexbox-utilities/place-items/) del contenedor. Utilízalas para colocar un elemento en un corner o en el centro de la celda.

## Ejemplo

### Valores

Cuadrícula compuesta por una celda de altura especificada. La etiqueta encima del ejemplo — clase del elemento.

:::example {id="utilities/grid-and-flexbox-utilities/place-self" label="self-auto … self-stretch"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `self-auto` | `align-self: auto; justify-self: auto; place-self: auto` | — |
| `self-start` | `align-self: start; justify-self: start; place-self: start` | — |
| `self-end` | `align-self: end; justify-self: end; place-self: end` | — |
| `self-center` | `align-self: center; justify-self: center; place-self: center` | — |
| `self-stretch` | `align-self: stretch; justify-self: stretch; place-self: stretch` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:self-auto`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `self-auto` — el elemento debe tener la clase del contenedor; valor predeterminado. La clase se necesita para anular `self-*` en otra anchura de pantalla.
- `self-start`, `self-center`, `self-end` — elemento de su tamaño en el principio, en el centro o en el final de la celda según ambas dimensiones.
- `self-stretch` extiende el elemento a toda la celda.

### Etiqueta en una esquina de la tarjeta

```html
<div class="grid">
  <img class="row-start-1 col-start-1" src="photo.jpg" alt="Foto">
  <span class="row-start-1 col-start-1 self-start">Nuevo</span>
</div>
```

## Limitaciones

- En el contenedor flex solo se aplica parte del `align-self`: la clase alinea el elemento según el eje transversal, como [`self-cross-*`](/es/utilities/grid-and-flexbox-utilities/align-self/).
- La clase se aplica al elemento, no al contenedor.

## Véase también

- [Alineación de los elementos en ambos ejes](/es/utilities/grid-and-flexbox-utilities/place-items/)
- [Alineación de un elemento en el eje transversal](/es/utilities/grid-and-flexbox-utilities/align-self/)
- [Alineación de un elemento en el eje principal](/es/utilities/grid-and-flexbox-utilities/justify-self/)
