---
title: "Scroll snap stop"
description: "Prevent fast scrolling from skipping an item so the strip stops at each item in sequence."
---

# Scroll snap stop

`snap-always` and `snap-normal` set `scroll-snap-stop`, which determines whether fast scrolling can skip a snap target. Use `snap-always` for step-by-step strips and slides where users must see each step.

## Example

Swipe quickly across the strips with a trackpad or finger. Each card spans the strip. With `snap-normal`, the strip can skip several cards. With `snap-always`, it stops at the next one.

:::example {id="utilities/overscroll/scroll-snap-stop" label="Skipping and required stops"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `snap-normal` | `scroll-snap-stop: normal` | — |
| `snap-always` | `scroll-snap-stop: always` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Usage

### Choosing a value

| Class | Fast scrolling |
| :--- | :--- |
| `snap-normal` | Can skip an item, the default behavior |
| `snap-always` | Stops at each item |

Apply the class to each item along with its alignment class:

```html
<div class="flex overflow-auto snap-x snap-mandatory">
  <section class="snap-start snap-always shrink-none w-full">Step 1</section>
  <section class="snap-start snap-always shrink-none w-full">Step 2</section>
</div>
```

## Limitations

- These classes apply only to items with snap alignment inside a container with a snap type.
- A mouse wheel usually scrolls in small steps without skipping items. Try a trackpad or touchscreen to see the difference.
- `snap-always` makes users move through a long strip one item at a time. Keep `snap-normal` for a catalog or gallery.
- This family has no breakpoint or state prefixes.

## See also

- [Scroll snap type](/en/utilities/overscroll/scroll-snap-type/)
- [Scroll snap alignment](/en/utilities/overscroll/scroll-snap-align/)
