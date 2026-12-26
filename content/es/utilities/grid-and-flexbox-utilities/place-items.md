---
title: "Alineación de los elementos en ambos ejes"
description: "Una sola clase alinea los elementos de la cuadrícula en las celdas tanto horizontal como verticalmente."
---

# Alineación de los elementos en ambos ejes

Las clases `items-*` definen `place-items` — `align-items` y `justify-items` con un solo valor: donde cada elemento se sitúa en su celda de la cuadrícula. Usa `items-center` para colocar el contenido de las celdas al centro.

## Ejemplo

### Valores

Cuadrícula de tres columnas de altura especificada. La etiqueta sobre el ejemplo indica la clase del contenedor.

:::example {id="utilities/grid-and-flexbox-utilities/place-items" label="items-start, items-center, items-end, items-stretch"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `items-start` | `align-items: start; justify-items: start; place-items: start` | — |
| `items-end` | `align-items: end; justify-items: end; place-items: end` | — |
| `items-center` | `align-items: center; justify-items: center; place-items: center` | — |
| `items-stretch` | `align-items: stretch; justify-items: stretch; place-items: stretch` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:items-start`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `items-start`, `items-center`, `items-end` — elementos de su tamaño en el principio, en el centro o en el final de la celda según ambas dimensiones.
- `items-stretch` — elementos que ocupan toda la celda; valor predeterminado para la cuadrícula.

### Iconos en el centro de las celdas

```html
<div class="grid grid-col-4 auto-rows-fr items-center gap-1">
  <img src="1.svg" alt="Primero">
  <img src="2.svg" alt="Segundo">
  <img src="3.svg" alt="Tercero">
  <img src="4.svg" alt="Cuarto">
</div>
```

A lo largo de un eje se alinean las clases [`items-cross-*`](/es/utilities/grid-and-flexbox-utilities/align-items/) y [`items-main-*`](/es/utilities/grid-and-flexbox-utilities/justify-items/).

## Limitaciones

- En un contenedor flex solo se aplica la parte vertical: `flex items-center` alinea los elementos según el eje transversal, como `items-cross-center`. Según el eje principal, los elementos usan las clases [`justify-*`](/es/utilities/grid-and-flexbox-utilities/justify-content/).

## Véase también

- [Alineación de los elementos en el eje transversal](/es/utilities/grid-and-flexbox-utilities/align-items/)
- [Alineación de los elementos en el eje principal](/es/utilities/grid-and-flexbox-utilities/justify-items/)
- [Alineación de un elemento en ambos ejes](/es/utilities/grid-and-flexbox-utilities/place-self/)
