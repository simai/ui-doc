---
title: "Element blur"
description: "Apply a light, medium, or strong blur to an element and its contents."
---

# Element blur

`blur-*` classes blur the entire element, including images, text, and background. Use them for image placeholders, a muted background behind a dialog, or a hover effect.

## Example

### Scale

Choose from three blur levels or no blur. `blur` and `blur-medium` have the same effect.

:::example {id="utilities/filters/filter-blur" label="Blur levels"}
:::

### On hover

Hover over the image to bring it into focus.

:::example {id="utilities/filters/filter-blur-hover" label="hover:blur-none"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `blur-small` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-small))` | — |
| `blur-medium` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-medium))` | — |
| `blur-large` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-large))` | — |
| `blur-none` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-none))` | — |

For legacy class names and their replacements, see [Previous class names](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — `hover:`. Example: `hover:blur-small`.

The classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## Usage

### Choose a level

| Class | Token | Radius |
| :--- | :--- | ---: |
| `blur-none` | `--sf-blur-none` | 0 |
| `blur-small` | `--sf-blur-small` | 2px |
| `blur`, `blur-medium` | `--sf-blur-medium` | 4px |
| `blur-large` | `--sf-blur-large` | 8px |

Values assume `1rem = 16px`. [Backdrop blur](/en/utilities/backdrop-filter/backdrop-blur/) uses the same tokens, so a token change affects both families.

### Hover effect

Use `transition` for a smooth filter change:

```html
<img class="blur-large hover:blur-none transition" src="photo.jpg" alt="Photograph">
```

Use `blur-none` to remove a blur applied by a state or viewport prefix.

## Limitations

- Only one filter class takes effect per element. Each filter family (`blur-*`, `brightness-*`, `contrast-*`, `grayscale`, `hue-rotate-*`, `invert`, `saturate-*`, and `sepia`) sets the entire `filter` property and resets the other functions. For `blur-small grayscale`, the rule appearing later in the CSS wins. To combine two filters, apply the second class to a wrapper.
- A `hover:` class also sets the entire filter. On hover it replaces the element’s filter.
- Any value, including `blur-none`, creates a stacking context and a containing block for descendants with `position: fixed`.

## See also

- [Backdrop blur](/en/utilities/backdrop-filter/backdrop-blur/)
- [Opacity](/en/utilities/filters/opacity/)
- [Blend mode](/en/utilities/filters/mix-blend-mode/)
