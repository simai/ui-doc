---
title: "Figura"
description: "Imagen, video o ilustración con etiqueta; proporción del marco y llenado o inserción."
profile: reference
---

# Figura

:badge[sf-figure]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

Una figura muestra una imagen, un vídeo o una ilustración con una relación de aspecto definida y un pie debajo. Úsala cuando el contenido visual necesite un pie o un marco de proporciones constantes dentro de un artículo o una galería. El componente usa los elementos nativos `figure` y `figcaption` y no necesita JavaScript propio.

## Ejemplo

:::example {id="components/figure/overview" label="Figura en formato 16:9 con pie"}
:::

## Marcado

El marcado mínimo se muestra en el ejemplo anterior: `<figure class="sf-figure">`, que incluye `<div class="sf-figure-media">` con imagen y opcional `<figcaption class="sf-figure-caption">`.

- `.sf-figure` — columna: medio, bajo él etiqueta, entre ellos un pequeño espacio.
- `.sf-figure-media` — marco de medios. Corta el contenido según el borde redondeado. `img`, `video`, `svg`, `canvas`, `iframe` o `picture` dentro ocupan toda su anchura.
- `.sf-figure-caption` es el pie opcional, en el tamaño de texto pequeño de la página y con el rol `--sf-on-surface-variant`. En la misma línea puedes acreditar la foto después de un punto medio, por ejemplo «Almacén de Valencia tras las obras · Foto de A. Pérez».

Asigne a la imagen `width` y `height` para que la página reserve su espacio previamente. A la imagen que solo decorativa, deje vacío `alt`.

El bloque de contenido `content.figure` se dibuja con este componente (`props.ratio`: `auto`, `1/1`, `4/3`, `3/2`, `16/9`, `21/9`; `props.fit`: `cover` o `contain`), y éste mismo dibuja su imagen `content.media`. Véase [Bloques de contenido](/es/guide/layouts/content-and-data/content-types/).

## Variantes

### Proporción y encaje

