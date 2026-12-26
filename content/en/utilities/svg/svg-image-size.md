---
title: "SVG image size"
description: "Set icon width and height on the text size scale."
---

# SVG image size

`svg-*` classes set an element’s width and height on the text size scale. For example, `svg-3` matches the font size of `text-3`. Use the same step for an SVG icon and the text beside it.

## Example

### Scale

Steps from `svg-1/4` to `svg-12`.

:::example {id="utilities/svg/svg-image-size" label="Size scale"}
:::

### Beside text

An icon and text at the same step use the same size.

:::example {id="utilities/svg/svg-image-size-text" label="svg-* beside text-*"}
:::

### Viewport width

A viewport prefix applies at the specified width and above. Resize the viewport: the icon grows at `md` and again at `xl`.

:::example {id="utilities/svg/svg-image-size-responsive" label="Responsive icon size"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `svg-1/4` | `width: var(--sf-text-size-1/4); height: var(--sf-text-size-1/4); line-height: var(--sf-text-height-1/4)` | — |
| `svg-1/3` | `width: var(--sf-text-size-1/3); height: var(--sf-text-size-1/3); line-height: var(--sf-text-height-1/3)` | — |
| `svg-1/2` | `width: var(--sf-text-size-1/2); height: var(--sf-text-size-1/2); line-height: var(--sf-text-height-1/2)` | — |
| `svg-1` | `width: var(--sf-text-size-1); height: var(--sf-text-size-1); line-height: var(--sf-text-height-1)` | — |
| `svg-2` | `width: var(--sf-text-size-2); height: var(--sf-text-size-2); line-height: var(--sf-text-height-2)` | — |
| `svg-3` | `width: var(--sf-text-size-3); height: var(--sf-text-size-3); line-height: var(--sf-text-height-3)` | — |
| `svg-4` | `width: var(--sf-text-size-4); height: var(--sf-text-size-4); line-height: var(--sf-text-height-4)` | — |
| `svg-5` | `width: var(--sf-text-size-5); height: var(--sf-text-size-5); line-height: var(--sf-text-height-5)` | — |
| `svg-6` | `width: var(--sf-text-size-6); height: var(--sf-text-size-6); line-height: var(--sf-text-height-6)` | — |
| `svg-7` | `width: var(--sf-text-size-7); height: var(--sf-text-size-7); line-height: var(--sf-text-height-7)` | — |
| `svg-8` | `width: var(--sf-text-size-8); height: var(--sf-text-size-8); line-height: var(--sf-text-height-8)` | — |
| `svg-9` | `width: var(--sf-text-size-9); height: var(--sf-text-size-9); line-height: var(--sf-text-height-9)` | — |
| `svg-10` | `width: var(--sf-text-size-10); height: var(--sf-text-size-10); line-height: var(--sf-text-height-10)` | — |
| `svg-11` | `width: var(--sf-text-size-11); height: var(--sf-text-size-11); line-height: var(--sf-text-height-11)` | — |
| `svg-12` | `width: var(--sf-text-size-12); height: var(--sf-text-size-12); line-height: var(--sf-text-height-12)` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:svg-1/4`.

The classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-text-size-1/4` | `var(--sf-text--size-1\/4)` |
| `--sf-text-height-1/4` | `var(--sf-text--height-1\/4)` |
| `--sf-text-size-1/3` | `var(--sf-text--size-1\/3)` |
| `--sf-text-height-1/3` | `var(--sf-text--height-1\/3)` |
| `--sf-text-size-1/2` | `var(--sf-text--size-1\/2)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-text-size-1` | `var(--sf-text--size-1)` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-text-size-2` | `var(--sf-text--size-2)` |
| `--sf-text-height-2` | `var(--sf-text--height-2)` |
| `--sf-text-size-3` | `var(--sf-text--size-3)` |
| `--sf-text-height-3` | `var(--sf-text--height-3)` |
| `--sf-text-size-4` | `var(--sf-text--size-4)` |
| `--sf-text-height-4` | `var(--sf-text--height-4)` |
| `--sf-text-size-5` | `var(--sf-text--size-5)` |
| `--sf-text-height-5` | `var(--sf-text--height-5)` |
| `--sf-text-size-6` | `var(--sf-text--size-6)` |
| `--sf-text-height-6` | `var(--sf-text--height-6)` |
| `--sf-text-size-7` | `var(--sf-text--size-7)` |
| `--sf-text-height-7` | `var(--sf-text--height-7)` |
| `--sf-text-size-8` | `var(--sf-text--size-8)` |
| `--sf-text-height-8` | `var(--sf-text--height-8)` |
| `--sf-text-size-9` | `var(--sf-text--size-9)` |
| `--sf-text-height-9` | `var(--sf-text--height-9)` |
| `--sf-text-size-10` | `var(--sf-text--size-10)` |
| `--sf-text-height-10` | `var(--sf-text--height-10)` |
| `--sf-text-size-11` | `var(--sf-text--size-11)` |
| `--sf-text-height-11` | `var(--sf-text--height-11)` |
| `--sf-text-size-12` | `var(--sf-text--size-12)` |
| `--sf-text-height-12` | `var(--sf-text--height-12)` |

In CSS, escape the slash in the name, as in `var(--sf-text-size-1\/4)`.

## Usage

### Steps

`svg-{step}` reads its width and height from `--sf-text-size-{step}`, the same token that sets the font size for `text-{step}`. The icon stays aligned with the text when the text scale changes.

```html
<span class="flex items-center gap-1 text-2">
  <svg class="svg-2 fill-current" viewBox="0 0 24 24" aria-hidden="true">…</svg>
  Favorites
</span>
```

The class sizes any element, including an `<img>` that loads an SVG file.

## Limitations

- The class sets width and height to the same value. An icon with a different aspect ratio fits inside that square according to its `viewBox`.
- The class also sets the text step’s `line-height`. This does not affect the `<svg>` element itself.
- This family has no state prefixes.

## See also

- [Fill color](/en/utilities/svg/svg-fill-color/)
- [Stroke width](/en/utilities/svg/svg-stroke-width/)
