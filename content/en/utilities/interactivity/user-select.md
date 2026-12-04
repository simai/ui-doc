---
title: "Text selection"
description: "Disable text selection, select an entire block with one click, or restore normal selection."
---

# Text selection

`select-*` classes set `user-select`, which controls whether and how users can select text. Use them to prevent accidental selection on buttons and draggable elements or to let users select a code snippet or number with one click.

## Example

Try selecting text with the mouse in each block. Click the `select-all` block to select its entire contents. The third block disables selection except on the order number marked with `select-text`.

:::example {id="utilities/interactivity/user-select" label="select-none, select-all, select-text, select-auto"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `select-none` | `user-select: none` | — |
| `select-auto` | `user-select: auto` | — |
| `select-text` | `user-select: text` | — |
| `select-contain` | `user-select: contain` | — |
| `select-all` | `user-select: all` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Usage

| Class | Selection |
| :--- | :--- |
| `select-none` | Disabled |
| `select-text` | Enabled, including inside a `select-none` block |
| `select-all` | One click selects the element’s entire contents |
| `select-contain` | A selection started inside stays within the element |
| `select-auto` | Determined by the browser and the parent element |

A command users can copy:

```html
<code class="select-all">npm install simai-framework</code>
```

A clickable card with a selectable number:

```html
<div class="select-none cursor-pointer">
  Order <span class="select-text">4815-1623</span>
</div>
```

## Limitations

- `select-none` cannot prevent copying. The text is still in the page source. Keep ordinary reading text selectable.
- Browser support for `select-contain` varies.
- This family has no breakpoint or state prefixes.

## See also

- [Cursor](/en/utilities/interactivity/cursor/)
