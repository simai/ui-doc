---
title: "Border radius"
description: "Round all corners, one side, or an individual corner using the radius scale or a semantic role."
---

# Border radius

The `radius-*` classes set `border-radius` for an entire element, one side, or one corner using the Framework radius scale. Use them to override an element’s role radius or give a custom page block the same rounded corners as components.

## Example

### Scale

The scale runs from square corners to circles. Each sample lists its radius class underneath.

:::example {id="utilities/border/border-radius" label="Radius scale"}
:::

### Semantic radii

`radius-ui` rounds controls, while `radius-surface` rounds blocks. A nested control has a smaller radius than the block that contains it.

:::example {id="utilities/border/border-radius-semantic" label="Semantic radii and aliases"}
:::

### Sides

A side class rounds both corners on one side and leaves the others square.

:::example {id="utilities/border/border-radius-sides" label="Round one side"}
:::

### Corners

A corner class rounds a single corner. The horizontal side uses a logical direction, so the corner switches sides in right-to-left writing.

:::example {id="utilities/border/border-radius-corners" label="Round one corner"}
:::

### Viewport width

A viewport prefix applies the class at the specified breakpoint and above. Resize the preview: the strip has square corners on narrow screens, rounded corners from `md`, and a pill shape from `xl`.

:::example {id="utilities/border/border-radius-responsive" label="Responsive radius"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `radius-{value}` | `border-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-ui` | `border-radius: var(--sf-radius--ui)` | — |
| `radius-surface` | `border-radius: var(--sf-radius--surface)` | — |
| `radius-top-{value}` | `border-start-start-radius: var(--sf-radius-{value}); border-start-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-{value}` | `border-end-start-radius: var(--sf-radius-{value}); border-end-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-start-{value}` | `border-start-start-radius: var(--sf-radius-{value}); border-end-start-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-end-{value}` | `border-start-end-radius: var(--sf-radius-{value}); border-end-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-start-{value}` | `border-start-start-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-end-{value}` | `border-start-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-start-{value}` | `border-end-start-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-end-{value}` | `border-end-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-ui` | `border-start-start-radius: var(--sf-radius--ui); border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-ui` | `border-end-start-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui); border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-start-ui` | `border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-end-ui` | `border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-surface` | `border-start-start-radius: var(--sf-radius--surface); border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-surface` | `border-end-start-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface); border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-start-surface` | `border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-end-surface` | `border-end-end-radius: var(--sf-radius--surface)` | — |

For legacy class names and their replacements, see [How to update a project](/en/guide/connection/updating/#previous-class-names).

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states: none. Example: `sm:radius-0`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-radius-0` | `var(--sf-a0)` |
| `--sf-radius-1/3` | `0.125rem; from breakpoint lg: var(--sf-a2)` |
| `--sf-radius-1/2` | `0.25rem; from breakpoint lg: var(--sf-a4)` |
| `--sf-radius-1` | `var(--sf-a8)` |
| `--sf-radius-2` | `var(--sf-b2); from breakpoint lg: var(--sf-b6)` |
| `--sf-radius-3` | `var(--sf-b6); from breakpoint lg: var(--sf-c2)` |
| `--sf-radius-4` | `var(--sf-c2); from breakpoint lg: var(--sf-c6)` |
| `--sf-radius--ui` | `var(--sf-radius-1\/2)` |
| `--sf-radius--surface` | `var(--sf-radius-1)` |
| `--sf-radius-square` | `0` |
| `--sf-radius-rounded` | `1000px` |

Escape the slash in a CSS variable name: `var(--sf-radius-1\/3)`.

## Usage

### Scale

The first four steps have the same value at every viewport width. Starting with `radius-2`, corners get rounder at `lg` and above.

| Class | Token | Below `lg` | From `lg` |
| :--- | :--- | ---: | ---: |
| `radius-0` | `--sf-radius-0` | 0 | 0 |
| `radius-1/3` | `--sf-radius-1\/3` | 2px | 2px |
| `radius-1/2` | `--sf-radius-1\/2` | 4px | 4px |
| `radius-1` | `--sf-radius-1` | 8px | 8px |
| `radius-2` | `--sf-radius-2` | 12px | 16px |
| `radius-3` | `--sf-radius-3` | 16px | 24px |
| `radius-4` | `--sf-radius-4` | 24px | 32px |
| `radius-rounded` | `--sf-radius-rounded` | 1000px | 1000px |

These values assume `1rem = 16px`. The scale uses `rem`, so corners grow with the root font size.

### Semantic radii

Choose these classes by purpose. Each gets its value from the radius scale.

| Class | Token | Value | Use |
| :--- | :--- | :--- | :--- |
| `radius-ui` | `--sf-radius--ui` | `radius-1/2` (4px) | Small control such as a field, button, or checkbox |
| `radius-surface` | `--sf-radius--surface` | `radius-1` (8px) | Large block such as a card, panel, or modal |

A standard component already uses its semantic radius. Add a radius class to override that value for a particular element.

```html
<section class="bg-surface-container p-3 radius-surface">
  <div class="bg-surface p-2 radius-ui">Nested block</div>
</section>
```

### Sides and corners

Each scale step and semantic radius has side and single-corner variants. The horizontal sides use the logical names `inline-start` and `inline-end`, so they switch sides in right-to-left writing.

| Pattern | Corners rounded |
| :--- | :--- |
| `radius-top-{value}` | Both top corners |
| `radius-bottom-{value}` | Both bottom corners |
| `radius-inline-start-{value}` | Both corners at the start of the line |
| `radius-inline-end-{value}` | Both corners at the end of the line |
| `radius-top-inline-start-{value}` | Top corner at the start of the line |
| `radius-top-inline-end-{value}` | Top corner at the end of the line |
| `radius-bottom-inline-start-{value}` | Bottom corner at the start of the line |
| `radius-bottom-inline-end-{value}` | Bottom corner at the end of the line |

Round the top of the card header and the bottom of the footer to match the card’s corners:

```html
<div class="radius-top-surface">Card header</div>
<div class="radius-bottom-surface">Card footer</div>
```

### Other names

- `radius-square` is equivalent to `radius-0`.

The `radius-round` and `radius-default` classes have been removed. Replace `radius-round` with `radius-rounded`. Replace `radius-default` with `radius-surface` for a block or `radius-ui` for a control.

## Limitations

- Side and corner classes use logical properties such as `border-start-start-radius`. For browsers without support, the release sets physical corners based on an ancestor’s `dir="rtl"` attribute.
- Rounded corners do not clip content. If a child image or background extends beyond them, add `overflow-hidden` to the rounded element.
- This family has no state prefixes. The radius stays the same on hover and focus.

## See also

- [Border width](/en/utilities/border/border-width/)
- [Border color](/en/utilities/border/border-color/)
- [Borders](/en/guide/size-and-type/borders-and-radii/#borders)
