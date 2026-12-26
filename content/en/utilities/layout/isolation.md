---
title: "Stacking context"
description: "Creates a stacking context so colors inside the element blend independently of the background outside it."
---

# Stacking context

`isolate` sets `isolation: isolate`, creating a stacking context. Descendants blend and are ordered along the `z` axis within this context. Use it with [`mix-blend-*`](/en/utilities/filters/mix-blend-mode/) to restrict blending to a group or keep descendant `z-index` values independent of other layers on the page.

## Example

Both examples place a `mix-blend-multiply` block inside a group on a colored background. The labels show the class applied to each group. Without a separate stacking context, the block blends with the outside background. With `isolate`, blending stays within the group.

:::example {id="utilities/layout/isolation" label="isolation-auto and isolate"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `isolate` | `isolation: isolate` | — |
| `isolation-auto` | `isolation: auto` | — |
| `auto` | `isolation: auto` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:isolate`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Limit blending

Apply `isolate` to the blending layers’ nearest common parent. The layers blend with each other while the background behind the group keeps its original color.

```html
<div class="bg-primary color-on-primary p-3">
  <div class="isolate">
    <div class="mix-blend-multiply bg-tertiary p-2">Blends only within the group</div>
  </div>
</div>
```

### Scope z-index

Inside an element with `isolate`, descendant [`z-index`](/en/utilities/layout/z-index/) values are compared only with each other. A layer inside an isolated card stays below a positioned page header above the card, even if the layer has a higher `z-index`.

### Restore default behavior

`isolation-auto` restores the default value. For example, use it at selected breakpoints:

```html
<div class="isolate md:isolation-auto"></div>
```

## Limitations

- Other properties also create stacking contexts, including `opacity` below 1, `transform`, `filter`, and `position` combined with `z-index`. On these elements, `isolation-auto` leaves the stacking context in place.
- `auto` is an alias for `isolation-auto`. Prefer `isolation-auto` to make the affected property clear.
- This family has no state prefixes.

## See also

- [Blend mode](/en/utilities/filters/mix-blend-mode/)
- [Z-axis position](/en/utilities/layout/z-index/)
