---
title: "Carrusel"
description: "Muestra los elementos de uno en uno, con botones para avanzar y retroceder, paginación y avance automático."
profile: reference
---

# Carrusel

:badge[sf-carousel]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

`sf-carousel` es el nombre anterior del [deslizador de contenido](/es/components/overlays-media/slider/). El framework utiliza ahora un único deslizador, `sf-slider`. El carrusel funciona hasta el 2027-01-01 y registra su primer uso en `SF.deprecations` una sola vez. Para el marcado nuevo, usa el deslizador.

## Ejemplo

:::example {id="components/carousel/overview" label="Carrusel"}
:::

## Marcado

Para migrar el marcado del carrusel al deslizador, aplica estas equivalencias:

| Antes | Ahora |
| :--- | :--- |
| `sf-carousel` | `sf-slider` |
| botones `sf-carousel-switch` | flechas del deslizador |
| paginación `sf-carousel-pagination` | puntos y contador del deslizador |
| botón `sf-carousel-rotation` | avance automático del deslizador con pausa |
| `data-delay` | `data-autoplay-delay` (el deslizador también reconoce el nombre anterior) |
| altura `--sf-carousel--block-size` | relación de aspecto `data-ratio` (`16/9`, `4/3`, `3/2`, `1/1`, `21/9`): la diapositiva llena un marco con esa proporción |
| aspecto de los botones `sf-carousel-switch--media` | flechas con fondo `sf-slider-arrows--plate` |
| aspecto de la paginación `sf-carousel-pagination--*` | puntos con fondo `sf-slider-dots--plate` |

Hasta completar la migración de la página, el carrusel usa el mismo motor que el deslizador y comparte con él los textos, los controles de teclado y el aspecto de las flechas y los puntos.

## Accesibilidad

El carrusel ofrece las mismas funciones de accesibilidad que el deslizador: una región con nombre, diapositivas numeradas («2 de 5»), una única parada de tabulación para los puntos y un botón de pausa para el avance automático. Consulta la página del [deslizador](/es/components/overlays-media/slider/#accesibilidad).

## Clases

| Tipo | Clases |
| :--- | :--- |
| Partes | `sf-carousel-pagination`, `sf-carousel-pagination--big`, `sf-carousel-pagination--no-background`, `sf-carousel-pagination--primary`, `sf-carousel-pagination-item`, `sf-carousel-pagination-item--active`, `sf-carousel-rotation`, `sf-carousel-switch`, `sf-carousel-switch--big`, `sf-carousel-switch--media`, `sf-carousel-switch--primary` |

Las clases y las variables proceden del CSS de esta versión y se actualizan con él.

## Variables

La tabla muestra cómo se define el aspecto del componente. Los modificadores asignan valores a las variables y el componente los lee. Estas variables son internas y tanto sus nombres como su funcionamiento pueden cambiar. Para personalizar el aspecto del proyecto, usa los tokens compartidos. Para modificar en profundidad el aspecto de un componente Smart, usa su plantilla (consulta [Variables del componente](/es/guide/components/what-is/#variables-del-componente)). El valor predeterminado procede de la regla base del bloque (`.sf-carousel`). Si no lo hay, solo los modificadores asignan un valor.

| Variable | Valor predeterminado | Controla |
| :--- | :--- | :--- |
| `--sf-carousel--block-size` | `var(--sf-g3)` | `height`, `block-size` |
| `--sf-carousel-control--backdrop` | `blur(var(--sf-blur-large))` | `backdrop-filter` |
| `--sf-carousel-control--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-control--color` | `var(--sf-on-surface-media)` | `color` |
| `--sf-carousel-control--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-control--state` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `:root:not([data-sf-scheme]) :is(.sf-carousel-switch:not(.sf-carousel-switch--primary), .sf-carousel-rotation):hover`: `var(--sf-scrim-control-state-hover)` | `background-image` |
| `--sf-carousel-pagination--backdrop` | Sin valor predeterminado. Lo asignan los modificadores, por ejemplo `.sf-carousel-pagination--primary`: `none` | `backdrop-filter` |
| `--sf-carousel-pagination--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-pagination--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-pagination-item--color` | `var(--sf-on-surface-media)` | `color` |

## Véase también

- [Motor de diapositivas](/es/components/tools/swiper/)
- [Deslizador de contenido](/es/components/overlays-media/slider/)
