---
title: "Factor de crecimiento"
description: "Permite o prohíbe que el elemento flex tome el espacio disponible del contenedor."
---

# Factor de crecimiento

Las clases `grow` y `grow-none` definen `flex-grow`: si el elemento flex puede estirarse y ocupar el espacio disponible a lo largo del eje principal. Usa `grow` cuando un elemento de la línea debe ocupar todo lo que quede de los vecinos.

## Ejemplo

### grow y grow-none

Etiqueta sobre el ejemplo — allí está la clase.

:::example {id="utilities/flex/flex-grow" label="grow y grow-none"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: a partir de `md` se estira el elemento central.

:::example {id="utilities/flex/flex-grow-responsive" label="grow-none md:grow"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `grow` | `flex-grow: 1` | — |
| `grow-none` | `flex-grow: 0` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:grow`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `grow` — el elemento ocupa el espacio disponible. Si `grow` está en varios elementos, el espacio se divide entre ellos de forma igual, y cada uno mantiene el ancho de su contenido.
- `grow-none` — el elemento mantiene su tamaño. Este valor es el predeterminado; la clase se necesita para anular `grow` establecido en otra anchura de pantalla.

### Campo y botón en una misma fila

```html
<div class="flex gap-1">
  <input class="grow" type="search" aria-label="Búsqueda">
  <button type="button">Buscar</button>
</div>
```

Para que los elementos tengan el mismo ancho independientemente de su contenido, usa [`flex-1`](/es/utilities/flex/flexibility/), que combina el crecimiento con un tamaño base de cero.

## Limitaciones

- La clase se aplica solo al hijo directo del contenedor flex.
- `grow` no limita la anchura superior: para que el elemento no se estire más allá del ancho deseado, agréguele `max-w-*`.

## Véase también

- [Flexibilidad de los elementos](/es/utilities/flex/flexibility/)
- [Factor de contracción](/es/utilities/flex/flex-shrink/)
- [Tamaño base flexible](/es/utilities/flex/flex-basis/)
