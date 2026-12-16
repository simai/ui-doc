---
title: "Chat partner selector"
description: "Show the current chat partner on a button and select another from a menu to start a new conversation."
---

# Chat partner selector

:badge[sf-chat-interlocutor]{variant=outline scheme=on-surface size=1/2} :badge[1.0.9]{variant=outline scheme=on-surface size=1/2}

The chat partner selector shows the current chat partner and lets the user choose another. The application supplies the list, and the selector reports the choice. Each conversation belongs to one partner, so choosing another asks the application to start a new conversation. Place the selector above the chat feed when users can talk to multiple partners.

**Part of the `chat` set.** [SIMAI Chat](/en/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`) distributes this component separately from the SIMAI Framework release under the [Pro license](/en/sets/licence/). The example and reference use the set release loaded by this site. The badge shows the component version in that release. See [Chat](/en/sets/chat/#set-release) for all component versions.

## Example

:::example {id="smart-components/chat-interlocutor/overview" label="Custom assistants and knowledge bases"}
:::

## Markup

Declare the current chat partner in the markup with `<sf-chat-interlocutor value="…">`. The host supplies the list via `options`, or the server embeds a settings island inside the element (see [Selection and new conversations](#selection-and-new-conversations)).

- `options` lists chat partners `[{id, title, kind?}]`. `kind: "knowledge"` identifies a knowledge base assistant. `title` is plain text.
- `value` is the current chat partner’s ID. The host controls it and assigns a new value when the new conversation is ready.

## Variants

### Assistants and knowledge bases

Custom assistants appear first. When both kinds are present, knowledge base assistants appear under a separate heading. Search appears when the menu contains eight or more partners.

:::example {id="smart-components/chat-interlocutor/knowledge" label="Menu with two groups"}
:::

## States

### Single chat partner

With one partner, the button simply shows the name. It is inactive, omits `aria-haspopup` and `aria-expanded`, and hides the arrow. The `open` action returns a rejection with reason `single`.

:::example {id="smart-components/chat-interlocutor/single" label="Only one chat partner"}
:::

## Usage

### Selection and new conversations

Selecting the current partner again emits no event. After `sf-chat-interlocutor-select`, the host starts a conversation and assigns `value`.

```html
<sf-chat-interlocutor value="personal">
  <script type="application/json" data-sf-settings>
    {"options": [{"id": "personal", "title": "My assistant"},
                 {"id": "shop", "title": "Store support", "kind": "knowledge"}]}
  </script>
</sf-chat-interlocutor>
```

```js
const picker = document.querySelector('sf-chat-interlocutor');
picker.options = bootstrap.interlocutors; // [{id, title, kind}]
picker.addEventListener('sf-chat-interlocutor-select', async (event) => {
  await startConversation(event.detail.id);
  picker.value = event.detail.id;
});
```

If the server no longer lists the partner for a conversation, the component displays “Assistant” in place of the missing name. The `setOptions(options)` action works like assigning `options`. `open()` works like clicking the button.

### Appearance

Public variables: `--sf-chat-interlocutor-color`, `--sf-chat-interlocutor-icon-color`, `--sf-chat-interlocutor-hover-background-color`, `--sf-chat-interlocutor-radius`, and `--sf-chat-interlocutor-height`.

## Accessibility

- The button has `aria-haspopup="menu"` and `aria-expanded` from the start. Its name is “Assistant: [name],” and a visually hidden description explains that choosing another assistant starts a new conversation.
- The menu uses radio items, with the current partner checked. It supports the [context menu](/en/smart/navigation/context-menu/) keyboard controls: arrow keys, Home, End, and letter keys. Escape returns focus to the button.

## API reference

This reference comes from the `chat` package’s component manifest in release `chat-1b76c55e12c8`, built against Framework release `ui-22467e65a6a9`. It updates with each release. To correct a description, edit the manifest.

Each attribute has a corresponding camelCase property on the element, for example `search-placeholder` becomes `searchPlaceholder`. The property for `template` is `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-interlocutor>` |
| Purpose | Shows server-provided partners in a SIMAI Framework context menu. It marks the current partner and reports a new selection so the application can start a conversation. A single partner appears as a name with no selection control. |
| Contract | `smart.chat-interlocutor`, version `1.0.9` |
| Distribution | `chat` package (`SF_BOOT_CONFIG.packages.chat`) |
| [Lifecycle](/en/guide/smart-components/quality/#component-readiness) | Experimental. The API may change between releases. |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | `host-required` |

### Attributes

- `template` — `string`. Default: `default`. Values: `default`. Rendering template name. `default` is built in.
- `root-class` — `string`. Empty by default. Custom CSS classes for the rendered element.
- `root-style` — `string`. Empty by default. Custom styles for the rendered element, for example `max-width: 20rem`.
- `value` — `string`. Empty by default. Current partner. The selector requests a change via `select {id}`, and the application writes back the new value once the conversation is ready.
- `options` — `array` of `object`. Default: `[]`. Partners (`bootstrap.interlocutors`) supplied via the property or a JSON island. Search appears at eight or more partners.

### Methods

- `setOptions(args: object)` — Returns `object`. Assigns partners like the `options` property (action `set-options`). `kind: knowledge` appears under its own heading. Search appears at eight or more partners.
- `open()` — Returns `object`. Opens the menu like a click. Returns `single` if there are fewer than two partners.

### Events

All events fire on the element and bubble. See [Names and common terms](/en/guide/smart-components/names/) for the verbs used in event names. Shared base element events are listed under [Component model → Base interface](/en/guide/smart-components/model/#base-interface).

- `sf-chat-interlocutor-select` — `detail`: `{ id: any }`. The user selected a different chat partner.

### Accessibility

- Role: button (`button`).
- Accessible name: supplied internally.
- Keys: `Tab`, `Enter`, `Space`.
- Focus: A native button exposes `aria-haspopup=menu` and `aria-expanded=false` before the menu opens. Its name is “Assistant: [name],” with a visually hidden description of what happens when the partner changes. The menu uses SIMAI Framework `sf-menu-context` with radio items, a check on the current item, and its own keyboard controls. With a single partner, the button is inactive and omits `aria-haspopup`, `aria-expanded`, and the description.

### Minimal markup

```html
<sf-chat-interlocutor value="personal"></sf-chat-interlocutor>
```

### Source

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-interlocutor/rule.js#name=cl-chat-interlocutor`

## See also

- [Chat window](/en/sets/chat/chat-window/) — Contains the chat partner selector.
- [Conversation list](/en/sets/chat/chat-threads/) — The user’s conversations.
- [Context menu](/en/smart/navigation/context-menu/) — The menu used for the partner list.
