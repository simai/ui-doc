---
title: "Maximum height"
description: "Limit an element’s height using the size scale, its parent’s height, the viewport height, or its content."
---

# Maximum height

Maximum height classes set `max-height`. An element grows with its content up to the specified limit. Use these classes for scrollable lists, panels, and dropdown menus that need a height limit.

## Examples

### Size scale

Classes from `max-h-a0` to `max-h-i9` set a limit from the size scale. The example uses `overflow-auto` so a list taller than its limit scrolls.

:::example {id="utilities/sizes/max-height" label="Limits from the size scale"}
:::

### Parent height and zero

The dashed outline marks a parent with height `h-e6`. Without a limit, the list extends beyond the parent. With `max-h-full`, it scrolls inside the parent. Pair `max-h-0` with `overflow-hidden` to hide all content.

:::example {id="utilities/sizes/max-height-full" label="max-h-full and max-h-0"}
:::

### Viewport width

A breakpoint prefix applies the class from that viewport width upward. Widen the viewport to see the list grow taller at `md`.

:::example {id="utilities/sizes/max-height-responsive" label="Responsive limits"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `max-h-full` | `max-height: 100%` | — |
| `max-h-screen` | `max-height: 100vh` | — |
| `max-h-min` | `max-height: -webkit-min-content; max-height: -moz-min-content; max-height: min-content` | — |
| `max-h-max` | `max-height: -webkit-max-content; max-height: -moz-max-content; max-height: max-content` | — |
| `max-h-fit` | `max-height: -webkit-fit-content; max-height: -moz-fit-content; max-height: fit-content` | — |
| `max-h-px` | `max-height: 1px` | — |
| `max-h-0` | `max-height: 0` | — |
| `max-h-{value}` | `max-height: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

[Conditions](/en/guide/utilities/conditions/): viewport prefixes are `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. State prefixes are unavailable. For example, `sm:max-h-full`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in your project theme rather than on an individual element. See [All tokens](/en/guide/colour/all-tokens/) for the full list.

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

### Choosing a value

- For a scrollable list or panel, combine a size scale limit with `overflow-auto`.
- Use `max-h-full` for a block inside a parent with a specified height.
- To keep a block such as a dialog’s content within the viewport height, use `max-h-screen`.
- Use `max-h-min`, `max-h-max`, or `max-h-fit` to cap height at the content height when an element would otherwise stretch, such as in a flex or grid layout.
- Use `max-h-px` to shrink an element to one pixel or `max-h-0` to shrink it to zero.

```html
<ul class="max-h-f0 overflow-auto">
  <li>…</li>
</ul>

<div class="max-h-screen overflow-auto">Dialog content</div>
```

### Responsive limits

```html
<div class="max-h-e0 md:max-h-f0 overflow-auto">…</div>
```

## Limitations

- A height limit alone does not scroll or clip content. Without an [overflow utility](/en/utilities/layout/overflow/), the content extends beyond the element.
- `max-h-full` requires a parent with a specified height.
- `max-h-screen` equals the viewport height (`100vh`). In mobile browsers, this can exceed the visible area while the address bar is displayed.
- Minimum height takes precedence over maximum height.
- This family supports neither state prefixes nor negative values.

## See also

- [Height](/en/utilities/sizes/height/)
- [Minimum height](/en/utilities/sizes/min-height/)
- [Overflow](/en/utilities/layout/overflow/)
- [Size scale](/en/guide/size-and-type/scales/#base-unit-and-primitive-scale)
