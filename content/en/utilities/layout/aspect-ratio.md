---
title: "Aspect ratio"
description: "Maintain a fixed width-to-height ratio, such as a square or 16:9."
---

# Aspect ratio

`aspect-{width}x{height}` classes set `aspect-ratio` so the browser calculates one dimension from the other. Use them for images, videos, cards, and placeholders that should retain their shape at any available width.

## Example

### Square and landscape ratios

All samples have the same width. Only the class determines the height. The label above each sample identifies its class.

:::example {id="utilities/layout/aspect-ratio" label="Ratios"}
:::

### Aspect ratio by viewport width

A viewport prefix applies at the specified width and above. Resize the viewport: the region is square below `sm` and 16:9 from `sm` upward.

:::example {id="utilities/layout/aspect-ratio-responsive" label="aspect-1x1 and sm:aspect-16x9"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `aspect-1x1` | `aspect-ratio: 1 / 1` | — |
| `aspect-4x3` | `aspect-ratio: 4 / 3` | — |
| `aspect-3x2` | `aspect-ratio: 3 / 2` | — |
| `aspect-16x9` | `aspect-ratio: 16 / 9` | — |
| `aspect-21x9` | `aspect-ratio: 21 / 9` | — |
| `aspect-3x4` | `aspect-ratio: 3 / 4` | — |
| `aspect-auto` | `aspect-ratio: auto` | — |

For legacy class names and their replacements, see [Previous class names](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:aspect-1x1`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Set one dimension and calculate the other

Set the width, for example with `w-full`, and leave the height automatic so the browser can calculate it. For images and videos, add [`object-cover`](/en/utilities/objects/object-fit/) to fill the area without distortion.

```html
<img class="w-full aspect-1x1 object-cover" src="avatar.jpg" alt="Avatar">
<video class="w-full aspect-16x9" controls></video>
```

### Choose an aspect ratio

- `aspect-1x1` for avatars, icons, and catalog tiles.
- `aspect-4x3` and `aspect-3x2` for landscape photos.
- `aspect-16x9` for videos and covers.
- `aspect-21x9` for wide banners and strips.
- `aspect-3x4` for portraits and book covers.
- `aspect-auto` to clear a ratio, for example on a narrow screen.

The ratios match those for images. Legacy `aspect-1x2`, `aspect-2x1`, `aspect-2x3`, `aspect-3x1`, `aspect-4x1`, and `aspect-9x16` work until 2027-01-01.

### Different ratios at different viewport widths

```html
<div class="w-full aspect-1x1 sm:aspect-16x9"></div>
```

## Limitations

- If both width and height are set, the ratio has no effect. `aspect-ratio` calculates only an automatic dimension.
- Content taller than the calculated height stretches the element. To preserve the ratio, add [`overflow-hidden`](/en/utilities/layout/overflow/) or [`min-h-0`](/en/utilities/sizes/min-height/).
- The utilities offer a fixed set of ratios. Set `aspect-ratio` in project CSS for another ratio.

## See also

- [Object fit](/en/utilities/objects/object-fit/)
- [Width](/en/utilities/sizes/width/)
- [Height](/en/utilities/sizes/height/)
