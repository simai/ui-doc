---
title: "Margin"
description: "Set space around an element on all sides, on one side, or along an axis. Use negative or automatic margins when needed."
---

# Margin

The `m-*` classes set the `margin` property, creating space between an element and its neighbors or its parent’s edges. Use margins to separate blocks, align an element with an edge using `auto`, or pull an element outward with a negative value.

## Example

### Spacing scale

The dark block sits inside the dashed outline. The light band between them shows the margin. Each label gives the class applied to the dark block.

:::example {id="utilities/indents/margin" label="m-0 through m-4"}
:::

### One side or axis

Use `m-top-*` and `m-bottom-*` for the top and bottom, `m-inline-start-*` and `m-inline-end-*` for the start and end of a line, and `m-inline-*` and `m-block-*` for both ends of the inline or block axis.

:::example {id="utilities/indents/margin-sides" label="Sides and axes"}
:::

### Inline start and end

The `inline-start` and `inline-end` sides follow the text direction. With `dir="rtl"`, a line starts on the right and the start margin moves there too.

:::example {id="utilities/indents/margin-direction" label="m-inline-start in LTR and RTL"}
:::

### Negative margin

A leading minus sign pulls the element outward, over an adjacent block or beyond its parent’s edge.

:::example {id="utilities/indents/margin-negative" label="-m-top-3 and -m-inline-start-3"}
:::

### Automatic margin

An `auto` margin absorbs the available space on its side. Use it to center a fixed-width block or push a flex item to the far edge.

:::example {id="utilities/indents/margin-auto" label="m-inline-auto, m-inline-start-auto, and m-top-auto"}
:::

### Fixed scale

Classes such as `m-a4` and `m-c4` use the `--sf-a0` through `--sf-i9` scale and keep the same size at every viewport width.

:::example {id="utilities/indents/margin-ext" label="m-a4 through m-d0"}
:::

### Viewport width

A breakpoint prefix applies from the specified width upward. Resize the viewport: the margin around the block increases at `md`.

:::example {id="utilities/indents/margin-responsive" label="m-1 md:m-5"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `m-{value}` | `margin: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-top-{value}` | `margin-top: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-end-{value}` | `margin-inline-end: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-bottom-{value}` | `margin-bottom: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-start-{value}` | `margin-inline-start: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-{value}` | `margin-left: var(--sf-space-{value}); margin-right: var(--sf-space-{value}); margin-inline: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-block-{value}` | `margin-top: var(--sf-space-{value}); margin-bottom: var(--sf-space-{value}); margin-block: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-0` | `margin: calc(0rem - var(--sf-space-0))` | — |
| `-m-top-0` | `margin-top: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-end-0` | `margin-inline-end: calc(0rem - var(--sf-space-0))` | — |
| `-m-bottom-0` | `margin-bottom: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-start-0` | `margin-inline-start: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-0` | `margin-left: calc(0rem - var(--sf-space-0)); margin-right: calc(0rem - var(--sf-space-0)); margin-inline: calc(0rem - var(--sf-space-0))` | — |
| `-m-block-0` | `margin-top: calc(0rem - var(--sf-space-0)); margin-bottom: calc(0rem - var(--sf-space-0)); margin-block: calc(0rem - var(--sf-space-0))` | — |
| `-m-{value}` | `margin: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-top-{value}` | `margin-top: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-end-{value}` | `margin-inline-end: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-bottom-{value}` | `margin-bottom: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-start-{value}` | `margin-inline-start: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-{value}` | `margin-left: calc(0rem - var(--sf-space-{value})); margin-right: calc(0rem - var(--sf-space-{value})); margin-inline: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-block-{value}` | `margin-top: calc(0rem - var(--sf-space-{value})); margin-bottom: calc(0rem - var(--sf-space-{value})); margin-block: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

See [Previous class names](/en/guide/connection/updating/#previous-class-names) for former names and their replacements.

Supported [conditions](/en/guide/utilities/conditions/) are viewport prefixes `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`, as in `sm:m-auto`. This family has no state variants.

The classes and variables come from the release CSS and are updated with it.

## Variables

These classes read theme tokens. Changing a token affects every class, component, and theme that uses it. Set overrides in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-space-auto` | `auto` |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; from lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; from lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; from lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); from lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); from lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); from lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); from lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); from lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); from lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); from lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); from lg: var(--sf-e0)` |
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

Escape slashes in CSS variable names, as in `var(--sf-space-1\/4)`.

## Usage

### Choosing a scale

The main scale, `m-0` through `m-8`, reads `--sf-space-*` tokens. These match `p-*`, `gap-*`, and `space-*` and increase at `lg`, giving wide layouts more space without breakpoint prefixes. On narrow screens, the steps in each of these pairs share a value: `1/3` and `1/2`, `2` and `3`, and `5` and `6`.

Use the fixed scale (`m-a0` through `m-i9`) to match a width, height, or radius on the same scale at every viewport width. It includes individual sides and negative variants but has no `m-inline-*` or `m-block-*` axis classes.

### Sides

Use `inline-start` and `inline-end` for horizontal margins so the same markup works in right-to-left languages.

```html
<div class="m-bottom-3">Paragraph with a bottom margin</div>
<span class="m-inline-start-1">Icon after the text</span>
<section class="m-block-4">Section with top and bottom margins</section>
```

### Centering and edge alignment

```html
<div class="w-f4 m-inline-auto">Centered block</div>

<div class="flex gap-1">
  <a href="#">Section</a>
  <a href="#">Section</a>
  <button type="button" class="m-inline-start-auto">Sign in</button>
</div>
```

### Negative margin

Use a negative margin to extend an element into its parent’s padding, as with a full-width image inside a card, or to overlap elements. Put the breakpoint prefix before the minus sign: `md:-m-top-2`.

```html
<div class="p-3">
  <img class="-m-inline-3 -m-top-3" src="cover.jpg" alt="">
  <p>Card text</p>
</div>
```

## Limitations

- The CSS includes negative `auto` classes such as `-m-auto`, `-m-top-auto`, and `-m-inline-auto`. Their values are invalid, so browsers discard the declaration and the resulting margin is zero. Avoid these classes.
- Vertical margins between adjacent blocks in normal flow collapse. The gap equals the larger margin. Margins in flex and grid containers do not collapse.
- This family has no state prefixes such as `hover:m-1`.

## See also

- [Padding](/en/utilities/indents/padding/)
- [Space between siblings](/en/utilities/indents/space/)
- [Display](/en/utilities/layout/display/)
