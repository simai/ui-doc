---
title: "Maximum width"
description: "Limit an element’s width using the size scale, a breakpoint width, line length, or the parent’s width."
---

# Maximum width

Maximum width classes set `max-width`. An element can be narrower than the specified value. Use these classes to limit a block’s width on wide screens, keep lines of text readable, or keep an image within its parent.

## Examples

### Size scale

Classes from `max-w-a0` to `max-w-i9` set a limit from the size scale. Each bar uses `w-full` to fill its column up to that limit. When the limit is wider than the column, the bar fills the column.

:::example {id="utilities/sizes/max-width" label="Limits from the size scale"}
:::

### Limits named after breakpoints

Classes from `max-w-sm` to `max-w-xxl` use limits named after breakpoints. A bar fills its column when the limit is wider than the column. Resize the viewport to see how the limits differ.

:::example {id="utilities/sizes/max-width-container" label="max-w-sm … max-w-xxl"}
:::

### Line length

`max-w-prose` limits line length for comfortable reading. `max-w-none` removes the limit.

:::example {id="utilities/sizes/max-width-prose" label="max-w-prose and max-w-none"}
:::

### Parent and content widths

The dashed outline marks the parent. With `max-w-full`, an element of a specified width stays within the parent. `max-w-min` narrows the block to its longest word, while `max-w-fit` fits the text.

:::example {id="utilities/sizes/max-width-content" label="max-w-full, max-w-min and max-w-fit"}
:::

### Viewport width

A breakpoint prefix applies the class from that viewport width upward. Resize the viewport. The bar fills its column on narrow screens and has a width limit from `md` upward.

:::example {id="utilities/sizes/max-width-responsive" label="Responsive limits"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `max-w-full` | `max-width: 100%` | — |
| `max-w-screen` | `max-width: 100vw` | — |
| `max-w-min` | `max-width: -webkit-min-content; max-width: -moz-min-content; max-width: min-content` | — |
| `max-w-max` | `max-width: -webkit-max-content; max-width: -moz-max-content; max-width: max-content` | — |
| `max-w-fit` | `max-width: -webkit-fit-content; max-width: -moz-fit-content; max-width: fit-content` | — |
| `max-w-0` | `max-width: 0` | — |
| `max-w-none` | `max-width: none` | — |
| `max-w-measure-{value}` | `max-width: var(--sf-measure-{value})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `max-w-sm` | `max-width: var(--sf-g6)` | — |
| `max-w-md` | `max-width: var(--sf-h1)` | — |
| `max-w-lg` | `max-width: var(--sf-h5)` | — |
| `max-w-xl` | `max-width: var(--sf-h8)` | — |
| `max-w-xxl` | `max-width: var(--sf-i0)` | — |
| `max-w-{value}` | `max-width: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

See [Updating a project](/en/guide/connection/updating/#previous-class-names) for this module’s previous class names and their replacements.

[Conditions](/en/guide/utilities/conditions/): viewport prefixes are `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. State prefixes are unavailable. For example, `sm:max-w-full`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in your project theme rather than on an individual element. See [All tokens](/en/guide/colour/all-tokens/) for the full list.

| Variable | Default value |
|:---|:---|
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-g6` | `32rem` |
| `--sf-h1` | `44rem` |
| `--sf-h5` | `60rem` |
| `--sf-h8` | `72rem` |
| `--sf-i0` | `80rem` |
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
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h9` | `76rem` |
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

- For a form, card, or dialog that should stop growing on wide screens, combine `w-full` with a scale limit such as `max-w-h0` or a breakpoint limit such as `max-w-md`.
- For article text, use `max-w-prose`.
- For an image or other element with an intrinsic width, use `max-w-full` so it shrinks with its parent.
- Use `max-w-none` to remove a limit, for example on wider screens.

```html
<form class="w-full max-w-g0">…</form>

<article class="max-w-prose">…</article>

<img class="max-w-full" src="photo.jpg" alt="">
```

### Centering a block

To center a block with a maximum width, give it automatic horizontal margins.

```html
<main class="w-full max-w-lg m-inline-auto">…</main>
```

### Responsive limits

```html
<div class="max-w-none md:max-w-f6">…</div>
```

## Limitations

- The limits from `max-w-sm` to `max-w-xxl` are fixed pixel values in the release CSS. Theme variables do not affect them.
- `max-w-screen` equals the viewport width, including the vertical scrollbar.
- Maximum width takes precedence over width. For example, an element with `w-full max-w-f6` stays within `max-w-f6`. Minimum width takes precedence over maximum width.
- This family supports neither state prefixes nor negative values.

## See also

- [Width](/en/utilities/sizes/width/)
- [Minimum width](/en/utilities/sizes/min-width/)
- [Container](/en/utilities/layout/container/)
- [Maximum container size](/en/utilities/layout/max-container/)
- [Size scale](/en/guide/size-and-type/scales/#base-unit-and-primitive-scale)
