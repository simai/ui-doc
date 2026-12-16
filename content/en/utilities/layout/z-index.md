---
title: "Z-axis position"
description: "Sets which overlapping positioned element appears on top."
---

# Z-axis position

The `z-*` classes set stacking order. Among overlapping positioned elements, the one with the higher level appears on top. Use them for local overlays, such as an icon on a card or a fixed bar above content.

## Example

The three layers share one positioned block. `z-2` is on top, `z-1` is below it, and `z-0` is at the bottom even though it comes last in the markup.

:::example {id="utilities/layout/z-index" label="Stacking order"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `z-auto` | `z-index: auto` | — |
| `z--1` | `z-index: var(--sf-z-index--1)` | — |
| `z-1` | `z-index: var(--sf-z-index-1)` | — |
| `z-2` | `z-index: var(--sf-z-index-2)` | — |
| `z-3` | `z-index: var(--sf-z-index-3)` | — |
| `z-4` | `z-index: var(--sf-z-index-4)` | — |
| `z-5` | `z-index: var(--sf-z-index-5)` | — |
| `z-6` | `z-index: var(--sf-z-index-6)` | — |
| `z-7` | `z-index: var(--sf-z-index-7)` | — |
| `z-8` | `z-index: var(--sf-z-index-8)` | — |
| `z-9` | `z-index: var(--sf-z-index-9)` | — |
| `z-0` | `z-index: var(--sf-z-index-0)` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:z-auto`.

The classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-z-index--1` | `-1` |
| `--sf-z-index-1` | `10` |
| `--sf-z-index-2` | `20` |
| `--sf-z-index-3` | `30` |
| `--sf-z-index-4` | `40` |
| `--sf-z-index-5` | `50` |
| `--sf-z-index-6` | `60` |
| `--sf-z-index-7` | `70` |
| `--sf-z-index-8` | `80` |
| `--sf-z-index-9` | `90` |
| `--sf-z-index-0` | `0` |

## Usage

### Raise an element above its neighbors

Apply the class to a positioned element (`relative`, `absolute`, `fixed`, or `sticky`) or to a flex or grid item.

```html
<div class="relative">
  <img src="product.jpg" alt="Comfort armchair">
  <span class="absolute top-0 inline-end-0 z-1">Discount 20 %</span>
</div>
```

### Place a layer behind content

`z--1` places an element behind siblings in the same stacking context. Use it for a decorative layer behind text, for example.

### Keep layers within a block

Levels are compared only within a stacking context. Apply [`isolate`](/en/utilities/layout/isolation/) to a block to keep its layers independent of other page layers.

## Limitations

- `z-index` has no effect on a statically positioned element outside a flex or grid layout.
- A level cannot raise an element above its stacking context. A descendant of a `z-1` block stays below that block’s `z-2` sibling.
