---
title: "Line height"
description: "Sets line height using a font-size multiplier or a scale value."
---

# Line height

`line-*` classes set line height. Named values such as `line-tight` and `line-relaxed` multiply the font size. Numeric values from `line-1` through `line-12` select a step on the text scale. Use tighter spacing in headings and more space in long paragraphs.

## Example

### Multiplier

Line height scales with font size. The background shows the line height.

:::example {id="utilities/typography/line-height" label="line-none … line-loose"}
:::

### Scale

A scale step sets a line height independent of the element's font size.

:::example {id="utilities/typography/line-height-scale" label="line-1/2 … line-8"}
:::

### Screen width

Resize the viewport. At `md` and wider the lines move farther apart.

:::example {id="utilities/typography/line-height-responsive" label="line-tight md:line-loose"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `line-1/4` | `line-height: var(--sf-text--height-1/4)` | — |
| `line-1/3` | `line-height: var(--sf-text--height-1/3)` | — |
| `line-1/2` | `line-height: var(--sf-text--height-1/2)` | — |
| `line-1` | `line-height: var(--sf-text--height-1)` | — |
| `line-2` | `line-height: var(--sf-text--height-2)` | — |
| `line-3` | `line-height: var(--sf-text--height-3)` | — |
| `line-4` | `line-height: var(--sf-text--height-4)` | — |
| `line-5` | `line-height: var(--sf-text--height-5)` | — |
| `line-6` | `line-height: var(--sf-text--height-6)` | — |
| `line-7` | `line-height: var(--sf-text--height-7)` | — |
| `line-8` | `line-height: var(--sf-text--height-8)` | — |
| `line-9` | `line-height: var(--sf-text--height-9)` | — |
| `line-10` | `line-height: var(--sf-text--height-10)` | — |
| `line-11` | `line-height: var(--sf-text--height-11)` | — |
| `line-12` | `line-height: var(--sf-text--height-12)` | — |

For previous class names and their replacements, see [Updating a project](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/). Screen width prefixes are `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. State prefixes are unavailable. Example: `sm:line-1/4`.

The classes and variables come from the release CSS and update with each release.

## Variables

These classes read theme tokens. Changing a token affects every class, component, and theme style that uses it. Set it in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-text--height-1/4` | `0.75rem` (from `lg`: `var(--sf-b2)`) |
| `--sf-text--height-1/3` | `1rem` (from `lg`: `var(--sf-b6)`) |
| `--sf-text--height-1/2` | `1rem` (from `lg`: `1.25rem`) |
| `--sf-text--height-1` | `var(--sf-c0)` (from `lg`: `var(--sf-c2)`) |
| `--sf-text--height-2` | `var(--sf-c2)` (from `lg`: `var(--sf-c4)`) |
| `--sf-text--height-3` | `var(--sf-c2)` (from `lg`: `var(--sf-c8)`) |
| `--sf-text--height-4` | `var(--sf-c4)` (from `lg`: `var(--sf-d0)`) |
| `--sf-text--height-5` | `var(--sf-c6)` (from `lg`: `var(--sf-d2)`) |
| `--sf-text--height-6` | `var(--sf-c8)` (from `lg`: `var(--sf-d3)`) |
| `--sf-text--height-7` | `var(--sf-d0)` (from `lg`: `var(--sf-d5)`) |
| `--sf-text--height-8` | `var(--sf-d2)` (from `lg`: `var(--sf-d8)`) |
| `--sf-text--height-9` | `var(--sf-d3)` (from `lg`: `var(--sf-e0)`) |
| `--sf-text--height-10` | `var(--sf-d5)` (from `lg`: `var(--sf-e2)`) |
| `--sf-text--height-11` | `var(--sf-d6)` (from `lg`: `var(--sf-e3)`) |
| `--sf-text--height-12` | `var(--sf-d8)` (from `lg`: `var(--sf-e5)`) |
| `--sf-text-height-1/4` | `var(--sf-text--height-1\/4)` |
| `--sf-text-height-1/3` | `var(--sf-text--height-1\/3)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-text-height-2` | `var(--sf-text--height-2)` |
| `--sf-text-height-3` | `var(--sf-text--height-3)` |
| `--sf-text-height-4` | `var(--sf-text--height-4)` |
| `--sf-text-height-5` | `var(--sf-text--height-5)` |
| `--sf-text-height-6` | `var(--sf-text--height-6)` |
| `--sf-text-height-7` | `var(--sf-text--height-7)` |
| `--sf-text-height-8` | `var(--sf-text--height-8)` |
| `--sf-text-height-9` | `var(--sf-text--height-9)` |
| `--sf-text-height-10` | `var(--sf-text--height-10)` |
| `--sf-text-height-11` | `var(--sf-text--height-11)` |
| `--sf-text-height-12` | `var(--sf-text--height-12)` |

Escape the slash in CSS: `var(--sf-text--height-1\/4)`.

## Usage

| Class | Multiplier | Use case |
|:---|:---|:---|
| `line-none` | 1 | single lines, including icons, numbers, and buttons |
| `line-tight` | 1,25 | large headings |
| `line-snug` | 1,375 | subheadings |
| `line-normal` | 1,5 | body text |
| `line-relaxed` | 1,625 | long paragraphs |
| `line-loose` | 2 | loosely spaced text and captions with extra room |

The `text-*` size class sets line height along with font size. A `line-*` step with the same number gives the same line height as `text-*`.

```html
<h1 class="text-10 line-tight">Multiline heading</h1>
<p class="line-relaxed measure">Long article paragraph…</p>
```

## Limitations

- `text-*` and `line-*` set `line-height` in the same cascade layer. At equal specificity, the later rule wins. For tightly spaced headings, use `title-*` or `text-* heading`.
- Some scale steps coincide. `line-1/3` and `line-1/2` share one line height, and `line-2` and `line-3` share another.

## See also

- [Text size](/en/utilities/typography/text-size/)
- [Heading size](/en/utilities/typography/title-size/)
- [Typography](/en/guide/size-and-type/typography/)
