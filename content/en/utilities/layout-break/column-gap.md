---
title: "Column gap"
description: "Sets the distance between columns using the spacing scale."
---

# Column gap

The `col-gap-*` classes set `column-gap` to a value from the spacing scale (`--sf-space-*`). Use them to space columns in a multicolumn block ([`layout-col-*`](/en/utilities/layout-break/column/)) or a grid or flex container.

## Example

### Scale

Each example shows three columns with a different gap. The dashed line between columns is for illustration. The label above each example shows the gap class.

:::example {id="utilities/layout-break/column-gap" label="Column gap scale"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|

For legacy class names and their replacements, see [Previous class names](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:col-gap-0`.

The classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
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

In CSS, escape the slash in the name: `var(--sf-space-1\/4)`.

## Usage

### Multicolumn text

```html
<div class="layout-col-2 col-gap-4">
  <!-- paragraphs -->
</div>
```

### Grid and flex

`col-gap-*` changes only the gap between columns. Use `row-gap-*` or the shared `gap-*` to space rows. Under the same condition, `col-gap-*` overrides the column portion of `gap-*`. For example, `gap-8 col-gap-2` spaces rows by step `8` and columns by step `2`.

```html
<div class="grid grid-col-3 gap-8 col-gap-2">
  <!-- grid items -->
</div>
```

### Viewport width

A breakpoint prefix applies the class from that viewport width upward.

```html
<div class="layout-col-2 col-gap-2 md:col-gap-6">
  <!-- paragraphs -->
</div>
```

## Limitations

- These utilities do not draw a line between columns.
- This family has no state prefixes.

## See also

- [Columns](/en/utilities/layout-break/column/)
- [Grid template columns](/en/utilities/grid/grid-template-columns/)
