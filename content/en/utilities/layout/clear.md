---
title: "Clear floats"
description: "Move a block below preceding floats on a selected side so it no longer sits beside them."
---

# Clear floats

`clear-*` classes set `clear`. The block begins below preceding floats on the selected side. Use them to start a block on a new line after a [floated](/en/utilities/layout/float/) image or inset.

## Example

Each sample places two floats before the block: a short one at the start and a tall one at the end of the line. The label above the sample names the block’s class.

:::example {id="utilities/layout/clear" label="clear-none, clear-inline-start, clear-inline-end, and clear-both"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `clear-inline-start` | `clear: inline-start` | — |
| `clear-inline-end` | `clear: inline-end` | — |
| `clear-both` | `clear: both` | — |
| `clear-none` | `clear: none` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:clear-inline-start`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Choose a side

- `clear-inline-start` starts the block below elements with `float-inline-start`.
- `clear-inline-end` starts the block below elements with `float-inline-end`.
- `clear-both` starts the block below all floats.
- `clear-none` lets the block sit beside floats. Use it to override clearing set by another class or at a narrower viewport width.

```html
<img class="float-inline-start w-e5 m-inline-end-2" src="photo.jpg" alt="Photo">
<p>Text wraps around the image.</p>
<h2 class="clear-both">The next section starts below the image</h2>
```

### Clear at selected viewport widths

A viewport prefix applies at the specified width and above:

```html
<div class="clear-both md:clear-none"></div>
```

### Container with floats

To contain floated children, add [`flow-root`](/en/utilities/layout/display/) to their container instead of adding an empty `clear-both` block at the end.

## Limitations

- `clear-inline-start` sets `clear: left` and `clear-inline-end` sets `clear: right` regardless of text direction. In a right-to-left document (`dir="rtl"`), these sides do not match [`float-inline-start`](/en/utilities/layout/float/) and `float-inline-end`. Use `clear-both`.
- `clear` has no effect on direct flex or grid children because floats do not participate in those layouts.
- This family has no state prefixes.

## See also

- [Float](/en/utilities/layout/float/)
- [Display](/en/utilities/layout/display/)
