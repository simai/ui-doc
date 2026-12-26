---
title: "Scroll snap type"
description: "Enable scroll snapping on a container and choose its axis and how strictly scrolling stops on items."
---

# Scroll snap type

`snap-x`, `snap-y`, `snap-both`, `snap-mandatory`, `snap-proximity`, and `snap-none` set `scroll-snap-type`, which controls how a scroll container snaps to its items. Use them for carousels, galleries, and step-by-step strips that should stop with an entire item in view.

## Example

### Strictness

Scroll the strips sideways and release between cards. With `snap-mandatory`, the strip always settles on a card. With `snap-proximity`, it snaps only when a card is close. With `snap-none`, it can stop anywhere. The cards use `snap-start`.

:::example {id="utilities/overscroll/scroll-snap-type" label="Mandatory, proximity, and disabled snapping"}
:::

### Vertical axis

`snap-y` enables vertical snapping. Scroll the list and release near the start of an item.

:::example {id="utilities/overscroll/scroll-snap-type-axis" label="Vertical scroll snapping"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `snap-x` | `scroll-snap-type: x var(--sf-snap-strictness, proximity)` | — |
| `snap-y` | `scroll-snap-type: y var(--sf-snap-strictness, proximity)` | — |
| `snap-both` | `scroll-snap-type: both var(--sf-snap-strictness, proximity)` | — |
| `snap-mandatory` | `--sf-snap-strictness: mandatory` | — |
| `snap-proximity` | `--sf-snap-strictness: proximity` | — |
| `snap-none` | `scroll-snap-type: none` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Usage

### Container and items

Set the snap type on the scroll container. Apply [Scroll snap alignment](/en/utilities/overscroll/scroll-snap-align/) classes to its items to define their snap positions. Items without snap alignment do not snap.

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <div class="snap-start shrink-none w-f4">…</div>
  <div class="snap-start shrink-none w-f4">…</div>
</div>
```

### Choosing the axis and strictness

| Class | When to use it |
| :--- | :--- |
| `snap-x` | Horizontal strip with the browser’s default proximity behavior |
| `snap-y` | Vertical list or full-screen slides |
| `snap-both` | Area that scrolls on both axes |
| `snap-mandatory` | Horizontal strip that always stops on an item |
| `snap-proximity` | Horizontal strip that snaps only when close to an item |
| `snap-none` | Disable snapping |

## Limitations

- `snap-mandatory` and `snap-proximity` always set the axis to `x`. Combining either with `snap-y` or `snap-both` changes the axis to horizontal. For mandatory vertical snapping, set `scroll-snap-type: y mandatory` in your project styles.
- This family has no breakpoint or state prefixes.

## See also

- [Scroll snap alignment](/en/utilities/overscroll/scroll-snap-align/)
- [Scroll snap stop](/en/utilities/overscroll/scroll-snap-stop/)
- [Scroll padding](/en/utilities/overscroll/scroll-padding/)
