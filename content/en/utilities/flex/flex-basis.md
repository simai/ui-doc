---
title: "Flex basis"
description: "Set the size of a flex item before the container distributes free space or shrinks its items."
---

# Flex basis

The `basis-*` classes set `flex-basis`, the initial size of a flex item along the main axis, as a fraction of the container, a percentage, or a keyword. Use them to give items proportional widths in a row.

## Example

### Fractions

Fractions are relative to the container width. The label above each example shows the classes on the items in the row.

:::example {id="utilities/flex/flex-basis" label="Fractions: halves, thirds, quarters, and twelfths"}
:::

### Percentages

`basis-1` through `basis-100` specify a percentage of the container width in one-percent increments.

:::example {id="utilities/flex/flex-basis-percent" label="basis-10, basis-25, basis-50, basis-75, basis-100"}
:::

### auto, 0, and px

With `grow`, both items take up free space. With `basis-auto`, each starts at the width of its text, so the longer item stays wider. With `basis-0`, both start at zero and get equal shares.

:::example {id="utilities/flex/flex-basis-auto" label="basis-auto, basis-0, and basis-px"}
:::

### Viewport width

A width prefix applies the class at that viewport width and above. Resize the viewport. Items appear one per row on narrow screens, two from `md` up, and four from `lg` up in the second example.

:::example {id="utilities/flex/flex-basis-responsive" label="Flex basis by viewport width"}
:::

## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |
| `basis-auto` | `flex-basis: auto` | — |
| `basis-1/2` | `flex-basis: 50%` | — |
| `basis-1/3` | `flex-basis: 33.333333%` | — |
| `basis-2/3` | `flex-basis: 66.666667%` | — |
| `basis-1/4` | `flex-basis: 25%` | — |
| `basis-3/4` | `flex-basis: 75%` | — |
| `basis-1/5` | `flex-basis: 20%` | — |
| `basis-2/5` | `flex-basis: 40%` | — |
| `basis-3/5` | `flex-basis: 60%` | — |
| `basis-4/5` | `flex-basis: 80%` | — |
| `basis-1/6` | `flex-basis: 16.666667%` | — |
| `basis-5/6` | `flex-basis: 83.333333%` | — |
| `basis-1/12` | `flex-basis: 8.333333%` | — |
| `basis-5/12` | `flex-basis: 41.666667%` | — |
| `basis-7/12` | `flex-basis: 58.333333%` | — |
| `basis-11/12` | `flex-basis: 91.666667%` | — |
| `basis-full` | `flex-basis: 100%` | — |
| `basis-px` | `flex-basis: 1px` | — |
| `basis-0` | `flex-basis: 0` | — |

For previous class names in this module and their replacements, see [Updating a project](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:basis-auto`.

Classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a class

- Use fractions from `basis-1/2` through `basis-11/12` for column layouts. Available fractions include halves, thirds, quarters, sixths, and twelfths.
- Use percentages from `basis-1` through `basis-100` when the fraction you need is outside the scale.
- `basis-auto` takes the size from `width` or from the content.
- `basis-0` with `grow` divides free space equally regardless of content. [`flex-1`](/en/utilities/flex/flexibility/) does the same.
- `basis-full` and `basis-1/1` both use the full container width. In a wrapping container, the item occupies its own row.

### Wrapping columns

Combine flex basis with `flex-wrap`. Items with `basis-full` occupy one row each. With a width prefix, several items can share a row.

```html
<div class="flex flex-wrap">
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Card</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Card</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Card</div>
</div>
```

## Limitations

- Flex basis sets the initial size. When space is tight, `flex-shrink` can allow an item to shrink. When space is available, `flex-grow` can allow it to grow. Fractions that total the container width leave no room for `gap`, so items with `basis-1/2` and a gap between them shrink.
- In a flex container with `flex-col`, flex basis sets the height.
- `basis-0` cannot reduce an item below its minimum content width. A long word or an image can keep the item wide.

## See also

- [Flex shorthand](/en/utilities/flex/flexibility/)
- [Flex grow](/en/utilities/flex/flex-grow/)
- [Flex shrink](/en/utilities/flex/flex-shrink/)
- [Flex wrap](/en/utilities/flex/flex-wrap/)
