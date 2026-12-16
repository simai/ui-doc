---
title: "Ajuste de elementos en varias líneas"
description: "Permite que los elementos flex pasen a la siguiente línea cuando no caben en el contenedor."
---

# Ajuste de elementos en varias líneas

Las clases `flex-wrap`, `flex-wrap-reverse` y `flex-nowrap` definen `flex-wrap`: ¿permanecen los elementos flex en la misma línea o se trasladan a la siguiente? Usa `flex-wrap` para conjuntos de etiquetas, botones y tarjetas cuyo número no es conocido de antemano.

## Ejemplo

### Varias líneas o una sola fila

Este contenedor estrecho contiene siete elementos del mismo ancho. La etiqueta sobre el ejemplo indica la clase del contenedor. Sin salto de línea, los elementos desbordan el contenedor y puedes desplazarte para verlos.

:::example {id="utilities/flex/flex-wrap" label="flex-nowrap, flex-wrap, flex-wrap-reverse"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: en pantallas estrechas los elementos ocupan varias líneas. A partir de `md` aparecen en una sola.

:::example {id="utilities/flex/flex-wrap-responsive" label="flex-wrap md:flex-nowrap"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `flex-wrap` | `flex-wrap: wrap` | — |
| `flex-wrap-reverse` | `flex-wrap: wrap-reverse` | — |
| `flex-nowrap` | `flex-wrap: nowrap` | — |

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:flex-wrap`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `flex-nowrap` — una sola línea; valor predeterminado para el contenedor flex. Los elementos se comprimen y, si no pueden hacerlo, salen fuera del contenedor.
- `flex-wrap` — las nuevas líneas van debajo de la primera.
- `flex-wrap-reverse` — las nuevas líneas van encima de la primera.

### Conjunto de etiquetas

```html
<ul class="flex flex-wrap gap-1">
  <li>Diseño</li>
  <li>Desarrollo</li>
  <li>Documentación</li>
</ul>
```

Los espacios entre elementos y filas definen las clases [`gap-*`](/es/utilities/grid-and-flexbox-utilities/gap/), y el alineamiento de filas dentro del contenedor — [`content-cross-*`](/es/utilities/grid-and-flexbox-utilities/align-content/).

## Limitaciones

- El salto de línea es necesario para que funcionen las clases de alineación de líneas `content-cross-*`: en el contenedor sin salto de línea hay una sola línea, y no hay forma de alinearla.
- `flex-wrap-reverse` modifica solo el aspecto; el foco del teclado y la navegación de pantalla se aplican según el marcado.

## Véase también

- [Dirección de los elementos flexibles](/es/utilities/flex/flex-direction/)
- [Tamaño base flexible](/es/utilities/flex/flex-basis/)
- [Separación entre elementos](/es/utilities/grid-and-flexbox-utilities/gap/)
