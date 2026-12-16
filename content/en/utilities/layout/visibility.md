---
title: "Visibility"
description: "Hides an element while preserving its place in the layout, or makes it visible again."
---

# Visibility

The `visible` and `invisible` classes set `visibility`. An invisible element is neither painted nor clickable, but it occupies space, so its neighbors stay in place. Use these classes to toggle visibility without changing the layout.

## Example

In each example, the second block has the class shown in the label. For comparison, the third example uses [`hidden`](/en/utilities/layout/display/), which removes both the element and its space.

:::example {id="utilities/layout/visibility" label="visible, invisible, and hidden"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `visible` | `visibility: visible` | — |
| `invisible` | `visibility: hidden` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:visible`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Hide an element without shifting its neighbors

`invisible` leaves the element’s space empty. Use it when the layout should stay stable, such as for a button that appears after the user makes a selection.

```html
<button type="button" class="invisible">Save</button>
```

### Show an element at selected breakpoints

`visible` overrides `invisible`. A breakpoint prefix applies the class from that viewport width upward:

```html
<div class="invisible md:visible">Visible from md</div>
```

### Choose between invisible, hidden, and sr-only

- `invisible` hides the element and preserves its space.
- [`hidden`](/en/utilities/layout/display/) hides the element and removes its space.
- [`sr-only`](/en/utilities/interactivity/sr-only/) visually hides the element while keeping it available to screen readers.

## Limitations

- `invisible` also hides the element from screen readers and prevents keyboard focus.
- A descendant with `visible` remains visible inside a parent with `invisible`.
- This family has no state variants such as `hover:visible`.

## See also

- [Display](/en/utilities/layout/display/)
- [Visually hidden content](/en/utilities/interactivity/sr-only/)
- [Opacity](/en/utilities/filters/opacity/)
