---
title: "Gaps between items"
description: "Set gaps between grid or flex items using the Framework spacing scale."
---

# Gaps between items

The `gap-*`, `col-gap-*`, and `row-gap-*` classes set gaps between flex or grid items on both axes or on one axis using the spacing scale. Use them in place of item margins to add space only between neighbors and keep the container edges clear.

## Example

### Scale

The grid has four columns and two rows. The label above each example shows the container class.

:::example {id="utilities/grid-and-flexbox-utilities/gap" label="gap-0 … gap-8"}
:::

### Axes

`col-gap-*` sets the gap between columns, and `row-gap-*` sets the gap between rows. Combine either with `gap-*` to override one axis. Gaps work the same way in a wrapping flex container.

:::example {id="utilities/grid-and-flexbox-utilities/gap-axes" label="col-gap-4, row-gap-4, gap-1 col-gap-6, and a flex container"}
:::

### Viewport width

A width prefix applies the class at that viewport width and above. Resize the viewport. Gaps increase from `md` and again from `lg`.

:::example {id="utilities/grid-and-flexbox-utilities/gap-responsive" label="gap-1/4 md:gap-2 lg:gap-6"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `gap-{value}` | `gap: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-x-{value}` | `column-gap: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-y-{value}` | `row-gap: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

For previous class names in this module and their replacements, see [Updating a project](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:gap-0`.

Classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use the following theme tokens. Changing a token affects every class, component, and theme setting that uses it. Set the token in your project theme. See [All tokens](/en/guide/colour/all-tokens/) for the full list.

| Variable | Default value |
| :--- | :--- |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; from lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; from lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; from lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); from lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); from lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); from lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); from lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); from lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); from lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); from lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); from lg: var(--sf-e0)` |

Escape the slash in the CSS class selector as `var(--sf-space-1\/4)`.

## Usage

### Scale

The scale uses the `--sf-space-*` tokens. Most steps increase from `lg` up.

| Class | Below `lg` | From `lg` |
| :--- | ---: | ---: |
| `gap-0` | 0 | 0 |
| `gap-1/4` | 4px | 4px |
| `gap-1/3` | 8px | 8px |
| `gap-1/2` | 8px | 12px |
| `gap-1` | 12px | 16px |
| `gap-2` | 16px | 20px |
| `gap-3` | 16px | 24px |
| `gap-4` | 24px | 32px |
| `gap-5` | 32px | 40px |
| `gap-6` | 32px | 48px |
| `gap-7` | 40px | 64px |
| `gap-8` | 48px | 80px |

The values shown assume `1rem = 16px`. Below `lg`, adjacent steps have equal values in these pairs: `1/3` and `1/2`, `2` and `3`, `5` and `6`.

### Overall gap and axis overrides

Under the same condition, the axis-specific class takes precedence. With `gap-1 col-gap-6`, the row gap is step `1` and the column gap is step `6`, regardless of class order. Avoid setting different values for the same axis, as in `col-gap-2 col-gap-6`.

```html
<div class="grid grid-col-3 gap-2 row-gap-4">
  <!-- column gap at step 2, row gap at step 4 -->
</div>
```

### Aliases

- `g-*` is equivalent to `gap-*`.
- `gap-x-*` and `g-x-*` are equivalent to `col-gap-*`.
- `gap-y-*` and `g-y-*` are equivalent to `row-gap-*`.

Use `gap-*`, `col-gap-*`, and `row-gap-*` in markup.

## Limitations

- Gaps appear only between items. Use the `p-*` padding classes for space around the container edges.
- The scale has no negative values. Gaps stay the same regardless of writing direction, including with `dir="rtl"`.
- `col-gap-*` sets `column-gap`, which also controls the space between columns in multi-column text.

## See also

- [Grid column template](/en/utilities/grid/grid-template-columns/)
- [Flex wrap](/en/utilities/flex/flex-wrap/)
- [Spacing](/en/guide/size-and-type/spacing/)
