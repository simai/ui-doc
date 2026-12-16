---
title: "Width"
description: "Set an element’s width using the size scale, a fraction or percentage of its parent’s width, its content, or the viewport width."
---

# Width

Width classes set the `width` property. Use them to size an element to a scale value, a fraction of its parent’s width, its content, or the viewport.

## Examples

### Size scale

Classes from `w-a0` to `w-i9` use the size scale. The letter identifies the group and the digit selects a step within it. The label above each bar shows the class that sets its width.

:::example {id="utilities/sizes/width" label="Width from the size scale"}
:::

### Fractions of the parent

Fractions specify a share of the parent’s width. Use fifths, sixths, and twelfths to build rows of columns.

:::example {id="utilities/sizes/width-fractions" label="Fractions of the parent’s width"}
:::

### Percentages

Classes from `w-1` to `w-99` set width as a percentage of the parent’s width in one-percent increments.

:::example {id="utilities/sizes/width-percent" label="Width as a percentage"}
:::

### Sizing to content

The dashed outline marks the parent. `w-auto` fills its width. `w-fit` and `w-max` fit the full text, while `w-min` fits the longest word.

:::example {id="utilities/sizes/width-content" label="w-auto, w-fit, w-min and w-max"}
:::

### Viewport width

A breakpoint prefix applies the class from that viewport width upward. Resize the viewport. The bar fills its column on narrow screens, takes half the width from `md` upward, and takes one third from `xl` upward.

:::example {id="utilities/sizes/width-responsive" label="Responsive width"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `w-auto` | `width: auto` | — |
| `w-1/2` | `width: 50%` | — |
| `w-1/3` | `width: 33.333333%` | — |
| `w-2/3` | `width: 66.666667%` | — |
| `w-1/4` | `width: 25%` | — |
| `w-3/4` | `width: 75%` | — |
| `w-1/5` | `width: 20%` | — |
| `w-2/5` | `width: 40%` | — |
| `w-3/5` | `width: 60%` | — |
| `w-4/5` | `width: 80%` | — |
| `w-1/6` | `width: 16.666667%` | — |
| `w-5/6` | `width: 83.333333%` | — |
| `w-1/12` | `width: 8.333333%` | — |
| `w-5/12` | `width: 41.666667%` | — |
| `w-7/12` | `width: 58.333333%` | — |
| `w-11/12` | `width: 91.666667%` | — |
| `w-full` | `width: 100%` | — |
| `w-screen` | `width: 100vw` | — |
| `w-screen-{value}` | `width: var(--sf-viewport-width-{value})` | `small`, `large`, `dynamic` |
| `w-{value}` | `width: -webkit-{value}-content; width: -moz-{value}-content; width: {value}-content` | `min`, `max`, `fit` |
| `w-px` | `width: 1px` | — |
| `w-0` | `width: 0` | — |
| `w-measure-{value}` | `width: var(--sf-measure-{value})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `w-{value}` | `width: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

See [Updating a project](/en/guide/connection/updating/#previous-class-names) for this module’s previous class names and their replacements.

[Conditions](/en/guide/utilities/conditions/): viewport prefixes are `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. State prefixes are unavailable. For example, `sm:w-auto`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in your project theme rather than on an individual element. See [All tokens](/en/guide/colour/all-tokens/) for the full list.

| Variable | Default value |
|:---|:---|
| `--sf-viewport-width-small` | `100vw` |
| `--sf-viewport-width-large` | `100vw` |
| `--sf-viewport-width-dynamic` | `100vw` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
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

- For a specific icon, avatar, field, or fixed-width column, use a size scale class such as `w-e8`. See the [size scale](/en/guide/size-and-type/scales/#base-unit-and-primitive-scale) for step values.
- Use fractions such as `w-1/2`, `w-1/3`, and `w-3/12` for columns in a row. `w-1/1` and `w-full` have the same value.
- Use `w-1` through `w-99` for a percentage, and `w-full` for the full width.
- Use `w-fit` to fit the text within the parent’s width. `w-max` puts the text on one line, which extends beyond the parent if the text is longer.
- Use `w-auto` to restore the default width, for example to override a width set at a smaller breakpoint.

```html
<div class="flex">
  <aside class="w-3/12">Menu</aside>
  <main class="w-9/12">Content</main>
</div>

<img class="w-d6 h-d6" src="avatar.png" alt="">
```

### Viewport width units

`w-screen` equals the viewport width. `w-screen-small`, `w-screen-large`, and `w-screen-dynamic` use theme variables for the small, large, and dynamic viewport widths (`svw`, `lvw`, and `dvw`). Browsers that lack these units fall back to the viewport width.

### Responsive width

The base class sets the width on narrow screens. A prefixed class applies from its breakpoint upward.

```html
<div class="w-full md:w-1/2 xl:w-1/3">Card</div>
```

## Limitations

- The width includes padding and borders because the Framework applies `box-sizing: border-box` to all elements.
- Fractions and percentages use the parent’s width. Width has no effect on an inline element. Give it a display type that accepts a width, such as `inline-block`.
- In a viewport with a vertical scrollbar, `w-screen` is wider than the page area and causes horizontal scrolling.
- This family supports neither state prefixes nor negative values.

## See also

- [Minimum width](/en/utilities/sizes/min-width/)
- [Maximum width](/en/utilities/sizes/max-width/)
- [Height](/en/utilities/sizes/height/)
- [Size scale](/en/guide/size-and-type/scales/#base-unit-and-primitive-scale)
- [Display](/en/utilities/layout/display/)
