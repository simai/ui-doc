---
title: "Box sizing"
description: "Choose whether the border and padding count toward an element’s width and height."
---

# Box sizing

`box-border` and `box-content` set `box-sizing`. Padding and borders either fit inside the specified dimensions or add to them. Use these classes to size the content area precisely or restore the Framework’s usual sizing.

## Example

Both samples have the same width, height, padding, and border. The dashed outline marks the specified size. The label above each sample identifies its class.

:::example {id="utilities/layout/box-sizing" label="box-border and box-content"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `box-border` | `box-sizing: border-box` | — |
| `box-content` | `box-sizing: content-box` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — none.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Default sizing

The Framework base styles set `box-sizing: border-box` on all elements and their `::before` and `::after` pseudo-elements. Specified width and height already include the padding and border. Use `box-border` to restore this behavior after a cascading override, for example inside a third-party widget.

### Content area size

With `box-content`, width and height apply only to the content. Padding and borders increase the outer dimensions beyond the specified size. Use it when the content itself, such as a canvas or framed image, needs exact dimensions.

```html
<div class="box-content w-f2 h-e6 p-3 border-8 border-primary">
  The content occupies exactly w-f2 × h-e6
</div>
```

## Limitations

- This family has no viewport or state prefixes. The class applies at every viewport width.
- Applying `box-content` and `w-full` to the same element makes it wider than its parent by the width of its border and padding.

## See also

- [Width](/en/utilities/sizes/width/)
- [Height](/en/utilities/sizes/height/)
- [Padding](/en/utilities/indents/padding/)
