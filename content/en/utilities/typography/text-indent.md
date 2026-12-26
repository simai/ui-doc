---
title: "Text indentation"
description: "Indents the first line of a paragraph by a step on the spacing scale."
---

# Text indentation

`indent-*` classes set the first-line indent. Use them for continuous text such as articles, contracts, or books that separate paragraphs with indentation.

## Example

The label above each example shows its class.

:::example {id="utilities/typography/text-indent" label="indent-0 … indent-5"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `indent-0` | `text-indent: var(--sf-0)` | — |
| `indent-1` | `text-indent: var(--sf-space-1)` | — |
| `indent-2` | `text-indent: var(--sf-space-2)` | — |
| `indent-3` | `text-indent: var(--sf-space-3)` | — |
| `indent-4` | `text-indent: var(--sf-space-4)` | — |
| `indent-5` | `text-indent: var(--sf-space-5)` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Variables

These classes read theme tokens. Changing a token affects every class, component, and theme style that uses it. Set it in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-0` | `0` |
| `--sf-space-1` | `var(--sf-b2)` (from `lg`: `var(--sf-b6)`) |
| `--sf-space-2` | `var(--sf-b6)` (from `lg`: `var(--sf-c0)`) |
| `--sf-space-3` | `var(--sf-b6)` (from `lg`: `var(--sf-c2)`) |
| `--sf-space-4` | `var(--sf-c2)` (from `lg`: `var(--sf-c6)`) |
| `--sf-space-5` | `var(--sf-c6)` (from `lg`: `var(--sf-d0)`) |

## Usage

Values come from the `--sf-space-*` scale used for margins and padding. `indent-0` removes indentation, for example from the first paragraph after a heading.

```html
<article>
  <p class="indent-0">First paragraph without an indent.</p>
  <p class="indent-3">Next paragraph with a first-line indent.</p>
</article>
```

## Limitations

- `indent-2` and `indent-3` give the same indentation because `--sf-space-2` and `--sf-space-3` are equal.
- Indentation follows the start of the line. In a right-to-left document it starts on the right.
- This family has no screen width or state prefixes.

## See also

- [Margins](/en/utilities/indents/margin/)
