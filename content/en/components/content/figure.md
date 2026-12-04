---
title: "Figure"
description: "Display an image, video, or illustration with a caption and control how it fits its frame."
profile: reference
---

# Figure

:badge[sf-figure]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

A figure displays an image, video, or illustration at a chosen aspect ratio with a caption below. Use it when an image needs a caption or when items in an article or gallery share a frame ratio. It uses native `figure` and `figcaption` elements and has no JavaScript of its own.

## Example

:::example {id="components/figure/overview" label="16:9 figure with caption"}
:::

## Markup

The example above shows the minimal markup: `<figure class="sf-figure">` containing a `<div class="sf-figure-media">` frame with the image and an optional `<figcaption class="sf-figure-caption">`.

- `.sf-figure` creates a column with a small gap between the media and the caption below.
- `.sf-figure-media` is the media frame. It clips its content to the rounded surface corners. A nested `img`, `video`, `svg`, `canvas`, `iframe`, or `picture` fills its width.
- `.sf-figure-caption` is an optional caption in small page text using the `--sf-on-surface-variant` role. Add a photo credit on the same line after “ · ”, for example “Warehouse after renovation · Photo by Alex Parker.”

Set `width` and `height` so the page reserves space for the image. Use an empty `alt` for decorative images.

The `content.figure` content block uses this component (`props.ratio`: `auto`, `1/1`, `4/3`, `3/2`, `16/9`, `21/9`; `props.fit`: `cover` or `contain`). `content.media` also uses it for images. See [Content blocks](/en/guide/layouts/content-and-data/content-types/).

## Variants

### Aspect ratio and fit

`sf-figure--ratio-1x1`, `sf-figure--contain` • [Reference](#classes)

With no ratio set, the frame follows the media’s aspect ratio. Use `sf-figure--ratio-1x1`, `-4x3`, `-3x2`, `-16x9`, or `-21x9` for a fixed ratio. The media fills the frame and crops at the edges. With `sf-figure--contain`, the whole image stays visible and the remaining area takes the frame fill (`--sf-surface-container`). Use it to keep a logo or diagram intact.

:::example {id="components/figure/ratios" label="One image at five aspect ratios"}
:::

:::example {id="components/figure/contain" label="Cover and contain"}
:::

### Caption overlay

`sf-figure--caption-over`, `sf-figure--caption-plate` • [Reference](#classes)

By default the caption sits below the image. For an overlay, `sf-figure--caption-over` places white text along the bottom edge on a dark gradient that fades upward. Use `sf-figure--caption-plate` for a solid dark strip behind a long caption or over a busy photo. Both variants maintain 4.5:1 contrast on light and dark photos in either theme. If the caption is taller than the image, the figure expands to contain it.

:::example {id="components/figure/caption-over" label="Caption overlay"}
:::

### Caption with credit

:::example {id="components/figure/author" label="Caption with photo credit"}
:::

### Without an image

`sf-figure--expressive` • [Reference](#classes)

An empty media frame uses a solid `--sf-surface-container` fill as a placeholder. At the decorative level (`sf-figure--expressive` on the figure or `data-sf-style="expressive"` on the page root or container), the placeholder becomes a cover with a diagonal gradient between adjacent tones. It uses the hue set by `sf-hue-<name>` on the figure or an ancestor, falling back to the primary color. The default level, `data-sf-style="strict"`, keeps the solid fill.

:::example {id="components/figure/placeholder" label="Placeholder and cover without an image"}
:::

### Tile

`sf-figure--tile`, `sf-figure--ratio-auto` • [Reference](#classes)

Use `sf-figure--tile` for an image tile in a gallery, upload list, or chat preview. Tiles share a 1:1 ratio unless a ratio class specifies another. Use `sf-figure--ratio-auto` to keep each image’s own ratio. The tile reserves its shape, fill, and radius from the first paint so images load without shifting the layout. `sf-figure-grid` fits as many columns as the minimum tile size allows. The default is 160 px with at least two columns; `sf-figure-grid--s` uses 96 px and three columns, and `sf-figure-grid--l` uses 240 px and one. The gap is 8 px.

:::example {id="components/figure/tiles" label="Tiles in a grid"}
:::

## Accessibility

Native `figure` and `figcaption` markup associates the caption with the image. In forced colors mode the frame border uses `CanvasText`.
## Classes

| Item | Classes |
|:---|:---|
| Block | `sf-figure` |
| Parts | `sf-figure-caption`, `sf-figure-grid`, `sf-figure-grid--l`, `sf-figure-grid--masonry`, `sf-figure-grid--s`, `sf-figure-grid--selecting`, `sf-figure-media`, `sf-figure-pick` |
| Modifiers | `sf-figure--caption-over`, `sf-figure--caption-plate`, `sf-figure--contain`, `sf-figure--expressive`, `sf-figure--ratio-16x9`, `sf-figure--ratio-1x1`, `sf-figure--ratio-21x9`, `sf-figure--ratio-3x2`, `sf-figure--ratio-3x4`, `sf-figure--ratio-4x3`, `sf-figure--ratio-auto`, `sf-figure--selected`, `sf-figure--tile` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These variables are the component’s public styling interface. Renames and removals require advance notice in the change log, just like attribute changes. The Framework leaves them unset, so you can define them on the component (`.sf-figure`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence to keep those states visible.

| Variable | Description | Default |
|:---|:---|:---|
| `--sf-figure-background-color` | Media block fill, visible around a contained image or video. | `var(--sf-surface-container)` |
| `--sf-figure-border-color` | Media frame border color. | `var(--sf-outline-variant)` |
| `--sf-figure-border-width` | Media frame border width. No border appears until a width is set. | `var(--sf-0)` |
| `--sf-figure-radius` | Media frame corner radius. | `var(--sf-radius--surface)` |
| `--sf-figure-caption-color` | Caption color. | `var(--sf-on-surface-variant)` |
| `--sf-figure-gap` | Gap between media and caption: 8 at all widths, or 4 in compact density. | `var(--sf-space-1\/3)` |

```css
.sf-figure {
  --sf-figure-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change with any release, so leave them unset in project code. Defaults come from the base block rule (`.sf-figure`). Only modifiers set variables that have no default.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-figure--on` | Unset. Set by modifiers, for example `.sf-figure-media:not(:has(> :is(img, video, svg, canvas, iframe, picture)))`: `var(--sf-style--expressive, 0)` | `background-size` |
| `--sf-figure--ramp` | Unset. Set by modifiers, for example `.sf-figure.sf-figure--caption-over > .sf-figure-caption`: `calc(var(--sf-space-4) * 4)` | `padding-top`, `padding-block-start`, `background-image` |
| `--sf-figure--ratio` | Unset. Set by modifiers, for example `.sf-figure--ratio-1x1`: `1 / 1` | `aspect-ratio` |
| `--sf-figure-grid--columns` | Unset. Set by modifiers, for example `.sf-figure-grid`: `2` | `grid-template-columns` |
| `--sf-figure-grid--gap` | Unset. Set by modifiers, for example `.sf-figure-grid`: `var(--sf-space-1/3)` | `grid-template-columns`, `grid-gap`, `gap` |
| `--sf-figure-grid--tile` | Unset. Set by modifiers, for example `.sf-figure-grid`: `var(--sf-f0)` | `grid-template-columns` |
