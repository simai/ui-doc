---
title: "Carousel"
description: "Display one item at a time with navigation buttons, pagination, and autoplay."
profile: reference
---

# Carousel

:badge[sf-carousel]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

`sf-carousel` is the former name of the [content slider](/en/components/overlays-media/slider/). The Framework now has one slider, `sf-slider`. The carousel remains available until 2027-01-01. The first time it loads, it adds a single entry to `SF.deprecations`. Use the slider for new markup.

## Example

:::example {id="components/carousel/overview" label="Carousel"}
:::

## Markup

To migrate carousel markup to the slider, use these equivalents.

| Previous | Replacement |
|:---|:---|
| `sf-carousel` | `sf-slider` |
| `sf-carousel-switch` buttons | Slider arrows |
| `sf-carousel-pagination` pagination | Slider dots and counter |
| `sf-carousel-rotation` button | Slider autoplay with pause |
| `data-delay` | `data-autoplay-delay` (the slider also accepts the legacy name) |
| Height set by `--sf-carousel--block-size` | Aspect ratio set by `data-ratio` (`16/9`, `4/3`, `3/2`, `1/1`, or `21/9`). The slide fills a frame with that ratio. |
| `sf-carousel-switch--media` button appearance | Arrows on plates with `sf-slider-arrows--plate` |
| `sf-carousel-pagination--*` pagination appearance | Dots on a plate with `sf-slider-dots--plate` |

Existing carousels use the slider engine, including its labels, keyboard controls, and arrow and dot styles.

## Accessibility

The carousel shares the slider’s accessibility features. It has a named region, slide numbers such as “2 of 5,” a single Tab stop for the dots, and a pause button for autoplay. See [Slider accessibility](/en/components/overlays-media/slider/#accessibility).

## Classes

| Element | Classes |
|:---|:---|
| Parts | `sf-carousel-pagination`, `sf-carousel-pagination--big`, `sf-carousel-pagination--no-background`, `sf-carousel-pagination--primary`, `sf-carousel-pagination-item`, `sf-carousel-pagination-item--active`, `sf-carousel-rotation`, `sf-carousel-switch`, `sf-carousel-switch--big`, `sf-carousel-switch--media`, `sf-carousel-switch--primary` |

The class and variable lists come from the release CSS and are updated with each release.

## Variables

The component reads these internal variables, and its modifiers set them. The table shows how they determine its appearance. Their names and structure may change. Use shared tokens to style a project or edit a smart component’s template for deeper changes (see [Component variables](/en/guide/components/what-is/#component-variables)). Defaults come from the base block rule (`.sf-carousel`). Only modifiers set variables that have no default.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-carousel--block-size` | `var(--sf-g3)` | `height`, `block-size` |
| `--sf-carousel-control--backdrop` | `blur(var(--sf-blur-large))` | `backdrop-filter` |
| `--sf-carousel-control--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-control--color` | `var(--sf-on-surface-media)` | `color` |
| `--sf-carousel-control--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-control--state` | Unset. Set by modifiers such as `:root:not([data-sf-scheme]) :is(.sf-carousel-switch:not(.sf-carousel-switch--primary), .sf-carousel-rotation):hover`: `var(--sf-scrim-control-state-hover)` | `background-image` |
| `--sf-carousel-pagination--backdrop` | Unset. Set by modifiers such as `.sf-carousel-pagination--primary`: `none` | `backdrop-filter` |
| `--sf-carousel-pagination--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-pagination--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-pagination-item--color` | `var(--sf-on-surface-media)` | `color` |

## See also

- [Swipe engine](/en/components/tools/swiper/)
- [Content slider](/en/components/overlays-media/slider/)
