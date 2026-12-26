---
title: "Background clip"
description: "Clip an element’s background to its border, padding, content, or text."
---

# Background clip

`bg-clip-*` sets `background-clip`, controlling where the background is visible: behind the border, up to the padding edge, behind the content only, or inside the letters. Use it to keep the background out of a translucent or dashed border, or to fill text with a gradient.

## Example

### Border, padding, and content

All three samples have a dashed border and padding. Only `bg-clip-border` shows the background in the gaps between dashes. With `bg-clip-content`, the padding area remains clear.

:::example {id="utilities/background/background-clip" label="bg-clip-border, bg-clip-padding, and bg-clip-content"}
:::

### Background inside text

`bg-clip-text` keeps the background inside the letters. Make the text color transparent to reveal it.

:::example {id="utilities/background/background-clip-text" label="bg-clip-text with a gradient"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `bg-clip-border` | `background-clip: border-box` | — |
| `bg-clip-padding` | `background-clip: padding-box` | — |
| `bg-clip-content` | `background-clip: content-box` | — |
| `bg-clip-text` | `background-clip: text` | — |

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states: none. Example: `sm:bg-clip-border`.

The class and variable lists come from the release CSS and are updated with each release.

## Usage

### Choosing a utility

| Class | Where the background appears |
| :--- | :--- |
| `bg-clip-border` | Up to the outer border edge (the browser default) |
| `bg-clip-padding` | Up to the inner border edge, leaving the border clear |
| `bg-clip-content` | Behind the content only, excluding padding |
| `bg-clip-text` | Inside the letters only |

### Gradient text

Combine `bg-clip-text` with transparent text and a gradient or image background.

```html
<h2 class="bg-clip-text color-transparent gr-line-2 gr1-primary gr2-tertiary">
  Gradient heading
</h2>
```

### Viewport width

A breakpoint prefix applies at that width and above, for example `md:bg-clip-padding`.

## Limitations

- With `bg-clip-text` and `color-transparent`, the text is invisible without a background image. Check the gradient’s contrast against the page in both light and dark themes.
- This family has no state prefixes.

## See also

- [Background origin](/en/utilities/background/background-origin/)
- [Gradient type](/en/utilities/background/background-gradient-type/)
- [Text color](/en/utilities/text-formatting/text-color/)
