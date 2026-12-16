---
title: "Inset ring"
description: "Move the ring inside the element to keep it visible when its container clips overflow."
---

# Inset ring

`ring-inset` draws the [ring](/en/utilities/outline/ring/) inside the element. Use it for list items, cells, and tabs inside an `overflow-hidden` container that would clip an outer ring.

## Example

Item 2 has a ring inside a container that clips overflow. The outer ring is clipped at the container edges, while the inner ring stays fully visible.

:::example {id="utilities/outline/ring-inset" label="ring-2 and ring-2 ring-inset"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `ring-inset` | `--sf-ring-inset: inset` | — |

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: `focus-visible:`, `focus:`, `hover:`. Example: `focus-visible:ring-inset`.

The class and variable lists come from the release CSS and are updated with each release.

## Usage

`ring-inset` changes only the position. Set the width and color with `ring-{n}` and `ring-{color}`. A state prefix moves the ring inside only in that state.

```html
<ul class="overflow-hidden radius-surface border border-outline-variant">
  <li tabindex="0" class="p-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset">Item</li>
</ul>
```

## Limitations

- An inset ring covers the padding and can obscure the edge of unpadded content.
- This family supports `hover:`, `focus:`, and `focus-visible:`. It has no viewport prefixes.

## See also

- [Selection ring](/en/utilities/outline/ring/)
- [Overflow](/en/utilities/layout/overflow/)
