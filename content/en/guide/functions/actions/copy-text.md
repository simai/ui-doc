---
title: "Copy text"
description: "Write text to the clipboard with SF.copyText, including a fallback for browsers that restrict the Clipboard API."
---

# Copy text

Use `SF.copyText` to copy a key, link, or order number to the clipboard. If the Clipboard API is unavailable on an insecure page, in an embedded frame, or because of browser policy, the function tries a fallback. Its result identifies the method used or explains why copying failed. Both the [copy button](/en/smart/actions/copy-button/) and the [class-based clipboard component](/en/components/actions/clipboard/) use this function.

## Usage

```js
try {
  const how = await SF.copyText('INV-2041');   // 'native' or 'legacy'
} catch (error) {
  // select the text and prompt the user to press Ctrl+C
}
```

| Parameter | Purpose |
|:---|:---|
| `text` | Text to write to the clipboard. |
| `{document}` | Document in which to copy. For an element in another window, pass `element.ownerDocument`. |

The promise resolves to `'native'` for the Clipboard API or `'legacy'` for the fallback, which uses a hidden field and removes it immediately.

## Availability

Available from Core as soon as `core.js` runs.

## Example

Click the button to copy the invoice number. The log shows which method succeeded. Paste the number in the field below to check the result.

:::example {id="guide/functions/copy-text" label="Copy text" preview=sandbox log_console=true}
:::

## Special cases

- If neither method works, the promise rejects with an error whose message is `copy_unsupported`. If the browser blocks copying, it may reject with a browser error such as `NotAllowedError` or `SecurityError`. The copy button handles this by selecting the text and prompting the user to press Ctrl+C.
- Browsers allow clipboard writes in response to user interaction. Call the function from a click handler.
- The capitalized `SF.Clipboard` is the script for the class-based component.

## Feedback for a custom button

Use `SF.copyFeedback` to give a custom control the same feedback as the copy button. It copies the text, tracks the state, and supplies the messages for your control to display. For a standard button, use `data-sf-copy` or `data-sf-copy-target`. See [Copy button](/en/smart/actions/copy-button/#add-copying-to-an-existing-button).

```js
const feedback = SF.copyFeedback.create({
  onPhase: (phase, message) => {
    // pending, success, error, then idle again after two seconds
    button.dataset.phase = phase;
    status.textContent = message;
  },
});
button.addEventListener('click', async () => {
  const result = await feedback.run({
    read: () => SF.copyFeedback.readText(document.querySelector('#key')),
    element: () => document.querySelector('#key'),
    node: button,
  });
  // {outcome: 'applied', text, method} or {outcome: 'refused', reason}
});
```

If the browser refuses, `run()` selects the source text and passes “Selected — press Ctrl+C” (⌘C on Mac) to `onPhase`. A second `run()` while a copy is in progress returns `{outcome: 'refused', reason: 'busy'}`.

## See also

- [Copy button](/en/smart/actions/copy-button/) provides a ready-made button with a “Copied” indicator.
- [Copy inline code](/en/guide/functions/actions/code-copy/) makes code in a paragraph clickable.
