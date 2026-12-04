---
title: "Tags"
description: "Display a short category, filter, selection, or status label with optional toggling and removal."
---

# Tags

:badge[sf-tag]{variant=outline scheme=on-surface size=1/2} :badge[1.13.2]{variant=outline scheme=on-surface size=1/2}

A tag displays a short category, selected value, filter, or status. It can be static, toggle on activation, or include a separate remove button. For a noninteractive marker next to an object, use a [badge](/en/smart/feedback/badges/).

The element uses [tag classes](/en/components/content/tags/), also available in static markup without JavaScript.

## Example

:::example {id="smart-components/tags/overview" label="Filters" preview=sandbox log="change sf-tag-close" log_console=true log_open=false}
:::

## Markup

A tag needs a label:

```html
<sf-tag text="Design"></sf-tag>
```

`text` supplies the visible label. Replace individual parts with markup in the `leading`, `text`, `count`, `avatar`, and `close` slots. Decorative content must stay outside the `Tab` order. The `close` slot contains exactly one native button with an accessible name.

## Variants

### Content

`kind`, `count`, `icon` • [reference](#attributes)

`kind` sets content and behavior:

- `default` displays a label and optional `count`. A bare `<sf-tag>` is a regular tag like its class-based counterpart.
- `checkbox` displays an explicitly enabled toggle with a checkmark.
- `icon` places the `icon` before the label.
- `color` adds a swatch styled by a background utility in `color-class`.
- `avatar` displays an image from `avatar-image-url` or initials from `avatar-text`.

:::example {id="smart-components/tags/kinds" label="Five kinds of tags"}
:::

### Status

`status` • [reference](#attributes)

`status` uses the shared vocabulary: `info`, `success`, `warning`, or `error`. Omitting it leaves the tag neutral.

:::example {id="smart-components/tags/status" label="Status"}
:::

### Appearance

`appearance` • default `default` • [reference](#attributes)

Use `appearance` to style a neutral tag on a background: `default`, `surface` for a light fill with a border, or `ghost` for a fill only on hover. Status tags use their semantic color without an appearance override.

:::example {id="smart-components/tags/appearance" label="Default, surface, and ghost variants"}
:::

### Size

`size` • default `1/2` • [reference](#attributes)

`size` accepts `1/3`, `1/2`, `1`, `2`, or `3` and defaults to `1/2`. The close button aligns with the label line without increasing tag height. Its target stays 24 × 24 px, while the close icon scales with the tag.

:::example {id="smart-components/tags/sizes" label="Sizes from 1/3 to 3"}
:::

### Density

`spacing` • default `normal` • [reference](#attributes)

`spacing` (`compact`, `normal`, `comfortable`, `spacious`) adjusts vertical padding as on buttons.

:::example {id="smart-components/tags/spacing" label="Four spacing settings"}
:::

### Count and removal

`count`, `closable`, `icon` • [reference](#attributes)

`count` displays a number after a `default` tag’s label. `closable` adds a separate remove button. Tags of kind `icon`, `color`, and `avatar` have it by default. Set `closable="false"` to hide it. For `checkbox` and `default`, explicitly set `closable` to show it.

:::example {id="smart-components/tags/count-close" label="Count and removal"}
:::

### Inline

`inline`, `line` • [reference](#attributes)

`inline` places the tag on another control’s text line without vertical padding. In a table cell, set `line` (`1/2`, `1`, `2`). The tag becomes one step smaller to fit a text line of that size without increasing row height.

:::example {id="smart-components/tags/inline" label="Inline tag"}
:::

## States

### Selected

`active`, `kind` • [reference](#attributes)

`active` sets the selected state for `kind="checkbox"`.

:::example {id="smart-components/tags/state-active" label="Checkbox tags with and without active"}
:::

### Disabled

`disabled` • [reference](#attributes)

`disabled` suppresses activation, toggling, removal, and their events.

:::example {id="smart-components/tags/state-disabled" label="Disabled tags"}
:::

## Behavior

### Selection

A `kind="checkbox"` tag is a toggle button. Activating it changes `active` and dispatches a bubbling `change` event. `event.detail.active` gives the new state and `event.target` is the tag.

:::example {id="smart-components/tags/filter" label="Article filter" preview=sandbox log="change" log_open=false}
:::

### Removal

Activating the remove button dispatches a bubbling `sf-tag-close` event with empty `event.detail` and the tag as `event.target`. The application removes the tag after accepting the request.

```js
tags.addEventListener('sf-tag-close', (event) => {
  removeValue(event.target.getAttribute('text'));
  event.target.remove();
});
```

The second row in the [example](#example) uses this pattern. Closing a tag removes it and moves focus to the nearest tag with a button.

The `onToggle()` and `onClose()` methods perform the same operations from script: toggle the tag or request removal.

### Open an item from a tag

On any kind except `checkbox`, `interactive` turns the label into a button and keeps the remove button separate. A filter chip can use the label to open its condition menu and the close button to remove the filter. A tag’s `click` handler receives label clicks, while the close button dispatches `sf-tag-close`.

## Accessibility

- A static tag is plain text and receives no focus. Only native buttons enter the `Tab` order: a toggle, an interactive label, or a remove button.
- A toggle reports its state with `aria-pressed`. Its visible label supplies the name. Set `aria-label` to clarify an abbreviation.
- Give each remove button a specific `close-label`, such as “Remove Boston.” The localized default (“Remove” in English) does not identify the tag.
- `Enter` and Space activate the focused button. The keyboard focus indicator preserves tag dimensions.
- After removal, focus a neighboring tag or the field where the value was selected.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `kind` | string | `default` | `checkbox`, `icon`, `default`, `color`, `avatar` | What the tag carries: nothing but its label (default, the plain tag, as the class twin starts: owner decision C280), a checkbox (the filter toggle, written explicitly), an icon, a colour or an avatar. The compatibility input quantity is still accepted and means default. Until 2027-01-01 a tag without kind that a page uses as a toggle (its change listened to, or in an sf-tag-group that selects) keeps toggling and is noted in SF.deprecations. |
| `status` | string | empty | empty, `info`, `success`, `warning`, `error` | What the tag reports, in the shared status vocabulary, for a tag a person presses or removes (interactive or closable): the same hue as the badge of that status. On a tag that is neither, the status draws the tonal badge of that status instead (owner decision C140 (6)). Leave it empty for a tag that reports nothing. |
| `appearance` | string | `default` | `default`, `outline`, `ghost`, `surface` | Visual appearance, read from the neutral alpha ramp and separate from kind: outline keeps a faint fill and a hairline edge, ghost keeps nothing until it is hovered. surface is outline's former name until 2027-01-01 (journal value-tag-appearance-surface-to-outline; C15 retired the word) and draws the same. Only the neutral kinds take it, because a status tag carries its meaning in its colour. |
| `size` | string | `1/2` | `1/3`, `1/2`, `1`, `2`, `3` | Framework size token: sets the label text and the default spacing. |
| `line` | string | empty | empty, `1/2`, `1`, `2` | Takes the text line of this form size as an inline tag one size down, for a table cell, so the row keeps its control height. Overrides size and inline. |
| `height` | string | `default` | `low`, `default`, `high`, `highest` | Tag height, as for sf-button. The density steps low, default, high, and highest select the regular size and its neighbors on the height scale via sf-tag--height-&lt;height&gt;. The default uses no class. Unrecognized values use the default. |
| `inline` | boolean | no | — | Sit on the text line of another control: no block padding, a flush label, and a remove button the height of the line. The host may publish --sf-tag--line. |
| `text` | string | empty | — | Visible tag label. |
| `href` | string | empty | — | The address the tag leads to: the tag is one native link, with no check mark and no cross, its label underlined on hover (owner decision C145 (6)). A relative address is kept; with a scheme only http, https, mailto and tel |
| `key` | string | empty | — | The tag's id in sf-tag-group (its selected and selected-ids); empty: the tag's text |
| `count` | string | empty | — | Counter text after the label: a number or capped value such as 99+. |
| `icon` | string | empty | — | Decorative Framework icon name. |
| `color-class` | string | empty | — | Framework semantic background utility for the color marker. |
| `color` | string | empty | — | A colour from data for kind color: a hue of the static palette by name (red, teal, violet...) or a hex colour, drawn in the palette hue nearest it, never as the raw colour. The tag shows it as a dot of the point step before the label (8 on the default 1/2 tag) and stays neutral (owner decision C145 (7)) |
| `avatar-image-url` | string | empty | — | Avatar image URL; the visible text remains the accessible label. |
| `avatar-text` | string | empty | — | Avatar initials fallback. |
| `avatar-status` | string | empty | — | Reserved avatar status value for compatible templates. |
| `disabled` | boolean | no | — | Disable interactive toggle and close actions. |
| `closable` | boolean | no | — | When omitted, icon, color, and avatar tags are removable, while checkbox and default tags are not. When enabled, any kind is removable. |
| `interactive` | boolean | no | — | Render the label as a button next to the remove action, for tags that open something (for example a filter chip menu); ignored for checkbox tags. An interactive tag without kind is never a toggle, also in an sf-tag-group that selects or with a change listener. |
| `close-label` | string | — | — | Accessible name for removal. By default the component combines the localized sf-input-lookup chip wording (`remove-named`) with the tag name, as in “Remove Boston.” A tag without text or `aria-label` uses “Remove.” |
| `active` | boolean | no | — | Selected checkbox tag. Activation toggles it and dispatches `change`. |
| `aria-label` | string | empty | — | Optional accessible name override for a selectable tag. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Template name. |
| `root-class` | string | empty | — | Framework utility classes for the visible root. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding element property in camelCase. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
|:---|:---|:---|
| `onToggle()` | — | Toggle an enabled checkbox tag and emit its new active state. |
| `onClose()` | — | Emit removal intent for an enabled closable tag. |

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `change` | `{ active: boolean }` | The active state of a checkbox tag changed. |
| `sf-tag-close` | empty object | — |

### About this component

| | |
|:---|:---|
| Tag | `<sf-tag>`, contract `smart.tag`, version `1.13.2` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Used in products and subject to change in future releases. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Provide a label or `aria-label`. Keyboard: `Tab`, `Enter`, `Space`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tag` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tag` |

## See also

- [Class-based tags](/en/components/content/tags/) — tags in static markup.
- [Badges](/en/smart/feedback/badges/) — noninteractive status or count markers.
- Recipe: [Filters in a drawer](/en/recipes/find/filter-drawer/).
