---
title: "Alineación de un elemento en el eje principal"
description: "Alinea un elemento de cuadrícula horizontalmente dentro de su celda."
---

# Alineación de un elemento en el eje principal

Las clases `self-main-*` definen `justify-self`: en donde un elemento de la cuadrícula ocupa su celda horizontalmente, independientemente de [`items-main-*`](/es/utilities/grid-and-flexbox-utilities/justify-items/) del contenedor. Utilízalas cuando un elemento de la cuadrícula debe posicionarse de forma distinta a sus vecinos.

## Ejemplo

### Valores

Cuadrícula de una sola columna, elemento con ancho según su texto. La etiqueta sobre el ejemplo indica la clase del elemento.

:::example {id="utilities/grid-and-flexbox-utilities/justify-self" label="self-main-auto … self-main-stretch"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `self-main-auto` | `justify-self: auto` | — |
| `self-main-start` | `justify-self: start` | — |
| `self-main-end` | `justify-self: end` | — |
| `self-main-center` | `justify-self: center` | — |
| `self-main-stretch` | `justify-self: stretch` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:self-main-auto`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `self-main-auto` — el elemento debe tener la clase del contenedor; valor predeterminado. La clase se necesita para anular `self-main-*` en otra anchura de pantalla.
- `self-main-start`, `self-main-center`, `self-main-end` — elemento de su anchura en el principio, en el centro o al final de la celda.
- `self-main-stretch` — elemento que ocupa toda la anchura de la celda.

### Botón al final del formulario

```html
<form class="grid gap-2">
  <label>Nombre <input type="text"></label>
  <button class="self-main-end" type="submit">Enviar</button>
</form>
```

## Limitaciones

- La clase funciona solo en cuadrículas. En un contenedor flex `justify-self` no tiene efecto; se puede desplazar un elemento flex al final de la línea con un margen `m-inline-start-auto`.
- El comienzo de la celda debe alinearse con la dirección del texto: en `dir="rtl"` `self-main-start` se adhiere a la derecha.

## Véase también

- [Alineación de los elementos en el eje principal](/es/utilities/grid-and-flexbox-utilities/justify-items/)
- [Alineación de un elemento en el eje transversal](/es/utilities/grid-and-flexbox-utilities/align-self/)
- [Alineación de un elemento en ambos ejes](/es/utilities/grid-and-flexbox-utilities/place-self/)
