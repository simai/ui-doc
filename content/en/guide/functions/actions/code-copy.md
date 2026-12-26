---
title: "Copy inline code"
description: "Use SF.codeCopy to copy inline code with a click or a keypress and show a brief confirmation beside it."
---

# Copy inline code

Readers often need to copy an event name, command, or URL from a paragraph. Add `data-sf-code-copy` to a container to turn each inline `<code>` element inside it into a copy button. Clicking it or pressing Enter copies the text and briefly shows “Copied” beside it. This documentation uses the same behavior. Use `SF.codeCopy` to copy code from a script or check whether an element supports copying.

## Usage

```html
<article data-sf-code-copy>
  <p>The <code>sf-button-press</code> event fires after a click.</p>
</article>
```

```js
await SF.codeCopy.copy(code);     // true if copied
SF.codeCopy.isCopyable(code);      // whether clicking this <code> element copies its contents
SF.codeCopy.refresh(root);         // mark up the code inside root again
```

| Member | Behavior |
|:---|:---|
| `copy(code)` | Copies the contents of a `<code>` element and displays the copy button’s feedback beside it. Resolves to `true` on success. If the browser refuses, it selects the text, shows the keyboard shortcut, and resolves to `false`. |
| `isCopyable(code)` | Returns whether the user can click this `<code>` element to copy it. |
| `refresh(root)` | Marks eligible elements inside `root` and removes the markers from elements that no longer qualify. New and changed containers are also detected automatically. |

## Availability

Available from Core as soon as `core.js` runs. Inline code is marked once the document has been parsed.

## Example

Click the code in the paragraph, or press Tab to focus it and Enter to copy it. The button adds another paragraph whose code can also be copied. The log shows the result of `isCopyable`.

:::example {id="guide/functions/code-copy" label="Copy inline code" preview=sandbox log_console=true}
:::

## Special cases

- Only inline code is eligible. Code in a `<pre>`, `kbd`, `samp`, or button is left alone, as is a `<code>` element with its own `sf-` class.
- Set `data-sf-code-copy="false"` on a descendant to disable copying in that part of the container.
- Releasing the pointer after selecting text inside the code preserves the selection without triggering a copy.
- The “Copied” message comes from `sf-button-copy`. Strings registered for that component through `SF.language.register` also apply here.

## See also

- [Copy text](/en/guide/functions/actions/copy-text/) describes the underlying clipboard function.
- [Typography](/en/guide/size-and-type/typography/) shows how inline code is styled.
