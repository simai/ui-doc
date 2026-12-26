---
title: "Line length"
description: "Limits a text block to a readable line length measured in characters."
---

# Line length

`measure-*` classes limit the width of a block to 52, 80, or 96 character units on the width scale. Use them for article paragraphs, descriptions, and forms to keep lines from stretching across wide screens.

## Example

### Values

The background shows the block width.

:::example {id="utilities/typography/text-max-width" label="measure-narrow, measure, measure-wide"}
:::

### Screen width

Resize the viewport. At `lg` and wider, the lines grow longer.

:::example {id="utilities/typography/text-max-width-responsive" label="measure-narrow lg:measure-wide"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `measure` | `max-width: var(--sf-measure-80)` | — |
| `measure-wide` | `max-width: var(--sf-measure-96)` | — |
| `measure-narrow` | `max-width: var(--sf-measure-52)` | — |
| `measure-20` | `max-width: var(--sf-measure-20)` | — |
| `measure-28` | `max-width: var(--sf-measure-28)` | — |
| `measure-36` | `max-width: var(--sf-measure-36)` | — |
| `measure-44` | `max-width: var(--sf-measure-44)` | — |
| `measure-52` | `max-width: var(--sf-measure-52)` | — |
| `measure-64` | `max-width: var(--sf-measure-64)` | — |
| `measure-80` | `max-width: var(--sf-measure-80)` | — |
| `measure-96` | `max-width: var(--sf-measure-96)` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width prefixes are `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. State prefixes are unavailable. Example: `sm:measure`.

The classes and variables come from the release CSS and update with each release.

## Variables

These classes read theme tokens. Changing a token affects every class, component, and theme style that uses it. Set it in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |

## Usage

Widths come from the `--sf-measure-*` scale. Each character unit is half the base text size (`--sf-measure--char`), and each step spans a set number of units. The limit scales with text size, density, and browser font size to keep the character count consistent.

| Class | Width | At a text size of 16 | Use case |
|:---|:---|:---|:---|
| `measure-narrow` | `--sf-measure-52` | 416 px | narrow columns, captions, and text beside an image |
| `measure` | `--sf-measure-80` | 640 px | body text |
| `measure-wide` | `--sf-measure-96` | 768 px | reference text and tables embedded in body text |

For the other steps (20, 28, 36, 44, and 64 character units), set the block width with [`w-measure-*`, `max-w-measure-*`, or `min-w-measure-*`](/en/utilities/sizes/width/).

```html
<article class="measure">
  <p>Article paragraph…</p>
</article>
```

## Limitations

- The class sets only `max-width`. To center the block, add `m-inline-auto` margins or use the parent layout.
- The actual character count can differ in text with wide letters or in a monospace font.

## See also

- [Text size](/en/utilities/typography/text-size/)
- [Maximum width](/en/utilities/sizes/max-width/)
