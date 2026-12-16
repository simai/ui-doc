---
title: "Opacity"
description: "Make an entire element translucent, including its contents."
---

# Opacity

`opacity-*` classes set opacity for the entire element: background, text, border, and descendants. Use them to mute an element or reveal it on hover.

## Example

### Scale

Each numeric step represents ten percentage points of opacity. `opacity-3` gives 30% opacity and `opacity-full` gives 100%.

:::example {id="utilities/filters/opacity" label="Opacity levels"}
:::

### On hover

Hover over the button to make it opaque.

:::example {id="utilities/filters/opacity-hover" label="hover:opacity-full"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `opacity-1` | `opacity: var(--sf-opacity-10, 0.1)` | — |
| `opacity-2` | `opacity: var(--sf-opacity-20, 0.2)` | — |
| `opacity-3` | `opacity: var(--sf-opacity-30, 0.3)` | — |
| `opacity-4` | `opacity: var(--sf-opacity-40, 0.4)` | — |
| `opacity-5` | `opacity: var(--sf-opacity-50, 0.5)` | — |
| `opacity-6` | `opacity: var(--sf-opacity-60, 0.6)` | — |
| `opacity-7` | `opacity: var(--sf-opacity-70, 0.7)` | — |
| `opacity-8` | `opacity: var(--sf-opacity-80, 0.8)` | — |
| `opacity-9` | `opacity: var(--sf-opacity-90, 0.9)` | — |
| `opacity-full` | `opacity: 1` | — |
| `opacity-0` | `opacity: 0` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — `hover:`. Example: `hover:opacity-1`.

The classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-opacity-10` | `10%` |
| `--sf-opacity-20` | `20%` |
| `--sf-opacity-30` | `30%` |
| `--sf-opacity-40` | `40%` |
| `--sf-opacity-50` | `50%` |
| `--sf-opacity-60` | `60%` |
| `--sf-opacity-70` | `70%` |
| `--sf-opacity-80` | `80%` |
| `--sf-opacity-90` | `90%` |

## Usage

### Scale

| Class | Token | Opacity level |
| :--- | :--- | ---: |
| `opacity-0` | — | 0 |
| `opacity-1` … `opacity-9` | `--sf-opacity-10` … `--sf-opacity-90` | 10% … 90% |
| `opacity-full` | — | 1 |

### Element opacity or color opacity

`opacity-*` makes all content translucent, including text. For a translucent background with opaque, high-contrast text, use a translucent background role (`bg-*-state-*` or `bg-*-container`).

```html
<button class="opacity-6 hover:opacity-full transition" type="button">Learn more</button>
```

## Limitations

- Even at `opacity-0`, the element occupies space, responds to clicks, can receive focus, and is accessible to screen readers. Add [`pointer-events-none`](/en/utilities/forms/pointer-events/) to ignore pointer input. To hide the element completely, remove it from the layout and the accessibility tree.
- Text loses contrast on a translucent element. Check it in both light and dark themes.
- A value below `1` creates a stacking context.

## See also

- [Element opacity](/en/utilities/filters/filter-opacity/)
- [Opacity](/en/guide/colour/transparency/)
- [Blend mode](/en/utilities/filters/mix-blend-mode/)
