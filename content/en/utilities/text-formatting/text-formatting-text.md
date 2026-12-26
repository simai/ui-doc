---
title: "Text formatting"
description: "Displays text in uppercase, lowercase, or with the first letter of each word capitalized."
---

# Text formatting

These classes change the displayed case while preserving the text in the markup. Use them for labels, buttons, and section headings that call for uppercase.

## Example

The label above each example shows its class.

:::example {id="utilities/text-formatting/text-formatting-text" label="uppercase, lowercase, capitalize, normalcase"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `lowercase` | `text-transform: lowercase` | — |
| `uppercase` | `text-transform: uppercase` | — |
| `capitalize` | `text-transform: capitalize` | — |
| `normalcase` | `text-transform: none` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Usage

Write text in its usual case in the markup and apply uppercase with a class. This preserves the text for copying and screen readers. `normalcase` cancels a transformation applied by a class or inherited from a parent.

```html
<p class="uppercase tracking-wide text-1/2">Section</p>
<h2 class="uppercase">Heading <span class="normalcase">iOS</span></h2>
```

Uppercase letters look denser. Use `tracking-wide` to add letter spacing to short labels.

## Limitations

- `capitalize` uppercases the first letter of every word, including prepositions, and leaves the other letters as written.
- Set `lang` on the document or block so the browser can apply language-specific case rules.
- Long stretches of uppercase text are harder to read. Reserve uppercase for labels and short headings.

## See also

- [Letter spacing](/en/utilities/typography/letter-spacing/)
- [Small caps](/en/utilities/typography/font-variant/)
