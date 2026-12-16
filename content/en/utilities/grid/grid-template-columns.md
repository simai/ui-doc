---
title: "Grid column template"
description: "Divide a grid container into a specified number of equal-width columns."
---

# Grid column template

The `grid-col-*` classes set `grid-template-columns`, defining the number of columns in a grid container. Columns have equal widths, and items fill them from left to right. Use these classes with [`grid`](/en/utilities/layout/display/) for card grids, forms, and page layouts.

## Example

### Number of columns

The label above each example shows the container class.

:::example {id="utilities/grid/grid-template-columns" label="grid-col-2, grid-col-3, grid-col-4, grid-col-6"}
:::

### Viewport width

A width prefix applies the class at that viewport width and above. Resize the viewport. The grid has one column on narrow screens, two from `sm` up, and four from `lg` up.

:::example {id="utilities/grid/grid-template-columns-responsive" label="grid-col-1 sm:grid-col-2 lg:grid-col-4"}
:::

### Nested grid

`grid-col-subgrid` inherits the parent grid’s columns so items in the nested block align with the parent’s columns.

:::example {id="utilities/grid/grid-template-columns-subgrid" label="grid-col-subgrid"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `grid-col-1` | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `grid-col-{value}` | `grid-template-columns: repeat({value}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `grid-col-none` | `grid-template-columns: none` | — |
| `grid-col-subgrid` | `grid-template-columns: subgrid` | — |
| `grid-col-fit` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-f2)), 1fr))` | — |
| `grid-col-fit-{value}` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-{value})), 1fr))` | `f0`, `f2`, `f6`, `g0`, `g2`, `g6` |

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:grid-col-1`.

Classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use the following theme tokens. Changing a token affects every class, component, and theme setting that uses it. Set the token in your project theme. See [All tokens](/en/guide/colour/all-tokens/) for the full list.

| Variable | Default value |
| :--- | :--- |
| `--sf-f2` | `12rem` |
| `--sf-f0` | `10rem` |
| `--sf-f6` | `16rem` |
| `--sf-g0` | `20rem` |
| `--sf-g2` | `24rem` |
| `--sf-g6` | `32rem` |

## Usage

### Choosing a class

- `grid-col-1` through `grid-col-12` create equal-width columns. Use the [`col-span-*`](/en/utilities/grid/grid-column/) classes on an item to span multiple columns.
- `grid-col-none` removes the template. The grid creates columns automatically, and the [`auto-cols-*`](/en/utilities/grid/grid-auto-columns/) classes set their width.
- Use `grid-col-subgrid` on a block that spans several columns in its parent grid.

### Card grid

```html
<div class="grid grid-col-1 sm:grid-col-2 lg:grid-col-3 gap-2">
  <article>Card</article>
  <article>Card</article>
  <article>Card</article>
</div>
```

### Twelve columns

```html
<div class="grid grid-col-12 gap-2">
  <aside class="col-span-12 md:col-span-3">Panel</aside>
  <main class="col-span-12 md:col-span-9">Content</main>
</div>
```

## Limitations

- Columns use `minmax(0, 1fr)`. A long word or wide image can overflow a column without widening it.
- All template columns have the same width. These classes do not set individual column widths.
- Column order follows the writing direction. With `dir="rtl"`, the first column is on the right.

## See also

- [Grid column span](/en/utilities/grid/grid-column/)
- [Grid row template](/en/utilities/grid/grid-template-rows/)
- [Gaps between items](/en/utilities/grid-and-flexbox-utilities/gap/)
- [Display](/en/utilities/layout/display/)
