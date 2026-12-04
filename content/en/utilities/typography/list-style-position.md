---
title: "List marker position"
description: "Places a list marker outside or inside the text area."
---

# List marker position

Use `list-outside` to place the marker outside the text area or `list-inside` to place it inside. Choose `list-inside` for a list in a narrow block without left padding.

## Example

The background shows the list area. With `list-inside`, the marker sits in the first line and wrapped lines start beneath the marker.

:::example {id="utilities/typography/list-style-position" label="list-outside and list-inside"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `list-inside` | `list-style-position: inside` | — |
| `list-outside` | `list-style-position: outside` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Usage

The default marker sits outside, and `ul` has padding to make room for it. With `list-inside`, you can remove that padding:

```html
<ul class="list-inside p-0">
  <li>Item in a narrow column</li>
</ul>
```

## Limitations

- With `list-inside`, wrapped lines start below the marker. Keep `list-outside` for long items so the text lines up.
- This family has no screen width or state prefixes.

## See also

- [List marker type](/en/utilities/typography/list-style-type/)
