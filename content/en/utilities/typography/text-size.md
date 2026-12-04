---
title: "Text size"
description: "Sets font size and line height together using the text scale."
---

# Text size

`text-*` classes set font size and line height together on a scale from `text-1/4` to `text-12`. `text-1` matches regular body text.

## Example

### Text scale

The label on the left shows the class.

:::example {id="utilities/typography/text-size" label="text-1/4 … text-12"}
:::

### Heading

Pair `heading` with `text-1` through `text-12` to use the tighter heading line height for that step.

:::example {id="utilities/typography/text-size-heading" label="text-6 and text-6 heading"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `text-1/4` | `font-size: var(--sf-text--size-1/4); line-height: var(--sf-text--height-1/4)` | — |
| `text-1/3` | `font-size: var(--sf-text--size-1/3); line-height: var(--sf-text--height-1/3)` | — |
| `text-1/2` | `font-size: var(--sf-text--size-1/2); line-height: var(--sf-text--height-1/2)` | — |
| `text-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-text--height-1); .text-1.heading { line-height: var(--sf-title--height-1) }` | — |
| `text-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-text--height-2); .text-2.heading { line-height: var(--sf-title--height-2) }` | — |
| `text-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-text--height-3); .text-3.heading { line-height: var(--sf-title--height-3) }` | — |
| `text-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-text--height-4); .text-4.heading { line-height: var(--sf-title--height-4) }` | — |
| `text-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-text--height-5); .text-5.heading { line-height: var(--sf-title--height-5) }` | — |
| `text-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-text--height-6); .text-6.heading { line-height: var(--sf-title--height-6) }` | — |
| `text-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-text--height-7); .text-7.heading { line-height: var(--sf-title--height-7) }` | — |
| `text-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-text--height-8); .text-8.heading { line-height: var(--sf-title--height-8) }` | — |
| `text-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-text--height-9); .text-9.heading { line-height: var(--sf-title--height-9) }` | — |
| `text-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-text--height-10); .text-10.heading { line-height: var(--sf-title--height-10) }` | — |
| `text-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-text--height-11); .text-11.heading { line-height: var(--sf-title--height-11) }` | — |
| `text-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-text--height-12); .text-12.heading { line-height: var(--sf-title--height-12) }` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Variables

These classes read theme tokens. Changing a token affects every class, component, and theme style that uses it. Set it in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-text--size-1/4` | `0.625rem` (from `lg`: `var(--sf-b0)`) |
| `--sf-text--height-1/4` | `0.75rem` (from `lg`: `var(--sf-b2)`) |
| `--sf-text--size-1/3` | `0.75rem` (from `lg`: `var(--sf-b2)`) |
| `--sf-text--height-1/3` | `1rem` (from `lg`: `var(--sf-b6)`) |
| `--sf-text--size-1/2` | `0.75rem` (from `lg`: `0.875rem`) |
| `--sf-text--height-1/2` | `1rem` (from `lg`: `1.25rem`) |
| `--sf-text--size-1` | `var(--sf-b4)` (from `lg`: `var(--sf-b6)`) |
| `--sf-text--height-1` | `var(--sf-c0)` (from `lg`: `var(--sf-c2)`) |
| `--sf-text--size-2` | `var(--sf-b6)` (from `lg`: `var(--sf-c0)`) |
| `--sf-text--height-2` | `var(--sf-c2)` (from `lg`: `var(--sf-c4)`) |
| `--sf-text--size-3` | `var(--sf-b8)` (from `lg`: `var(--sf-c2)`) |
| `--sf-text--height-3` | `var(--sf-c2)` (from `lg`: `var(--sf-c8)`) |
| `--sf-text--size-4` | `var(--sf-c0)` (from `lg`: `var(--sf-c4)`) |
| `--sf-text--height-4` | `var(--sf-c4)` (from `lg`: `var(--sf-d0)`) |
| `--sf-text--size-5` | `var(--sf-c1)` (from `lg`: `var(--sf-c6)`) |
| `--sf-text--height-5` | `var(--sf-c6)` (from `lg`: `var(--sf-d2)`) |
| `--sf-text--size-6` | `var(--sf-c2)` (from `lg`: `var(--sf-c8)`) |
| `--sf-text--height-6` | `var(--sf-c8)` (from `lg`: `var(--sf-d3)`) |
| `--sf-text--size-7` | `var(--sf-c4)` (from `lg`: `var(--sf-d0)`) |
| `--sf-text--height-7` | `var(--sf-d0)` (from `lg`: `var(--sf-d5)`) |
| `--sf-text--size-8` | `var(--sf-c6)` (from `lg`: `var(--sf-d2)`) |
| `--sf-text--height-8` | `var(--sf-d2)` (from `lg`: `var(--sf-d8)`) |
| `--sf-text--size-9` | `var(--sf-c8)` (from `lg`: `var(--sf-d4)`) |
| `--sf-text--height-9` | `var(--sf-d3)` (from `lg`: `var(--sf-e0)`) |
| `--sf-text--size-10` | `var(--sf-d0)` (from `lg`: `var(--sf-d6)`) |
| `--sf-text--height-10` | `var(--sf-d5)` (from `lg`: `var(--sf-e2)`) |
| `--sf-text--size-11` | `var(--sf-d1)` (from `lg`: `var(--sf-d8)`) |
| `--sf-text--height-11` | `var(--sf-d6)` (from `lg`: `var(--sf-e3)`) |
| `--sf-text--size-12` | `var(--sf-d2)` (from `lg`: `var(--sf-e0)`) |
| `--sf-text--height-12` | `var(--sf-d8)` (from `lg`: `var(--sf-e5)`) |
| `--sf-title--height-1` | `var(--sf-b6)` (from `lg`: `var(--sf-b8)`) |
| `--sf-title--height-2` | `var(--sf-b8)` (from `lg`: `var(--sf-c2)`) |
| `--sf-title--height-3` | `var(--sf-c0)` (from `lg`: `var(--sf-c4)`) |
| `--sf-title--height-4` | `var(--sf-c2)` (from `lg`: `var(--sf-c6)`) |
| `--sf-title--height-5` | `var(--sf-c3)` (from `lg`: `var(--sf-c8)`) |
| `--sf-title--height-6` | `var(--sf-c4)` (from `lg`: `var(--sf-d0)`) |
| `--sf-title--height-7` | `var(--sf-c6)` (from `lg`: `var(--sf-d2)`) |
| `--sf-title--height-8` | `var(--sf-c8)` (from `lg`: `var(--sf-d4)`) |
| `--sf-title--height-9` | `var(--sf-d0)` (from `lg`: `var(--sf-d6)`) |
| `--sf-title--height-10` | `var(--sf-d2)` (from `lg`: `var(--sf-d9)`) |
| `--sf-title--height-11` | `var(--sf-d3)` (from `lg`: `var(--sf-e0)`) |
| `--sf-title--height-12` | `var(--sf-d4)` (from `lg`: `var(--sf-e2)`) |

Escape the slash in CSS: `var(--sf-text--size-1\/4)`.

## Usage

Text scale steps:

| Class | Use case |
|:---|:---|
| `text-1/4` … `text-1/2` | small labels, counters, and footnotes |
| `text-1` | body text |
| `text-2` … `text-4` | large text and subheadings |
| `text-5` … `text-8` | headings |
| `text-9` … `text-12` | large headings and numbers on storefronts |

Set font size, line height, and weight together for headings:

```html
<h2 class="text-6 heading weight-bold">Section heading</h2>
<p class="text-1">Regular paragraph text.</p>
<span class="text-1/2 color-on-surface-variant">Caption</span>
```

To change the scale across the project, override `--sf-text--size-*` and `--sf-text--height-*` in the theme.

## Limitations

- `text-*` has no screen width prefixes. There is no `md:text-6` class.
- `text-1/3` and `text-1/2` have identical font sizes and line heights.
- `text-*` and `line-*` set `line-height` in the same cascade layer. When combined, the later rule wins.

## See also

- [Heading size](/en/utilities/typography/title-size/)
- [Line height](/en/utilities/typography/line-height/)
- [Typography](/en/guide/size-and-type/typography/)
- [Size scale](/en/guide/size-and-type/scales/#base-unit-and-primitive-scale)
