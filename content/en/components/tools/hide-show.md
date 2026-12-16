---
title: "Show and hide"
description: "This deprecated component works until 2027-01-01. Use an accordion for collapsible sections or details and summary for a simple disclosure."
profile: reference
---

# Show and hide

:badge[sf-hide-show]{variant=outline scheme=on-surface size=1/2} :badge[1.0.2]{variant=outline scheme=on-surface size=1/2}

SIMAI Framework is retiring `sf-hide-show`. Its appearance and behavior stay the same until 2027-01-01. Its first use on each page is recorded in `SF.deprecations`. For new markup, use the following replacements.

| Previous markup | Replacement |
|:---|:---|
| Collapsible section or group of sections using `sf-hide-show` | [Accordion](/en/components/content/accordion/) |
| Simple show/hide block | Native `details` and `summary` elements |

The following reference covers pages that still use the original markup.

## Example

:::example {id="components/hide-show/overview" label="Show and Hide buttons"}
:::

## Markup

The example above shows the minimum markup: an `sf-hide-show` root containing buttons with the `data-action` attribute and content with the `data-content` attribute.

- `data-action` accepts `show`, `hide`, or `toggle`. Keep the buttons and content inside the same root. A nested `sf-hide-show` controls only its own parts.
- Multiple content elements are shown and hidden together. Without `data-content`, the component treats all descendants except the buttons as content.
- The script writes the current state, `shown` or `hidden`, to the root’s `data-state` attribute.
- The component has no CSS of its own. The native `hidden` attribute hides content, and utilities handle layout.

## Variants

### Buttons

Use separate `show` and `hide` buttons when the actions have different labels. The script hides the button for the completed action and moves focus to the other button. A single `toggle` button stays in place when it changes the state.

:::example {id="components/hide-show/toggle" label="Single toggle button"}
:::

## States

### Hidden

To start with content hidden, set `data-state="hidden"` on the root or `hidden` on the content. This prevents a flash of visible content before the script runs.

:::example {id="components/hide-show/initial-hidden" label="Hidden"}
:::

## Accessibility

- Each button gets `aria-controls` listing the content `id` values and `aria-expanded` reflecting the current state. The script assigns an `id` to content that needs one.
- Hidden content receives the `hidden` attribute, which hides it visually and from screen readers.
- When one of a pair of buttons disappears after activation, focus moves to the other button.
- Name the action or content in the button label. For example, use “Show terms” instead of “More.”

## JavaScript

The script finds `.sf-hide-show` roots on page load and in markup added later. Before each change, the root dispatches a bubbling `sf-hide-show:change` event. Its `detail` contains `action` (`show`, `hide`, or `toggle`), plus `hidden` and `shown` describing the new state. Call `preventDefault()` to cancel the change.

:::example {id="components/hide-show/cancel" label="Cancel a hide action"}
:::

```js
document.querySelector('#filters').addEventListener('sf-hide-show:change', (event) => {
  if (event.detail.hidden && hasUnsavedChanges()) event.preventDefault();
});
```

The component registers the `HideShow` class. Call `new HideShow(root).init()` to initialize a root manually. Its `show()`, `hide()`, and `toggle()` methods change the state and dispatch the same event. `SF.Loader.ready('HideShow', callback)` passes the class to the callback after `sf-loader-init`. The classes `sf-show`, `sf-hide`, and `sf-hide-show-content` are aliases for `data-action="show"`, `data-action="hide"`, and `data-content`, respectively.

## See also

- [Accordion](/en/components/content/accordion/)
