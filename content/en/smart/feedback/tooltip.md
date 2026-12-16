---
title: "Tooltip"
description: "Render short tooltip text, supporting text, and an arrow for components that control when it appears."
---

# Tooltip

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.5.6]{variant=outline scheme=on-surface size=1/2}

A tooltip shows brief text beside an element, such as a slider thumb’s value, an explanation of a number, or a keyboard shortcut. Its owner, for example a [range slider](/en/smart/forms/range-slider/), detects hover, positions the surface, and shows it.

For a tooltip that opens on hover or focus over a button or field, use the [tooltip classes](/en/components/overlays-media/tooltip/).

## Example

:::example {id="smart-components/tooltip/overview" label="Tooltip surfaces"}
:::

## Markup

Give the surface some text:

```html
<sf-tooltip appearance="dark" arrow="bottom-center" text="Save changes"
  supporting-text="Ctrl + S"></sf-tooltip>
```

`text` sets the main text and `supporting-text` adds an explanation or keyboard shortcut. Keep a tooltip to one or two short sentences. The `text` and `supporting-text` slots replace their respective strings with markup. The `content` slot replaces all content, and the `tail` slot replaces the arrow.

## Variants

### Appearance

`appearance` • default `dark` • [reference](#attributes)

`appearance` selects `dark` (default), a contrasting dark surface visible on any background, or `light`, a borderless light surface that works on a dimmed or colored background but blends into a light one.

:::example {id="smart-components/tooltip/appearance" label="Light and dark surfaces"}
:::

Tooltips use one size for all triggers: 12/16 text and 4 × 8 px padding. The legacy `size` setting has no visual effect. Values other than `1/3` are recorded in `SF.deprecations` until 2027-01-01.

### Arrow position

`arrow` • default `none` • [reference](#attributes)

`arrow` indicates the trigger’s position relative to the tooltip. Use `bottom-center`, `bottom-inline-start`, or `bottom-inline-end` at the bottom, `top-center` at the top, or `inline-start` or `inline-end` along the inline axis. `none` (default) removes the arrow.

:::example {id="smart-components/tooltip/arrow" label="Arrow positions"}
:::

## Behavior

### Tooltip on a trigger

The trigger handles hover and focus. An [icon button](/en/smart/actions/icon-buttons/#attributes) shows its name in a Framework tooltip without extra markup when `tooltip` is set. For a custom tooltip on any trigger, use the `sf-tooltip` classes described in [Tooltip](/en/components/overlays-media/tooltip/) and associate the surface with the trigger using `data-tooltip` and `aria-describedby`.

## Accessibility

- A tooltip supplements the element’s accessible name. For an icon button, `aria-label` provides the name and `aria-describedby` references the tooltip description.
- The owner that shows the surface provides the association: set `role="tooltip"` on the surface and reference its `id` in the trigger’s `aria-describedby`.
- The surface does not receive focus. Use a [popover](/en/smart/overlays/popover/) or dialog for interactive content such as links, buttons, or fields.
- Omit `aria-expanded` and `aria-haspopup` on the trigger. The tooltip is not a controlled popup.
- The decorative arrow is hidden from screen readers.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `appearance` | string | `dark` | `light`, `dark` | Tooltip appearance. dark (default) uses an inverse surface, light uses a raised light surface. |
| `size` | string | `1/3` | `1/3`, `1/2`, `1`, `2`, `3` | Legacy setting with no visual effect (C160 (3), until 2027-01-01). All tooltips use 12/16 text and 4 × 8 padding. Values other than `1/3` are recorded in `SF.deprecations`. |
| `arrow` | string | `none` | `none`, `top-center`, `bottom-center`, `inline-start`, `inline-end`, `bottom-inline-start`, `bottom-inline-end` | Logical position of the tail. |
| `text` | string | empty | — | Short main description. |
| `supporting-text` | string | empty | — | Optional supporting description. |
| `shortcut` | string | empty | — | Button keyboard shortcut (mod+b, shift+/), shown after the label using subdued kbd keycaps. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Template name. |
| `root-class` | string | empty | — | Custom CSS classes for the panel. |
| `root-style` | string | empty | — | Custom styles for the rendered element, for example `max-width: 20rem`. |

Each attribute has a corresponding camelCase property on the element: for example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

No public methods.

### Events

The component has no events of its own. For inherited events, see [Base interface](/en/guide/smart-components/model/#base-interface).

### About this component

| | |
|:---|:---|
| Tag | `<sf-tooltip>`, contract `smart.tooltip` version `1.5.6` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Released and used in products. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a tooltip with a name supplied by the component. Keyboard: `Esc` closes an open tooltip and leaves focus in place. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/tooltip` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-tooltip` |

## See also

- [Tooltip](/en/components/overlays-media/tooltip/) for class-based hover and focus behavior.
- [Popover](/en/smart/overlays/popover/) for interactive popup content.
