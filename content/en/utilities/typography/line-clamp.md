---
title: "Line clamp"
description: "Limits text to a specified number of lines and adds an ellipsis at the end of the last line."
---

# Line clamp

`line-clamp-*` classes show one to six lines, hide the rest, and add an ellipsis. Use them for descriptions in cards or lists with equal-height items.

## Example

The same text appears with different line limits. `line-clamp-none` removes the limit.

:::example {id="utilities/typography/line-clamp" label="line-clamp-1 … line-clamp-none"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `line-clamp-1` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 1` | — |
| `line-clamp-2` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2` | — |
| `line-clamp-3` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 3` | — |
| `line-clamp-4` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 4` | — |
| `line-clamp-5` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 5` | — |
| `line-clamp-6` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 6` | — |
| `line-clamp-none` | `display: block; overflow: visible; -webkit-box-orient: horizontal; -webkit-line-clamp: unset` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Usage

Apply the class to the block containing the text. For a single line, you can also use `truncate`, which preserves the element's `display` value.

```html
<article class="flex flex-col gap-1">
  <h3 class="line-clamp-2">Product name that might not fit on two lines</h3>
  <p class="line-clamp-3 color-on-surface-variant">Product description…</p>
</article>
```

## Limitations

- The class overrides the element's `display` with `display: -webkit-box`. Wrap the text when using it inside a flex or grid container.
- `line-clamp-none` sets `display: block` regardless of the element's original value.
- Hidden text stays in the markup and remains available to in-page search and screen readers. Provide a link or an expandable section so readers can see the full text.
- This family has no screen width or state prefixes.

## See also

- [Text overflow](/en/utilities/typography/text-overflow/)
- [Text wrapping](/en/utilities/typography/text-wrap/)
