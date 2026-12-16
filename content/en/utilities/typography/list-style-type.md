---
title: "List marker type"
description: "Displays a bullet or number as the list marker, or removes it."
---

# List marker type

Use `list-disc` for bullets, `list-decimal` for numbers, or `list-none` to hide the marker. Use `list-none` for lists styled as menus, tags, or cards.

## Example

The class changes the marker independently of the tag. The example shows an `ol` with bullets and a `ul` with numbers.

:::example {id="utilities/typography/list-style-type" label="list-disc, list-decimal, list-none"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `list-none` | `list-style-type: none` | — |
| `list-disc` | `list-style-type: disc` | — |
| `list-decimal` | `list-style-type: decimal` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Usage

Choose the tag for its meaning. Use `ol` when the order matters and `ul` otherwise. The class changes only the marker's appearance.

```html
<ul class="list-none p-0 flex gap-2">
  <li>Home</li>
  <li>Catalog</li>
</ul>
```

`list-none` retains the padding reserved for the marker. Remove it with `p-0`.

## Limitations

- Safari with VoiceOver does not announce a list with `list-style-type: none` as a list. Add `role="list"` to the `ul` or `ol` if that announcement matters.
- This family has no screen width or state prefixes.

## See also

- [List marker position](/en/utilities/typography/list-style-position/)
