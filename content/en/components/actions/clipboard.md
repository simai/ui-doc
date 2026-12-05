---
title: "Copy to clipboard"
description: "Copy a value or an element’s text to the clipboard and report the result."
profile: reference
---

# Copy to clipboard

:badge[sf-clipboard]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Any button can copy a supplied value or another element’s text, such as a command, key, or order code. Place it next to the text and keep the text visible so readers can also select it manually. For a ready-made button with a label and tooltip, see [Copy button](/en/smart/actions/copy-button/). The attributes below add copying to your own button.

## Example

:::example {id="components/clipboard/overview" label="Copy a command"}
:::

## Markup

The example uses a native `<button type="button">` containing an `sf-icon` and an attribute identifying what to copy. Any button with that attribute can copy, with no dedicated copy class. Add button classes for styling, or the browser will show its default button. Next to text, use a plain icon button with `sf-icon-button sf-icon-button--icon sf-icon-button--plain`.

- Supply the value directly with `data-sf-copy`, as in `data-sf-copy="ORD-2048"`.
- Set `data-sf-copy-target` to the `#id` of an element to copy all its text. For `<input>` and `<textarea>`, the component copies `value`. For a code block, it excludes line numbers. Providing both sources causes an error.
- The same attributes work on `sf-button` and `sf-button-icon`.
- If the button has no visible text, give it an `aria-label` that identifies what it copies, such as “Copy order code.”
- Use `data-success` and `data-error` for messages. The default success announcement is “Copied.” For screen readers, the script writes the message to the element identified by `data-status="#id"` or creates a visually hidden status region after the button.
- Use `data-duration` to set how long the result icon stays visible, from 1000 to 10000 milliseconds. The default is 2000.

## Variants

### Appearance

