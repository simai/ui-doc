---
title: "Border width"
description: "Set a border width from 0 to 10 pixels on the entire element, an axis, or one side."
---

# Border width

The `border-{n}` classes set `border-width` for all sides, one axis, or one side. Use `border-0`, `border-1`, and `border-2` for standard interface borders and lines. Steps `3` through `10` are available for special cases such as decorative borders.

## Example

### Scale

Each sample lists its width class underneath.

:::example {id="utilities/border/border-width" label="border-0 … border-10"}
:::

### Sides and axes

A side class sets the width on one side only.

:::example {id="utilities/border/border-width-sides" label="Side and axis widths"}
:::

### Viewport width

A viewport prefix applies the class at the specified breakpoint and above. Resize the preview: the strip starts without a border, gets a thin border at `md`, and a thick border at `xl`. On narrow screens the card has top and bottom lines. From `sm`, it has a border on all sides.

:::example {id="utilities/border/border-width-responsive" label="Responsive width"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `border-1` | `border-width: var(--sf-line--border)` | — |
| `border-2` | `border-width: var(--sf-line--indicator)` | — |
| `border-{value}` | `border-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-10` | `border-width: var(--sf-b0)` | — |
| `border-0` | `border-width: var(--sf-0)` | — |
| `border-top-1` | `border-top-width: var(--sf-line--border)` | — |
| `border-top-2` | `border-top-width: var(--sf-line--indicator)` | — |
| `border-top-{value}` | `border-top-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-top-10` | `border-top-width: var(--sf-b0)` | — |
| `border-top-0` | `border-top-width: var(--sf-0)` | — |
| `border-inline-end-1` | `border-inline-end-width: var(--sf-line--border)` | — |
| `border-inline-end-2` | `border-inline-end-width: var(--sf-line--indicator)` | — |
| `border-inline-end-{value}` | `border-inline-end-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-end-10` | `border-inline-end-width: var(--sf-b0)` | — |
| `border-inline-end-0` | `border-inline-end-width: var(--sf-0)` | — |
| `border-bottom-1` | `border-bottom-width: var(--sf-line--border)` | — |
| `border-bottom-2` | `border-bottom-width: var(--sf-line--indicator)` | — |
| `border-bottom-{value}` | `border-bottom-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-bottom-10` | `border-bottom-width: var(--sf-b0)` | — |
| `border-bottom-0` | `border-bottom-width: var(--sf-0)` | — |
| `border-inline-start-1` | `border-inline-start-width: var(--sf-line--border)` | — |
| `border-inline-start-2` | `border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-inline-start-{value}` | `border-inline-start-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-start-10` | `border-inline-start-width: var(--sf-b0)` | — |
| `border-inline-start-0` | `border-inline-start-width: var(--sf-0)` | — |
| `border-x-1` | `border-inline-end-width: var(--sf-line--border); border-inline-start-width: var(--sf-line--border)` | — |
| `border-x-2` | `border-inline-end-width: var(--sf-line--indicator); border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-x-{value}` | `border-inline-end-width: var(--sf-a{value}); border-inline-start-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-x-10` | `border-inline-end-width: var(--sf-b0); border-inline-start-width: var(--sf-b0)` | — |
| `border-x-0` | `border-inline-end-width: var(--sf-0); border-inline-start-width: var(--sf-0)` | — |
| `border-y-1` | `border-top-width: var(--sf-line--border); border-bottom-width: var(--sf-line--border)` | — |
| `border-y-2` | `border-top-width: var(--sf-line--indicator); border-bottom-width: var(--sf-line--indicator)` | — |
| `border-y-{value}` | `border-top-width: var(--sf-a{value}); border-bottom-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-y-10` | `border-top-width: var(--sf-b0); border-bottom-width: var(--sf-b0)` | — |
| `border-y-0` | `border-top-width: var(--sf-0); border-bottom-width: var(--sf-0)` | — |

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states: none. Example: `sm:border-1`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## Usage

### Scale

| Class | Width at `1rem = 16px` |
| :--- | :--- |
| `border-0` | 0 |
| `border-1` through `border-9` | 1px through 9px in 1px steps |
| `border-10` | 10px |

The scale uses `rem` and grows with the root font size.

### Sides

| Pattern | Affected sides |
| :--- | :--- |
| `border-top-{n}`, `border-bottom-{n}` | Top or bottom side |
| `border-inline-start-{n}`, `border-inline-end-{n}` | Side at the start or end of the line |
| `border-x-{n}` | Both horizontal-axis sides |
| `border-y-{n}` | Top and bottom sides |

### Color and style

The core gives all elements a solid border style, so applying a width class immediately draws a line. The border uses the text color until you apply a [border color](/en/utilities/border/border-color/) class.

```html
<div class="border-1 border-outline-variant radius-surface p-3">Card</div>
<h2 class="border-bottom-2 border-primary">Section</h2>
<blockquote class="border-inline-start-4 border-tertiary p-x-3">Quotation</blockquote>
```

### Core border class

`border` sets the width, color, and style together: `border: var(--sf-px) var(--sf-outline-variant) solid`. This draws a solid one-pixel border in the surface edge color, suitable for cards and panels. The width uses `--sf-px` and stays fixed as the root font size changes. The class supports the `sm:`, `md:`, `lg:`, and `xl:` viewport prefixes and the `hover:` state prefix.

Remove a border with `border-none` from the [border style](/en/utilities/border/border-style/) family. It sets `border-style: none` and has no prefixes. To limit a border to narrow screens, use a prefix on `border` itself.

```html
<div class="border radius-surface p-3">Card with a border</div>
<div class="md:border p-3">Border from md upward</div>
```

## Limitations

- The horizontal sides use logical names: `inline-start` and `inline-end` switch sides in right-to-left writing. For browsers without logical property support, the release sets physical sides based on an ancestor’s `dir="rtl"` attribute.
- The core sets `box-sizing: border-box`, so the border counts toward the element’s size. A thicker border leaves less room for content.
- This family has no state prefixes.

## See also

- [Border color](/en/utilities/border/border-color/)
- [Border style](/en/utilities/border/border-style/)
- [Border radius](/en/utilities/border/border-radius/)
- [Borders](/en/guide/size-and-type/borders-and-radii/#borders)
