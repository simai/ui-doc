---
title: "Resizing"
description: "Allow or prevent dragging the corner of a text area or block to resize it."
---

# Resizing

`resize-*` classes set `resize`, controlling whether and in which directions users can drag an element’s bottom-right corner. Use them on text areas and scrollable blocks.

## Example

### Text area

Drag the bottom-right corner of a field. The caption below each field shows its class.

:::example {id="utilities/forms/resize" label="resize, resize-x, resize-y, resize-none"}
:::

### Block

A regular block displays a resize handle only if its `overflow` is set to a value other than `visible`.

:::example {id="utilities/forms/resize-block" label="resize on a block with and without overflow-auto"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `resize-none` | `--sf-resize: none; resize: var(--sf-resize)` | — |
| `resize-y` | `--sf-resize: vertical; resize: var(--sf-resize)` | — |
| `resize-x` | `--sf-resize: horizontal; resize: var(--sf-resize)` | — |
| `resize` | `--sf-resize: both; resize: var(--sf-resize)` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Usage

| Class | Direction |
| :--- | :--- |
| `resize` | Along both axes |
| `resize-y` | Vertically only |
| `resize-x` | Horizontally only |
| `resize-none` | Resizing disabled |

A form’s grid usually determines field width, so allow its text areas to resize vertically.

```html
<textarea class="resize-y w-full" rows="4"></textarea>
```

The class stores the chosen value in `--sf-resize` on the element itself and reads it from there.

## Limitations

- A block also needs an [`overflow-*`](/en/utilities/layout/overflow/) class set to `auto`, `hidden`, or `scroll`. A `textarea` already has an appropriate overflow value.
- A user can drag an element with `resize-x` or `resize` beyond its parent’s width. Use `max-w-*` to set a limit.
- Some mobile browsers have no draggable resize handle.
- This family has no breakpoint or state prefixes.

## See also

- [Overflow](/en/utilities/layout/overflow/)
- [Input fields](/en/components/forms/inputs/)
