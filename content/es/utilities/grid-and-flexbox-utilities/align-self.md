---
title: "Alineación de un elemento en el eje transversal"
description: "Ajusta la alineación transversal de un solo elemento dentro de una cuadrícula o un contenedor flex."
---

# Alineación de un elemento en el eje transversal

Las clases `self-cross-*` definen `align-self`, la alineación transversal de un elemento independientemente del valor de [`items-cross-*`](/es/utilities/grid-and-flexbox-utilities/align-items/) del contenedor. Úsalas para alinear un elemento de forma distinta al resto de la fila, como un botón al pie de una tarjeta o un icono en la esquina superior.

## Ejemplo

### Valores

Contenedor con `items-cross-stretch`: los elementos extremos se estiran a toda la altura, mientras que el central se alinea mediante su clase.

:::example {id="utilities/grid-and-flexbox-utilities/align-self" label="self-cross-auto … self-cross-baseline"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `self-cross-auto` | `align-self: auto` | — |
| `self-cross-start` | `align-self: start` | — |
| `self-cross-end` | `align-self: end` | — |
| `self-cross-center` | `align-self: center` | — |
| `self-cross-stretch` | `align-self: stretch` | — |
| `self-cross-baseline` | `align-self: baseline` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:self-cross-auto`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `self-cross-auto` — el elemento debe tener la clase del contenedor; valor predeterminado. La clase se necesita para anular `self-cross-*` en otra anchura de pantalla.
- `self-cross-start`, `self-cross-center`, `self-cross-end` — elemento de su altura en el principio, en el centro o al final.
- `self-cross-stretch` — elemento que ocupa toda la altura de la línea.
- `self-cross-baseline` — línea de texto del elemento en la línea base de los vecinos, alineados de la misma manera.

### Botón que conserva su ancho

```html
<div class="flex gap-2">
  <p>Texto largo de descripción en varias líneas.</p>
  <button class="self-cross-start" type="button">Más información</button>
</div>
```

## Limitaciones

- La clase se aplica directamente al hijo del contenedor flex o de la cuadrícula.
- Al [`flex-col`](/es/utilities/flex/flex-direction/) el eje transversal es horizontal: la clase alinea por ancho.

## Véase también

- [Alineación de los elementos en el eje transversal](/es/utilities/grid-and-flexbox-utilities/align-items/)
- [Alineación de un elemento en el eje principal](/es/utilities/grid-and-flexbox-utilities/justify-self/)
- [Alineación de un elemento en ambos ejes](/es/utilities/grid-and-flexbox-utilities/place-self/)
