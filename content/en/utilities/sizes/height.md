---
title: "Height"
description: "Set an element’s height using the size scale, a fraction of its parent’s height, its content, or a fraction of the viewport height."
---

# Height

Height classes set the `height` property. Use them to size an element to a scale value, a fraction of a parent with a specified height, its content, or the viewport.

## Examples

### Size scale

Classes from `h-a0` to `h-i9` use the size scale. The letter identifies the group and the digit selects a step within it. The label under each bar shows the class that sets its height.

:::example {id="utilities/sizes/height" label="Height from the size scale"}
:::

### Fractions of the parent

Each fraction represents a share of the parent’s height. The parent needs a specified height. In this example, the dashed outline marks a parent with `h-f0`.

:::example {id="utilities/sizes/height-fractions" label="Fractions of the parent’s height"}
:::

### Sizing to content

In a flex row, an item with `h-auto` stretches to the height of the row. Use `h-fit`, `h-min`, or `h-max` to size it to its content and prevent stretching.

:::example {id="utilities/sizes/height-content" label="h-auto, h-fit, h-min and h-max"}
:::

### Fractions of the viewport

Classes from `h-screen-1/4` to `h-screen-3/4` set a fraction of the viewport height. Resize the viewport vertically to see the bars change height.

:::example {id="utilities/sizes/height-screen" label="Fractions of the viewport height"}
:::

### Viewport width

A breakpoint prefix applies the class from that viewport width upward. Widen the viewport to see the bar grow taller at `md` and taller again at `xl`.

:::example {id="utilities/sizes/height-responsive" label="Responsive height"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `h-auto` | `height: auto` | — |
| `h-1/2` | `height: 50%` | — |
| `h-1/3` | `height: 33.333333%` | — |
| `h-2/3` | `height: 66.666667%` | — |
| `h-1/4` | `height: 25%` | — |
| `h-3/4` | `height: 75%` | — |
| `h-1/5` | `height: 20%` | — |
| `h-2/5` | `height: 40%` | — |
| `h-3/5` | `height: 60%` | — |
| `h-4/5` | `height: 80%` | — |
| `h-1/6` | `height: 16.666667%` | — |
| `h-5/6` | `height: 83.333333%` | — |
| `h-full` | `height: 100%` | — |
| `h-screen` | `height: 100vh` | — |
| `h-screen-{value}` | `height: var(--sf-viewport-height-{value})` | `small`, `large`, `dynamic` |
| `h-screen-1/2` | `height: 50vh` | — |
| `h-screen-1/3` | `height: 33.333333vh` | — |
| `h-screen-2/3` | `height: 66.666667vh` | — |
| `h-screen-1/4` | `height: 25vh` | — |
| `h-screen-3/4` | `height: 75vh` | — |
| `h-{value}` | `height: -webkit-{value}-content; height: -moz-{value}-content; height: {value}-content` | `min`, `max`, `fit` |
| `h-px` | `height: 1px` | — |
| `h-0` | `height: 0` | — |
| `h-{value}` | `height: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

See [Updating a project](/en/guide/connection/updating/#previous-class-names) for this module’s previous class names and their replacements.

[Conditions](/en/guide/utilities/conditions/): viewport prefixes are `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. State prefixes are unavailable. For example, `sm:h-auto`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in your project theme rather than on an individual element. See [All tokens](/en/guide/colour/all-tokens/) for the full list.

| Variable | Default value |
|:---|:---|
| `--sf-viewport-height-small` | `100vh` |
| `--sf-viewport-height-large` | `100vh` |
| `--sf-viewport-height-dynamic` | `100vh` |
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

- For a bar, icon, or preview with a specific height, use a size scale class such as `h-d6`. See the [size scale](/en/guide/size-and-type/scales/#base-unit-and-primitive-scale) for step values.
- Inside a parent with a specified height, use a fraction from `h-1/2` to `h-5/6`, or use `h-full`.
- Use the default, `h-auto`, for content-based height. In flex and grid layouts, use `h-fit`, `h-min`, or `h-max` when the item would otherwise stretch.
- `h-min` and `h-max` are the preferred names. `h-content-min` and `h-content-max` produce the same values.

```html
<div class="h-f0">
  <div class="h-1/2">Half the parent’s height</div>
</div>
```

### Viewport height

`h-screen` equals the viewport height (`100vh`). Classes such as `h-screen-1/2` use a fraction of that height. In mobile browsers, the visible height changes as the address bar appears or disappears. `h-screen-small`, `h-screen-large`, and `h-screen-dynamic` use theme variables for the small, large, and dynamic viewport heights (`svh`, `lvh`, and `dvh`). Browsers that lack these units fall back to the viewport height.

```html
<section class="h-screen-dynamic">Introductory section</section>
```

If the content may be taller than the viewport, set a minimum height using [`min-h-screen`](/en/utilities/sizes/min-height/).

### Responsive height

```html
<div class="h-d6 md:h-e6">Banner</div>
```

## Limitations

- A fraction of the parent’s height (`h-1/2`, `h-full`) requires a parent with a specified height. Otherwise, the content determines the element’s height.
- The height includes padding and borders because the Framework applies `box-sizing: border-box` to all elements.
- Content taller than the specified height overflows the element. Add an [overflow utility](/en/utilities/layout/overflow/) to scroll or clip it.
- This family supports neither state prefixes nor negative values.

## See also

- [Minimum height](/en/utilities/sizes/min-height/)
- [Maximum height](/en/utilities/sizes/max-height/)
- [Width](/en/utilities/sizes/width/)
- [Size scale](/en/guide/size-and-type/scales/#base-unit-and-primitive-scale)
- [Overflow](/en/utilities/layout/overflow/)
