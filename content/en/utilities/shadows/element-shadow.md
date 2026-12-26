---
title: "Box shadow"
description: "Apply the shadow for an element’s elevation level: flat, raised, overlay, or modal."
---

# Box shadow

The `shadow-{level}` classes apply a shadow for one of four levels: flat on the page, raised, overlay, or modal. Use them when you need only a shadow. If an element sits above the page, add its surface background too, for example `bg-surface-popup shadow-overlay` (see [Surfaces](/en/guide/colour/surfaces/)).

## Example

### Four surface roles

Each sample lists its shadow class underneath. Switch the site theme: in the dark theme the shadow is shorter and the surface color indicates elevation.

:::example {id="utilities/shadows/element-shadow" label="shadow-flat … shadow-modal"}
:::

### Hover

With `hover:`, the shadow changes on hover. Move the pointer over the card to see it rise.

:::example {id="utilities/shadows/element-shadow-hover" label="hover:shadow-raised"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `shadow-flat` | `--sf-place-shadow: 0 0 transparent; box-shadow: var(--sf-ring-shadow, var(--sf-shadow-flat))` | — |
| `shadow-raised` | `--sf-place-shadow: 0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-overlay` | `--sf-place-shadow: 0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-modal` | `--sf-place-shadow: 0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |

For legacy class names and their replacements, see [How to update a project](/en/guide/connection/updating/#previous-class-names).

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: `hover:`. Example: `hover:shadow-flat`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-ring-shadow` | Set by the theme |
| `--sf-shadow-flat` | `none` |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## Usage

| Class | Level | Use |
| :--- | :--- | :--- |
| `shadow-flat` | Flat | Remove the shadow and define the edge with an `--sf-outline-variant` line |
| `shadow-raised` | Raised | Linked card on hover, header on scroll, handle, or banner |
| `shadow-overlay` | Overlay | Menu, dropdown, popover, tooltip, or notification |
| `shadow-modal` | Modal | Dialog or drawer above a scrim |

Each class draws a shadow using two theme colors: `--sf-shadow-key-color` for the short key shadow and `--sf-shadow-ambient-color` for the broad ambient shadow. Offset and blur use steps on the size scale. For values and component placement, see [Surfaces and shadows](/en/guide/colour/elevation/).

```html
<a class="block bg-surface-card radius-surface p-3 border border-outline-variant hover:shadow-raised transition" href="/catalog/">…</a>
```

## Limitations

- In the dark theme only the short key shadow remains. For raised panels, pair `bg-surface-popup shadow-overlay`: the lighter surface indicates elevation in the dark theme.
- The shadow and [ring](/en/utilities/outline/ring/) both set `box-shadow`. On the same element, the later CSS declaration wins.
- This family has no viewport-width prefixes.

## See also

- [Background color](/en/utilities/background/background-color/)
- [Drop shadow](/en/utilities/shadows/drop-shadow/)
- [Surfaces and shadows](/en/guide/colour/elevation/)
