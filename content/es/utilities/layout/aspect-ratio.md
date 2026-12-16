---
title: "Relación de aspecto"
description: "Mantiene una proporción fija entre el ancho y la altura del elemento, por ejemplo 1:1 o 16:9."
---

# Relación de aspecto

Las clases `aspect-{ancho}x{alto}` definen la propiedad `aspect-ratio`: el navegador calcula el segundo tamaño del elemento a partir del primero. Utilízalas para imágenes, video, tarjetas y recuadros que deben mantener su forma en cualquier ancho accesible.

## Ejemplo

### Cuadrado y proporciones horizontales

Todos los ejemplos tienen la misma anchura; la altura la define solo la clase. La etiqueta encima del ejemplo es la clase que se aplica en él.

:::example {id="utilities/layout/aspect-ratio" label="Proporciones"}
:::

### Relación de aspecto y ancho de la ventana

El prefijo de ancho activa la clase a partir del ancho indicado. Cambia el ancho de la ventana gráfica: el área es cuadrada por debajo de `sm` y tiene una relación de aspecto de 16 : 9 a partir de `sm`.

:::example {id="utilities/layout/aspect-ratio-responsive" label="aspect-1x1 y sm:aspect-16x9"}
:::

## Clases

| Clase | CSS | Valores |
| :--- | :--- | :--- |
| `aspect-1x1` | `aspect-ratio: 1 / 1` | — |
| `aspect-4x3` | `aspect-ratio: 4 / 3` | — |
| `aspect-3x2` | `aspect-ratio: 3 / 2` | — |
| `aspect-16x9` | `aspect-ratio: 16 / 9` | — |
| `aspect-21x9` | `aspect-ratio: 21 / 9` | — |
| `aspect-3x4` | `aspect-ratio: 3 / 4` | — |
| `aspect-auto` | `aspect-ratio: auto` | — |

Consulta los nombres anteriores de las clases de este módulo y sus equivalentes en [Cómo actualizar un proyecto](/es/guide/connection/updating/#nombres-anteriores-de-clases).

Condiciones ([cómo funcionan](/es/guide/utilities/conditions/)): anchos de ventana `sm:`, `md:`, `lg:`, `xl:` y `xxl:`. Sin variantes de estado. Ejemplo: `sm:aspect-1x1`.

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Uso

### Un tamaño se especifica, el segundo se calcula.

Establezca la anchura (por ejemplo, `w-full`), y deje la altura automática — el navegador la calculará. Para imágenes y videos, agregue [`object-cover`](/es/utilities/objects/object-fit/) para que el contenido ocupe el área sin distorsión.

```html
<img class="w-full aspect-1x1 object-cover" src="avatar.jpg" alt="Avatar">
<video class="w-full aspect-16x9" controls></video>
```

### Cómo elegir la relación de aspecto

- `aspect-1x1` — avatares, iconos, tarjetas de catálogo.
- `aspect-4x3`, `aspect-3x2` — fotos en orientación de álbum.
- `aspect-16x9`: vídeos y portadas.
- `aspect-21x9`: banners anchos y franjas.
- `aspect-3x4`: retratos y cubiertas de libros.
- `aspect-auto` — quitar la proporción, por ejemplo en una pantalla estrecha.

Las relaciones de aspecto disponibles son las mismas que para las imágenes. `aspect-1x2`, `aspect-2x1`, `aspect-2x3`, `aspect-3x1`, `aspect-4x1` y `aspect-9x16` son clases antiguas y seguirán funcionando hasta el 2027-01-01.

### Diferente proporción en diferentes pantallas

```html
<div class="w-full aspect-1x1 sm:aspect-16x9"></div>
```

## Limitaciones

- La proporción no se aplica si al elemento se le especifican tanto la anchura como la altura: `aspect-ratio` calcula solo el tamaño automático.
- El contenido que supera la altura calculada estira el elemento. Para mantener la proporción, agrega [`overflow-hidden`](/es/utilities/layout/overflow/) o [`min-h-0`](/es/utilities/sizes/min-height/).
- El conjunto de proporciones es fijo. Otra proporción se define a través de la propiedad `aspect-ratio` en los estilos del proyecto.

## Véase también

- [Ajuste del contenido del objeto](/es/utilities/objects/object-fit/)
- [Ancho](/es/utilities/sizes/width/)
- [Altura](/es/utilities/sizes/height/)
