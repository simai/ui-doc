---
title: "Reference link"
description: "Link to a destination and show a short reference next to it, such as its path, source, or section."
---

# Reference link

:badge[sf-reference-link]{value=1.3.6 variant=outline scheme=on-surface size=1/2}

A reference link shows context such as a path, source, or document number alongside a working link. Use it when readers need to see where they will go. Ordinary inline links and actions without destinations do not need this component.

The element uses [reference link](/en/components/content/reference-link/) classes, also available for static markup without JavaScript.

## Example

:::example {id="smart-components/reference-link/overview" label="Card and borderless link"}
:::

## Markup

Provide a label and destination:

```html
<sf-reference-link label="Guide" text="ui.simai.io/en/guide/" href="https://ui.simai.io/en/guide/"></sf-reference-link>
```

`label` supplies the visible link text. Name the destination. Use `text` for supporting details such as a path, domain, or section number. A working link requires `href`. Without it, the label appears as plain text. Use the `label` and `text` slots to provide markup for either part.

`target` sets the target window and defaults to `_self`. When targeting another window,
the component adds `rel="noopener noreferrer"` automatically. With `target="_blank"`, a new-tab
icon appears after the label, and the words “(opens in a new tab)” in the
page language are added to the accessible name.

## Variants

### Borderless

`appearance` • default `card` • [reference](#attributes)

`appearance` sets the variant:

- `card` gives the link its own border, background, and padding (default).
- `plain` displays a link as wide as its text. Use it inside an existing container, such as a record card field or table cell.

:::example {id="smart-components/reference-link/plain" label="Card and plain variants"}
:::

### Icon

`icon` • default `arrow_forward` • [reference](#attributes)

`icon` sets a leading symbol, defaulting to the `arrow_forward` arrow. Set `icon=""` to omit it, for example when the link already sits beside a label.

:::example {id="smart-components/reference-link/icon" label="Icon"}
:::

### Size

`size` • [reference](#attributes)

`size` (`1/2`, `1`, `2`) matches the height of adjacent form controls.

:::example {id="smart-components/reference-link/sizes" label="Sizes 1/2, 1, and 2"}
:::

### Match the text line

`line` • [reference](#attributes)

`line` (`1/2`, `1`, `2`) aligns a borderless link with a text line of that size. Use it in table cells to preserve row height.

:::example {id="smart-components/reference-link/line" label="Link aligned with text"}
:::

## States

### Disabled

`disabled`, `href` • [reference](#attributes)

`disabled` displays the label as text, removes it from the focus order, and suppresses clicks. Omit `href` when the link has no destination.

:::example {id="smart-components/reference-link/state-disabled" label="Disabled link without a URL"}
:::

## Behavior

### Click

`onClick(handler)` subscribes a handler to the regular `click` event; the
component has no events of its own. Click the link: the example's handler cancels navigation
and writes the URL to the log.

:::example {id="smart-components/reference-link/click" label="Click handler" preview=sandbox log_console=true log_open=false}
:::

## Accessibility

- `label` names the link. Supporting `text` is adjacent and outside its name. If it is essential to understanding the link, set an `aria-label` that conveys both.
- A link that opens in a new tab (`target="_blank"`) announces this itself: the words
  “(opens in a new tab)” are added to its name.
- The icon is decorative and hidden from screen readers.
- `Tab` focuses the link once. `Enter` follows it. Disabled links have `aria-disabled="true"` and stay outside the `Tab` order.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `appearance` | string | `card` | `card`, `inline`, `plain` | card is the reference as its own box: frame, fill and padding, the name on up to two lines, underlined under the pointer and on focus. inline is a link in running text (C147): it flows and wraps with the sentence, takes the size of the text around it and is always underlined; the type icon (icon, none by default) and the record's number (text) in a quiet ink go with the name. plain is the link alone on a line, taking the width of its text, for a reference inside something that is already a box -- a record’s field, a table cell -- underlined under the pointer; with line or size it keeps one line and ends in an ellipsis. |
| `copy` | boolean | no | — | Card only. A trailing “Copy link” icon button copies the full URL using the copy component’s `data-sf-copy` mechanism (C48). Off by default. |
| `disabled` | boolean | no | — | Render an unavailable, non-focusable reference without navigation. |
| `href` | string | empty | — | Real navigation destination. Required for an enabled reference. |
| `icon` | string | `arrow_forward` | — | The type icon before the name. Absent: the arrow in a card, a size or on a line, none in text (inline); empty: no icon at all |
| `label` | string | empty | — | Destination-oriented visible link label. |
| `line` | string | empty | empty, `1/2`, `1`, `2` | Takes the text line of this form size as a link without the card, for a table cell, so the row keeps its control height. |
| `size` | string | empty | empty, `1/2`, `1`, `2` | Form size: the reference becomes a control of that size, for a row of fields or a table cell. Empty keeps the card spacing. |
| `state` | string | empty | empty, `missing`, `forbidden` | `missing` marks a removed destination and `forbidden` marks one the user cannot access. The component suppresses navigation and shows muted text, a broken-link icon, and a localized reason after the name (“removed” or “access denied”). Empty leaves the link active. |
| `target` | string | `_self` | — | Browser navigation target. `_blank` adds `arrow_outward` after the label and a localized “(opens in a new tab)” to the accessible name. |
| `text` | string | empty | — | Compact route, source or number shown beside the label: at the far end of a card or a line, after the name in a quiet ink in text (a record's number). |
| `aria-label` | string | empty | — | Accessible name of the link in place of its visible label, for a label that needs more words out of context. Empty: the label names it. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding element property in camelCase. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
|:---|:---|:---|
| `onClick(handler: function, options?: object\|boolean)` | object | Adds a click listener on the host. |

### Events

The component defines no events of its own. See [Component model](/en/guide/smart-components/model/#base-interface) for events inherited from the base element.

### About this component

| | |
|:---|:---|
| Tag | `<sf-reference-link>`, contract `smart.reference-link`, version `1.3.6` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product verification is pending, and future releases may change the component. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a link. Provide a label or `aria-label`. Keyboard: `Tab`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/reference-link` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-reference-link` |

## See also

- [Class-based reference link](/en/components/content/reference-link/) — the same link in static markup.
