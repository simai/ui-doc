---
title: "Copying values"
description: "Let users copy a complete key, command, number, or link. Name the value in the button label and select the text if the browser denies clipboard access."
---

# Copying values

People copy keys, commands, order numbers, and links to use elsewhere. Place the copy button beside the value and copy the entire value, even if only part of it is visible. Name the value in the button label. If the browser denies clipboard access, the button selects the text and shows the keyboard shortcut.

## Example

### Field with a key

The key is longer than the field. Activate the button at the end of the field to copy the whole key. The example shows the full value below the field.

:::example {id="recipes/copy/key" label="API key" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Code block

The Copy button above the block copies all its text. Line numbers, when enabled, are excluded.

:::example {id="recipes/copy/code" label="Commands" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Table row

Separate buttons beside the number and link copy their respective values. Each button’s accessible name includes the order number.

:::example {id="recipes/copy/rows" label="Orders" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Several adjacent buttons

The example lists the distinct button names that a screen reader announces.

:::example {id="recipes/copy/group" label="Webhook" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### Add an attribute to an existing button

For a button in an action row or table row, keep its existing appearance. Add `data-sf-copy` with text or `data-sf-copy-target` with a target element to get the same copy feedback without an extra class.

:::example {id="smart-components/copy-button/attribute" label="Buttons with copy attributes" preview=sandbox log_console=true log_open=false}
:::

### Clipboard access denied

An embedded frame or site policy can prevent clipboard access. This example simulates denial. Activate the button to select the key and display the shortcut above the button.

:::example {id="recipes/copy/denied" label="Access denied" preview=sandbox log="sf-button-copy-copy-failed" log_console=true log_open=false}
:::

## When to use it

| Content to copy | Implementation |
|:---|:---|
| A key, token, or long identifier in a field | Place `sf-button-copy` in the `end` slot of `sf-input readonly`. Set `value` to the complete key. |
| A command or code snippet | A code block with its own header supplies a Copy code button. For a block without a header (`data-chrome="none"`), place a button above it and set `target`. |
| A number or link in a table row | Place a small button beside the value. Set `value` to the full number or link. |
| Several values in one card | Give each value its own button with a distinct name. |
| An action in a button group or an icon in a row | Use an existing button (`sf-button`, `sf-button-icon`, or `<button>`) with `data-sf-copy="text"` or `data-sf-copy-target="#id"`. |
| Inline code in a paragraph | Use click-to-copy as described in [Copy inline code](/en/guide/functions/actions/code-copy/). |

Short inline values such as numbers, names, or single words are easy to select and need no button.

## States

The button shows “Copied” in place. If the browser denies clipboard access, the button selects the text and displays the shortcut above itself, as in the Access denied example. There is no need for a separate toast. For frequently copied values, use a read-only field with a copy action at its end.

:::example {id="recipes/copy/states" label="States" preview=sandbox}
:::

## On phones

On a phone the field spans the available width and the copy button stays inside it. A long value truncates with an ellipsis, but the button still copies it in full. Open the example in full screen and select a phone viewport.

:::example {id="recipes/copy/phone" label="Phone" preview=sandbox}
:::

## Density

In an admin interface, set `data-sf-density="compact"` to reduce the field and button by one size step.

:::example {id="recipes/copy/density" label="Density" preview=sandbox}
:::

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Button beside the value | [Copy button](/en/smart/actions/copy-button/) | `target="#id"` copies a field value or an element’s text. `value` supplies the text directly. |
| Button name | [Copy button](/en/smart/actions/copy-button/) | `label` identifies the value, such as “Copy API key” or “Copy order number ORD-2026-0042.” |
| Icon | [Copy button](/en/smart/actions/copy-button/) | Use `icon="link"` for a link or `icon="key"` for a key. The default is `content_copy`. |
| Field with a key | [Text field](/en/smart/forms/inputs/) | Set `readonly` and `default-value`. Place a copy button with `value` in the `end` slot to show an action without a background at the field’s trailing edge. |
| Code block | [Syntax highlighting](/en/components/content/highlight/) | Use `<pre><code data-lang="bash" data-lines>`. A block header includes Copy code. With `data-chrome="none"`, place `sf-button-copy target` above the block. |
| Table | [Tables](/en/utilities/tables/tables-default-parameters/) | Use `table` with `text-1/2`. A `size="1/2"` button beside the cell value matches the row’s text step. |
| Existing button | [Buttons](/en/smart/actions/buttons/), [Icon buttons](/en/smart/actions/icon-buttons/) | `data-sf-copy="text"` or `data-sf-copy-target="#id"`. Listen for `sf:copy-success` or `sf:copy-error` for the result. |
| Hint when access is denied | [Copy button](/en/smart/actions/copy-button/) | While the result is visible, the button displays “Selected — press Ctrl+C” above itself (⌘C on Mac). |

## Accessibility

- The button names the value it copies, for example “Copy API key.”
- The result is announced as “Copied.” An error message explains a failure.
- Keyboard users can select and copy the read-only field’s value using standard shortcuts.
- To reveal a hidden value such as a key, provide a button named “Show key.”

## Implementation guidelines

:::example {id="recipes/copy/do-dont" label="Implementation guidelines"}
:::

- **Identify the value in the button name.** Three consecutive buttons named “Copy” sound identical to a screen reader user. In a table, include the row value, for example “Copy order number ORD-2026-0042.”
- **Copy the entire value.** Use the field or full text as the source. A truncated key such as “sk_test_51Hq…TqA2” will fail in the destination system.
- **Exclude line numbers from copied code.** The code block’s own copy button and a copy button with `target` pointing to the block both copy only the source text.
- **Provide a fallback when access is denied.** The button selects the text and displays the keyboard shortcut. A screen reader announces the same hint politely.

## Copy for AI

```html
<!-- SIMAI Framework recipe “Copying values”, release ui-1ed6b6c9a040.
Rules:
1. Place sf-button-copy next to the value. Supply either target="#id" (an input value or an element’s text) or value (the text itself).
2. Copy the entire value. Use the field or the full source text, even when the displayed string is truncated.
3. Use label to identify the value, for example “Copy API key.” In a table, include the row value, as in “Copy order number ORD-2026-0042.” Give adjacent copy buttons distinct labels.
4. For a key in a field, use sf-input readonly with default-value. Place sf-button-copy in slot="end" and set value to the same full key. The button appears as a field action without a separate background.
5. For commands and code, use <pre><code data-lang="…" data-lines>. The code block header supplies its own “Copy code” button. If you omit the header (data-chrome="none"), place sf-button-copy above the block and set target to its ID. Line numbers stay out of the clipboard.
6. In a table, place sf-button-copy beside the value in the same cell. Match the label, value, and button size: use size="1/2" with table text-1/2 and size="1" with text-1. For a link, set icon="link".
7. To use a custom trigger, set data-sf-copy="text" or data-sf-copy-target="#id" on <button>, sf-button, or sf-button-icon. It provides the same feedback and emits sf:copy-success {text, method} or sf:copy-error {code}.
8. If the browser denies access (code "denied"), the button selects the text and displays “Text selected — press Ctrl+C” (⌘C on Mac) above itself. Leave additional hints out. -->
<div data-sf-density="compact">
  <section class="sf-card max-w-g8" aria-labelledby="key-heading">
    <h2 id="key-heading" class="m-0 text-1 weight-medium">API access key</h2>
    <sf-input label="API key" name="api-key" readonly root-class="max-w-sm" default-value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF">
      <sf-button-copy slot="end" value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF" label="Copy API key"></sf-button-copy>
    </sf-input>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="webhook-secret">whsec_Zq41Lk0P</code>
      <sf-button-copy target="#webhook-secret" icon="key" label="Copy webhook secret"></sf-button-copy>
    </div>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="order-id">ORD-2026-0042</code>
      <sf-button-icon icon="content_copy" appearance="ghost" scheme="on-surface-variant" label="Copy order number ORD-2026-0042" data-sf-copy-target="#order-id"></sf-button-icon>
    </div>
  </section>
</div>
```

## See also

- [Copy button](/en/smart/actions/copy-button/) for all button settings
- [Copy text](/en/guide/functions/actions/copy-text/) from application code
- [Record card](/en/recipes/edit/record-card/) with a copy button for a path or key