`sf-figure--ratio-1x1`, `sf-figure--contain` · [Referencia](#clases)

Sin una relación de aspecto definida, el marco adopta la del contenido. Las proporciones `sf-figure--ratio-1x1`, `-4x3`, `-3x2`, `-16x9` y `-21x9` establecen la forma del marco. El contenido lo llena por completo y se recorta en los bordes. Usa `sf-figure--contain` para ajustar todo el contenido dentro del marco. El espacio restante muestra el fondo (`--sf-surface-container`), de modo que el logotipo o el diagrama siempre se vean completos.

:::example {id="components/figure/ratios" label="Una imagen en cinco proporciones"}
:::

:::example {id="components/figure/contain" label="Llenado y inserción"}
:::

### Etiqueta sobre la imagen

`sf-figure--caption-over`, `sf-figure--caption-plate` · [Referencia](#clases)

De forma predeterminada, el pie aparece debajo de la imagen sin cubrirla. Para superponerlo, elige una de estas variantes. `sf-figure--caption-over` coloca el texto blanco junto al borde inferior, sobre un degradado oscuro que se desvanece hacia arriba. `sf-figure--caption-plate` coloca el texto sobre una franja oscura uniforme para mantener legibles los pies largos en imágenes recargadas. Ambas variantes mantienen un contraste de 4.5:1 en imágenes claras y oscuras en los dos temas. Si el pie supera la altura de la imagen, la figura se amplía para contenerlo.

:::example {id="components/figure/caption-over" label="Etiqueta sobre la imagen"}
:::

### Etiqueta con autor

:::example {id="components/figure/author" label="Etiqueta con autor de la imagen"}
:::

### Sin imagen

`sf-figure--expressive` · [Referencia](#clases)

Un marco multimedia sin imagen muestra un fondo uniforme `--sf-surface-container`. En el nivel decorativo, al aplicar `sf-figure--expressive` a la figura o `data-sf-style="expressive"` a la raíz de la página o del contenedor, el marco se convierte en una cubierta con un degradado diagonal entre dos niveles consecutivos del tono local. Se usa el tono `sf-hue-<nombre>` de la figura o de un antecesor y, en su ausencia, el color principal. El nivel predeterminado `data-sf-style="strict"` conserva el fondo uniforme.

:::example {id="components/figure/placeholder" label="Tapa y envoltura sin imagen"}
:::

### Mosaico

`sf-figure--tile`, `sf-figure--ratio-auto` · [Referencia](#clases)

`sf-figure--tile` representa una imagen en un conjunto, como una galería, una carga de archivos o la vista previa de un chat. Todas las imágenes comparten una relación de aspecto, 1:1 salvo que una clase indique otra. Usa `sf-figure--ratio-auto` para conservar las proporciones originales de cada imagen. Cada ficha reserva su forma, fondo y esquinas redondeadas desde el primer fotograma, por lo que el contenido no se desplaza al cargar la imagen. `sf-figure-grid` crea tantas columnas como permitan el espacio y el ancho mínimo de la ficha: 160 px y al menos dos columnas de forma predeterminada, 96 px y tres columnas con `sf-figure-grid--s`, o 240 px y una con `sf-figure-grid--l`. El espacio entre fichas es de 8 px.

:::example {id="components/figure/tiles" label="Tiles en red"}
:::

## Accesibilidad

La etiqueta está relacionada con la imagen de marcado nativo `figure` y `figcaption`. En modo de colores forzados, el borde del marco se dibuja con el color `CanvasText`.
## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-figure` |
| Partes | `sf-figure-caption`, `sf-figure-grid`, `sf-figure-grid--l`, `sf-figure-grid--masonry`, `sf-figure-grid--s`, `sf-figure-grid--selecting`, `sf-figure-media`, `sf-figure-pick` |
| Modificadores | `sf-figure--caption-over`, `sf-figure--caption-plate`, `sf-figure--contain`, `sf-figure--expressive`, `sf-figure--ratio-16x9`, `sf-figure--ratio-1x1`, `sf-figure--ratio-21x9`, `sf-figure--ratio-3x2`, `sf-figure--ratio-3x4`, `sf-figure--ratio-4x3`, `sf-figure--ratio-auto`, `sf-figure--selected`, `sf-figure--tile` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-figure`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-figure-background-color` | Fondo del bloque multimedia, visible alrededor de la imagen o del vídeo cuando estos se ajustan sin recorte. | `var(--sf-surface-container)` |
| `--sf-figure-border-color` | Color de la línea del borde del marco de medias. | `var(--sf-outline-variant)` |
| `--sf-figure-border-width` | Grosor del borde del marco multimedia. Si no se define, no se dibuja el borde. | `var(--sf-0)` |
| `--sf-figure-radius` | Redondeo de los ángulos del marco de medios. | `var(--sf-radius--surface)` |
| `--sf-figure-caption-color` | Color de la etiqueta. | `var(--sf-on-surface-variant)` |
| `--sf-figure-gap` | Gap entre medio y etiqueta: 8 en cualquier anchura, 4 en densidad compacta. | `var(--sf-space-1\/3)` |

```css
.sf-figure {
  --sf-figure-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-figure`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-figure--on` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-figure-media:not(:has(> :is(img, video, svg, canvas, iframe, picture)))`: `var(--sf-style--expressive, 0)` | `background-size` |
| `--sf-figure--ramp` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-figure.sf-figure--caption-over > .sf-figure-caption`: `calc(var(--sf-space-4) * 4)` | `padding-top`, `padding-block-start`, `background-image` |
| `--sf-figure--ratio` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-figure--ratio-1x1`: `1 / 1` | `aspect-ratio` |
| `--sf-figure-grid--columns` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-figure-grid`: `2` | `grid-template-columns` |
| `--sf-figure-grid--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-figure-grid`: `var(--sf-space-1/3)` | `grid-template-columns`, `grid-gap`, `gap` |
| `--sf-figure-grid--tile` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-figure-grid`: `var(--sf-f0)` | `grid-template-columns` |
