---
title: "Padding"
description: "Set the space between content and an element’s edge on all sides, on one side, or along an axis."
---

# Padding

The `p-*` classes set `padding`, the space between the content and the edge of an element. The background covers this space, and the border encloses it. Use padding on cards, buttons, cells, and other blocks that need room between the content and border.

## Example

### Spacing scale

The dashed frame is the element with the padding class. The dark block is its content. The light band between them shows the padding.

:::example {id="utilities/indents/padding" label="p-0 through p-4"}
:::

### One side or axis

Use `p-top-*` and `p-bottom-*` for the top and bottom, `p-inline-start-*` and `p-inline-end-*` for the start and end of a line, and `p-x-*` and `p-y-*` for both ends of the inline or block axis.

:::example {id="utilities/indents/padding-sides" label="Sides and axes"}
:::

### Inline start and end

The `inline-start` and `inline-end` sides follow the text direction. With `dir="rtl"`, a line starts on the right and the start padding moves there too.

:::example {id="utilities/indents/padding-direction" label="p-inline-start in LTR and RTL"}
:::

### Fixed scale

Classes such as `p-a4` and `p-c4` use the `--sf-a0` through `--sf-i9` scale and keep the same size at every viewport width.

:::example {id="utilities/indents/padding-ext" label="p-a4 through p-d0"}
:::

### Viewport width

A breakpoint prefix applies from the specified width upward. Resize the viewport: padding inside the frame increases at `md`.

:::example {id="utilities/indents/padding-responsive" label="p-1 md:p-5"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `p-{value}` | `padding: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-top-{value}` | `padding-top: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-end-{value}` | `padding-inline-end: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-bottom-{value}` | `padding-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-x-{value}` | `padding-inline-start: var(--sf-space-{value}); padding-inline-end: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-y-{value}` | `padding-top: var(--sf-space-{value}); padding-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-start-{value}` | `padding-inline-start: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

See [Previous class names](/en/guide/connection/updating/#previous-class-names) for former names and their replacements.

Supported [conditions](/en/guide/utilities/conditions/) are viewport prefixes `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`, as in `sm:p-0`. This family has no state variants.

The classes and variables come from the release CSS and are updated with it.

## Variables

These classes read theme tokens. Changing a token affects every class, component, and theme that uses it. Set overrides in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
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

The main scale, `p-0` through `p-8`, reads `--sf-space-*` tokens. These match `m-*`, `gap-*`, and `space-*` and increase at `lg`. On narrow screens, the steps in each of these pairs share a value: `1/3` and `1/2`, `2` and `3`, and `5` and `6`.

Use the fixed scale (`p-a0` through `p-i9`) to match another size on the same scale at every viewport width. It includes `p-{size}` and individual classes for all four sides, but no `p-x-*` or `p-y-*` axis classes.

### Sides

Use `inline-start`, `inline-end`, or `p-x-*` for horizontal padding so the same markup works in right-to-left languages.

```html
<div class="p-2">Card</div>
<button type="button" class="p-x-3 p-y-1">Button</button>
<div class="p-top-4 p-inline-end-1/2">Different sides</div>
<div class="p-e2">Padding from the fixed scale</div>
```

### Responsive padding

```html
<section class="p-2 md:p-4">
  Compact on narrow screens, roomier from md
</section>
```

## Limitations

- Padding cannot be negative.
- This family has no state prefixes such as `hover:p-1`.

## See also

- [Margin](/en/utilities/indents/margin/)
- [Space between siblings](/en/utilities/indents/space/)
