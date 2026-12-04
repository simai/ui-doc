---
title: "Scroll snap alignment"
description: "Align a snapping item with the start, center, or end of the container when scrolling stops."
---

# Scroll snap alignment

`snap-start`, `snap-center`, `snap-end`, and `snap-align-none` set `scroll-snap-align`, which specifies where the item aligns within the container. Apply them to items inside a container with a [Scroll snap type](/en/utilities/overscroll/scroll-snap-type/).

## Example

Scroll the strips sideways and release. The captions name the class on the cards. Each card stops at the start, center, or end of its strip.

:::example {id="utilities/overscroll/scroll-snap-align" label="Start, center, and end"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `snap-start` | `scroll-snap-align: start` | — |
| `snap-end` | `scroll-snap-align: end` | — |
| `snap-center` | `scroll-snap-align: center` | — |
| `snap-align-none` | `scroll-snap-align: none` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing an alignment

| Class | Where the card stops |
| :--- | :--- |
| `snap-start` | At the start of the container, for strips read from left to right |
| `snap-center` | At the center, for carousels that focus on one card at a time |
| `snap-end` | At the end of the container |
| `snap-align-none` | Does not snap. Use for individual items in a strip. |

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <figure class="snap-center shrink-none w-f6">…</figure>
  <figure class="snap-center shrink-none w-f6">…</figure>
</div>
```

Use [Scroll padding](/en/utilities/overscroll/scroll-padding/) and [Scroll margin](/en/utilities/overscroll/scroll-margin/) to set the gap between the container edge and the card.

## Limitations

- These classes require a scroll snap type on the container.
- `start` and `end` are logical edges. A horizontal strip starts on the right in right-to-left writing.
- This family has no breakpoint or state prefixes.

## See also

- [Scroll snap type](/en/utilities/overscroll/scroll-snap-type/)
- [Scroll snap stop](/en/utilities/overscroll/scroll-snap-stop/)
