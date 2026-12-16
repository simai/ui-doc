---
title: "Element position"
description: "Set the positioning mode, logical edge offsets, and shifts based on fractions of the width."
---

# Element position

Position classes set `position` (`static`, `relative`, `absolute`, `fixed`, or `sticky`) and offsets from the top, bottom, inline start, and inline end. Use them for card badges, overlays, and sticky headers. Use `offset-*` to shift a block by a fraction of a row’s width.

## Example

### Positioning mode

Each sample uses `top-b6 inline-start-b6`. These offsets have no effect on `static`. With `relative`, the element shifts while retaining its place in normal flow. With `absolute`, it leaves normal flow and is positioned against the nearest positioned ancestor. Scroll the last sample to see the `sticky top-0` header remain at the top.

:::example {id="utilities/layout/element-position-type" label="static, relative, absolute, and sticky"}
:::

### Sides and corners

Each `relative` frame contains an `absolute` element. The label above the frame gives its offsets.

:::example {id="utilities/layout/element-position" label="inset-0, inset-x-0, inset-y-0, corners, and inset-center"}
:::

### Fractions and size scale

On the left, badges sit at fractions of the frame’s width and height. On the right, negative size-scale offsets place the count beyond the corner of the button.

:::example {id="utilities/layout/element-position-scale" label="inline-start-1/4 through 3/4 and -top-b2 -inline-end-b2"}
:::

### Offset and viewport width

`offset-*` adds an inline-start margin equal to a fraction of the parent width. Resize the viewport: the final sample shifts only from `md` upward.

