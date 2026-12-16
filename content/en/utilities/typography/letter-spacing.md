---
title: "Letter spacing"
description: "Tightens or loosens the spacing between letters."
---

# Letter spacing

`tracking-*` classes set letter spacing. Use looser tracking for short uppercase labels and tighter tracking for large headings where normal spacing looks too wide.

## Example

The label above each example shows its class.

:::example {id="utilities/typography/letter-spacing" label="Letter spacing scale"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `tracking-tighter` | `letter-spacing: var(--sf-text--tracking-tighter)` | — |
| `tracking-tight` | `letter-spacing: var(--sf-text--tracking-tight)` | — |
| `tracking-wide` | `letter-spacing: var(--sf-text--tracking-wide)` | — |
| `tracking-wider` | `letter-spacing: var(--sf-text--tracking-wider)` | — |
| `tracking-widest` | `letter-spacing: var(--sf-text--tracking-widest)` | — |
| `tracking-normal` | `letter-spacing: var(--sf-text--tracking-no-tracking)` | — |

For previous class names and their replacements, see [Updating a project](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Variables

These classes read theme tokens. Changing a token affects every class, component, and theme style that uses it. Set it in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-text--tracking-tighter` | `-0.05em` |
| `--sf-text--tracking-tight` | `-0.025em` |
| `--sf-text--tracking-wide` | `0.025em` |
| `--sf-text--tracking-wider` | `0.05em` |
| `--sf-text--tracking-widest` | `0.1em` |
| `--sf-text--tracking-no-tracking` | `0em` |

## Usage

Spacing uses `em` units, so it grows with the font size.

```html
<p class="uppercase tracking-wider text-1/2">Section</p>
<h1 class="text-12 tracking-tight">Large heading</h1>
```

`tracking-no-tracking` sets zero letter spacing, for example to cancel tracking inherited from a parent.

## Limitations

- Wide tracking in long paragraphs makes whole words harder to recognize. Reserve it for labels.
- This family has no screen width or state prefixes.

## See also

- [Text formatting](/en/utilities/text-formatting/text-formatting-text/)
- [Text size](/en/utilities/typography/text-size/)
