---
title: "Alineación de los elementos en el eje transversal"
description: "Alinea todos los elementos del contenedor flex o de la cuadrícula según el eje transversal: al principio, al centro, al final, según la línea base o a toda la altura."
---

# Alineación de los elementos en el eje transversal

Las clases `items-cross-*` definen `align-items` para alinear los elementos en el eje transversal. En una fila flex y en una celda de cuadrícula, este eje es vertical. Úsalas para centrar un icono junto a su etiqueta o evitar que una tarjeta se estire hasta igualar la altura de las demás.

## Ejemplo

### Valores

Contenedor flex de altura definida, en el segundo elemento dos líneas de texto. Etiqueta encima del ejemplo — clase del contenedor.

:::example {id="utilities/grid-and-flexbox-utilities/align-items" label="items-cross-start, center, end, stretch"}
:::

### Línea base

Texto de tamaños diferentes. Los centros de los elementos se alinean entre sí, y las líneas base alinean las líneas de texto dentro de ellos.

:::example {id="utilities/grid-and-flexbox-utilities/align-items-baseline" label="items-cross-center y items-cross-baseline"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `items-cross-start` | `align-items: start` | — |
| `items-cross-end` | `align-items: end` | — |
| `items-cross-center` | `align-items: center` | — |
| `items-cross-baseline` | `align-items: baseline` | — |
| `items-cross-stretch` | `align-items: stretch` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:items-cross-start`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `items-cross-stretch` — los elementos se estiran hasta la altura completa de la línea; valor predeterminado. La clase se necesita para devolverlo a otro ancho de pantalla.
- `items-cross-start`, `items-cross-center`, `items-cross-end` — elementos de su altura en el principio, en el centro o al final.
- `items-cross-baseline` — líneas de texto en una sola línea: etiqueta junto a un número grande, campos de formulario con etiquetas de distintos tamaños.

### Icono y etiqueta

```html
<a class="flex items-cross-center gap-1" href="/profile">
  <img class="w-c0 h-c0" src="profile.svg" alt="">
  Perfil
</a>
```

Se aplican clases [`self-cross-*`](/es/utilities/grid-and-flexbox-utilities/align-self/) a un elemento individual. Se definen clases [`items-*`](/es/utilities/grid-and-flexbox-utilities/place-items/) para alineación en ambas direcciones.

## Limitaciones

- Al [`flex-col`](/es/utilities/flex/flex-direction/) el eje transversal es horizontal: los clasificadores se alinean por anchura.
- `items-cross-stretch` No estira el elemento cuya altura está definida.

## Véase también

- [Alineación de un elemento en el eje transversal](/es/utilities/grid-and-flexbox-utilities/align-self/)
- [Alineación del contenido en el eje principal](/es/utilities/grid-and-flexbox-utilities/justify-content/)
- [Alineación de los elementos en ambos ejes](/es/utilities/grid-and-flexbox-utilities/place-items/)
