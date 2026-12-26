---
title: "Text overflow"
description: "Clips text that does not fit on one line at the block edge or adds an ellipsis."
---

# Text overflow

These classes control how a line ends when its text overflows. Use `truncate` to show an ellipsis for single-line names, addresses, and filenames.

## Example

`truncate` applies all three settings at once. `t-ellipsis` and `t-clip` require both `overflow-hidden` and `wrap-none` to prevent wrapping.

:::example {id="utilities/typography/text-overflow" label="truncate, t-ellipsis, t-clip"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `truncate` | `overflow: hidden; white-space: nowrap; text-overflow: ellipsis` | — |

For previous class names and their replacements, see [Updating a project](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Usage

`truncate` prevents wrapping, hides overflow, and adds an ellipsis:

```html
<p class="truncate">Very long report filename.xlsx</p>
```

`t-ellipsis` and `t-clip` set only `text-overflow`. Use them when other classes or component styles already control overflow and wrapping.

A flex item normally cannot shrink below its content size, which prevents truncation. Give it `min-w-0`:

```html
<div class="flex gap-2">
  <span class="sf-icon" aria-hidden="true">description</span>
  <span class="truncate min-w-0">Very long report filename.xlsx</span>
</div>
```

## Limitations

- The ellipsis appears only at the end of a single line. Use `line-clamp-*` for multiple lines.
- The hidden text stays in the markup. If readers need the full value, show it in a tooltip or on a separate page.
- This family has no screen width or state prefixes.

## See also

- [Line clamp](/en/utilities/typography/line-clamp/)
- [White space](/en/utilities/typography/white-space/)
- [Overflow](/en/utilities/layout/overflow/)