:::example {id="utilities/layout/element-position-offset" label="offset-2/12, offset-6/12, and md:offset-3/12"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `top-0` | `top: 0` | — |
| `inline-end-0` | `inset-inline-end: 0` | — |
| `bottom-0` | `bottom: 0` | — |
| `inline-start-0` | `inset-inline-start: 0` | — |
| `top-auto` | `top: auto` | — |
| `inline-end-auto` | `inset-inline-end: auto` | — |
| `bottom-auto` | `bottom: auto` | — |
| `inline-start-auto` | `inset-inline-start: auto` | — |
| `top-1/2` | `top: 50%` | — |
| `inline-end-1/2` | `inset-inline-end: 50%` | — |
| `bottom-1/2` | `bottom: 50%` | — |
| `inline-start-1/2` | `inset-inline-start: 50%` | — |
| `top-1/3` | `top: 33.333333%` | — |
| `inline-end-1/3` | `inset-inline-end: 33.333333%` | — |
| `bottom-1/3` | `bottom: 33.333333%` | — |
| `inline-start-1/3` | `inset-inline-start: 33.333333%` | — |
| `top-2/3` | `top: 66.666667%` | — |
| `inline-end-2/3` | `inset-inline-end: 66.666667%` | — |
| `bottom-2/3` | `bottom: 66.666667%` | — |
| `inline-start-2/3` | `inset-inline-start: 66.666667%` | — |
| `top-1/4` | `top: 25%` | — |
| `inline-end-1/4` | `inset-inline-end: 25%` | — |
| `bottom-1/4` | `bottom: 25%` | — |
| `inline-start-1/4` | `inset-inline-start: 25%` | — |
| `top-3/4` | `top: 75%` | — |
| `inline-end-3/4` | `inset-inline-end: 75%` | — |
| `bottom-3/4` | `bottom: 75%` | — |
| `inline-start-3/4` | `inset-inline-start: 75%` | — |
| `top-1/5` | `top: 20%` | — |
| `inline-end-1/5` | `inset-inline-end: 20%` | — |
| `bottom-1/5` | `bottom: 20%` | — |
| `inline-start-1/5` | `inset-inline-start: 20%` | — |
| `top-2/5` | `top: 40%` | — |
| `inline-end-2/5` | `inset-inline-end: 40%` | — |
| `bottom-2/5` | `bottom: 40%` | — |
| `inline-start-2/5` | `inset-inline-start: 40%` | — |
| `top-3/5` | `top: 60%` | — |
| `inline-end-3/5` | `inset-inline-end: 60%` | — |
| `bottom-3/5` | `bottom: 60%` | — |
| `inline-start-3/5` | `inset-inline-start: 60%` | — |
| `top-4/5` | `top: 80%` | — |
| `inline-end-4/5` | `inset-inline-end: 80%` | — |
| `bottom-4/5` | `bottom: 80%` | — |
| `inline-start-4/5` | `inset-inline-start: 80%` | — |
| `top-1/6` | `top: 16.666667%` | — |
| `inline-end-1/6` | `inset-inline-end: 16.666667%` | — |
| `bottom-1/6` | `bottom: 16.666667%` | — |
| `inline-start-1/6` | `inset-inline-start: 16.666667%` | — |
| `top-5/6` | `top: 83.333333%` | — |
| `inline-end-5/6` | `inset-inline-end: 83.333333%` | — |
| `bottom-5/6` | `bottom: 83.333333%` | — |
| `inline-start-5/6` | `inset-inline-start: 83.333333%` | — |
| `top-1/12` | `top: 8.333333%` | — |
| `inline-end-1/12` | `inset-inline-end: 8.333333%` | — |
| `bottom-1/12` | `bottom: 8.333333%` | — |
| `inline-start-1/12` | `inset-inline-start: 8.333333%` | — |
| `top-5/12` | `top: 41.666667%` | — |
| `inline-end-5/12` | `inset-inline-end: 41.666667%` | — |
| `bottom-5/12` | `bottom: 41.666667%` | — |
| `inline-start-5/12` | `inset-inline-start: 41.666667%` | — |
| `top-7/12` | `top: 58.333333%` | — |
| `inline-end-7/12` | `inset-inline-end: 58.333333%` | — |
| `bottom-7/12` | `bottom: 58.333333%` | — |
| `inline-start-7/12` | `inset-inline-start: 58.333333%` | — |
| `top-11/12` | `top: 91.666667%` | — |
| `inline-end-11/12` | `inset-inline-end: 91.666667%` | — |
| `bottom-11/12` | `bottom: 91.666667%` | — |
| `inline-start-11/12` | `inset-inline-start: 91.666667%` | — |
| `top-full` | `top: 100%` | — |
| `inline-end-full` | `inset-inline-end: 100%` | — |
| `bottom-full` | `bottom: 100%` | — |
| `inline-start-full` | `inset-inline-start: 100%` | — |
| `inset-0` | `top: 0; inset-inline-end: 0; bottom: 0; inset-inline-start: 0` | — |
| `inset-x-0` | `inset-inline-end: 0; inset-inline-start: 0` | — |
| `inset-y-0` | `top: 0; bottom: 0` | — |
| `inset-center` | `inset-inline-start: 50%; top: 50%` | — |
| `top-{value}` | `top: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-top-{value}` | `top: calc(0rem - var(--sf-{value}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `inline-end-{value}` | `inset-inline-end: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-inline-end-{value}` | `inset-inline-end: calc(0rem - var(--sf-{value}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `bottom-{value}` | `bottom: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-bottom-{value}` | `bottom: calc(0rem - var(--sf-{value}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `inline-start-{value}` | `inset-inline-start: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-inline-start-{value}` | `inset-inline-start: calc(0rem - var(--sf-{value}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `block-start-{value}` | `top: var(--sf-{value}); inset-block-start: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-block-start-{value}` | `top: calc(0rem - var(--sf-{value})); inset-block-start: calc(0rem - var(--sf-{value}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `block-end-{value}` | `bottom: var(--sf-{value}); inset-block-end: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-block-end-{value}` | `bottom: calc(0rem - var(--sf-{value})); inset-block-end: calc(0rem - var(--sf-{value}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `offset-1/12` | `margin-inline-start: 8.333333%` | — |
| `offset-2/12` | `margin-inline-start: 16.666667%` | — |
| `offset-3/12` | `margin-inline-start: 25%` | — |
| `offset-4/12` | `margin-inline-start: 33.333333%` | — |
| `offset-5/12` | `margin-inline-start: 41.666667%` | — |
| `offset-6/12` | `margin-inline-start: 50%` | — |
| `offset-7/12` | `margin-inline-start: 58.333333%` | — |
| `offset-8/12` | `margin-inline-start: 66.666667%` | — |
| `offset-9/12` | `margin-inline-start: 75%` | — |
| `offset-10/12` | `margin-inline-start: 83.333333%` | — |
| `offset-11/12` | `margin-inline-start: 91.666667%` | — |
| `static` | `position: static` | — |
| `fixed` | `position: fixed` | — |
| `absolute` | `position: absolute` | — |
| `relative` | `position: relative` | — |
| `sticky` | `position: sticky` | — |

For legacy class names and their replacements, see [Previous class names](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:top-0`.

The classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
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

## Usage

### Positioning mode

- `relative` keeps the element in normal flow and shifts it from its original position. A common use is on the parent of an `absolute` child to establish its positioning reference.
- `absolute` removes the element from normal flow and positions it relative to the nearest ancestor whose position is other than `static`.
- `fixed` positions the element relative to the viewport so it stays in place as the page scrolls.
- `sticky` scrolls with the content until it reaches its offset, then stays there within its parent.
- `static` keeps the element in normal flow and ignores offsets. Use it to override positioning at a breakpoint, as in `absolute md:static`.

### Offsets

Sides use logical names: `inline-start` and `inline-end` mean the beginning and end of the line. `top` and `bottom` are physical sides. `block-start` and `block-end` mark the beginning and end of the block, corresponding to `top` and `bottom` in horizontal writing.

| Value | Example | Inset |
|:---|:---|:---|
| `0`, `auto`, `full` | `top-0`, `inline-end-full` | Zero, auto, `100%` |
| Fraction | `top-1/2`, `inline-start-3/12` | Fraction of the positioning ancestor’s dimension |
| Size scale | `bottom-b2`, `block-start-c6` | `--sf-{value}` token |
| Negative size scale | `-top-b2`, `-inline-end-a8` | token with a minus sign |

Use `inset-0` for all four sides, `inset-x-0` for inline start and end, and `inset-y-0` for top and bottom.

```html
<div class="relative">
  <img src="photo.jpg" alt="">
  <span class="absolute top-b2 inline-end-b2">New</span>
</div>
```

### Centering

`inset-center` places the element’s top inline-start corner at the center of its positioning box. To center the element itself, translate it by half its size:

```html
<div class="absolute inset-center -translate-x-half -translate-y-half">…</div>
```

### Offset

`offset-1/12` through `offset-11/12` set `margin-inline-start` in twelfths of the parent’s width. Combine an offset with `w-*/12` to position a block in a 12-column grid.

```html
<div class="flex">
  <div class="offset-3/12 w-6/12">Centered in a 12-column grid</div>
</div>
```

### Viewport width

A breakpoint prefix applies the class from that viewport width upward, as in `md:absolute`, `md:top-0`, or `md:offset-3/12`. For negative values, put the minus sign before the prefix: `-md:top-b2`.

## Limitations

- Coordinates have no effect on `static` elements. An `absolute` element uses its nearest positioned ancestor as its reference, or the initial containing block if it has no such ancestor.
- A `sticky` element sticks within the nearest ancestor whose `overflow` differs from `visible`. If that ancestor never scrolls, the element will never stick.
- `inset-center` uses logical coordinates, while `-translate-x-half` uses physical coordinates. In a right-to-left layout, use `translate-x-half` to center the element.
- Negative fractions are unavailable. For example, there is no `-top-1/2`.
- These classes have no state variants.

## See also

- [Z-axis position](/en/utilities/layout/z-index/)
- [Translate](/en/utilities/transform/transform-translate/)
- [Width](/en/utilities/sizes/width/)
- [Margin](/en/utilities/indents/margin/)
