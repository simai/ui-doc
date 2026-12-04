---
title: "Inline editor"
description: "Edit headings and paragraphs directly on the page and receive the updated content model."
---

# Inline editor

:badge[sf-editor-inline]{variant=outline scheme=on-surface size=1/2} :badge[1.13.1]{variant=outline scheme=on-surface size=1/2}

The inline editor lets users edit heading and paragraph text (`content.heading` and `content.paragraph`) directly on the page. It supports the features in the content model: bold, italics, code, links, and inline components (`badge`, `kbd`, `icon`, and `button`). The model has no lists. Changes come back as a content model rather than HTML.

## Example

:::example {id="smart-components/inline-editor/overview" label="Edit delivery terms"}
:::

## Markup

Place `<sf-editor-inline>` on the page. The element has no visible output. Its presence tells the SIMAI Framework loader to load the editor on demand.

```html
<sf-editor-inline></sf-editor-inline>
<p data-sf-composition-id="note">Local delivery — <strong>free</strong>.</p>
```

The element has no required attributes. Specify the edit target in a call to `SF.Composition.startInlineEdit(element, options)` or the element’s `edit({element, options})` method. Wait for `customElements.whenDefined('sf-editor-inline')` first. Calling before the editor loads raises `inline_editor_not_loaded`. Starting another session on an element already being edited raises `inline_edit_active`.

## Behavior

### Editing options

- `content` is the current content model. If omitted, the editor reads text from the element.
- `nodeId` is the Document node’s `id` to include in events.
- `label` supplies an accessible name for the editing field, such as “Paragraph.”
- `marks` limits formatting to a subset of `strong`, `em`, `code`, and `strike`.
- Set `links` to `false` to disable links.
- `messages` supplies custom formatting toolbar labels.
- `toolbar` controls when the toolbar appears. With `'selection'` (default), it appears above selected text only while there is a selection. With `'session'`, it stays above the element throughout editing. On phones (below `md`), both modes show a strip of icons above the on-screen keyboard throughout the session.
- `enter` controls `Enter`. With `'save'` (default), it saves the edit. With `'new-block'`, it saves text before the cursor and includes the remaining text in the `next` field of `sf-editor-inline-change` so a block editor can create the next block. In both modes, `Shift+Enter` inserts a line break, and leaving the field saves.

The formatting toolbar groups size `1/2` icon buttons with 4 px gaps. Formatting comes first, followed by a divider and the link controls. Actions that do not fit move into the ⋯ More menu.

The call returns `{element, commit, cancel, value}`. Call `commit()` or `cancel()` to finish editing programmatically. Call `value()` to read the current model.

In the example, the heading allows only italics (`marks: ['em']`) and disables links (`links: false`). As a result, `Ctrl+B` and inserting a link have no effect. The log shows the editing events.

:::example {id="smart-components/inline-editor/options" label="Heading with italics only" preview=sandbox log="sf-editor-inline-input sf-editor-inline-change sf-editor-inline-cancel" log_console=true log_open=false}
:::

### Events

Events originate on the element being edited and bubble to `document`:

- `sf-editor-inline-input` carries `{id, content}` after each change.
- `sf-editor-inline-change` carries `{id, content}` on `Enter` or loss of focus. With `enter: 'new-block'`, `Enter` sends `{id, content, next}`.
- `sf-editor-inline-cancel` carries `{id}` on `Escape` and restores the element’s original HTML.

Save the committed result through your revision contract, validate the Document, and render the page again.

```js
await customElements.whenDefined('sf-editor-inline');
SF.Composition.startInlineEdit(element, {
  content: node.data.content,
  nodeId: node.id,
  label: 'Paragraph',
});
canvas.addEventListener('sf-editor-inline-change', (event) => {
  save(event.detail.id, event.detail.content);
});
```

The preceding example logs these events.

### Inline components

