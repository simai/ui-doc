---
title: "Alineación del contenido en el eje principal"
description: "Alinea los elementos del contenedor flex o de la cuadrícula al principio, centro o final y distribuye el espacio disponible entre ellos."
---

# Alineación del contenido en el eje principal

Las clases `justify-*` definen `justify-content`, que controla la posición de los elementos a lo largo del eje principal de un contenedor flex y el reparto del espacio disponible. En una cuadrícula, también alinean las columnas cuando estas ocupan menos ancho que el contenedor. Úsalas en grupos de botones, cabeceras y menús de navegación.

## Ejemplo

### Valores

Tres elementos en un contenedor flex. La etiqueta sobre el ejemplo — clase del contenedor.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content" label="justify-start … justify-evenly"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: los elementos aparecen centrados en pantallas estrechas y se desplazan a los extremos a partir de `md`.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content-responsive" label="justify-center md:justify-between"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `content-main-start` | `justify-content: flex-start` | — |
| `content-main-end` | `justify-content: flex-end` | — |
| `content-main-center` | `justify-content: center` | — |
| `content-main-between` | `justify-content: space-between` | — |
| `content-main-around` | `justify-content: space-around` | — |
| `content-main-evenly` | `justify-content: space-evenly` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:justify-start`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

- `justify-start`, `justify-center`, `justify-end` — elementos juntos al principio, en el centro o al final.
- `justify-between` — los elementos extremos en los bordes, el resto del espacio se distribuye equitativamente entre los elementos.
- `justify-around` — Cada elemento tiene campos iguales en ambas partes, por lo que los bordes tienen la mitad de espacio que el espacio entre elementos.
- `justify-evenly` — espacio igual entre los elementos y en los bordes.

### Cabecera con el logotipo a la izquierda y el menú a la derecha

```html
<header class="flex justify-between items-cross-center">
  <a href="/">Logotipo</a>
  <nav>Menú</nav>
</header>
```

El eje principal sigue la dirección: en [`flex-col`](/es/utilities/flex/flex-direction/) los clasificadores alinean verticalmente. El alineamiento en el segundo eje se define con los clasificadores [`items-cross-*`](/es/utilities/grid-and-flexbox-utilities/align-items/), ambos ejes simultáneamente — [`start-start` … `end-end`](/es/utilities/grid-and-flexbox-utilities/flex-align/).

### Segundo nombre

Cada clase tiene un segundo nombre: `content-main-start`, `content-main-center`, `content-main-end`, `content-main-between`, `content-main-around`, `content-main-evenly`. Los valores son los mismos. En el marcado escriba `justify-*`.

## Limitaciones

- Los clasificadores distribuyen solo el espacio disponible. Si el elemento se estira (`grow`, `flex-1`), no hay espacio disponible y los clasificadores no realizan cambios.
- `justify-start` e `justify-end` siguen la dirección del texto: en `dir="rtl"` el comienzo de la línea está a la derecha.

## Véase también

- [Alineación de los elementos en el eje transversal](/es/utilities/grid-and-flexbox-utilities/align-items/)
- [Alineación en ambos ejes](/es/utilities/grid-and-flexbox-utilities/flex-align/)
- [Alineación del conjunto de pistas en ambos ejes](/es/utilities/grid-and-flexbox-utilities/place-content/)
- [Dirección de los elementos flexibles](/es/utilities/flex/flex-direction/)
