---
title: "Dirección de los elementos flexibles"
description: "Organiza elementos flex en fila o en columna, en orden directo o inverso."
---

# Dirección de los elementos flexibles

Las clases `flex-row` y `flex-col` definen `flex-direction` — el eje principal del contenedor flex: fila o columna. Las variantes con `-reverse` colocan los elementos en orden inverso. Utilízalas junto con [`flex`](/es/utilities/layout/display/) cuando se deba decidir cómo se organizan los elementos o reorganizarlos para una anchura de pantalla diferente.

## Ejemplo

### Fila y columna

Tres elementos en un orden de marcado. La etiqueta sobre el ejemplo — clase de contenedor.

:::example {id="utilities/flex/flex-direction" label="flex-row, flex-row-reverse, flex-col, flex-col-reverse"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: en pantallas estrechas, los elementos forman una columna. A partir de `md` forman una fila.

:::example {id="utilities/flex/flex-direction-responsive" label="flex-col md:flex-row"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `flex-row` | `flex-direction: row` | — |
| `flex-col` | `flex-direction: column` | — |
| `flex-row-reverse` | `flex-direction: row-reverse` | — |
| `flex-col-reverse` | `flex-direction: column-reverse` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:flex-row`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `flex-row` — dirección predeterminada del contenedor flex; la clase es necesario para devolver la línea tras `flex-col` a otra anchura de pantalla.
- `flex-col` — elementos uno encima del otro: forma, menú, lista de tarjetas en el teléfono.
- `flex-row-reverse` y `flex-col-reverse` modifican solo el orden de presentación; en el marcado, los elementos permanecen en el mismo orden.

### Columna en el teléfono, fila en pantalla amplia

```html
<div class="flex flex-col md:flex-row gap-2">
  <aside class="md:basis-1/4">Filtros</aside>
  <main class="md:basis-3/4">Lista</main>
</div>
```

La dirección cambia e implica otros significados de clases: al `flex-col`, las clases [`justify-*`](/es/utilities/grid-and-flexbox-utilities/justify-content/) alinean verticalmente, y [`items-cross-*`](/es/utilities/grid-and-flexbox-utilities/align-items/) horizontalmente.

## Limitaciones

- `flex-row` se ajusta al sentido del correo: en `dir="rtl"` la línea avanza de derecha a izquierda, y en `flex-row-reverse` de izquierda a derecha.
- Las variantes con `-reverse` discrepan con el orden de marcado, según el cual avanza el foco del teclado y el lector de pantalla. Si el orden es relevante para el significado, cambia el orden en el marcado, no en la clase.

## Véase también

- [Modo de visualización](/es/utilities/layout/display/)
- [Ajuste de elementos en varias líneas](/es/utilities/flex/flex-wrap/)
- [Orden visual](/es/utilities/grid-and-flexbox-utilities/order/)
- [Alineación del contenido en el eje principal](/es/utilities/grid-and-flexbox-utilities/justify-content/)
