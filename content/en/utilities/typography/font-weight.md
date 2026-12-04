---
title: "Font weight"
description: "Sets font weight on a scale from 100 to 900 or relative to the parent."
---

# Font weight

Use `weight-1` through `weight-9` for weights from 100 to 900, `regular` and `bold` for normal and bold, and `lighter` and `bolder` for a step lighter or heavier than the parent. Use these classes for headings, emphasis, and labels.

## Example

### Scale

The label above each example shows its class. The difference is visible if the font supports that weight.

:::example {id="utilities/typography/font-weight" label="weight-1 … weight-9"}
:::

### Named and relative weights

`bolder` and `lighter` change the weight relative to the parent.

:::example {id="utilities/typography/font-weight-relative" label="regular, bold, bolder, lighter"}
:::

### Screen width and hover

Resize the viewport. At `md` and wider, the first example becomes bold. Hover over the second example.

:::example {id="utilities/typography/font-weight-conditions" label="md: and hover:"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `weight-regular` | `font-weight: var(--sf-weight--regular)` | — |
| `weight-medium` | `font-weight: var(--sf-weight--medium)` | — |
| `weight-bold` | `font-weight: var(--sf-weight--bold)` | — |

For previous class names and their replacements, see [Updating a project](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/). Screen width prefixes are `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. The state prefix is `hover:`. Example: `sm:weight-regular`.

The classes and variables come from the release CSS and update with each release.

## Variables

These classes read theme tokens. Changing a token affects every class, component, and theme style that uses it. Set it in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-weight--regular` | `400` |
| `--sf-weight--medium` | `500` |
| `--sf-weight--bold` | `700` |

## Usage

| Class | Weight |
|:---|:---|
| `weight-3` | 300, light, for large numbers and headings |
| `weight-4`, `regular` | 400, regular, for body text |
| `weight-5` | 500, medium, for labels and buttons |
| `weight-6` | 600, semibold, for subheadings |
| `weight-7`, `bold` | 700, bold, for headings and emphasis |

```html
<h2 class="weight-6">Subheading</h2>
<p>Total: <span class="weight-7">RUB 12,400</span></p>
```

Use the same weight for each role across the interface. Weight and size together establish hierarchy.

## Limitations

- Browsers display the weights the font supports. An unavailable intermediate weight maps to an available weight.
- `hover:` can change the width of the text along with its weight and shift neighboring elements.

## See also

- [Typography](/en/guide/size-and-type/typography/)
- [Text size](/en/utilities/typography/text-size/)
