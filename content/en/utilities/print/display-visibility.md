---
title: "Print visibility"
description: "Change an element’s visibility in print while keeping its on-screen appearance."
---

# Print visibility

`print-invisible` and `print-visible` set `visibility` only in print. Use them to hide menus, buttons, and explanations on paper while preserving the rest of the layout.

## Example

### Hide an element and preserve its space

All elements appear on screen. Open print preview (`Ctrl`+`P` or `Cmd`+`P`). Element 2 with `print-invisible` disappears, leaving a blank space. In the second example, the frame with `print-invisible` disappears except for its descendant with `print-visible`.

:::example {id="utilities/print/display-visibility" label="print-invisible and print-visible"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `print-visible` | `in print: visibility: visible` | — |
| `print-hidden` | `in print: display: none` | — |
| `print-invisible` | `in print: visibility: hidden` | — |
| `print-only` | `on screen: display: none` | — |

For previous class names and their replacements, see [Previous class names](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Usage

### Hide an element in print

`print-hidden` hides an element and its descendants on paper. `print-visible-none` is an alias for `print-invisible`.

```html
<header>
  <nav class="print-hidden">Site menu</nav>
</header>
```

### Show a descendant of a hidden block

`print-visible` restores visibility to a descendant of a block with `print-invisible`. Only that descendant appears in print.

```html
<aside class="print-invisible">
  <p>On-screen note</p>
  <p class="print-visible">Details for printing</p>
</aside>
```

## Limitations

- An invisible element keeps its place on the page. Classes that change `display`, such as `print-block`, hide the element on screen. See [Print display](/en/utilities/print/display-print/).
- This family has no breakpoint or state prefixes.

## See also

- [Print display](/en/utilities/print/display-print/)
- [Visibility](/en/utilities/layout/visibility/)
