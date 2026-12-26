---
title: "Stroke caps"
description: "Set the ends of open SVG lines to butt, round, or square caps."
---

# Stroke caps

`linecap-*` classes set `stroke-linecap`, the shape at each end of an open SVG line. Use `linecap-round` to soften line icons.

## Example

### Shapes

Red lines mark the path endpoints.

:::example {id="utilities/svg/svg-stroke-line-cap" label="Stroke cap shapes"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `linecap-butt` | `stroke-linecap: butt` | — |
| `linecap-round` | `stroke-linecap: round` | — |
| `linecap-square` | `stroke-linecap: square` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — none.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Choose a shape

| Class | Line end |
| :--- | :--- |
| `linecap-butt` | Cut flush with the path endpoint (default) |
| `linecap-round` | Rounded and extends half the stroke width beyond the endpoint |
| `linecap-square` | Square and extends half the stroke width beyond the endpoint |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

The property is inherited. Apply the class to `<svg>` to affect every line inside it.

## Limitations

- Caps are visible only on open lines. Closed paths have no endpoints.
- This family has no viewport or state prefixes.

## See also

- [Stroke joins](/en/utilities/svg/svg-stroke-line-join/)
- [Stroke width](/en/utilities/svg/svg-stroke-width/)
