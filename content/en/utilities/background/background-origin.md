---
title: "Background origin"
description: "Choose the reference edge for a background image’s position and size: border, padding, or content."
---

# Background origin

`bg-origin-*` sets `background-origin`, the area used to position and size the background image. Use it to start an image beneath the border or align it with the padded content.

## Example

Each sample has a dashed border, padding, and one nonrepeating image in the upper left. Only the origin changes.

:::example {id="utilities/background/background-origin" label="bg-origin-border, bg-origin-padding, and bg-origin-content"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `bg-origin-border` | `background-origin: border-box` | — |
| `bg-origin-padding` | `background-origin: padding-box` | — |
| `bg-origin-content` | `background-origin: content-box` | — |

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states: none. Example: `sm:bg-origin-border`.

The class and variable lists come from the release CSS and are updated with each release.

## Usage

| Class | Background origin |
| :--- | :--- |
| `bg-origin-border` | Outer border edge |
| `bg-origin-padding` | Inner border edge (browser default) |
| `bg-origin-content` | Content edge |

The origin affects background images rather than fill colors. It is most visible with a nonrepeating image or a percentage size: `bg-size-100` with `bg-origin-content` fits the image width to the content area.

```html
<div class="p-4 border-2 bg-origin-content bg-repeat-none bg-size-100"
     style="background-image: url(/images/pattern.svg)">…</div>
```

A breakpoint prefix applies from that width upward, for example `md:bg-origin-border`.

## Limitations

- To see the image beneath the border, allow the background to paint there. With `bg-clip-padding` or `bg-clip-content`, `bg-origin-border` shifts the image but clips the part beneath the border.
- This family has no state prefixes.

## See also

- [Background clip](/en/utilities/background/background-clip/)
- [Background position](/en/utilities/background/background-position/)
- [Background size](/en/utilities/background/background-size/)
