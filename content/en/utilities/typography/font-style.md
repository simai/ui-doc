---
title: "Font style"
description: "Italicizes text or removes italics, for example from an em element."
---

# Font style

`italic` italicizes text. `italic-none` restores upright text. Use these classes when italics are purely visual.

## Example

`italic-none` removes the italics the browser applies to `em`.

:::example {id="utilities/typography/font-style" label="italic and italic-none"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `italic` | `font-style: italic` | — |
| `italic-none` | `font-style: normal` | — |

[Conditions](/en/guide/utilities/conditions/). Screen width and state prefixes are unavailable.

The classes and variables come from the release CSS and update with each release.

## Usage

Use `<em>` for semantic emphasis. Browsers display it in italics, and assistive technology can recognize the emphasis. Use classes for visual styling:

```html
<p class="italic color-on-surface-variant">Illustration caption</p>
<em class="italic-none weight-bold">Bold emphasis instead of italics</em>
```

## Limitations

- If the font lacks an italic face, the browser synthesizes one by slanting the upright face.
- This family has no screen width or state prefixes.

## See also

- [Font weight](/en/utilities/typography/font-weight/)
- [Font family](/en/utilities/typography/font-family/)
