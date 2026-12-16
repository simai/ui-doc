---
title: "Visually hidden content"
description: "Hide text visually while keeping it available to screen readers, or restore it to view."
---

# Visually hidden content

`sr-only` hides an element visually while keeping it in the accessibility tree so screen readers can read it. `not-sr-only` restores its normal display. Use these classes for icon button labels, headings of visually distinct sections, and instructions for screen reader users.

## Example

The first button displays only “×”. Its “Close window” text is visually hidden with `sr-only`. The second button restores the same text with `not-sr-only`.

:::example {id="utilities/interactivity/sr-only" label="sr-only and not-sr-only"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `sr-only` | `position: absolute !important; width: var(--sf-px) !important; height: var(--sf-px) !important; padding: 0 !important; margin: calc(-1 * var(--sf-px)) !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; border-width: 0 !important` | — |
| `not-sr-only` | `position: static !important; width: auto !important; height: auto !important; padding: 0 !important; margin: 0 !important; overflow: visible !important; clip-path: none !important; white-space: normal !important` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Variables

These classes read the theme tokens below. A change affects every class, component, and theme setting that uses the token. Set it in the project theme rather than on an individual element. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-px` | `1px` |

## Usage

`sr-only` shrinks the element to one pixel, clips its contents, and removes it from the flow so it takes up no space. The element remains in the DOM and reading order.

```html
<button type="button">
  <span aria-hidden="true">×</span>
  <span class="sr-only">Close window</span>
</button>
```

`not-sr-only` reverses `sr-only` on the same element, including when a shared template applies `sr-only`.

| Task | Class |
| :--- | :--- |
| Hide text visually and keep it available to screen readers | `sr-only` |
| Hide content from everyone | [`hidden`](/en/utilities/layout/display/) or the `hidden` attribute |
| Keep content visible but hide it from screen readers | The `aria-hidden="true"` attribute |

## Limitations

- This family has no breakpoint or state prefixes, including `focus:not-sr-only`. Use a custom `:focus` rule for a “Skip to content” link that appears on focus.
- Avoid hiding elements that users can reach with Tab. Focus would move to an invisible element.
- A label with `sr-only` stays visually hidden inside `sf-button`. Its `position: absolute !important` declaration takes precedence over the ordinary `position: relative` declaration in `.sf-button > *`. The label still names the button for screen readers. If the button has no text label, give it an accessible name with `aria-label`.

## See also

- [Display](/en/utilities/layout/display/)
- [Visibility](/en/utilities/layout/visibility/)
- [Focus](/en/guide/size-and-type/focus/)
