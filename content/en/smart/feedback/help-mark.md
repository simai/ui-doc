---
title: "Help mark"
description: "Place a question mark beside a label to open a short explanation that supports touch and can contain links."
---

# Help mark

:badge[sf-help-mark]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

A help mark beside a label opens a short explanation of a field or setting. For a label that appears when hovering over an icon button, use the [tooltip classes](/en/components/overlays-media/tooltip/).

## Example

:::example {id="smart-components/help-mark/overview" label="Field explanations"}
:::

## Markup

Supply an explanation and an accessible name:

```html
<sf-help-mark label="Learn more about the solution code"
  text="A unique module name in Latin characters, such as simai.billing."></sf-help-mark>
```

- `text` holds the explanation. Use the `content` slot for links or a list.
- `heading` adds a short title above the explanation.
- `label` is the accessible button name. Its default is `More information`.

```html
<sf-help-mark label="Learn more about access levels">
  <div slot="content">Roles determine permissions. See the <a class="sf-link" href="/help/access">access guide</a>.</div>
</sf-help-mark>
```

The explanation is at most 20rem wide.

## Variants

### Appearance

The question mark has no background or border. Its icon uses a secondary text color one step quieter than the field label. Hovering darkens it to the text color. Keyboard focus adds a ring, keeping the mark visible without distracting from the label.

:::example {id="smart-components/help-mark/look" label="Help mark beside a field label or row"}
:::

### Size

`size` • default `1/2` • [reference](#attributes)

`size` accepts `1/3`, `1/2` (default), or `1`. The button is centered on the text or label line and can extend beyond it without increasing its height. Use `1/3` beside a field label.

:::example {id="smart-components/help-mark/sizes" label="Help mark sizes"}
:::

### Placement

`placement` • default `auto` • [reference](#attributes)

`placement` accepts `auto` (default: below, flipping when space is limited), `top`, `bottom`, `start`, and `end`.

:::example {id="smart-components/help-mark/placement" label="Placement"}
:::

## Behavior

### Help mark or tooltip

| | [Tooltip](/en/smart/feedback/tooltip/) | Help mark |
|:---|:---|:---|
| Purpose | Short name for an icon button, such as “Delete” or “Copy” | Explanation of a field or setting |
| How it opens | On hover or focus, then disappears automatically | On activation, and stays open until dismissed |
| Touch support | No | Yes |
| Links inside | Not supported | Supported |

### Opening and closing

Open the explanation by clicking, tapping, or pressing `Enter` or Space. Hovering alone does not open it. Activate it again, press `Escape`, or click outside to close. In a script use `open()` and `close()`. Opening and closing dispatch `sf-help-mark-opened` and `sf-help-mark-closed`.

### Beside a field label

```html
<label for="solution-code">Solution code</label>
<sf-help-mark label="Learn more about the solution code" heading="Solution code" size="1/3"
              text="A unique module name in Latin characters, such as simai.billing."></sf-help-mark>
<input id="solution-code" name="code">
```

Place the mark beside `<label>`. Inside the label, the button would become its associated control, so activating the label would open the explanation instead of focusing the field. See [Field with label help](/en/components/forms/inputs/#field-with-label-help) for complete markup.

## Accessibility

- `label` sets the button’s accessible name (default `More information`). Describe the topic, for example “More details: solution code.” The name appears only in `aria-label`. The button has no `title` attribute, so a screen reader will not repeat the name as a description.
- The button exposes `aria-expanded`. Opening the explanation announces its text politely while focus remains on the button.
- If the explanation contains a link or another control, `Tab` moves into it. When focus leaves both the button and the explanation, it closes. With no controls, `Tab` moves on and the explanation stays open until Escape, a second activation, or an outside click.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `text` | string | empty | — | Explanation text. The `content` slot accepts links or lists instead. |
| `heading` | string | empty | — | Optional heading above the explanation, read first on opening. Its former name, `title`, is supported until 2026-12-01. |
| `label` | string | — | — | Accessible button name. Defaults to `More information`. Include the topic, for example “More details: solution code.” |
| `size` | string | `1/2` | `1/3`, `1/2`, `1` | Icon size step: `1/3`, `1/2` (default), or `1`, aligned with the label text. The target is at least 24 px (28 px at `1/3` on desktop). |
| `placement` | string | `auto` | `auto`, `top`, `bottom`, `start`, `end` | Where the explanation opens relative to the mark: `auto` (default, below with flipping when space is limited), `top`, `bottom`, `start`, or `end`. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Rendering template name. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes on the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, for example `max-width: 20rem`. |

Each attribute has a corresponding camelCase property on the element: for example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
|:---|:---|:---|
| `open()` | object | Opens the explanation. |
| `close()` | object | Closes the explanation. |

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). For inherited events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-help-mark-opened` | empty object | — |
| `sf-help-mark-closed` | empty object | — |

### About this component

| | |
|:---|:---|
| Tag | `<sf-help-mark>`, contract `smart.help-mark` version `1.7.0` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Available in Studio. Product validation is pending and the component may change in later releases. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a button. Provide a label or `aria-label`. Keyboard: `Enter`, `Space`, `Esc`, and `Tab`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/help-mark` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-help-mark` |

## See also

- [Tooltip](/en/smart/feedback/tooltip/)
- [Popover](/en/smart/overlays/popover/)
