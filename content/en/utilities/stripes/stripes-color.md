---
title: "Stripe color"
description: "Apply a theme color role to the lines of a striped background."
---

# Stripe color

The `stripe-{color}` classes set the color of lines drawn by the [stripe pattern](/en/utilities/stripes/stripes/) classes. Use subtle colors for a placeholder background and accent colors for a highlighted area.

## Example

Each sample lists its color class underneath. The `stripe-3 stripe-size-4` classes set the pattern and spacing.

:::example {id="utilities/stripes/stripes-color" label="Stripe colors"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `stripe-transparent` | `--sf-stripe--color: var(--sf-transparent)` | — |
| `stripe-current` | `--sf-stripe--color: var(--sf-current)` | — |
| `stripe-inherit` | `--sf-stripe--color: var(--sf-inherit)` | — |

For legacy class names and their replacements, see [How to update a project](/en/guide/connection/updating/#previous-class-names).

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: none.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |

## Usage

| Task | Classes |
| :--- | :--- |
| Prominent lines | `stripe-on-surface`, `stripe-primary`, `stripe-secondary`, `stripe-tertiary` |
| Subtle lines | `stripe-surface-container-strong`, `stripe-primary-container`, `stripe-secondary-container`, `stripe-tertiary-container` |
| Text color | `stripe-current` |
| Hide lines while keeping the pattern class | `stripe-transparent` |

The class sets `--sf-stripe--color`. Without a color class, the lines use `surface-inverse`.

```html
<div class="stripe-4 stripe-size-4 stripe-primary-container h-e0"></div>
```

## Limitations

- `stripe-inherit` takes the variable’s value from the parent, just as an element without a color class does.
- This family has no breakpoint or state prefixes.

## See also

- [Stripes](/en/utilities/stripes/stripes/)
- [Stripe size](/en/utilities/stripes/stripes-size/)
