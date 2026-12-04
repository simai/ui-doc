---
title: "Deslizador de contenido"
description: "Muestra diapositivas iguales uno a uno con flechas, puntos y miniaturas."
profile: reference
---

# Deslizador de contenido

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[2.2.0]{variant=outline scheme=on-surface size=1/2}

El deslizador muestra imágenes, tarjetas u otras diapositivas de una en una. Las flechas y los indicadores permiten pasar de una a otra. Úsalo cuando se pueda explorar el contenido en secuencia sin necesidad de ver todas las diapositivas a la vez.

¿Qué tomar: el desplazador en clases — para marcado estático y plantillas del servidor; [smart-slider](/es/smart/content/slider/) `<sf-slider>` dibuja la misma marcación por sí mismo y añade una galería con miniaturas; el carrusel `sf-carousel` — [nombre anterior](/es/components/overlays-media/carousel/) de este desplazador. [Motor de navegación](/es/components/tools/swiper/) toma directamente solo para su bandeja, a la que no le encajan las flechas ni los puntos del desplazador.

## Ejemplo

:::example {id="components/slider/overview" label="Deslizador con flechas"}
:::

## Marcado

El ejemplo anterior muestra el marcado mínimo: `sf-slider` → `sf-slider-main swiper` → `swiper-wrapper` → `swiper-slide` → `sf-slider-slide`. Al lado se encuentra `sf-slider-controls`, con las flechas `sf-slider-arrows` y los puntos `sf-slider-dots`.

- El script del componente busca los deslizadores según `.sf-slider` y los construye en el motor [motor de navegación](/es/components/tools/swiper/) del componente `swiper`. Las clases `swiper`, `swiper-wrapper` y `swiper-slide` son necesarios para el motor.
- Flechas — botones con icono (`sf-icon-button`) con clases `sf-slider-button-prev` y `sf-slider-button-next` y sus propias `aria-label`.
- Puntos — sección vacía `sf-slider-dots ... sf-slider-pagination`: los botones de puntos `sf-slider-dots-dot`, según la cantidad de diapositivas, agregan un script.
- El ratón, el dedo y el pincel desplazan las diapositivas por deslizamiento: si se suelta más allá del 15 % de la diapositiva o se toca rápidamente, se muestra la diapositiva adyacente; en caso contrario, la bandeja vuelve. El movimiento vertical desplaza la página; el deslizamiento no termina al hacer clic en el enlace ubicado debajo, y los campos dentro de la diapositiva conservan sus teclas. `data-swiper-allow-touch-move="false"` desactiva el deslizamiento, `data-swiper-simulate-touch="false"` — solo con el ratón.
- Las diapositivas que no se ven son inaccesibles (`inert`): los enlaces y botones dentro de ellas no reciben foco.
- Miniaturas `sf-slider-thumbnail` en la cinta `sf-slider-thumbnails` — botones: el nombre de cada una se toma de `alt` la imagen, marcada `aria-current`. La cinta — una detención al presionar la tecla Tab, las flechas, Home y End recorren los slides. La galería lista con miniaturas la dibuja el [smart-slider](/es/smart/content/slider/).
- `data-ratio` (`16/9`, `4/3`, `3/2`, `1/1`, `21/9`) mantiene la banda con desplazamientos de imágenes en esta proporción.
- `data-autoplay` Recorre las diapositivas por sí mismo, solo si junto a ella se muestra el botón de pausa `sf-slider-rotation`; sin él, el recorrido no se realiza. La autorecorrido se activa mientras el foco está dentro del recorrido y no se activa al configurar «reducir el movimiento». Las etiquetas del botón definen `data-pause-label` y `data-play-label`.

## Variantes

### Posición de los controles de navegación

