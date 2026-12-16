---
title: "Content"
description: "Shows or removes ::before and ::after pseudo-elements by setting their content to an empty string or none."
---

# Content

These classes set `content` on `::before` and `::after`. Use `*-none` to remove a component's decorative pseudo-element, or `*-empty` to show one drawn with just a background, border, or dimensions.

## Example

The `demo-badge` and `demo-dot` styles draw a `::before` pseudo-element. `before-none` removes the “New” badge. `before-empty` shows the dot. Without `content`, the pseudo-element does not appear.

:::example {id="utilities/typography/content" label="before-none and before-empty"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `before-none` (`.before-none::before`) | `content: none` | — |
| `after-none` (`.after-none::after`) | `content: none` | — |
| `before-empty` (`.before-empty::before`) | `content: ''` | — |
| `after-empty` (`.after-empty::after`) | `content: ''` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Usage

A pseudo-element appears only when it has `content`. An empty string (`''`) creates one without text. Your styles determine its appearance:

```css
.status::before {
  display: inline-block;
  inline-size: 0.5rem;
  block-size: 0.5rem;
  border-radius: 50%;
  background-color: var(--sf-success);
}
```

```html
<span class="status before-empty">Online</span>
```

`before-none` and `after-none` remove a pseudo-element added by a component or project style without changing the original style.

## Limitations

- These classes set only `content`. Use your own styles for size, color, and position.
- Screen readers may announce text in `content`. Keep meaningful text in the markup and reserve pseudo-elements for decoration.
- An unlayered style that sets `content` overrides these classes in the utilities layer.

## See also

- [Cascade layers](/en/guide/colour/cascade-layers/)