Style the copy action like any other button. Next to text, in code blocks, and in fields, use a [plain icon button](/en/components/actions/icon-buttons/#plain) with `sf-icon-button--plain`. It has no background. Its icon uses the muted color at rest, the normal color on hover, and the primary color on press. In a toolbar, use an icon button with a background or a labeled [button](/en/components/actions/buttons/). Both copy the same way.

:::example {id="components/clipboard/appearance" label="Appearance"}
:::

### Size

Size the copy control with the classes of its underlying button. For an icon button, use `sf-icon-button--size-1/3`, `--size-1/2`, `--size-1`, `--size-2`, or `--size-3` from the shared height scale. Pair size `1/2` text with a size `1/2` button.

:::example {id="components/clipboard/sizes" label="Copy button sizes"}
:::

### Placement

`sf-clipboard--overlay` • [Class reference](#classes)

Use `sf-clipboard--overlay` to pin the button to the top inline-end corner of a multiline text block. Set `position: relative` on the block with the `relative` utility. For a single-line command, code, or link, keep the button in the flow after the text. Use `flex items-cross-center gap-1/2` on the row and place the button last.

:::example {id="components/clipboard/position" label="Overlay and inline placement"}
:::

## States

### Copying

While writing to the clipboard, the script sets `aria-disabled="true"` on the button to ignore repeated presses. It removes the attribute when the write completes.

While pending, the button shows a muted icon and the default cursor. Hover and press have no effect. The button retains focus.

:::example {id="components/clipboard/state-pending" label="Copying"}
:::

### Result

On success, the icon changes to `check` for two seconds and the screen reader politely announces `data-success` (“Copied” by default). On error, the icon changes to `error` and the `data-error` message appears above the button. If the browser denies clipboard access, the script selects the source and prompts “Selected — press Ctrl+C” (⌘C on Mac). Nearby elements stay in place. Try both buttons below. The second has no source and shows an error.

:::example {id="components/clipboard/state-result" label="Copy success and failure"}
:::

## Accessibility

- Use a native `<button>` for keyboard focus and activation with Enter or Space.
- Identify the object in the accessible name, for example “Copy command.”
- The status region uses `role="status"`, `aria-live="polite"`, and `aria-atomic="true"` so a screen reader announces the result.
- On hover and focus, the Framework shows the name of an unlabeled button in a tooltip. No `title` attribute is needed.
- Keep copied text visible and selectable on the page.
- The icon and focus ring use system colors in high contrast mode.
- An overlay button stays at the inline-end corner and mirrors in right-to-left layouts.

## JavaScript

The script binds buttons with `data-sf-copy` and `data-sf-copy-target` on page load and when new buttons appear. The `SF.Clipboard` object provides three functions.

- `SF.Clipboard.bind(button)` binds a button manually.
- `SF.Clipboard.copy(button)` copies the button’s value as if the user pressed it.
- `SF.Clipboard.unbind(button)` detaches the button and removes the generated status region.

The component uses `navigator.clipboard` on secure pages and falls back to a temporary hidden field when that API is unavailable. Call `SF.copyText` for the same operation without a button.

The button emits the following bubbling events.

| Event | When it fires | `detail` |
|:---|:---|:---|
| `sf:copy-success` | The clipboard write succeeded. | `method` is `native` or `legacy`. `text` contains the copied text. |
| `sf:copy-error` | The clipboard write failed. | `code` is `missing_source`, `missing_target`, `ambiguous_source`, `empty_source`, or `denied` (the browser refused the write). |

The example listens for both events and displays what was copied or why the operation failed beneath the button.

:::example {id="components/clipboard/events" label="Clipboard events" preview=sandbox log="sf:copy-success sf:copy-error" log_open=true}
:::

The component registers the `Copy` class, which builds a button from `text`, `copy`, `done`, `error`, `label`, `size`, `type`, and `scheme`. `SF.Loader` is available when `window` fires `sf-loader-init`. Once the class is registered, `SF.Loader.ready('Copy', callback)` passes it to the callback.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Copy', (Copy) => {
  const copy = new Copy({param: {copy: 'ORD-2048', label: 'Copy order code', done: 'Order code copied'}});
  document.querySelector('#order').append(copy.render());
}));
```

## Classes

| Category | Classes |
|:---|:---|
| Parts | `sf-clipboard-fallback`, `sf-clipboard-holder`, `sf-clipboard-name`, `sf-clipboard-result`, `sf-clipboard-status` |
| Modifiers | `sf-clipboard--overlay` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

The component reads its own variables, and modifiers set their values. These variables are internal and may change. Customize the project with shared tokens. For more extensive smart component changes, edit its template (see [Component variables](/en/guide/components/what-is/#component-variables)). The default comes from the base rule (`.sf-clipboard`). Where no default is shown, only modifiers set the variable.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-clipboard--box` | Unset. Set by modifiers such as `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`: `var(--sf-ui-1/3--control-height)` | `--sf-clipboard--overlay-box`, `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-clipboard--icon` | Unset. Set by modifiers such as `.sf-clipboard--size-1/3:not(.sf-button):not(.sf-icon-button)`: `var(--sf-text-height-1/3)` | `--sf-clipboard--overlay-glyph`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-clipboard--overlay-box` | Unset. Set by modifiers such as `.sf-clipboard--overlay`: `var(--sf-clipboard--box, var(--sf-ui-1--control-height))` | `top`, `inset-block-start`, `inset-inline-end` |
| `--sf-clipboard--overlay-glyph` | Unset. Set by modifiers such as `.sf-clipboard--overlay`: `var(--sf-clipboard--icon, var(--sf-text-height-1))` | `inset-inline-end` |
| `--sf-clipboard--overlay-inset` | Unset. Set by modifiers such as `.sf-clipboard--overlay`: `var(--sf-clipboard-overlay-inset, var(--sf-space-2))` | `top`, `inset-block-start`, `inset-inline-end` |

## See also

- [Copy button](/en/smart/actions/copy-button/) — a smart component that copies another element’s contents and reports the result.
- [Icon buttons](/en/components/actions/icon-buttons/)
- [Syntax highlighting](/en/components/content/highlight/)
