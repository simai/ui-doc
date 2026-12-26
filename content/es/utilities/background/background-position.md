---
title: "Posición del fondo"
description: "Coloca la imagen de fondo en un corner, al lado o en el centro del elemento."
---

# Posición del fondo

Las clases de posición definen `background-position`: en qué ángulo, hacia que borde o al centro se coloca la imagen de fondo. Utilízalas para imágenes sin repetición o con tamaño menor que el elemento, así como para seleccionar qué parte de la imagen permanece visible al `bg-cover`.

## Ejemplo

### Esquinas, lados, centro

Nueve posiciones de la imagen sin repetición. Debajo de cada ejemplo — la clase que la asigna.

:::example {id="utilities/background/background-position" label="Nueve posiciones"}
:::

### Otros nombres

`bg-top` e `bg-bottom` colocan la imagen al centro de la parte superior o inferior. Las clases con `inline-start` y `inline-end` proporcionan las mismas posiciones que `left` y `right`.

:::example {id="utilities/background/background-position-names" label="bg-top, bg-bottom y las clases inline-start e inline-end"}
:::

### Ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: la imagen empieza en la esquina superior izquierda, pasa al centro a partir de `md` y a la esquina inferior derecha a partir de `xl`.

:::example {id="utilities/background/background-position-responsive" label="Posición por ancho de pantalla"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `bg-bottom` | `background-position: bottom` | — |
| `bg-center` | `background-position: center` | — |
| `bg-center-top` | `background-position: center top` | — |
| `bg-center-bottom` | `background-position: center bottom` | — |
| `bg-inline-start` | `background-position: left` | — |
| `bg-inline-start-bottom` | `background-position: left bottom` | — |
| `bg-inline-start-top` | `background-position: left top` | — |
| `bg-inline-start-center` | `background-position: left center` | — |
| `bg-inline-end` | `background-position: right` | — |
| `bg-inline-end-bottom` | `background-position: right bottom` | — |
| `bg-inline-end-top` | `background-position: right top` | — |
| `bg-inline-end-center` | `background-position: right center` | — |
| `bg-top` | `background-position: top` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:bg-bottom`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Cómo elegir

| Clases | ¿Dónde se coloca la imagen? |
| :--- | :--- |
| `bg-left-top`, `bg-center-top`, `bg-right-top` | A la parte superior: a la izquierda, al centro, a la derecha |
| `bg-left`, `bg-center`, `bg-right` | Por altura en el centro: a la izquierda, al centro, a la derecha |
| `bg-left-bottom`, `bg-center-bottom`, `bg-right-bottom` | En el borde inferior: a la izquierda, al centro, a la derecha |
| `bg-top`, `bg-bottom` | en el centro de la parte superior o inferior |
| `bg-inline-start…`, `bg-inline-end…` | equivale a `bg-left…` y `bg-right…` |

### Portada con una zona de interés

En `bg-cover`, la imagen se recorta por los bordes. La posición determina qué parte queda: para el formato vertical — la parte superior, para el horizontal — la parte inferior.

```html
<div class="bg-cover bg-center-top h-f0"
     style="background-image: url(/images/portrait.jpg)"></div>
```

### Icono dentro de un campo

Una pequeña imagen sin repetición al borde del campo de entrada:

```html
<input class="bg-repeat-none bg-right bg-size-b6 p-x-2"
       style="background-image: url(/icons/search.svg)">
```

## Limitaciones

- Las clases `bg-inline-start…` y `bg-inline-end…` definen los atributos físicos `left` y `right`, y no cambian de posición al escribir de derecha a izquierda.
- Esta familia no admite prefijos de estado.

## Véase también

- [Tamaño del fondo](/es/utilities/background/background-size/)
- [Repetición del fondo](/es/utilities/background/background-repeat/)
- [Origen del fondo](/es/utilities/background/background-origin/)
