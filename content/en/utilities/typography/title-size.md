---
title: "Heading size"
description: "Applies a heading size with tight line spacing to any element."
---

# Heading size

`title-1` through `title-12` use the same font sizes as the corresponding `text-*` steps, with tighter line heights for large multiline text. `title-7` through `title-12` are larger than `h1` and provide display sizes for banners and hero sections. For a complete heading style with size, family, weight, and spacing, use `sf-h-1` through `sf-h-6`.

## Example

### Scale

The label on the left shows the class.

:::example {id="utilities/typography/title-size" label="title-1 … title-12"}
:::

### Compared with text size

The font sizes match. `title-5` has tighter line spacing.

:::example {id="utilities/typography/title-size-compare" label="text-5 and title-5"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `title-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-title--height-1)` | — |
| `title-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-title--height-2)` | — |
| `title-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-title--height-3)` | — |
| `title-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-title--height-4)` | — |
| `title-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-title--height-5)` | — |
| `title-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-title--height-6)` | — |
| `title-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-title--height-7)` | — |
| `title-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-title--height-8)` | — |
| `title-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-title--height-9)` | — |
| `title-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-title--height-10)` | — |
| `title-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-title--height-11)` | — |
| `title-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-title--height-12)` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Variables

These classes read theme tokens. Changing a token affects every class, component, and theme style that uses it. Set it in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-text--size-1` | `var(--sf-b4)` (from `lg`: `var(--sf-b6)`) |
| `--sf-title--height-1` | `var(--sf-b6)` (from `lg`: `var(--sf-b8)`) |
| `--sf-text--size-2` | `var(--sf-b6)` (from `lg`: `var(--sf-c0)`) |
| `--sf-title--height-2` | `var(--sf-b8)` (from `lg`: `var(--sf-c2)`) |
| `--sf-text--size-3` | `var(--sf-b8)` (from `lg`: `var(--sf-c2)`) |
| `--sf-title--height-3` | `var(--sf-c0)` (from `lg`: `var(--sf-c4)`) |
| `--sf-text--size-4` | `var(--sf-c0)` (from `lg`: `var(--sf-c4)`) |
| `--sf-title--height-4` | `var(--sf-c2)` (from `lg`: `var(--sf-c6)`) |
| `--sf-text--size-5` | `var(--sf-c1)` (from `lg`: `var(--sf-c6)`) |
| `--sf-title--height-5` | `var(--sf-c3)` (from `lg`: `var(--sf-c8)`) |
| `--sf-text--size-6` | `var(--sf-c2)` (from `lg`: `var(--sf-c8)`) |
| `--sf-title--height-6` | `var(--sf-c4)` (from `lg`: `var(--sf-d0)`) |
| `--sf-text--size-7` | `var(--sf-c4)` (from `lg`: `var(--sf-d0)`) |
| `--sf-title--height-7` | `var(--sf-c6)` (from `lg`: `var(--sf-d2)`) |
| `--sf-text--size-8` | `var(--sf-c6)` (from `lg`: `var(--sf-d2)`) |
| `--sf-title--height-8` | `var(--sf-c8)` (from `lg`: `var(--sf-d4)`) |
| `--sf-text--size-9` | `var(--sf-c8)` (from `lg`: `var(--sf-d4)`) |
| `--sf-title--height-9` | `var(--sf-d0)` (from `lg`: `var(--sf-d6)`) |
| `--sf-text--size-10` | `var(--sf-d0)` (from `lg`: `var(--sf-d6)`) |
| `--sf-title--height-10` | `var(--sf-d2)` (from `lg`: `var(--sf-d9)`) |
| `--sf-text--size-11` | `var(--sf-d1)` (from `lg`: `var(--sf-d8)`) |
| `--sf-title--height-11` | `var(--sf-d3)` (from `lg`: `var(--sf-e0)`) |
| `--sf-text--size-12` | `var(--sf-d2)` (from `lg`: `var(--sf-e0)`) |
| `--sf-title--height-12` | `var(--sf-d4)` (from `lg`: `var(--sf-e2)`) |

## Usage

Headings have default sizes. `h1` matches `title-6`, `h2` matches `title-5`, `h3` matches `title-3`, `h4` matches `title-2`, and `h5` and `h6` match `title-1` ([Heading scale](/en/guide/size-and-type/typography/#heading-scale)). Choose the heading level for the document structure. Use `sf-h-1` through `sf-h-6` to give it the appearance of another level. `title-*` changes only font size and line height, as in this banner heading:

```html
<h2 class="title-8 weight-bold">Landing page section heading</h2>
<p class="sf-h-3">Caption styled as a level-three heading</p>
```

The `--sf-heading-{N}--size` and `--sf-heading-{N}--height` tokens set font size and line height for `h1` through `h6`. Override these tokens in the theme to change headings across the project. The `sf-h-1` through `sf-h-6` base classes apply each level's complete heading style, including size, family, weight, and spacing.

## Limitations

- Classes change appearance only. Use `h1` through `h6` to identify headings to screen readers.
- This family has no screen width or state prefixes.

## See also

- [Text size](/en/utilities/typography/text-size/)
- [Line height](/en/utilities/typography/line-height/)
- [Typography](/en/guide/size-and-type/typography/)
