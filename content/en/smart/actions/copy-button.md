---
title: "Copy button"
description: "Copy a value or an element’s text, show a checkmark, and announce the result to screen readers."
---

# Copy button

:badge[sf-button-copy]{variant=outline scheme=on-surface size=1/2} :badge[1.7.8]{variant=outline scheme=on-surface size=1/2}

The copy button copies a value, such as a key, command, or link, to the clipboard. Its icon briefly becomes a checkmark, and screen readers announce “Copied.” If the clipboard is unavailable, the button selects the text so the user can copy it manually.

For static markup without JavaScript, see [Copy to clipboard](/en/components/actions/clipboard/).

## Example

Click the button next to a value to copy it. The icon briefly becomes a checkmark. The log below the example shows what was copied. Paste into any field to check the result.

:::example {id="smart-components/copy-button/overview" label="Connection" preview=sandbox log_console=true log_open=false}
:::

Give the button a text source and a name, as in this command row:

```html
<code id="copy-button-command">npm install @simai-studio/ui</code>
<sf-button-copy target="#copy-button-command" label="Copy command"></sf-button-copy>
```

## When to use it

- **A value the user needs elsewhere**, such as a key, identifier, command, or record link.
- **A long value or one that is difficult to select** with a pointer.
- **Identify what gets copied.** When several buttons appear on a screen, give each a specific name such as “Copy command.”

## When to use another component

- **The user needs to open the destination:** use a [link](/en/smart/content/reference-link/) or a [button](/en/smart/actions/buttons/) with a URL.
- **A short value in text**, such as a number, name, or word, is easy to select. An extra button adds clutter.
- **Inline code:** enable click-to-copy on the container with `data-sf-code-copy`. See [Copying inline code](/en/guide/functions/actions/code-copy/). No separate button is needed.

## Common tasks

### What to copy

