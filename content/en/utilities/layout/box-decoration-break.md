---
title: "Box decoration across line breaks"
description: "Choose whether an inline element’s background, border, padding, and corner radius apply once across wrapped lines or repeat on every line."
---

# Box decoration across line breaks

`box-slice` and `box-clone` set `box-decoration-break`. When an inline element wraps onto several lines, the browser splits it into fragments. The class determines whether to slice the decoration at each line break or repeat it on each fragment. Use it for highlighted text, labels, or links with a background and border that may wrap.

## Example

The same inline element wraps across three lines with a background, border, padding, and rounded corners. The label above each sample identifies its class.

:::example {id="utilities/layout/box-decoration-break" label="box-slice and box-clone"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `box-slice` | `box-decoration-break: slice` | — |
| `box-clone` | `box-decoration-break: clone` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — none.

The classes and variables come from the release CSS and are updated with each release.

## Usage

`box-slice` is the browser default. The browser draws the decoration as if the element were unbroken, then slices it at line breaks. Only the beginning of the first line and the end of the last have a border and rounded corners. Line breaks do not add horizontal padding.

`box-clone` decorates each fragment separately. Every line has its own complete border, corner radius, padding, shadow, and newly painted background.

```html
<p class="line-loose">
  <span class="box-clone p-x-2 bg-primary-container color-on-primary-container radius-ui">
    Highlighted text that wraps across multiple lines
  </span>
</p>
```

Vertical padding on an inline element does not push lines apart. When using a background and border, increase the line height, for example with [`line-loose`](/en/utilities/typography/line-height/), to keep fragments from overlapping.

## Limitations

- The difference appears only when an element breaks into fragments, such as inline text that wraps. Both classes look the same on one line.
- This family has no viewport or state prefixes.

## See also

- [Line height](/en/utilities/typography/line-height/)
- [Padding](/en/utilities/indents/padding/)