An inline component occupies one cursor position. Users cannot edit its contents, apply formatting to it, or include it in a link. An arrow key moves past the entire component. `Backspace` or `Delete` removes it as a unit, and a text selection can include it. Copying and pasting within the inline editor preserves the component. Pasted `<kbd>`, `<sf-badge>`, `<sf-icon>`, and `<sf-button>` elements with declared attributes also become inline components. The editor preserves unknown entries and displays a placeholder for them during editing. See [Inline components](/en/guide/layouts/content-and-data/structured-text/#inline-components) for supported components and options.

Remove the `Ctrl+S` key with one press of `Backspace`, or copy the icon and paste it at the end of the paragraph. The pasted icon retains its component type.

:::example {id="smart-components/inline-editor/components" label="Key and icon in a paragraph" preview=sandbox log="sf-editor-inline-change" log_console=true log_open=false}
:::

### Security

- The editor accepts relative URLs, fragment links, and the `http`, `https`, `mailto`, and `tel` schemes. It rejects other URLs.
- When users paste from Word or a web page, the editor keeps only formatting allowed by both the content model and `marks`.
- Events carry the model, so only markup validated by the model can enter the Document.

## Accessibility

- During editing, the element becomes a `role="textbox"` field with a visible border and an accessible name from `label`. Supply the label in the page language.
- `Ctrl+B`, `Ctrl+I`, and `Ctrl+E` toggle bold, italics, and code. `Ctrl+K` opens the link URL field. Use `Cmd` on Mac.
- `Ctrl+Z` undoes an edit. `Ctrl+Shift+Z` and `Ctrl+Y` redo it.
- Formatting buttons expose `aria-pressed` and show the keyboard shortcut in their tooltips.
- The toolbar is a single `Tab` stop. Returning with `Tab` focuses the last used button. `←` and `→` move between buttons along the row and wrap at the end. `Home` and `End` move to the first and last buttons. `Escape` returns to the text. The link dialog’s field and buttons retain their usual behavior.
- `Enter` saves. With `enter: 'new-block'`, it also returns the remaining text in `next`. `Escape` cancels, and moving focus away saves. IME input continues uninterrupted.
- Toolbar labels follow the page language (English or Russian).

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding camelCase element property, such as `iconStart` for `icon-start`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `edit(args: object)` | object | Start editing a canvas element (`SF.Composition.startInlineEdit`). Options include `content`, `nodeId`, `label`, `marks`, `links`, `messages`, `toolbar`, and `enter`. The default toolbar mode, `selection`, displays the toolbar above a text selection. In `session` mode it stays above the element throughout editing. On phones the toolbar stays above the on-screen keyboard in both modes. The default Enter mode, `save`, saves the edit. In `new-block` mode, Enter saves text before the cursor and returns the remaining text in `next` for the block editor. |

### Events

Events bubble from the element. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See [Base interface](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-editor-inline-input` | `{ id: string\|null, content: array }` | Fires on the edited element when its text changes during editing. |
| `sf-editor-inline-change` | `{ id: string\|null, content: array }` | Fires on the edited element when Enter or loss of focus saves its content. With `enter: 'new-block'`, Enter saves text before the cursor, and `detail` includes the remaining text in `next` for the host’s next block. |
| `sf-editor-inline-cancel` | `{ id: string\|null }` | Fires on the edited element when Escape cancels an edit and restores the previous HTML. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-editor-inline>`, contract `smart.editor-inline` version `1.13.1` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Works in Studio and may change in future releases. Product use has yet to be verified. |
| Before code loads | The server sets `data-sf-skeleton="block"` to show a block skeleton while the code loads. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | The component supplies its own accessible name and has no intrinsic screen reader role. Keyboard controls: `Ctrl/Cmd+B`, `Ctrl/Cmd+I`, `Ctrl/Cmd+E`, `Ctrl/Cmd+K`, `Ctrl/Cmd+Z`, `Ctrl/Cmd+Shift+Z`, `Ctrl/Cmd+Y`, `Enter`, `Shift+Enter`, and `Esc`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/editor-inline` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-editor-inline` |

## See also

- [Editor overlay](/en/smart/editor/composition-overlay/) selects the node whose text is edited.
- [Inline text editing](/en/guide/layouts/editor/inline-text/) explains how the page editor starts an edit and saves the result.
