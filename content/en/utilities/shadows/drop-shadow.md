---
title: "Drop shadow"
description: "Cast a shadow that follows the visible shape of an icon, a transparent image, or text."
---

# Drop shadow

The `drop-shadow-{level}` classes apply an elevation shadow using the `drop-shadow()` filter. The shadow follows the visible shape of the element. Use it for icons, SVGs, and images with transparency. For blocks, use an [element shadow](/en/utilities/shadows/element-shadow/).

## Example

### Four surface roles

Each sample lists its shadow class underneath.

:::example {id="utilities/shadows/drop-shadow" label="drop-shadow-flat … drop-shadow-modal"}
:::

### Drop shadows and box shadows

`shadow-overlay` casts a rectangular shadow. `drop-shadow-overlay` follows the shape.

:::example {id="utilities/shadows/drop-shadow-compare" label="shadow-overlay and drop-shadow-overlay"}
:::

### Hover

With `hover:`, the shadow changes on hover. Move the pointer over the star.

:::example {id="utilities/shadows/drop-shadow-hover" label="hover:drop-shadow-overlay"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `drop-shadow-flat` | `box-shadow: none; filter: none` | — |
| `drop-shadow-raised` | `box-shadow: none; filter: drop-shadow(0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-overlay` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-modal` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color))` | — |

For legacy class names and their replacements, see [How to update a project](/en/guide/connection/updating/#previous-class-names).

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: `hover:`. Example: `hover:drop-shadow-flat`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## Usage

These classes use the same levels as [element shadows](/en/utilities/shadows/element-shadow/). The `drop-shadow-flat` class removes the shadow. Use `drop-shadow-raised`, `drop-shadow-overlay`, and `drop-shadow-modal` for raised elements, overlays, and modals. Each shadow layer uses a separate `drop-shadow()` with one of the two theme colors, `--sf-shadow-key-color` and `--sf-shadow-ambient-color`.

```html
<img class="drop-shadow-raised" src="/images/product.png" alt="Headphones">
<svg class="drop-shadow-overlay color-primary" aria-hidden="true">…</svg>
```

## Limitations

- The class removes `box-shadow` from the element, so a drop shadow and an element shadow cannot be combined on the same element.
- The class sets `filter`, overriding other filters on the same element.
- This family has no viewport-width prefixes.

## See also

- [Box shadow](/en/utilities/shadows/element-shadow/)
- [Surfaces and shadows](/en/guide/colour/elevation/)
