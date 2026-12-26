---
title: "Background position"
description: "Position a background image at a corner, side, or the center of its element."
---

# Background position

Position classes set `background-position`. Use them to align an image that does not repeat or is smaller than the element, or to choose the portion of an image that remains visible with `bg-cover`.

## Example

### Corners, sides, and center

The same nonrepeating image in nine positions. Each sample is labeled with its class.

:::example {id="utilities/background/background-position" label="Nine positions"}
:::

### Other names

`bg-top` and `bg-bottom` center the image on the top or bottom edge. Classes containing `inline-start` or `inline-end` produce the same positions as `left` and `right`.

:::example {id="utilities/background/background-position-names" label="bg-top, bg-bottom, and the inline-start and inline-end classes"}
:::

### Viewport width

A breakpoint prefix applies from that width upward. Resize the viewport: the image starts at the upper left, moves to the center at `md`, and to the lower right at `xl`.

:::example {id="utilities/background/background-position-responsive" label="Position by viewport width"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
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

For legacy class names and their replacements, see [How to update a project](/en/guide/connection/updating/#previous-class-names).

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states: none. Example: `sm:bg-bottom`.

The class and variable lists come from the release CSS and are updated with each release.

## Usage

### Choosing a utility

| Classes | Image position |
| :--- | :--- |
| `bg-left-top`, `bg-center-top`, `bg-right-top` | Top edge: left, center, right |
| `bg-left`, `bg-center`, `bg-right` | Vertically centered: left, center, right |
| `bg-left-bottom`, `bg-center-bottom`, `bg-right-bottom` | Bottom edge: left, center, right |
| `bg-top`, `bg-bottom` | Centered on the top or bottom edge |
| `bg-inline-start…`, `bg-inline-end…` | Equivalent to `bg-left…` and `bg-right…` |

### Keep the subject visible

With `bg-cover`, the edges of the image may be cropped. Position the image to keep its subject visible, for example the top of a portrait or the bottom of a landscape.

```html
<div class="bg-cover bg-center-top h-f0"
     style="background-image: url(/images/portrait.jpg)"></div>
```

### Icon in a field

To place a small nonrepeating image at the edge of an input:

```html
<input class="bg-repeat-none bg-right bg-size-b6 p-x-2"
       style="background-image: url(/icons/search.svg)">
```

## Limitations

- `bg-inline-start…` and `bg-inline-end…` use physical `left` and `right` and do not mirror in right-to-left layouts.
- This family has no state prefixes.

## See also

- [Background size](/en/utilities/background/background-size/)
- [Background repeat](/en/utilities/background/background-repeat/)
- [Background origin](/en/utilities/background/background-origin/)
