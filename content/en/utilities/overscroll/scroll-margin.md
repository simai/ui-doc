---
title: "Scroll margin"
description: "Leave a gap around an element when scrolling to it with an anchor, a script, or scroll snapping."
---

# Scroll margin

`scroll-m*` classes set `scroll-margin`, the space the browser leaves around a target when it scrolls there through an anchor link, `scrollIntoView`, or scroll snapping. The element keeps its position in the layout. Use these classes for sections below a fixed header or cards that should stop short of a strip’s edge.

## Example

Scroll both strips sideways. Their cards snap to the start of the strip. Without a margin, the card sits flush against the edge. With `scroll-m-inline-start-4`, the gap reveals part of the preceding card.

:::example {id="utilities/overscroll/scroll-margin" label="Gap at a snap position"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `scroll-m-{value}` | `scroll-margin: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-top-{value}` | `scroll-margin-top: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-inline-end-{value}` | `scroll-margin-inline-end: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-bottom-{value}` | `scroll-margin-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-inline-start-{value}` | `scroll-margin-inline-start: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-inline-{value}` | `scroll-margin-inline-end: var(--sf-space-{value}); scroll-margin-inline-start: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-block-{value}` | `scroll-margin-top: var(--sf-space-{value}); scroll-margin-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

For previous class names and their replacements, see [Previous class names](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Variables

These classes read the theme tokens below. A change affects every class, component, and theme setting that uses the token. Set it in the project theme rather than on an individual element. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; at lg and up: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; at lg and up: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; at lg and up: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); at lg and up: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); at lg and up: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); at lg and up: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); at lg and up: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); at lg and up: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); at lg and up: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); at lg and up: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); at lg and up: var(--sf-e0)` |
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

Escape the slash in CSS as in `var(--sf-space-1\/4)`.

## Usage

### Section below a fixed header

A fixed header can obscure the start of an anchor destination. Add a top scroll margin to leave room for it:

```html
<header class="sticky top-0">…</header>
<section id="price" class="scroll-m-top-8">…</section>
```

### Sides and scale

| Pattern | Side |
| :--- | :--- |
| `scroll-m-{value}` | All sides |
| `scroll-m-top-{value}`, `scroll-m-bottom-{value}` | Top or bottom |
| `scroll-m-block-{value}` | Top and bottom |
| `scroll-m-inline-start-{value}`, `scroll-m-inline-end-{value}` | Inline start and end |
| `scroll-m-inline-{value}` | Inline start and end |

These names follow the regular `m-*` margin utilities. The short forms `scroll-mt-*`, `scroll-mb-*`, and `scroll-my-*` are older names on the main scale. They work until 2027-01-01.

The main scale uses spacing steps `0`, `1/4`, `1/3`, `1/2`, and `1` through `8`. Their `--sf-space-*` tokens grow on wide screens. The extended scale uses fixed-size tokens `a0` through `i9`, including negative classes such as `-scroll-m-*`. It has no `scroll-my-*` or `scroll-m-inline-*` classes.

```html
<div class="scroll-mt-c6">2rem scroll margin at every viewport width</div>
```

## Limitations

- The margin applies only when scrolling to the target. It does not affect layout or neighboring elements. For gaps between elements, see [Margin](/en/utilities/indents/margin/).
- `inline-start` and `inline-end` refer to logical sides. They switch sides in right-to-left writing.
- This family has no breakpoint or state prefixes.

## See also

- [Scroll padding](/en/utilities/overscroll/scroll-padding/)
- [Scroll snap alignment](/en/utilities/overscroll/scroll-snap-align/)
- [Scroll behavior](/en/utilities/overscroll/overscroll-behavior-smooth/)
