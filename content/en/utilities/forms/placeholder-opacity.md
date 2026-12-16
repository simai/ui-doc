---
title: "Placeholder opacity"
description: "Adjust the opacity of an empty field’s placeholder without changing its color."
---

# Placeholder opacity

`placeholder-opacity-*` classes set the opacity of `::placeholder` text on a scale from `0` to `full`. Use them to mute a placeholder or hide it in a particular state while keeping its role color.

## Example

### Scale

Each field uses `placeholder-primary` at a different opacity. The caption shows the opacity class.

:::example {id="utilities/forms/placeholder-opacity" label="Placeholder opacity scale"}
:::

### Hover and focus

Hover over the first field to make the placeholder opaque. Click the second field to fade its placeholder.

:::example {id="utilities/forms/placeholder-opacity-states" label="hover:placeholder-opacity-* and focus:placeholder-opacity-*"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `placeholder-opacity-1` | `.placeholder-opacity-1::-webkit-input-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1::-moz-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1:-ms-input-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1::-ms-input-placeholder { opacity: var(--sf-opacity-10, 0.1) }; .placeholder-opacity-1::placeholder { opacity: var(--sf-opacity-10, 0.1) }` | — |
| `placeholder-opacity-2` | `.placeholder-opacity-2::-webkit-input-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2::-moz-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2:-ms-input-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2::-ms-input-placeholder { opacity: var(--sf-opacity-20, 0.2) }; .placeholder-opacity-2::placeholder { opacity: var(--sf-opacity-20, 0.2) }` | — |
| `placeholder-opacity-3` | `.placeholder-opacity-3::-webkit-input-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3::-moz-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3:-ms-input-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3::-ms-input-placeholder { opacity: var(--sf-opacity-30, 0.3) }; .placeholder-opacity-3::placeholder { opacity: var(--sf-opacity-30, 0.3) }` | — |
| `placeholder-opacity-4` | `.placeholder-opacity-4::-webkit-input-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4::-moz-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4:-ms-input-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4::-ms-input-placeholder { opacity: var(--sf-opacity-40, 0.4) }; .placeholder-opacity-4::placeholder { opacity: var(--sf-opacity-40, 0.4) }` | — |
| `placeholder-opacity-5` | `.placeholder-opacity-5::-webkit-input-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5::-moz-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5:-ms-input-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5::-ms-input-placeholder { opacity: var(--sf-opacity-50, 0.5) }; .placeholder-opacity-5::placeholder { opacity: var(--sf-opacity-50, 0.5) }` | — |
| `placeholder-opacity-6` | `.placeholder-opacity-6::-webkit-input-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6::-moz-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6:-ms-input-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6::-ms-input-placeholder { opacity: var(--sf-opacity-60, 0.6) }; .placeholder-opacity-6::placeholder { opacity: var(--sf-opacity-60, 0.6) }` | — |
| `placeholder-opacity-7` | `.placeholder-opacity-7::-webkit-input-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7::-moz-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7:-ms-input-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7::-ms-input-placeholder { opacity: var(--sf-opacity-70, 0.7) }; .placeholder-opacity-7::placeholder { opacity: var(--sf-opacity-70, 0.7) }` | — |
| `placeholder-opacity-8` | `.placeholder-opacity-8::-webkit-input-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8::-moz-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8:-ms-input-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8::-ms-input-placeholder { opacity: var(--sf-opacity-80, 0.8) }; .placeholder-opacity-8::placeholder { opacity: var(--sf-opacity-80, 0.8) }` | — |
| `placeholder-opacity-9` | `.placeholder-opacity-9::-webkit-input-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9::-moz-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9:-ms-input-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9::-ms-input-placeholder { opacity: var(--sf-opacity-90, 0.9) }; .placeholder-opacity-9::placeholder { opacity: var(--sf-opacity-90, 0.9) }` | — |
| `placeholder-opacity-full` | `.placeholder-opacity-full::-webkit-input-placeholder { opacity: 1 }; .placeholder-opacity-full::-moz-placeholder { opacity: 1 }; .placeholder-opacity-full:-ms-input-placeholder { opacity: 1 }; .placeholder-opacity-full::-ms-input-placeholder { opacity: 1 }; .placeholder-opacity-full::placeholder { opacity: 1 }` | — |
| `placeholder-opacity-0` | `.placeholder-opacity-0::-webkit-input-placeholder { opacity: 0 }; .placeholder-opacity-0::-moz-placeholder { opacity: 0 }; .placeholder-opacity-0:-ms-input-placeholder { opacity: 0 }; .placeholder-opacity-0::-ms-input-placeholder { opacity: 0 }; .placeholder-opacity-0::placeholder { opacity: 0 }` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: `focus:`, `hover:`. For example: `focus:placeholder-opacity-1`.

These classes and variables come from the release CSS and are updated with each release.

## Variables

These classes read the theme tokens below. A change affects every class, component, and theme setting that uses the token. Set it in the project theme rather than on an individual element. See [All tokens](/en/guide/colour/all-tokens/).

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

`placeholder-opacity-{n}` sets opacity to `n × 10%`. For example, `3` gives 30% and `6` gives 60%. `placeholder-opacity-full` gives 100%, and `placeholder-opacity-0` hides the placeholder.

```html
<input class="placeholder-primary placeholder-opacity-6 focus:placeholder-opacity-3"
       placeholder="Search the catalog">
```

[Placeholder color](/en/utilities/forms/placeholder-color/) sets the underlying color. Opacity applies to that color.

## Limitations

- Browsers supply their own default placeholder opacity. These classes override it, so `placeholder-opacity-full` can make a placeholder more opaque than the default.
- Lower opacity reduces contrast. Below step `6`, placeholder text can be hard to distinguish from the background.
- This family has no breakpoint prefixes.

## See also

- [Placeholder color](/en/utilities/forms/placeholder-color/)
- [Opacity](/en/utilities/filters/opacity/)
