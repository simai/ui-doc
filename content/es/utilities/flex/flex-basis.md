---
title: "Tamaño base flexible"
description: "Establece el tamaño del elemento flex antes de que el contenedor distribuya el espacio disponible o comprima los elementos."
---

# Tamaño base flexible

Las clases `basis-*` definen `flex-basis` — el tamaño inicial del elemento flex a lo largo del eje principal: fracciones del contenedor, porcentaje o palabra clave. Úsalas cuando los elementos de la fila deben dividir la anchura en una proporción especificada.

## Ejemplo

### Fracciones

La proporción se calcula a partir de la anchura del contenedor. La etiqueta sobre el ejemplo es la clase de los elementos de fila.

:::example {id="utilities/flex/flex-basis" label="Fracciones: mitades, tercios, cuartos y doceavos"}
:::

### Porcentajes

`basis-1` … `basis-100` definen el porcentaje de la anchura del contenedor con un paso de un porcentaje.

:::example {id="utilities/flex/flex-basis-percent" label="basis-10, basis-25, basis-50, basis-75, basis-100"}
:::

### auto, 0 y px

Según el `grow`, ambos elementos ocupan el espacio disponible. En el `basis-auto` comienzan con el ancho de su texto, por lo que el más largo queda más ancho; en el `basis-0` comienzan desde cero y obtienen el espacio por partes iguales.

:::example {id="utilities/flex/flex-basis-auto" label="basis-auto, basis-0 y basis-px"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: en pantallas estrechas hay un elemento por fila. A partir de `md` hay dos y, en el segundo ejemplo, a partir de `lg` hay cuatro.

:::example {id="utilities/flex/flex-basis-responsive" label="Tamaño base según el ancho de la ventana"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `basis-auto` | `flex-basis: auto` | — |
| `basis-1/2` | `flex-basis: 50%` | — |
| `basis-1/3` | `flex-basis: 33.333333%` | — |
| `basis-2/3` | `flex-basis: 66.666667%` | — |
| `basis-1/4` | `flex-basis: 25%` | — |
| `basis-3/4` | `flex-basis: 75%` | — |
| `basis-1/5` | `flex-basis: 20%` | — |
| `basis-2/5` | `flex-basis: 40%` | — |
| `basis-3/5` | `flex-basis: 60%` | — |
| `basis-4/5` | `flex-basis: 80%` | — |
| `basis-1/6` | `flex-basis: 16.666667%` | — |
| `basis-5/6` | `flex-basis: 83.333333%` | — |
| `basis-1/12` | `flex-basis: 8.333333%` | — |
| `basis-5/12` | `flex-basis: 41.666667%` | — |
| `basis-7/12` | `flex-basis: 58.333333%` | — |
| `basis-11/12` | `flex-basis: 91.666667%` | — |
| `basis-full` | `flex-basis: 100%` | — |
| `basis-px` | `flex-basis: 1px` | — |
| `basis-0` | `flex-basis: 0` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:basis-auto`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- Fracciones `basis-1/2` … `basis-11/12` — para distribuciones por columnas: medias, tercios, cuartos, sextos y doceavos.
- Porcentajes `basis-1` … `basis-100` — cuando no hay la cantidad necesaria en la escala.
- `basis-auto` — el tamaño se toma de `width` o del contenido.
- `basis-0` junto con `grow` divide el espacio libre en partes iguales, sin considerar el contenido; [`flex-1`](/es/utilities/flex/flexibility/) lo hace también.
- `basis-full` y `basis-1/1` — toda la anchura del contenedor: el elemento ocupa una línea separada dentro del contenedor con salto de línea.

### Columnas con ajuste de línea

La base funciona en conjunto con `flex-wrap`: los elementos con `basis-full` se colocan uno a uno, y con prefijo de anchura — varios en una fila.

```html
<div class="flex flex-wrap">
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Tarjeta</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Tarjeta</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Tarjeta</div>
</div>
```

## Limitaciones

- Base — tamaño inicial, no final. Si `flex-shrink` permite el encogimiento y no hay suficiente espacio, el elemento se vuelve más estrecho; si `flex-grow` permite el crecimiento, se vuelve más ancho. La suma de las fracciones junto con `gap` supera el ancho del contenedor, por lo que los elementos con `basis-1/2` y el espacio entre ellos se comprimen.
- En un contenedor flex con `flex-col`, el tamaño base determina la altura en lugar del ancho.
- `basis-0` no hace que el elemento tenga ya su contenido mínimo: una palabra larga o una imagen mantiene la anchura.

## Véase también

- [Flexibilidad de los elementos](/es/utilities/flex/flexibility/)
- [Factor de crecimiento](/es/utilities/flex/flex-grow/)
- [Factor de contracción](/es/utilities/flex/flex-shrink/)
- [Ajuste de elementos en varias líneas](/es/utilities/flex/flex-wrap/)
