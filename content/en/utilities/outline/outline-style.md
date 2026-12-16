---
title: "Outline style"
description: "Set a solid, dashed, dotted, or double outline, or remove the outline."
---

# Outline style

The `outline-{style}` classes set `outline-style`. Use them to enable the line style you need or to remove the outline.

## Example

Each sample lists its style class underneath. The `outline-primary outline-offset-2` classes set the color and offset.

:::example {id="utilities/outline/outline-style" label="Outline styles"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `outline-solid` | `outline-style: solid` | — |
| `outline-dashed` | `outline-style: dashed` | — |
| `outline-dotted` | `outline-style: dotted` | — |
| `outline-double` | `outline-style: double` | — |
| `outline-hidden` | `outline-style: hidden` | — |
| `outline-none` | `outline-style: none` | — |

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: none.

The class and variable lists come from the release CSS and are updated with each release.

## Usage

| Class | Line |
| :--- | :--- |
| `outline-solid` | Solid |
| `outline-dashed` | Dashed |
| `outline-dotted` | Dotted |
| `outline-double` | Double line, visible from `outline-3` |
| `outline-none` | No outline |

The default outline style is `none`. Add a style class or the core `outline` class to draw an outline.

```html
<div class="outline-dashed outline-2 outline-outline outline-offset-4">Insertion point</div>
```

## Limitations

- `outline-hidden` has no effect in this release. Browsers discard the declaration because `hidden` is invalid for `outline-style`. Use `outline-none` to remove the outline.
- `outline-none` on a focused element removes the visible focus indicator. Provide another clear indicator before removing it.
- This family has no breakpoint or state prefixes.

## See also

- [Outline width](/en/utilities/outline/outline-width/)
- [Outline color](/en/utilities/outline/outline-color/)
- [Focus](/en/guide/size-and-type/focus/)