`value`, `target` • [reference](#attributes)

Choose one source. Set `value` to the text itself, or use `target="#id"` to copy a field’s value or an element’s text. The example above uses `target` for all three values so users see exactly what they will copy. Use `value` when the screen does not show the full value:

```html
<sf-button-copy value="npm install @simai-studio/ui" text="Copy" label="Copy command"></sf-button-copy>
```

The component reads both attributes on each copy operation, so you can update the source by assigning `button.value = …`. Setting both `value` and `target` is an error.

### Copy a complete field value

`target` • [reference](#attributes)

Place a button at the end of a field and set `target="#id"` to the field’s ID. It copies the entire value even if only part fits on screen. The example logs the clipboard contents below.

:::example {id="smart-components/copy-button/field" label="Field value" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Code block without line numbers

`target` • [reference](#attributes)

When `target` points to a code block, the clipboard receives only the code. Line numbers, if enabled, remain on screen. This example hides the block’s header (`data-chrome="none"`) and puts the button above the block. The copied text appears below.

:::example {id="smart-components/copy-button/code" label="Code block" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

A code block with its own header already has a Copy code button. Use that button on its own.

### Multiple copy buttons

`label` • [reference](#attributes)

Give each button a distinct name. Screen readers can list the buttons, and the names tell users what each copies. The example lists the button names below.

:::example {id="smart-components/copy-button/names" label="Button names" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Add copying to an existing button

`data-sf-copy`, `data-sf-copy-target`

A native `<button>`, `sf-button`, or `sf-button-icon` can also copy text. Add `data-sf-copy="text"` or `data-sf-copy-target="#id"`. No additional class is required. The feedback matches the copy button: a checkmark for two seconds, a “Copied” announcement, or selected text and a keyboard shortcut if the browser denies access. Use an attribute when an existing button should match its neighbors, such as a labeled action in a toolbar or an icon in a table row.

:::example {id="smart-components/copy-button/attribute" label="Buttons with copy attributes" preview=sandbox log_console=true log_open=false}
:::

```html
<code id="order">SO-2026-11-0412</code>
<sf-button-icon icon="content_copy" label="Copy order number" data-sf-copy-target="#order"></sf-button-icon>
<sf-button text="Copy installation command" data-sf-copy="npm install @simai-studio/ui"></sf-button>
```

The button reports the result through `sf:copy-success` (`text`, `method`) or `sf:copy-error` (`code`). The log below the example shows both events. As on a dedicated copy button, use a name that identifies what gets copied.

See the [Copying recipe](/en/recipes/notify/copy/) for examples in fields, tables, and code blocks and for handling browser denial.

## Appearance

### Style

`appearance` • default `ghost` • [reference](#attributes)

The style controls how prominent the button looks beside the value.

:::example {id="smart-components/copy-button/appearance" label="Styles" preview=inline}
:::

| Value | When to use it |
|:---|:---|
| `ghost` | No fill or border until hover. Use next to a value in a row, table, or header. |
| `outline` | Next to an input field |
| `tonal` | A prominent standalone action |

### Size

`size` • default `1` • [reference](#attributes)

Match the button size to the adjacent field or text. A size `1` button has the same height as a size `1` input or button. The example uses outlined buttons to make their heights visible.

:::example {id="smart-components/copy-button/sizes" label="Sizes" preview=inline}
:::

Inside a compact region (`data-sf-density="compact"`), the button automatically steps down one size. Leave the size adjustment to the region.

### Icon and label

`icon`, `success-icon`, `text` • default `icon="content_copy"` • [reference](#attributes)

The icon suggests what will be copied, and an optional visible label spells out the action. Click the button to see the success icon.

:::example {id="smart-components/copy-button/icons" label="Icon and label" preview=inline}
:::

| Attribute | Purpose |
|:---|:---|
| `icon` | Default icon, for example `link` for a link or `key` for a key |
| `success-icon` | Icon shown after copying, defaults to `check` |
| `text` | Visible label beside the icon |

## States

### Result

`success-text`, `error-text`, `duration` • default `duration="2000"` • [reference](#attributes)

After copying, the icon changes temporarily and screen readers announce the result. Click the example buttons to try it.

:::example {id="smart-components/copy-button/result" label="Result" preview=sandbox log_console=true log_open=false}
:::

Customize the messages with `success-text` and `error-text`. Set `duration` to the number of milliseconds the result remains visible. Additional clicks have no effect while a copy is in progress.

If the browser denies clipboard access, for example in a frame without clipboard write permission, the button selects the text and shows “Selected — press Ctrl+C” (⌘C on Mac). The hint stays visible for the result duration without shifting adjacent content. Screen readers announce it politely. See the [clipboard access example](/en/recipes/notify/copy/#clipboard-access-denied).

## Using the component from code

### Events

`sf-button-copy-copied`, `sf-button-copy-copy-failed` • [reference](#events)

The button reports the copied text or the reason it could not copy. See the event log below the [example](#example).

| Event | `detail` |
|:---|:---|
| `sf-button-copy-copied` | `text` is the copied text and `method` identifies the copy mechanism |
| `sf-button-copy-copy-failed` | `code` is `empty_source`, `missing_target`, `ambiguous_source`, or `denied` |

Call `copy()` to copy programmatically, just like clicking the button.

```js
document.addEventListener('sf-button-copy-copied', (event) => {
  console.log(event.detail.text);
});
```

## Accessibility

Use `label` to identify what the button copies. The default is “Copy.” If the page has multiple copy buttons, name each one so screen readers can distinguish them.

When the button has `text`, start its accessible name with the visible label. For `text="Copy"`, use `label="Copy command"`. This lets voice control users activate the button by saying the words they see.

For an icon-only button, a SIMAI Framework tooltip shows `label` on hover or keyboard focus. Activation or `Escape` dismisses it. Touch users do not see this tooltip. Provide visible `text` wherever users need a visible name. The result uses a polite, noninterrupting announcement.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `value` | string | empty | — | Text to copy. |
| `target` | string | empty | — | ID selector (`#id`) of a field or element. Copies a field’s value or an element’s text, omitting line numbers for code blocks. Mutually exclusive with `value`. |
| `text` | string | empty | — | Visible button label. Without it, only the icon appears. |
| `label` | string | empty | — | Accessible name identifying what gets copied, for example “Copy command.” Defaults to “Copy.” |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Control size step. The default, `1`, matches the field and button beside it (C22). In a text row, match the text step: `size="1/2"` next to size `1/2` text gives a 32 px control with a 20 px icon. Size `1` beside size `1` text gives a 40 px control with a 24 px icon. In a button row or field, match its size. Density changes the button and row together (C103). |
| `appearance` | string | `ghost` | `ghost`, `outline`, `tonal`, `plain` | `ghost` (default) has no fill until hover. Other styles include `outline`, `tonal`, and `plain`. Use `plain` for icon-only copying inside another element, such as a code block or value row (C201). It has no background in any state: the icon is `on-surface-variant` at rest, `on-surface` on hover, and `primary` on press. A labeled copy button requested as `plain` renders as `ghost`. The legacy `link` name is read as `ghost` through 2027-01-01 (C15). |
| `icon` | string | `content_copy` | — | Icon before activation, for example `link` or `key`. |
| `success-icon` | string | `check` | — | Icon displayed for `duration` after copying. |
| `success-text` | string | empty | — | Custom success message. Defaults to “Copied.” |
| `error-text` | string | empty | — | Custom message when copying fails. |
| `duration` | integer | `2000` | 0 or greater | Number of milliseconds the copy result stays visible. |

#### Common to all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a matching camelCase property on the element. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `copy()` | object | Copy as if clicked. Additional clicks do nothing while copying is in progress. |

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [base interface](/en/guide/smart-components/model/#base-interface) for inherited events.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-button-copy-copied` | `{ text: string, method: "native" \| "legacy" }` | Text reached the clipboard. `text` contains the copied text, and `method` identifies how it was copied: `native` uses the browser clipboard and `legacy` uses the browser fallback. |
| `sf-button-copy-copy-failed` | `{ code: "empty_source" \| "missing_target" \| "ambiguous_source" \| "denied" }` | Copy failed. `empty_source` means there was no text, `missing_target` means the `target` element was absent, `ambiguous_source` means both `value` and `target` were set, and `denied` means the browser refused clipboard access and the button selected the text for Ctrl+C. |

### Variables

Public variable names are stable. Set their values on the element or any ancestor.

| Variable | Purpose |
|:---|:---|
| `--sf-copy-button-display` | How the button participates in the row layout (`display`). |
| `--sf-copy-button-vertical-align` | How the button aligns with the text line (`vertical-align`). |
| `--sf-copy-button-pending-opacity` | Button opacity while copying. |
| `--sf-copy-button-success-color` | Icon and label color after a successful copy. |
| `--sf-copy-button-error-color` | Icon and label color after a failed copy. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-button-copy>`, contract `smart.button-copy` version `1.7.8` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. The component may change in future releases. It works in Studio and has yet to be verified in products. |
| Before the code loads | No placeholder. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a button. Provide a label or `aria-label` where possible. Keyboard controls: `Tab`, `Enter`, and `Space`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-copy` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-copy` |

## See also

- [Copying recipe](/en/recipes/notify/copy/) for a key field, code block, table row, and denied clipboard access
- [Copy to clipboard](/en/components/actions/clipboard/) for copy classes without the smart component
- [Buttons](/en/smart/actions/buttons/)
- [Icon buttons](/en/smart/actions/icon-buttons/)