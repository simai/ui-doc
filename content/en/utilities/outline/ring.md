---
title: "Selection ring"
description: "Draw a ring around an element with a shadow and set its width and color without changing the element’s size."
---

# Selection ring

The `ring-{n}` classes draw a solid ring around an element using `box-shadow`. The `ring-{color}` classes set its color. The ring takes up no space and leaves its neighbors in place. Use it to mark a selected plan, card, or color swatch.

The Framework draws keyboard focus consistently across elements. Leave this to the Framework instead of drawing focus with ring classes (see [Focus](/en/guide/size-and-type/focus/)).

## Example

### Width

Each sample lists its width class underneath. The `ring-primary` class sets the color.

:::example {id="utilities/outline/ring" label="ring-0 … ring-4"}
:::

### Color

Each sample lists its color class underneath. The `ring-2` class sets the width.

:::example {id="utilities/outline/ring-color" label="Ring colors"}
:::

### States

A ring without a prefix marks a selected element. Use `hover:` to show the ring only under the pointer. Hover over the second card.

:::example {id="utilities/outline/ring-states" label="Selection and hover:"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `ring-{value}` | `--sf-ring-color: var(--sf-{value})` | `transparent`, `current`, `outline` |
| `ring-outline-variant` | `--sf-ring-color: var(--sf-outline-variant)` | — |
| `ring-surface-{value}` | `--sf-ring-color: var(--sf-surface-{value})` | `page`, `area`, `veil`, `inverse` |
| `ring-{value}-container` | `--sf-ring-color: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-{value}-container-strong` | `--sf-ring-color: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-on-surface` | `--sf-ring-color: var(--sf-on-surface)` | — |
| `ring-on-surface-variant` | `--sf-ring-color: var(--sf-on-surface-variant)` | — |
| `ring-{value}` | `--sf-ring-color: var(--sf-{value}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{value}` | `--sf-ring-offset-color: var(--sf-{value})` | `transparent`, `current`, `outline` |
| `ring-offset-outline-variant` | `--sf-ring-offset-color: var(--sf-outline-variant)` | — |
| `ring-offset-surface-{value}` | `--sf-ring-offset-color: var(--sf-surface-{value})` | `page`, `area`, `veil`, `inverse` |
| `ring-offset-{value}-container` | `--sf-ring-offset-color: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{value}-container-strong` | `--sf-ring-offset-color: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-on-surface` | `--sf-ring-offset-color: var(--sf-on-surface)` | — |
| `ring-offset-on-surface-variant` | `--sf-ring-offset-color: var(--sf-on-surface-variant)` | — |
| `ring-offset-{value}` | `--sf-ring-offset-color: var(--sf-{value}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-1` | `--sf-ring-offset-width: var(--sf-line--border)` | — |
| `ring-offset-2` | `--sf-ring-offset-width: var(--sf-line--indicator)` | — |
| `ring-offset-3` | `--sf-ring-offset-width: var(--sf-a3)` | — |
| `ring-offset-4` | `--sf-ring-offset-width: var(--sf-a4)` | — |
| `ring-offset-0` | `--sf-ring-offset-width: var(--sf-0)` | — |
| `ring-1` | `--sf-ring-width: var(--sf-line--border); --sf-ring-shadow:
        var(--sf-ring-inset, ) 0 0 0
        calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px))
        color-mix(
            in srgb,
            transparent,
            var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus)))
            calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%)
        ),
        0 0 0 var(--sf-ring-offset-width, 0px)
        var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |
| `ring-2` | `--sf-ring-width: var(--sf-line--indicator); --sf-ring-shadow:
        var(--sf-ring-inset, ) 0 0 0
        calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px))
        color-mix(
            in srgb,
            transparent,
            var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus)))
            calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%)
        ),
        0 0 0 var(--sf-ring-offset-width, 0px)
        var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |
| `ring-0` | `--sf-ring-width: var(--sf-0); --sf-ring-shadow:
        var(--sf-ring-inset, ) 0 0 0
        calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px))
        color-mix(
            in srgb,
            transparent,
            var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus)))
            calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%)
        ),
        0 0 0 var(--sf-ring-offset-width, 0px)
        var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |

For legacy class names and their replacements, see [How to update a project](/en/guide/connection/updating/#previous-class-names).

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: `focus-visible:`, `focus:`, `hover:`. Example: `focus-visible:ring-transparent`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-surface-veil` | `light-dark(var(--sf-black--alfa-8), var(--sf-white--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |
| `--sf-ring-inset` | Set by the theme |
| `--sf-focus--color` | `var(--sf-focus)` |
| `--sf-focus` | `light-dark(var(--sf-primary-50), var(--sf-primary-90))` |
| `--sf-ring--alpha` | Set by the theme |
| `--sf-ring--alfa` | Set by the theme |
| `--sf-place-shadow` | Set by the theme |

## Usage

### Building a ring

| Task | Classes |
| :--- | :--- |
| Width | `ring-1` through `ring-4` draw a 1–4px ring. `ring-0` removes it |
| Color | `ring-primary`, `ring-error`, `ring-outline`, and other roles |
| Ring inside the element | [`ring-inset`](/en/utilities/outline/ring-inset/) |
| Opacity | [`ring-opacity-*`](/en/utilities/outline/ring-opacity/) |

Set width and color together. Without a color class, no ring appears.

```html
<div class="ring-2 ring-primary radius-surface">Selected plan</div>
```

### When the ring appears

| Prefix | When it applies |
| :--- | :--- |
| `hover:` | When the pointer hovers over the element |
| `focus-visible:`, `focus:` | On focus. The Framework draws its own focus indicator, so avoid adding a ring over it |

### Combining a ring and shadow

A ring uses `box-shadow`. A ring class and an [element shadow](/en/utilities/shadows/element-shadow/) class on the same element override each other. The later CSS declaration wins. For a card with a shadow and selection ring, add a wrapper or highlight it with an [`outline-*`](/en/utilities/outline/outline-color/) class.

## Limitations

- Without a color class, the core ring color variable is empty. The text color does not serve as a fallback, so the ring is invisible.
- In this release, `ring-offset-{n}` adds the offset width to the ring without creating a gap. The `ring-offset-{color}` color sits underneath the ring and is hidden. `ring-offset-0` removes the entire ring. For a visible gap, use an outline with [`outline-offset-*`](/en/utilities/outline/outline-offset/).
- This family has no viewport-width prefixes.

## See also

- [Inset ring](/en/utilities/outline/ring-inset/)
- [Ring opacity](/en/utilities/outline/ring-opacity/)
- [Outline color](/en/utilities/outline/outline-color/)
- [Focus](/en/guide/size-and-type/focus/)
