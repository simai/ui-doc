---
title: "Stripe size"
description: "Set the spacing between background stripes from 2 to 5 pixels."
---

# Stripe size

The `stripe-size-{n}` classes set the repeat interval for [stripe patterns](/en/utilities/stripes/stripes/), measured from one line to the next. Each line stays 1px wide. Use wider spacing for a prominent grid and narrower spacing for a dense texture.

## Example

### Scale

Each sample lists its spacing class underneath. The `stripe-1 stripe-primary` classes set the pattern and color.

:::example {id="utilities/stripes/stripes-size" label="stripe-size-1 … stripe-size-4"}
:::

### Viewport width

A viewport prefix applies the class at the specified breakpoint and above. Resize the preview: the grid spacing increases at `md`.

:::example {id="utilities/stripes/stripes-size-responsive" label="Responsive stripe spacing"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `stripe-size-1` | `--sf-stripe--size: var(--sf-space-1/4)` | — |
| `stripe-size-2` | `--sf-stripe--size: var(--sf-space-1/3)` | — |
| `stripe-size-3` | `--sf-stripe--size: var(--sf-space-1/2)` | — |
| `stripe-size-4` | `--sf-stripe--size: var(--sf-space-1)` | — |

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states: none. Example: `sm:stripe-size-1`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-space-1/4` | `0.25rem; from breakpoint lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; from breakpoint lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; from breakpoint lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); from breakpoint lg: var(--sf-b6)` |

Escape the slash in the CSS variable name: `var(--sf-space-1\/4)`.

## Usage

| Class | Spacing at `1rem = 16px` |
| :--- | :--- |
| `stripe-size-1` | 2px |
| `stripe-size-2` | 3px |
| `stripe-size-3` | 4px |
| `stripe-size-4` | 5px |

The spacing uses `rem` and grows with the root font size. The class sets `--sf-stripe--size`.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0"></div>
```

## Limitations

- Without a spacing class, the repeat interval equals the 1px line width and the stripes merge into a solid fill.
- This family has no state prefixes.

## See also

- [Stripes](/en/utilities/stripes/stripes/)
- [Stripe color](/en/utilities/stripes/stripes-color/)
