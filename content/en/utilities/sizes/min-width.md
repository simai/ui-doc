---
title: "Minimum width"
description: "Keep an element at least as wide as its parent or content, or remove the automatic minimum width in a flex layout."
---

# Minimum width

Minimum width classes set `min-width`. An element can grow wider than the specified value. A common choice is `min-w-0`, which lets a flex item shrink so long text can be truncated with an ellipsis.

## Examples

### Truncating text in a flex row

By default, a flex item will not shrink below its content width. A long filename stays at full length and pushes the label past the edge. With `min-w-0`, the item shrinks and the text truncates with an ellipsis.

:::example {id="utilities/sizes/min-width" label="min-w-0 in a flex row"}
:::

### Content and parent widths

The dashed outline marks the parent. All samples use `w-0`, so their minimum determines their width. `min-w-min` fits the longest word. `min-w-max` fits the whole line even if it extends beyond the parent. `min-w-fit` fits the line up to the parent’s width. `min-w-full` matches the parent’s width.

:::example {id="utilities/sizes/min-width-content" label="min-w-min, min-w-max, min-w-fit and min-w-full"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `min-w-min` | `min-width: -webkit-min-content; min-width: -moz-min-content; min-width: min-content` | — |
| `min-w-max` | `min-width: -webkit-max-content; min-width: -moz-max-content; min-width: max-content` | — |
| `min-w-fit` | `min-width: -webkit-fit-content; min-width: -moz-fit-content; min-width: fit-content` | — |
| `min-w-full` | `min-width: 100%` | — |
| `min-w-0` | `min-width: 0` | — |
| `min-w-measure-20` | `min-width: var(--sf-measure-20)` | — |
| `min-w-measure-28` | `min-width: var(--sf-measure-28)` | — |
| `min-w-measure-36` | `min-width: var(--sf-measure-36)` | — |
| `min-w-measure-44` | `min-width: var(--sf-measure-44)` | — |
| `min-w-measure-52` | `min-width: var(--sf-measure-52)` | — |
| `min-w-measure-64` | `min-width: var(--sf-measure-64)` | — |
| `min-w-measure-80` | `min-width: var(--sf-measure-80)` | — |
| `min-w-measure-96` | `min-width: var(--sf-measure-96)` | — |

[Conditions](/en/guide/utilities/conditions/): viewport prefixes are `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. State prefixes are unavailable. For example, `sm:min-w-min`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in your project theme rather than on an individual element. See [All tokens](/en/guide/colour/all-tokens/) for the full list.

| Variable | Default value |
|:---|:---|
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |

## Usage

### Choosing a value

- Use `min-w-0` for a flex or grid item containing text that should wrap or truncate.
- Use `min-w-max` for a button or label whose text should stay on one line.
- Use `min-w-full` for an element that should be at least as wide as its parent, such as a table in a scrolling wrapper.

```html
<div class="flex items-center gap-2">
  <img class="w-c0 h-c0" src="file.svg" alt="">
  <div class="flex-1 min-w-0">
    <p class="truncate">A very long filename.pdf</p>
  </div>
  <span>PDF</span>
</div>

<div class="overflow-x-auto">
  <table class="min-w-full">…</table>
</div>
```

### Responsive minimums

A breakpoint prefix applies the class from that viewport width upward.

```html
<div class="min-w-0 md:min-w-max">…</div>
```

## Limitations

- This family has no size scale steps. Use the [width classes](/en/utilities/sizes/width/) to set a specific width.
- Minimum width takes precedence over width and maximum width.
- `min-w-max` and `min-w-full` can make an element wider than its parent, causing horizontal scrolling on narrow screens.
- This family has no state prefixes.

## See also

- [Width](/en/utilities/sizes/width/)
- [Maximum width](/en/utilities/sizes/max-width/)
- [Minimum height](/en/utilities/sizes/min-height/)
- [Text overflow](/en/utilities/typography/text-overflow/)
- [Flexibility](/en/utilities/flex/flexibility/)
