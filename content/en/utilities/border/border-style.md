---
title: "Border style"
description: "Set a solid, dashed, dotted, or double border on the entire element, an axis, or one side."
---

# Border style

The `border-{style}` classes set `border-style` for every side, an axis, or a single side. Choose solid, dashed, dotted, double, or inset lines. Use a distinctive border for a drop zone, a draft, or an insertion point.

## Example

### Styles

Each sample lists its style class underneath. The `border-4` and `border-outline` classes set the width and color.

:::example {id="utilities/border/border-style" label="Line styles"}
:::

### Sides and axes

A side class changes the style of one side. The other sides stay solid.

:::example {id="utilities/border/border-style-sides" label="Side and axis styles"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `border-{value}` | `border-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-start-{value}` | `border-inline-start-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-end-{value}` | `border-inline-end-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-top-{value}` | `border-top-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-bottom-{value}` | `border-bottom-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-x-{value}` | `border-inline-start-style: {value}; border-inline-end-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-y-{value}` | `border-top-style: {value}; border-bottom-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: none.

The class and variable lists come from the release CSS and are updated with each release.

## Usage

### Choosing a utility

| Class | Line |
| :--- | :--- |
| `border-solid` | Solid, the default for all elements |
| `border-dashed` | Dashed |
| `border-dotted` | Dotted |
| `border-double` | Double line, visible from `border-3` |
| `border-inset` | Inset border with darker top and left sides |
| `border-hidden`, `border-none` | No border |

The core sets `border-style: solid` on all elements, so a width class alone draws a solid border. Use a style class for a different line or to restore a solid line after applying another style.

```html
<div class="border-2 border-dashed border-outline radius-surface p-4">
  Drop files here
</div>
```

### Sides

| Pattern | Affected sides |
| :--- | :--- |
| `border-top-{style}`, `border-bottom-{style}` | Top or bottom side |
| `border-inline-start-{style}`, `border-inline-end-{style}` | Side at the start or end of the line |
| `border-x-{style}` | Both horizontal-axis sides |
| `border-y-{style}` | Top and bottom sides |

## Limitations

- The horizontal sides use logical names. In right-to-left writing, `inline-start` and `inline-end` switch sides.
- The difference between `border-hidden` and `border-none` appears in tables with collapsed borders: `hidden` also suppresses the adjacent cell’s border.
- This family has no breakpoint or state prefixes.

## See also

- [Border width](/en/utilities/border/border-width/)
- [Border color](/en/utilities/border/border-color/)
- [Divider style](/en/utilities/divider/divider-style/)
