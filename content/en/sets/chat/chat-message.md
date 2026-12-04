---
title: "Chat message"
description: "A single chat message: an assistant reply with formatting, sources, and feedback, a user question with files, or a message between people."
---

# Chat message

:badge[sf-chat-message]{variant=outline scheme=on-surface size=1/2} :badge[1.8.2]{variant=outline scheme=on-surface size=1/2}

`<sf-chat-message>` renders a single message: an assistant reply with formatting, sources, a verification indicator, and feedback, or a user question with attachments. The `person` template displays a message in a conversation between people. The component delegates decisions and server communication to the host. Each user action emits an event for the host to handle.

**Part of the `chat` set.** [SIMAI Chat](/en/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`) distributes this component separately from the SIMAI Framework release under the [Pro license](/en/sets/licence/). The example and reference use the set release loaded by this site. The badge shows the component version in that release. See [Chat](/en/sets/chat/#set-release) for all component versions.

## Example

:::example {id="smart-components/chat-message/overview" label="Reply with formatting, sources, and feedback"}
:::

## Markup

Use a single `<sf-chat-message>` tag. The host supplies the message, `display`, and `features` via properties or a JSON settings island.

- `message` holds the message. Without it the element is empty. Assigning it again, even with the same object, rerenders the message.
- `display` holds host-side state: waiting, busy, feedback, retry, expanded sources, and drafts. In the `person` template it also records whether the message belongs to the current user, its position in a group, editing state, and delete confirmation.
- `features` defines which features the surface offers: feedback, proposed changes, memory, and task clarification.
- The element sanitizes server-provided reply markup again in the browser. It accepts paragraphs, lists, quotations, code, tables, three heading sizes, and links using `http`, `https`, `mailto`, or root-relative paths.

## Variants

### Conversations between people

The `person` template shows the author, neighboring message groups, time, edited label, attachments, and edit and delete controls. The current user’s messages appear on the right.

:::example {id="smart-components/chat-message/person" label="Another participant’s message and your own"}
:::

## States

### Reply in progress

While a reply is being prepared, the message shows a stage such as “Searching the knowledge base” or “Writing a reply.” Refresh appears if waiting stops, the reply is delayed, or the connection is lost.

:::example {id="smart-components/chat-message/waiting" label="Reply stage"}
:::

### No reply available

The host supplies wording for refusals, closed conversations, errors, and rate limits. Only the most recent failed reply can show Retry, and only until it is retried. The chat window marks it with `sf-chat-message--last`. For a standalone message, the page sets this class. If the server supplies a reset time in `limit_resets_at`, it appears on a second line below the rate limit.

:::example {id="smart-components/chat-message/failed" label="Error and rate limit"}
:::

## Usage

### A standalone message

```html
<sf-chat-message></sf-chat-message>
<script type="module">
  const message = document.querySelector('sf-chat-message');
  message.message = {id: 'msg_03', role: 'assistant', status: 'completed',
                     text: 'Annual leave is 28 calendar days.'};
  message.addEventListener('sf-chat-message-rate', (event) => rate(event.detail.id, event.detail.value));
</script>
```

### Message in a feed

The chat window inserts the message into a [feed](/en/smart/content/list-feed/) through its `renderMessage`. The feed works independently of chat. To display one message, for example in a preview, add the element directly.

```js
log.renderMessage = (message, {view}) => {
  const node = document.createElement('sf-chat-message');
  node.features = features;
  node.display = view ?? {};
  node.message = message;
  return node;
};
```

### Sources and feedback

In reply text, `[n]` citations become buttons when the source exists and the citation is outside a code block. “Sources · N” opens the source list from the action row. A citation opens it at that source. Excerpts over 160 characters collapse to two lines. Helpful and Not helpful collect feedback. “What was wrong with the reply?” asks for a reason and comment. The component reports feedback via `rate`, `cancel`, and `drafted`.

### In conversations between people

The host enables these features with message fields and `display`. When omitted, the message keeps its default behavior.

| Field or setting | Description |
|:---|:---|
| `message.reactions` | `[{emoji, count, mine}]`, both templates: reaction chips below the message. Selecting one emits `react {id, emoji, on}`. The host updates the count. |
| `message.reply_to` | `{id, author: {name}, text, is_deleted?}`, both templates: a quote above the message. Selecting it emits `open {id, kind: quote, target}`. |
| `message.speaker` | `{kind: assistant\|agent\|bot, name}`, `default` template: identifies the speaker. |
| `message.asked_by` | `{name}`: “at the request of …” followed by the name exactly as supplied. The host provides the appropriate grammatical form. |
| `display.document` | A full-column document without a bubble. Copy and feedback stay visible. Use `display.showAuthor: false` to hide the symbol and name in a one-to-one conversation. |
| `display.canReact`, `canReply` | Reaction and Reply buttons. In `person`, Edit and Delete then move to the “⋯” menu. With neither feature enabled, the original two buttons remain. |
| `display.reacting` | The emoji reaction is pending. The chip ignores additional presses. |
| `display.picker` | The six-emoji picker is open. Opening and closing emit `toggle {kind: react, open, quiet?}`. |
| `display.replyLoaded: false`, `replyDeleted` | If the original message is missing from the feed, show a hint without scrolling. If deleted, show “Message deleted.” |
| `display.canStop` | Stop reply while waiting for a document. Emits `stop {id}`. |
| `display.fold_open` | The full text is expanded. `toggle {kind: fold, open}`. |

Long document text collapses when it exceeds approximately 14 lines, with two extra lines of tolerance, measured using the column’s line height. A table remains visible and does not count toward the limit. A proposal sits outside the text. A person’s avatar uses `sf-avatar` (`inert`, outside the feed’s Tab order). If the image fails to load, initials use a muted color derived from the name. Other speakers use `avatars` markup with `sf-icon`, since `sf-avatar` has no icon setting. The word next to the name is `sf-badge`. A view without the runtime, such as a widget or pilot, uses the original initials and symbol and has no `ctx.avatar`.

### Appearance

The component reads these public variables without setting them: `--sf-chat-message-width` (reading column width), `--sf-chat-message-text-color`, `--sf-chat-message-muted-color`, `--sf-chat-message-bubble-color`, and `--sf-chat-message-border-color`.

## Accessibility

- A message is an `article` named “Assistant” or “You,” or named for its author in the `person` template. A pending reply has `aria-busy="true"`.
- Copy, feedback, sources, and citation buttons have accessible names. A polite live region announces copy and feedback results. Errors and lost connections use `role="alert"`.
- In the feedback question, Enter submits and Escape dismisses. In the `person` editor, Enter saves, Shift+Enter inserts a line break, and Escape cancels. Delete confirmation focuses Cancel.

## API reference

This reference comes from the `chat` package’s component manifest in release `chat-781e310b0302`, built against Framework release `ui-da57c86bfa12`. It updates with each release. To correct a description, edit the manifest.

Each attribute has a corresponding camelCase property on the element, for example `search-placeholder` becomes `searchPlaceholder`. The property for `template` is `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-message>` |
| Purpose | One chat message: an assistant reply with formatting, sources, verification status, notes, a proposed change, feedback, and task clarification, or a pending reply. It can also show a user question with attachments, or a message between people in the `person` template. The component reports the user’s action and the application determines its effect. |
| Contract | `smart.chat-message`, version `1.8.2` |
| Distribution | `chat` package (`SF_BOOT_CONFIG.packages.chat`) |
| [Lifecycle](/en/guide/smart-components/quality/#component-readiness) | Experimental. The API may change between releases. |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | `host-required` |

### Attributes

- `template` — `string`. Default: `default`. `default` displays an assistant reply or a user question (Message in API.md). `person` displays a message between people.
- `root-class` — `string`. Empty by default. Custom CSS classes for the rendered element.
- `root-style` — `string`. Empty by default. Custom styles for the rendered element, for example `max-width: 20rem`.
- `message` — `object`. Message supplied via the property or a JSON island. Plain text is rendered as text and HTML is sanitized. Conversations between people (1.4.0) support reactions and reply_to. A document author supports asked_by.
- `display` — `object`. Default: `{}`. Application-side state (view 0.3): wait, busy, feedback, retried, note, code, sources_open, steps_open, brief, brief_draft. For person: own, first, last, showName, editing, askDelete, conflict (1.2.0), divider (1.2.0), day, editLimit (1.3.0). Conversations between people (1.4.0): canReact, canReply, reacting, picker, replyLoaded, replyDeleted, document, showAuthor, canStop, askDelete, fold_open.
- `features` — `object`. Default: `{"feedback":true,"proposals":true,"memory":true,"brief":false}`. Features offered by this surface: feedback, proposed changes, memory notes, and task clarification.

### Methods

- `focus(options?: object)` — Returns `null`. Focuses the base element.
- `focusField(blockId: string, key?: string)` — Returns `boolean`. Reveals and focuses a card field (`x-blocks`, 1.7.0). Identify a missing document value by the card block’s `id` and field key. Returns whether this message contains the card.
- `settleBlock(blockId: string, result: object)` — Returns `null`. Application response to card submission (`x-blocks`, 1.6.0): applied `{block}`, conflict, or refused with field errors, the closed reason (removes the card buttons), or an application message. The window calls this method and the card displays the response.

### Events

All events fire on the element and bubble. See [Names and common terms](/en/guide/smart-components/names/) for the verbs used in event names. Shared base element events are listed under [Component model → Base interface](/en/guide/smart-components/model/#base-interface).

- `sf-chat-message-retry` — `detail`: `{ id?: any, key?: string, kind?: string }`. Retry a failed reply `{id}`, an unsent user message `{key}` (its client key), or a failed user attachment `{id, key, kind: file}`.
- `sf-chat-message-check` — `detail`: `{ id: any }`. Refresh after waiting stops, a reply is delayed, or the connection is lost. Asks the application whether the reply arrived (chat-specific verb `check`).
- `sf-chat-message-rate` — `detail`: `{ id: any, value: string, reason?: string|null, note?: string }`. Helpful or Not helpful `{id, value: up|down}`, or Submit on the feedback card `{id, value: down, reason, note}`. The buttons reflect feedback immediately. The application stores it in `display.feedback`.
- `sf-chat-message-cancel` — `detail`: `{ id: any, kind: string }`. Not now or Escape on the feedback card `{id, kind: rate}`. The Not helpful rating remains.
- `sf-chat-message-drafted` — `detail`: `{ id: any, reason: string|null, note: string }`. The user changed the selection or comment `{id, reason, note}` on the feedback card. The application also stores the draft in `display.feedback.draft`.
- `sf-chat-message-toggle` — `detail`: `{ id: any, kind: string, open: boolean, quiet?: boolean }`. A local section opened or closed: sources {kind: sources} (stored in display.sources_open), reply steps {kind: steps} (display.steps_open, 1.1.0), or, for person, the editor {kind: edit} or delete confirmation {kind: delete} (stored in display.editing and display.askDelete). Conversations between people (1.4.0) also support the reaction picker {kind: react} and text folding {kind: fold}.
- `sf-chat-message-open` — `detail`: `{ id: any, kind: "preview" | "quote" | "thread" | "document", source?: object, target?: any, document?: object }`. A source or reply attachment requests a preview: {id, kind: preview, source}. An application that provides the preview cancels the event. Otherwise a citation opens the source list and a file opens a new tab. Clicking a quote sends {id, kind: quote, target}. Requesting a message discussion sends {id, kind: thread}. Opening a document sends {id, kind: document, document}.
- `sf-chat-message-copied` — `detail`: `{ id: any, done: boolean }`. The reply was copied with its sources `{id, done}`. The action row announces the result politely.
- `sf-chat-message-submit` — `detail`: `{ id: any, text: string, kind: string, block_id: any, action: string, revision: string, values: object }`. A task clarification answer is sent as a message (API.md v1.2): a selected option, custom text, multiple answers separated by “; ” with “—” for a skipped answer, or “Yes” on the card. Also covers saving or canceling a card (1.6.0, `x-blocks`): `{id, kind: block, block_id, action, revision, values}`. Only changed fields appear in `values`, and numeric field values are strings. The window responds via `settleBlock`.
- `sf-chat-message-save` — `detail`: `{ id: any, values: object }`. In the `person` template, the edited message `{id, values: {body}}` (port `message.edit`). Unchanged or empty text yields `toggle {kind: edit, open: false}` instead.
- `sf-chat-message-delete` — `detail`: `{ ids: array }`. In the `person` template, Delete was confirmed `{ids: [id]}` (port `message.delete`).
- `sf-chat-message-react` — `detail`: `{ id: any, emoji: string, on: boolean }`. A reaction chip or picker selection: {id, emoji, on}. The application maintains the count. display.reacting marks a pending reaction.
- `sf-chat-message-reply` — `detail`: `{ id: any }`. Reply: {id}. The application determines which message the composer replies to.
- `sf-chat-message-stop` — `detail`: `{ id: any }`. Stop a pending document reply if display.canStop permits it: {id}.

### Accessibility

- Role: article (`article`).
- Accessible name: supplied internally.
- Keys: `Tab`, `Enter`, `Escape`, `Shift+Enter`.
- Focus: The message is an `article` named “Assistant” or “You” (author or “You” for `person`). Pending replies have `aria-busy`. Copy, feedback, sources, and citations use native buttons with accessible names. A citation opens the source list and focuses that source. A polite region in the action row announces copy and feedback results. Errors and lost connections use `role=alert`. On the feedback card, Enter submits and Escape dismisses. In task clarification, Enter submits a custom answer. In the `person` editor, Enter saves, Shift+Enter inserts a line break, and Escape cancels. Delete confirmation focuses Cancel.

### Minimal markup

```html
<sf-chat-message></sf-chat-message> with element.message = {id: 'msg_03', role: 'assistant', status: 'completed', text: 'Annual leave is 28 calendar days.'}
```

### Source

- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-message`
- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-message/rule.js#name=cl-chat-message`

## See also

- [Feed](/en/smart/content/list-feed/) — The feed that contains the message.
- [Chat composer](/en/sets/chat/chat-composer/) — Enter questions and attach files.
- [Change confirmation](/en/smart/actions/confirm-change/) — The proposal card inside a reply.
