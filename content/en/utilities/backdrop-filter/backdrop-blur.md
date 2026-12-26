---
title: "Backdrop blur"
description: "Blur what is visible behind an element to create a frosted-glass effect."
---

# Backdrop blur

`backdrop-blur-*` classes blur everything behind an element while keeping the element and its contents sharp. Use them for panels and headers over images or scrolling content.

## Example

### Scale

In each sample, the outlined element at the center has the class. The image changes only inside the outline. `backdrop-blur` and `backdrop-blur-medium` have the same effect.

:::example {id="utilities/backdrop-filter/backdrop-blur" label="Backdrop blur levels"}
:::

### On hover

Hover over the image to blur the backdrop inside the outline.

:::example {id="utilities/backdrop-filter/backdrop-blur-hover" label="hover:backdrop-blur-large"}
:::

### Frosted panel

Combine a translucent theme background, backdrop blur, and backdrop saturation on one panel.

:::example {id="utilities/backdrop-filter/backdrop-blur-combined" label="Combine backdrop filters"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `backdrop-blur-small` | `--sf-backdrop-blur: blur(var(--sf-blur-small)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-medium` | `--sf-backdrop-blur: blur(var(--sf-blur-medium)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-large` | `--sf-backdrop-blur: blur(var(--sf-blur-large)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-none` | `--sf-backdrop-blur: blur(var(--sf-blur-none)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |

For legacy class names and their replacements, see [Previous class names](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — `hover:`. Example: `hover:backdrop-blur-small`.

The classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-backdrop-brightness` | Set by the theme |
| `--sf-backdrop-contrast` | Set by the theme |
| `--sf-backdrop-grayscale` | Set by the theme |
| `--sf-backdrop-hue-rotate` | Set by the theme |
| `--sf-backdrop-invert` | Set by the theme |
| `--sf-backdrop-opacity` | Set by the theme |
| `--sf-backdrop-saturate` | Set by the theme |
| `--sf-backdrop-sepia` | Set by the theme |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## Usage

### Choose a level

| Class | Token | Radius |
| :--- | :--- | ---: |
| `backdrop-blur-none` | `--sf-blur-none` | 0 |
| `backdrop-blur-small` | `--sf-blur-small` | 2px |
| `backdrop-blur`, `backdrop-blur-medium` | `--sf-blur-medium` | 4px |
| `backdrop-blur-large` | `--sf-blur-large` | 8px |

Values assume `1rem = 16px`. [Element blur](/en/utilities/filters/filter-blur/) uses the same tokens.

### Frosted panel

Use a translucent background to maintain text contrast while the blur removes fine detail behind the text.

```html
<header class="sticky top-0 bg-surface-container-strong backdrop-blur-large backdrop-saturate-3">…</header>
```

Backdrop filter classes from different families combine on one element. A `hover:` class adds its effect to the others.

## Limitations

- The effect is visible through a transparent or translucent background. An opaque background obscures everything behind it.
- Backdrop filter settings are inherited. A nested `backdrop-*` element also receives the ancestor’s filter functions. For example, `backdrop-sepia` inside `backdrop-blur` applies both sepia and blur.
- Any value creates a stacking context and a containing block for descendants with `position: fixed`.

## See also

- [Element blur](/en/utilities/filters/filter-blur/)
- [Backdrop brightness](/en/utilities/backdrop-filter/backdrop-brightness/)
- [Backdrop saturation](/en/utilities/backdrop-filter/backdrop-saturate/)
