---
title: "Float"
description: "Floats an element at the start or end of a line so text wraps around its other side."
---

# Float

The `float-*` classes set `float`. The element leaves normal flow and moves to the start or end of the line. Text and inline elements wrap around it. Use floats for images and callouts embedded in text.

## Example

### Float direction

The label above each example shows the class applied to the image.

:::example {id="utilities/layout/float" label="float-inline-start, float-inline-end, and float-none"}
:::

### Floats at different viewport widths

A breakpoint prefix applies the class from that viewport width upward. Resize the viewport. Below `md`, the image sits above the text. At `md` and wider, the text wraps around it.

:::example {id="utilities/layout/float-responsive" label="float-none and md:float-inline-start"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `float-inline-end` | `float: inline-end` | — |
| `float-inline-start` | `float: inline-start` | — |
| `float-none` | `float: none` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:float-inline-end`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Logical sides

`float-inline-start` floats the element at the start of the line, and `float-inline-end` floats it at the end. These are the left and right edges in a left-to-right document, and the right and left edges in a right-to-left document (`dir="rtl"`). Add margin on the side facing the text: `m-inline-end-*` for `float-inline-start` and `m-inline-start-*` for `float-inline-end`.

```html
<img class="float-inline-start w-e5 m-inline-end-2 m-bottom-1" src="photo.jpg" alt="Photo">
<p>Text wraps around the opposite side of the image and continues below it.</p>
```

### Float only on wider screens

On narrow screens, a float leaves too little space for text. Keep `float-none` as the base value and enable the float at the desired breakpoint:

```html
<img class="float-none md:float-inline-start w-e8" src="photo.jpg" alt="Photo">
```

### The container and the next block

A floating element does not contribute to its parent’s height. Apply [`flow-root`](/en/utilities/layout/display/) to the container to enclose the float. Apply a [`clear-*`](/en/utilities/layout/clear/) class to the next block to make it start below the float.

## Limitations

- `float` has no effect on direct children of flex and grid containers. Use [flex](/en/utilities/layout/display/) or grid for columns and floats for wrapping text.
- This family has no state prefixes.

## See also

- [Clear floats](/en/utilities/layout/clear/)
- [Display](/en/utilities/layout/display/)
- [Margin](/en/utilities/indents/margin/)
