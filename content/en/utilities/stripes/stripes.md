---
title: "Stripes"
description: "Fill an element’s background with fine vertical, horizontal, grid, or diagonal lines."
---

# Stripes

The `stripe-1` through `stripe-4` classes draw 1px lines on the element’s background as vertical stripes, horizontal stripes, a grid, or diagonal stripes. Set the color with [stripe color](/en/utilities/stripes/stripes-color/) classes and the spacing with [stripe size](/en/utilities/stripes/stripes-size/) classes. Use them for placeholder backgrounds, drop zones, or graph-paper grids.

## Example

### Patterns

Each sample lists its pattern class underneath. The `stripe-size-4` class sets the spacing. The color is the default.

:::example {id="utilities/stripes/stripes" label="stripe-1 … stripe-4"}
:::

### Viewport width

A viewport prefix applies the class at the specified breakpoint and above. Resize the preview: the stripes start vertical, form a grid at `md`, and run diagonally at `xl`.

:::example {id="utilities/stripes/stripes-responsive" label="Responsive stripe pattern"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `stripe-1` | `background-image: repeating-linear-gradient(90deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |
| `stripe-2` | `background-image: repeating-linear-gradient(0deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |

For legacy class names and their replacements, see [How to update a project](/en/guide/connection/updating/#previous-class-names).

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states: none. Example: `sm:stripe-1`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-stripe--color` | `var(--sf-surface-state-select)` |
| `--sf-px` | `1px` |
| `--sf-stripe--size` | `var(--sf-space-1\/2)` |

## Usage

| Class | Lines |
| :--- | :--- |
| `stripe-1` | Vertical |
| `stripe-2` | Horizontal |
| `stripe-3` | Grid of vertical and horizontal lines |
| `stripe-4` | Diagonal at 135° |

Pair a pattern class with a spacing class. Without spacing, the lines merge into a solid fill.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0 radius-surface">
  Space for a chart
</div>
```

Without a color class, the lines use `surface-inverse`: dark in the light theme and light in the dark theme.

## Limitations

- The default repeat interval equals the line width (1px). Without a `stripe-size-*` class, the element is filled with the stripe color.
- The class sets `background-image`, replacing any background image or gradient on the same element. The background color remains visible between the lines.
- This family has no state prefixes.

## See also

- [Stripe color](/en/utilities/stripes/stripes-color/)
- [Stripe size](/en/utilities/stripes/stripes-size/)
- [Background pattern](/en/utilities/background/background-pattern/)
