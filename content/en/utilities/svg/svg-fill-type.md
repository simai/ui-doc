---
title: "Fill rule"
description: "Set the SVG fill rule for nested or intersecting paths."
---

# Fill rule

`fill-nonzero` and `fill-evenodd` set `fill-rule`, which tells the browser how to determine the inside of a shape. Use `fill-evenodd` to make a nested path a hole.

## Example

### Rules

A square inside another square and a five-pointed star drawn as one path.

:::example {id="utilities/svg/svg-fill-rule" label="fill-nonzero and fill-evenodd"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `fill-nonzero` | `fill-rule: nonzero` | — |
| `fill-evenodd` | `fill-rule: evenodd` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — none.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Choose a rule

| Class | What gets filled |
| :--- | :--- |
| `fill-nonzero` | Areas enclosed by the path, taking path direction into account (default) |
| `fill-evenodd` | Areas enclosed by an odd number of paths. A nested path becomes a hole. |

```html
<svg class="svg-4 fill-primary fill-evenodd" viewBox="0 0 120 120" aria-hidden="true">
  <path d="M10 10h100v100h-100z M40 40h40v40h-40z"/>
</svg>
```

The property is inherited. Apply the class to `<svg>` to affect every shape inside it.

## Limitations

- This family has no viewport or state prefixes.

## See also

- [Fill color](/en/utilities/svg/svg-fill-color/)