`sf-slider--content` · [Referencia](#clases)

Sin modificador de flecha ni punto, se superponen sobre los slides — para imágenes y otros medios. `sf-slider--content` los traslada en una sola línea bajo los slides y mantiene a los slides su altura natural — para tarjetas con texto y acciones. La siguiente tarjeta aparece desplazada hacia el borde: se visualiza 1,15 de la tarjeta, desde la anchura `sm` — 2,2, si el número no está especificado a través de `data-slides-per-view`.

:::example {id="components/slider/content" label="Posición de los controles de navegación"}
:::

### Flechas

`sf-slider-arrows`, `sf-slider-arrows--plate`, `sf-slider-arrows--light`, `sf-slider-arrows--dark` · [Referencia](#clases)

`sf-slider-arrows` sin modificador — flechas silenciosas sin fondo, para tarjetas sobre el fondo de la página. `sf-slider-arrows--plate` coloca cada flecha sobre el contenedor del panel emergente con sombra, para que se lea sobre cualquier imagen. `sf-slider-arrows--light` — círculos claros con flechas oscuras en ambas temáticas: bajo la flecha se encuentra una superficie clara, el estado de pasada por encima y presionado se superponen sobre ella. `sf-slider-arrows--dark` — círculos oscuros.

:::example {id="components/slider/arrows" label="Flechas"}
:::

### Puntos y contador

`sf-slider-dots--plate`, `sf-slider-dots--bare` · [Referencia](#clases)

Los puntos — 8 px independientemente del tamaño, el actual se estira en una banda de 24 × 8 del color principal. `sf-slider-dots--plate` los coloca sobre el fondo encima de la imagen, `sf-slider-dots--bare` los coloca al principio de la línea bajo las tarjetas. Los puntos — una pausa al presionar la tecla Tab: más allá de los deslizamientos se muestran las flechas, Home y End. En lugar de los puntos, a partir de ocho deslizamientos aparece un contador «2 / 12» (`sf-slider-dots--count`).

:::example {id="components/slider/dots" label="Puntos sobre un fondo y debajo de las tarjetas"}
:::

### Posición dentro de la imagen

`data-indicator="inside"` • [Deslizador de contenido](/es/smart/content/slider/)

En el control deslizante de imágenes y en la primera pantalla, el atributo `data-indicator="inside"` coloca puntos (`sf-slider-dots--bare`) y el botón de pausa sobre la parte inferior de la imagen, a `--sf-slider-dots-offset-block` por encima de su borde inferior (por defecto `--sf-space-2`), sin fondo ni sombreado; los puntos y el botón están alineados en una misma línea, el contador «2 / 12» se coloca en un extremo final. Sin el atributo, la posición se coloca debajo de la imagen. El deslizador de tarjetas (`sf-slider--content`) y el deslizador con miniaturas lo mantienen siempre debajo de la imagen.

El color de los puntos del control deslizante se elige por sí mismo: cada vez que cambia el slide, se carga una imagen o se modifica el tamaño, mide la banda de la imagen bajo los puntos y selecciona un color claro `--sf-on-surface-media` o oscuro `--sf-surface-media-active` — el que sea más visible. En lugares donde no se pueda medir la imagen (de otro sitio sin CORS, vídeos, imagen de fondo) o la banda sea demasiado variada, los puntos serán claros con un anillo de 1 px de color oscuro. `data-indicator-ink="light"`, `"dark"` o `"outline"` definen el color sin medición, y la variable `--sf-slider-indicator-ink` es la más fuerte de todas.

En el [Controlador de contenido](/es/smart/content/slider/) se definen también los atributos `indicator="inside"` y `indicator-ink`; así es como se compila el ejemplo.

:::example {id="components/slider/inside" label="Puntos sobre la imagen"}
:::

### Repetición

Por defecto, el control deslizante se detiene en el primer y último slide. `data-loop="true"` cierra la banda — solo allí donde no son importantes un inicio y un final evidentes.

:::example {id="components/slider/loop" label="Deslizador con límites y con repetición"}
:::

### Avance automático, relación de aspecto y contador

El deslizador con `data-autoplay` recorre automáticamente solo con el botón de pausa `sf-slider-rotation` en `sf-slider-rotation-place`: sobre la imagen se sitúa en la esquina superior derecha, en la placa. `data-ratio="16/9"` mantiene la banda en esta proporción: el deslizamiento llena el marco. De ocho deslizamientos, en lugar de puntos, aparece el contador «2 / 12».

:::example {id="components/slider/autoplay" label="Ocho diapositivas con pausa y relación de aspecto 16/9"}
:::

## Estados

Los estados de las flechas y los puntos los establece el script según la posición de la cinta. El enfoque en el componente lo muestra.

### Al llegar al extremo

En la primera diapositiva, la flecha «atrás» y en la última la flecha «adelante» obtienen la clase `swiper-button-disabled` y se desactivan; no hay bordes al `data-loop="true"`. El punto del diapositiva actual obtiene la clase `active`.

:::example {id="components/slider/state-boundary" label="Primera diapositiva del deslizador"}
:::

### Foco

Al llegar con Tab, la flecha y el punto muestran un anillo de foco mediante `:focus-visible`. El ejemplo representa el foco con la clase `focus-visible`.

:::example {id="components/slider/state-focus" label="Flecha y punto con foco"}
:::

## Accesibilidad

- A las flechas les son necesarias etiquetas claras `aria-label`: «Slide anterior», «Slide siguiente». A los puntos se les asignan nombres como «Ir al slide 1» y así sucesivamente en el idioma de la página, la marca actual — `aria-current="true"`.
- Control desplazable — área (`role="region"`) con descripción «carrusel» y nombre: `aria-label` o `aria-labelledby` de la página, en caso contrario `data-label`, en caso contrario «Diapositivas».
- Cada slide es un grupo con descripción «slide» y nombre según posición: «2 de 5». Otros términos definen `data-slide-label` (`{n}`, `{count}`) y `data-slide-roledescription`.
- El orden de los slides en la estructura de marcado — es el orden de lectura. No oculte información importante solo dentro del slider.
- Los paneles visibles permanecen en orden Tab, los ocultos salen de él.
- Al `prefers-reduced-motion`, los slides se cambian sin animación y la autorecorrido se desactiva.
- Habiliten el desplazamiento automático (`data-autoplay="true"`) solo junto con el botón de pausa visible: el script lo detiene al obtener el foco dentro del deslizador y en la pestaña oculta. El botón cambia su icono y nombre: «Detener desplazamiento» y «Iniciar desplazamiento».

## JavaScript

Los ajustes se leen de los atributos `data-*` en `sf-slider` o en `sf-slider-main`:

| Atributo | Qué controla |
| :--- | :--- |
| `data-loop` | repetición en bucle |
| `data-slides-per-view` | número de diapositivas visibles a la vez (1 por defecto) |
| `data-speed` | duración de la transición en milisegundos. Valor predeterminado: `--sf-slider--duration` |
| `data-autoplay`, `data-autoplay-delay` | Recorrido automático y pausa entre slides (por defecto 3000) |
| `data-swiper-keyboard="true"` | Las flechas del teclado navegan entre los slides cuando el foco está dentro de la cinta. |
| `data-swiper-initial-slide` | índice inicial de la diapositiva, a partir de cero |
| `data-swiper-options` | ajustes del motor en un objeto JSON, por ejemplo `breakpoints` |

`SF.Slider` controla el deslizador desde el código. `root` es el elemento `sf-slider`:

| Método | Descripción |
| :--- | :--- |
| `SF.Slider.bind(root)` | inicializa el deslizador y devuelve la instancia de Swiper |
| `SF.Slider.refresh(root)` | vuelve a calcular el deslizador cuando cambian las diapositivas |
| `SF.Slider.unbind(root)` | desactiva el deslizador |

`bind` devuelve `null` mientras Swiper no esté cargado; el script conecta el controlador del carrusel por sí mismo en cuanto Swiper esté cargado. La instancia crea eventos `slideChange`, `transitionEnd`, `autoplayStart` y `autoplayStop` y proporciona los métodos `slideTo(index)`, `slideNext()` y `slidePrev()`. En el ejemplo, la página espera la instancia y asigna el slide actual mediante el evento `slideChange`.

:::example {id="components/slider/slide-change" label="Número de diapositiva" preview=sandbox}
:::

## Clases

| Tipo | Clases |
| :--- | :--- |
| Bloque | `sf-slider` |
| Partes | `sf-slider-arrows`, `sf-slider-arrows--dark`, `sf-slider-arrows--light`, `sf-slider-arrows--plate`, `sf-slider-button-next`, `sf-slider-button-prev`, `sf-slider-controls`, `sf-slider-dots`, `sf-slider-dots--bare`, `sf-slider-dots--clear`, `sf-slider-dots--count`, `sf-slider-dots--dark`, `sf-slider-dots--framed`, `sf-slider-dots--light`, `sf-slider-dots--plate`, `sf-slider-dots--primary`, `sf-slider-dots--size-1`, `sf-slider-dots--size-2`, `sf-slider-dots--timed`, `sf-slider-dots-current`, `sf-slider-dots-dot`, `sf-slider-dots-total`, `sf-slider-main`, `sf-slider-pagination`, `sf-slider-rotation-place`, `sf-slider-slide`, `sf-slider-thumbnail`, `sf-slider-thumbnails` |
| Modificadores | `sf-slider--content` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

### Configuración

Estas variables permiten personalizar el componente. Sus nombres son estables. Como ocurre con los atributos, cualquier cambio de nombre o eliminación requiere un aviso en el registro de cambios. El framework no les asigna valores, así que puedes definirlos en el propio componente (`.sf-slider`) o en cualquiera de sus antecesores. Las variables controlan el aspecto en reposo. Los estilos de foco, pulsación, estado deshabilitado, error y paso del puntero se aplican encima y siguen siendo visibles.

| Variable | Qué controla | Valor predeterminado |
| :--- | :--- | :--- |
| `--sf-slider-gap` | Distancia entre los slides, los botones de control y las miniaturas. | `var(--sf-space-1)` |
| `--sf-slider-arrow-offset-inline` | ¿Cuánto se alejan las flechas de los bordes de la imagen (--sf-space-2 a partir de component.slider 2.0.0)? | `var(--sf-space-2)` |
| `--sf-slider-dots-offset-block` | Hasta qué punto el indicador de posición y el botón de pausa se elevan sobre el borde inferior de la imagen cuando están dentro de ella (data-indicator="inside", componente.slider 2.2.0). Debajo de la imagen, esta distancia corresponde al espacio del bloque, --sf-slider-gap. | `var(--sf-space-2)` |
| `--sf-slider-thumbnail-size` | Longitud del lado de la miniatura. | `var(--sf-d2)` |
| `--sf-slider-thumbnail-radius` | Esquinas de la miniatura. | `var(--sf-radius--ui)` |
| `--sf-slider-indicator-ink` | Color del indicador dentro de la imagen (data-indicator="inside"), definido manualmente; si no está definido, el deslizador mide la imagen y toma --sf-on-surface-media o --sf-surface-media-active (component.slider 2.1.0). | `var(--sf-on-surface-media)`, depende de indicator-ink y de las medidas de la imagen |

```css
.sf-slider {
  --sf-slider-thumbnail-radius: 0;
}
```

### Estructura interna

Las demás variables son internas. Los modificadores les asignan valores y las partes del componente los leen. Sus nombres y su funcionamiento pueden cambiar en cualquier versión, así que evita definirlas en tu proyecto. El valor predeterminado procede de la regla base del bloque (`.sf-slider`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-slider--duration` | `var(--sf-duration-normal)` | — |
| `--sf-slider--ratio` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider[data-ratio="16/9"]`: `16 / 9` | `aspect-ratio` |
| `--sf-slider--space-between` | `var(--sf-space-1/2)` | — |
| `--sf-slider-arrows--backdrop-filter` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-arrows--light`: `var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-arrows--box-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-arrows--light`: `var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--backdrop-filter` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`: `var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-dots--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-primary)` | `background-color` |
| `--sf-slider-dots--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-end-end-radius` |
| `--sf-slider-dots--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-end-start-radius` |
| `--sf-slider-dots--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-start-end-radius` |
| `--sf-slider-dots--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-start-start-radius` |
| `--sf-slider-dots--box-shadow` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`: `var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--fill-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails)) .sf-slider-dots--timed.sf-slider-dots--bare`: `var(--sf-slider-indicator-ink, var(--sf-slider-indicator--ink))` | `background-color` |
| `--sf-slider-dots--gap` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots`: `var(--sf-space-1/3)` | `gap`, `width`, `outline` |
| `--sf-slider-dots--padding-bottom` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-bottom` |
| `--sf-slider-dots--padding-inline-end` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-inline-end` |
| `--sf-slider-dots--padding-inline-start` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-inline-start` |
| `--sf-slider-dots--padding-top` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-top` |
| `--sf-slider-dots-dot--active-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots:is(.sf-slider-dots--plate, .sf-slider-dots--bare)`: `var(--sf-primary)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `color` |
| `--sf-slider-dots-dot--active-width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots`: `var(--sf-c2)` | `width` |
| `--sf-slider-dots-dot--background-color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots .sf-slider-dots-dot`: `transparent` | `background-color` |
| `--sf-slider-dots-dot--border-end-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-slider-dots-dot--border-end-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-slider-dots-dot--border-start-end-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-slider-dots-dot--border-start-start-radius` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-slider-dots-dot--color` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots`: `var(--sf-on-surface)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `--sf-slider-dots-dot--active-color`, `color` |
| `--sf-slider-dots-dot--height` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots`: `var(--sf-a8)` | `padding-top`, `padding-bottom`, `height`, `inline-size` |
| `--sf-slider-dots-dot--target-size` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots`: `var(--sf-ui-1/3--control-height)` | `padding-inline-start`, `padding-top`, `padding-inline-end`, `padding-bottom`, `height`, `margin-bottom`, `margin-block-end`, `min-height`, `min-block-size` |
| `--sf-slider-dots-dot--width` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider-dots`: `var(--sf-a8)` | `padding-inline-start`, `padding-inline-end`, `width` |
| `--sf-slider-indicator--dot-opacity` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-opacity-80)` | `opacity` |
| `--sf-slider-indicator--ink` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-slider-indicator--ink-light)` | `--sf-slider-dots-dot--color`, `--sf-slider-dots-dot--active-color`, `--sf-slider-dots--fill-color`, `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-dark` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-surface-media-active)` | `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-light` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-on-surface-media)` | `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ring` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-slider-indicator--ink-dark)` | `box-shadow`, `text-shadow` |
| `--sf-slider-thumbnails--space-between` | `var(--sf-space-1/2)` | — |

## Véase también

- [Motor de diapositivas](/es/components/tools/swiper/)
- [Deslizador Smart](/es/smart/content/slider/)
