---
title: "Chat window"
description: "A complete chat window using a host port, with a conversation list, open conversation, composer, partner selector, and My files."
---

# Chat window

:badge[sf-chat-window]{variant=outline scheme=on-surface size=1/2} :badge[1.15.0]{variant=outline scheme=on-surface size=1/2}

The chat window includes the conversation list, open conversation, composer, chat partner selector, and My Files. The Loader fetches its parts automatically: [Conversation list](/en/sets/chat/chat-threads/), [Feed](/en/smart/content/list-feed/), [Chat composer](/en/sets/chat/chat-composer/), [Chat partner selector](/en/sets/chat/chat-interlocutor/), and [Chat message](/en/sets/chat/chat-message/). Use this component for a complete chat interface.

The host supplies the data and responds to window intents. It handles network requests, permissions, billing, memory, and delivery. The window keeps only page-local state: drafts for each conversation, which failed reply has already been retried, and where focus should move.

**Part of the `chat` set.** [SIMAI Chat](/en/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`) distributes this component separately from the SIMAI Framework release under the [Pro license](/en/sets/licence/). The example and reference use the set release loaded by this site. The badge shows the component version in that release. See [Chat](/en/sets/chat/#set-release) for all component versions.

## Example

:::example {id="smart-components/chat-window/overview" label="Conversation, list, and composer" preview=sandbox}
:::

## Markup

Declare capabilities on the element with `<sf-chat-window capabilities="…">`. The page supplies the port and data (see [Port and intents](#port-and-intents)).

- `capabilities` lists the parts of the port supported by the host (`assistant`, `people`, `files`, `edit`, `delete`, `feedback`, `proposals`, `conversation-create`, `conversation-manage`, `interlocutors`, `read`) and window-specific capabilities, separated by spaces. The window omits unsupported features and answers their intents with a capability-unavailable response.
- Use `landmark` and `heading-level` to embed the window in another page, with `section` and heading level `2`.
- Port data are also settings: `me`, `conversations`, `conversation`, `messages`, `history`, `feed-state`, `limits`, `interlocutors`, and `notice`. Use `set-data {data}` to set multiple values at once.

## Variants

### Embedded window

`embedded` embeds the window in a page with its own border and a height determined by its container. In the example it sits below the page heading. `landmark="section"` makes it a page section and `heading-level="2"` sets its heading one level below the page heading so screen readers announce the hierarchy correctly.

Without `embedded`, the window occupies the full viewport height for use on a dedicated page. These examples use embedded windows so the example frames can fit their content.

:::example {id="smart-components/chat-window/embedded" label="Window embedded in a page" preview=sandbox}
:::

## States

### No conversation open

Before a conversation opens, the window centers a welcome message and the composer waits for a first question. If the host declares no partners (`interlocutors`), the window replaces the composer with “Select a conversation on the left or start a new one.”

:::example {id="smart-components/chat-window/greeting" label="Welcome view with no conversation" preview=sandbox}
:::

## Usage

### Port and intents

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create"></sf-chat-window>
<script type="module">
  const chat = document.querySelector('sf-chat-window');
  chat.connectPort({
    port: 'simai.chat-port', version: '1.0.0', capabilities: ['conversation-manage'],
    raise: (intent, payload) => host.answer(intent, payload), // {answer, reason, data}
  });
  chat.setData({me, conversations, conversation: null, messages: [], history: {has_older: false}, feed_state: 'ready'});
</script>
```

Supply the port with the base action `connect-port {port}`. The port is a `{port, version, capabilities, raise}` object. Its `raise` function responds to an intent with `{answer, reason, text, data}`. The `answer` field is `applied`, `conflict`, `refused`, or `unavailable`. The window applies data returned in a successful response as it would any incoming data.

Each intent first emits a cancelable `sf-chat-window-<verb>` window event with `detail` set to `{request-id, intent, kind, payload}`. If the page cancels it, the window refuses the intent without calling the port. A host without a port can listen for these events and respond with `settle {request-id, result}`.

```js
chat.addEventListener('sf-chat-window-open', (event) => {
  if (event.detail.kind === 'conversation') history.pushState({}, '', `/chat/${event.detail.payload.conversation_id}`);
});
```

### Window-specific capabilities

The host declares additional window features in `capabilities`: `x-archive-view` for a separate archive, `x-conversations-paging` for another page of conversations, `x-conversations-search` for title search, `x-conversation-pin` for pinning, `x-early-upload` for immediate upload on file selection, `x-my-files` for showing My files in place of the conversation, `x-brief` for task clarification within replies, `x-conversation-start` for New direct message and New group, `x-members` for viewing group members, `x-members-manage` for managing membership, `x-reactions` for message reactions, and `x-reply` for replies to individual messages.

### Layout and page controls

The window uses the Framework core’s `.sf-workspace` workspace. The container width determines its layout. Above 72rem, the list, conversation, and source preview occupy separate columns. In narrower containers, a single region is visible. Back to conversations in the conversation header returns to the list, and the source preview opens over the conversation with a backdrop. The window provides its own search above the list, heading, composer at the bottom of the reading column, and My files view in the conversation region. The page supplies its skip link, buttons, usage display, and expired-session dialog. Insert these into `parts` before connecting the window. Place a custom rail first in `parts.shell` with the `.sf-workspace-rail` class. Set `data-sf-workspace-list="hidden"` on the shell to hide the list. The `chat-shell--side-hidden`, `chat-shell--side-open`, `chat-shell--preview`, and `chat-shell--preview-sheet` classes have been removed. Public variables: `--sf-chat-window-side-width`, `--sf-chat-window-side-color`, `--sf-chat-window-width`, `--sf-chat-window-text-color`, `--sf-chat-window-muted-color`, and `--sf-chat-window-border-color`.

### Conversations between people

Enable `people` for conversations between people. These features are enabled with `people`. Reactions and replies also require their own capabilities.

**Speaker identity.** Presentation follows the author. `author.kind` accepts `person` (default), `assistant`, `agent`, or `bot`. This field is outside port 1.0 and is read only with `people`. Without it, `kind: assistant` is interpreted as `assistant`. A person gets a bubble and an `sf-avatar` (`author.avatar_url`, then `author.avatar`, falling back to initials). Other authors use a full-column document with no bubble and text the same size as human messages. A neutral symbol, name, and “AI,” “Agent,” or “Bot” label identify them independently of color. The “at the request of …” line displays the name from `asked_by: {name}` as supplied. The host provides the appropriate grammatical form. A document supports reply steps, sources, files, and waiting state. Copy and feedback remain visible. A rating is visible only to the person who gave it. Text longer than about 14 lines collapses behind Show more. Tables and proposals stay visible. Find in conversation matches collapsed text only after it is expanded. In a direct conversation (`conversation.type: private`), the header already identifies the speaker, so the feed omits the symbol and name. Documents cannot be edited. Deletion requires `can_delete`.

**Composer availability.** An AI reply in progress leaves the composer available. It does not queue anyone or take focus when complete. Only the message itself shows a stop button, and only when the host permits it (`can_stop`) and `assistant` is present. The window emits `wait.stop {conversation_id}`, since the port has no verb for stopping an individual message. While the user’s own message is being sent, the composer waits without a stop button.

**Header.** With `people`, the header identifies the partner with the list row’s avatar (`avatar`), a title, and a subtitle (`subtitle` from the row or conversation, for example “12 members” or “Online”). The empty assistant selector stays hidden without `interlocutors`. Without `people`, the standard header remains.

#### Reactions

`message.reactions: [{emoji, count, mine}]` adds reaction chips below the message with a pressed state and an accessible name such as “Reaction 👍, 3, yours.” Hover or focus reveals up to three controls: Reply (with `x-reply`), Reaction, and a “⋯” menu with Edit and Delete when permitted. On touchscreens they remain visible and have touch targets of at least 44 px. Without `x-reactions` and `x-reply`, a human message keeps its original two buttons. Arrow keys move through the six-emoji picker. Escape closes it and returns focus to its trigger.

`message.react {conversation_id, message_id, emoji, on}` emits `react`. Until the host responds, the chip is pending (`aria-busy`), ignores further presses, and keeps its old count. On `applied` with `data: {message}`, the window merges the message by revision. An equal revision is accepted because a reaction need not change it. An older revision is ignored. A refusal displays a quiet status line above the composer with no change to counts. Reactions are unavailable for deleted messages and the user’s own unsent messages.

#### Reply to a message

`message.reply_to: {id, author: {name}, text}` appears as a quote at the top of a bubble or document, with the name, a one-line excerpt, and a line on the left. Reply shows a dismissible quote bar above the composer and focuses the field. Escape in the field dismisses the bar first. Clicking a quote scrolls to the original message if it is in the feed and briefly highlights it. With `prefers-reduced-motion`, scrolling and highlighting use no animation. If the original has not loaded, the viewport stays in place and a hint says “Message not loaded.” A deleted original displays “Message deleted” (`reply_to.is_deleted` or a deleted message in the feed).

**Sending.** Port 1.0 rejects extra fields in `message.send` (`additionalProperties: false`). A quoted reply therefore uses the separate `message.reply` intent and the same `submit` event with `kind: reply`. It carries the usual fields plus `reply_to_id`: `{conversation_id, body, files, client_key, interlocutor, reply_to_id}`. Without a quote, it uses the standard `message.send`. The host adds one case to its adapter. A retry uses `message.retry` with the same `client_key`.

The quote bar clears after a successful send. If sending fails, it stays with the draft text. Switching conversations hides it. Like draft text, it is remembered per conversation on this page and restored when the user returns.

### New direct message and new group

With `x-conversation-start`, the list header offers New direct message and New group. The form appears in place of the conversation and fills the screen on phones. The `sf-input-lookup` component searches for people. The window asks the host via `recipients.search {query}` (event `query`, `kind: recipients`), and the response is `data: {items: [{id, name}]}`. Users cannot select themselves.

Selecting a person immediately starts a direct conversation with `conversation.start {kind: 'private', user_id}`. For a group, Create sends `conversation.start {kind: 'group', title, member_ids, client_key}`. Both emit `create`. The host responds `applied` with `data: {conversation}` and supplies the updated `conversations` list. The window closes the form, opens the conversation, and focuses the composer. `limits.group` sets group limits. Defaults are 120 characters for the title, 49 people, at least 2 characters for a search, and up to 20 results. Without the capability, the standard window behavior applies. Port 1.0 stays unchanged.

### Group members

With `x-members`, the open group’s header (`conversation.type` is `group` or `channel`) offers Members. The members view replaces the conversation and has a heading and Back button. Escape closes it and restores focus to Members. Opening it requests the member list: `members.list {conversation_id}`, event `open`, `kind: members`. The response is `data: {participants: [{id, name, role}]}` with up to 500 people. Roles are Owner, Manager, Member, and Observer. Without `x-members-manage`, this view is read-only.

With `x-members-manage`, the view supports group management. Its header offers Add when the conversation has `can_manage`, and Leave when it has `can_leave`. Each row’s “⋯” menu offers Role, Remove, and Transfer ownership only if the host has set the corresponding row flags `canChangeRole`, `canRemove`, and `canTransfer`. The host determines permissions. Remove, Transfer ownership, and Leave require inline confirmation. A role change applies immediately. Add opens the same people picker used for a new group and explains that the new member will see the entire conversation.

The `member.add`, `member.remove`, `member.role`, `member.transfer`, and `member.leave` intents all emit `apply` with `kind: member`. Adding members, changing a role, and transferring ownership return an updated `{participants}`. Removing a member returns `{removed_user_id}`. After the user leaves, the window closes the members view and reopens the conversation. The response’s `can_manage` and `can_leave` override conversation flags because transferring ownership changes the current reader’s role.

## Accessibility

- Each part keeps its own keyboard behavior, including arrow-key navigation in the list and Enter in the composer.
- The composer receives focus after a new conversation, a change of partner, or the last pending reply. If the focused element disappears, focus moves to Restore above the composer instead of falling back to the page.
- Opening My files focuses its heading. Back and Escape return to the composer. Delete asks for confirmation in the row and focuses Cancel. After deletion, focus moves to the row that took its place.
- The status line above the composer is a polite live region. It stays visible while hovered or focused. An error uses `role="alert"` and offers Retry.
- A narrow container shows one region at a time. When the focused region is hidden, the Framework moves focus to the active row (`aria-current`) on returning to the list, or to Back to conversations on entering the conversation.

## API reference

This reference comes from the `chat` package’s component manifest in release `chat-1b76c55e12c8`, built against Framework release `ui-22467e65a6a9`. It updates with each release. To correct a description, edit the manifest.

Each attribute has a corresponding camelCase property on the element, for example `search-placeholder` becomes `searchPlaceholder`. The property for `template` is `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-window>` |
| Purpose | The complete chat window uses application port `simai.chat-port` 1.0.0. It provides a conversation list with archive, paging, search, and pinning, an open conversation with messages, proposals, feedback, and task descriptions, a composer with attachments and queued questions while waiting, in-conversation search, a partner selector, and My files. The application handles server communication, supplies data, and answers each intent through the port or the `settle` action. |
| Contract | `smart.chat-window`, version `1.15.0` |
| Distribution | `chat` package (`SF_BOOT_CONFIG.packages.chat`) |
| [Lifecycle](/en/guide/smart-components/quality/#component-readiness) | Experimental. The API may change between releases. |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | `host-required` |

### Attributes

- `template` — `string`. Default: `default`. Rendering template name. `default` is built in.
- `root-class` — `string`. Empty by default. Custom CSS classes for the rendered element.
- `root-style` — `string`. Empty by default. Custom styles for the rendered element, for example `max-width: 20rem`.
- `capabilities` — `string`. Empty by default. Space-separated port capabilities supported by the application (`assistant`, `people`, `files`, `edit`, `delete`, `feedback`, `proposals`, `conversation-create`, `conversation-manage`, `interlocutors`, `read`) and window extensions (`x-archive-view`, `x-conversations-paging`, `x-conversations-search`, `x-conversation-pin`, `x-early-upload`, `x-my-files`, `x-brief`, `x-conversation-start`, `x-members`, `x-members-manage`, `x-reactions`, `x-reply`, `x-threads`, `x-blocks`). The window offers only declared features. An unsupported intent receives an unavailable response without emitting an event. The property also accepts an array.
- `landmark` — `string`. Default: `main`. Values: `main`, `section`. Use `main` when the window occupies the entire page. Use `section` inside a page that has its own `main`.
- `heading-level` — `integer`. Default: `1`. Range: 1–2. Heading level for the window’s conversation and welcome headings. Use `2` inside another page.
- `embedded` — `boolean`. Default: `false`. Embeds the window in the application page, using its container’s height and drawing its own border.
- `no-queue` — `boolean`. Default: `false`. Disables queuing. While waiting for a reply, the composer blocks sending and explains why.
- `feed-state` — `string`. Default: `ready`. Values: `ready`, `loading`, `revoked`. Port data `feed_state`: `loading` redraws the column and `revoked` clears the feed, draft, and unsent items. Set via the property (`feedState` or `feed_state` on the port).
- `me` — `object`. Port data `me {id, name}`: identifies the reader.
- `conversations` — `array`. Default: `[]`. Port data `conversations` `[{id, title, type, interlocutor, unread_count, updated_at, archived, pinned}]`, newest first. `pinned` comes from `x-conversation-pin`.
- `conversation` — `object`. Port data `conversation`: the open conversation `{id, title, interlocutor, can_send, archived, revoked}`, or `null` when none is open.
- `messages` — `array`. Default: `[]`. Port data `messages`: messages in the open conversation, oldest first (`kind person|assistant`, `body`, `html`, `files`, `status`, `stage`, `wait`, `sources`, `verification`, `notices`, `proposal`, `feedback`, `summary`, `limit_resets_at`, `brief`, `local`).
- `history` — `object`. Default: `{"has_older":false}`. Port data `history {has_older}`.
- `limits` — `object`. Default: `{}`. Port data limits {body_chars, files_per_message, file_bytes, file_types}. With x-conversation-start the window also has group limits {title_chars, members_max, search_min, search_max, query_chars?}, defaulting to 120, 49, 2, 20, and 80. For conversations between people (1.5.0), the module’s limits.message_chars takes precedence over body_chars. The composer and editor share a limit of 4000 if both are unset.
- `interlocutors` — `array`. Default: `[]`. Port data `interlocutors` `[{id, title, greeting, suggestions, capabilities {attachments, proposals, memory}}]`. The first entry is the default.
- `notice` — `object`. Port data `notice {kind: info|error, text, retry}`: a line above the composer. Errors offer Retry when `retry` is a function.
- `conversation-list` — `object`. Default: `{"archived":false,"has_more":false,"loading":false}`. Window data (`x-archive-view`, `x-conversations-paging`, `x-conversations-search`) `{archived, has_more, loading, query}`: the visible list, availability of another page, loading state, and search query.
- `composer-files` — `array`. Default: `[]`. Window data (`x-early-upload`): composer chips in the port’s file format `{key, id, name, size, state: uploading|ready|failed, progress, reason}`.
- `my-files` — `object`. Window data (`x-my-files`) `{files [{id, name, size, type, created_at, saved_to_base, download_url}], used_bytes, quota_bytes}`. The application supplies the `download_url` URL.

### Properties in a layout document

A `smart.chat-window` node in a [layout document](/en/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) accepts the following:

- Properties: `template`, `capabilities`, `landmark`, `heading-level`, `embedded`, `no-queue`, `feed-state`.

Properties use the values and types of their corresponding attributes. Supply string values as strings (`"size": "1"`, for example). A number such as `1` is rejected with `schema_enum` or `schema_type`. Use `true` or `false` for a Boolean.

### Methods

- `setData(args: object)` — Returns `object`. Assigns multiple port data items by port name or setting name, skipping unknown keys. Retains the 0.3 method `applyData(partial)`. Action `set-data` returns an outcome.
- `settle(args: object)` — Returns `object`. Lets an application without a port respond to an intent: `result {answer, reason, text, data, current}`. Returns `unknown-request` if no pending request matches the ID. Retains the 0.3 method `answer(request_id, result)`. Action `settle` returns an outcome.
- `startConversation()` — Returns `object`. Starts a new conversation from a custom page button (port `conversation.create`) and resolves when the application responds. Action `start-conversation` returns an outcome.
- `openConversation(args: object|string)` — Returns `object`. Opens a conversation (port `conversation.open`). Action `open-conversation` returns an outcome.
- `focusComposer()` — Returns `object`. Focuses the composer, for example from the page skip link, or returns from My files. Action `focus-composer` returns an outcome.
- `openFiles()` — Returns `object`. Shows My files in place of the conversation (`x-my-files`). Returns `capability-not-provided` without that capability. Action `open-files` returns an outcome.
- `closeFiles(args?: object)` — Returns `object`. Returns to the conversation. Setting `focus` to false leaves focus in place. Action `close-files` returns an outcome.
- `setListFooter(args: object)` — Returns `object`. Sets page content below the conversation list, after My files (usage in Mirai24). Pass `null` to remove it. Action `set-list-footer` returns an outcome.
- `openFind(args?: object)` — Returns `object`. Opens conversation search and focuses its field. A query starts the search immediately. The open-find action returns an outcome.
- `closeFind(args?: object)` — Returns `object`. Closes conversation search and restores focus to its trigger. The close-find action returns an outcome.
- `openPreview(args: object)` — Returns `object`. Opens a source preview beside the conversation. Action `open-preview` returns the result.
- `closePreview(args?: object)` — Returns `object`. Closes the source preview and restores focus to its trigger. Action `close-preview` returns the result.
- `openStart(args?: object|string)` — Returns `object`. Shows the new conversation or group form in place of the conversation (`x-conversation-start`). The kind is `private` (default) or `group`. Returns `capability-not-provided` without that capability. Action `open-start` returns an outcome.
- `closeStart(args?: object)` — Returns `object`. Closes the form. Setting `focus` to false leaves focus in place. Otherwise focus returns to the command that opened it. Action `close-start` returns an outcome.
- `openMembers()` — Returns `object`. Shows group members in place of the conversation (`x-members`). Returns `capability-not-provided` without that capability, or `no-members` if the open conversation is not a group. Action `open-members` returns an outcome.
- `closeMembers(args?: object)` — Returns `object`. Closes the members view. Setting `focus` to false leaves focus in place. Otherwise focus returns to the command that opened it. Action `close-members` returns an outcome.
- `focus(options?: object)` — Returns `null`. Focuses the base element.
- `applyData(partial: object)` — Returns `object`. Sets multiple port data items and window-specific data, skipping unknown keys. Each item is also available through a property of the same name. Retained from 0.3. The `set-data` action exposes it in the manifest.
- `answer(request_id: string, result: object)` — Returns `boolean`. Supplies an application response to an intent: `{answer, reason, text, data, current}`. The window applies data from successful responses as incoming data. Returns `false` for an unknown `request_id`. Retained from 0.3 for hosts without a port. The `settle` action exposes it in the manifest.
- `request(intent: string, payload?: object)` — Returns `object`. Raises an intent by port name. Emits `sf-chat-window-<verb>`, then calls the port’s `raise` or awaits the application’s `settle`. Resolves with the response. An undeclared capability returns `unavailable` without an event. A canceled event returns `refused` with reason `prevented`.
- `connectPort(port: object)` — Returns `object`. Base action `connect-port {port}`, equivalent to `setHostPort`. Supplies the `{port: 'simai.chat-port', version, capabilities, raise(intent, payload)}` adapter that responds to every intent.

### Events

All events fire on the element and bubble. See [Names and common terms](/en/guide/smart-components/names/) for the verbs used in event names. Shared base element events are listed under [Component model → Base interface](/en/guide/smart-components/model/#base-interface).

- `sf-chat-window-open` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. A conversation opened from the list (port `conversation.open {conversation_id}`, kind `conversation`), the archive or current list was displayed (`x-archive-view`, `conversations.view {archived}`, kind `list`), or My files was requested (`x-my-files`, `files.list`, kind `files`). Also fires before the window opens a source preview beside the conversation (1.2.0: kind `preview`, intent `preview.open`, payload `{source}`). The window handles the preview locally. Cancel the event to open the source list from the citation instead. Other cases include a group membership request (1.4.0, `x-members`, `members.list {conversation_id}`, kind `members`), a message discussion request (`x-threads`, `thread.open`, kind `thread`), and a document about to open in the same panel (1.12.0, `x-blocks`): kind `document`, intent `document.open`, payload `{document}`.
- `sf-chat-window-load-more` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Requests earlier messages (port `history.older {conversation_id, before_id}`, kind `history`) or the next page of conversations (`x-conversations-paging`, `conversations.more {archived}`, kind `conversations`).
- `sf-chat-window-submit` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Sends a message (port message.send {conversation_id, body, files, client_key, interlocutor}) from the composer, a suggestion, a brief response, or a retried question. A reply to a message (x-reply) uses message.reply, kind reply, with the same data plus reply_to_id. Saving or canceling a card (1.11.0, x-blocks) uses block.submit, kind block {conversation_id, message_id, block_id, action, revision, values}.
- `sf-chat-window-retry` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Retries the same message using its `client_key` (port `message.retry`, kind `message`), or retries a failed attachment (port `file.retry {conversation_id, message_id, file_key}`, kind `file`).
- `sf-chat-window-save` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Edits a message against its revision (port message.edit). Since 1.3.0 the user message editor can resubmit against the current revision after a conflict (“Replace with my version”).
- `sf-chat-window-delete` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Deletes a message against its revision (port message.delete, kind message; since 1.3.0, after inline confirmation). Also used to delete a saved file (x-my-files files.remove {file_id}, kind file).
- `sf-chat-window-read` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Reports the last message actually read (port message.read). Since 1.3.0 this fires when the end of the conversation is visible, at most once every 2 seconds and only for a later message.
- `sf-chat-window-rate` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Rates a reply (port `message.rate {message_id, value, reason, note}`).
- `sf-chat-window-answer` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Responds to a proposed change. The application sends exactly the proposed command (port `proposal.decide {message_id, code, decision: confirm|cancel}`).
- `sf-chat-window-check` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Checks whether a stopped or delayed reply arrived (port `wait.check {message_id}`).
- `sf-chat-window-stop` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Stops waiting for a reply (port `wait.stop {conversation_id}`).
- `sf-chat-window-create` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Starts a new conversation (port `conversation.create {interlocutor}`), or a direct or group conversation (1.4.0, `x-conversation-start`, `conversation.start`, kind `private` `{kind, user_id}` or `group` `{kind, title, member_ids, client_key}`).
- `sf-chat-window-rename` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Renames a conversation (port `conversation.rename {conversation_id, title}`).
- `sf-chat-window-archive` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Archives a conversation (port `conversation.archive {conversation_id, archived: true}`).
- `sf-chat-window-restore` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Restores a conversation from the archive (port `conversation.archive {conversation_id, archived: false}`).
- `sf-chat-window-select` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Selects a different chat partner and starts a new conversation (port `interlocutor.choose {interlocutor}`).
- `sf-chat-window-query` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Searches the list by title (`x-conversations-search`, `conversations.search {query}`) after a typing pause or on Enter, or clears the search on Escape. Also searches for people for a new conversation (1.4.0, `x-conversation-start`, `recipients.search {query}`, kind `recipients`).
- `sf-chat-window-pin` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Pins or unpins a conversation from its row actions (`x-conversation-pin`, `conversation.pin {conversation_id, pinned}`). The chat-specific verb is `events.pin.label`.
- `sf-chat-window-attach` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Files selected, dropped, or pasted for immediate upload (`x-early-upload`, `file.attach {files, conversation_id, interlocutor}`).
- `sf-chat-window-detach` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. A chip was removed from the composer (`x-early-upload`, `file.detach {key}`).
- `sf-chat-window-settled` — `detail`: `{ requestId: string, intent: string, payload: object, answer: "applied" | "conflict" | "refused" | "unavailable", reason?: string|null }`. Reports the application response from the port or from `settle`: `{request-id, intent, payload, answer, reason}`. Fires after the response data is applied and before the window reacts locally, for example by moving focus.
- `sf-chat-window-toggle` — `detail`: `{ kind: "find" | "preview" | "start" | "members", open: boolean, form?: "private" | "group" }`. Conversation search, source preview, the new conversation form, or group members opened or closed: `{kind: find|preview|start|members, open, form?}`. Application states `data-find-open`, `data-preview-open`, `data-start-open`, and `data-members-open` report the same information.
- `sf-chat-window-react` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. A reaction (x-reactions): message.react {conversation_id, message_id, emoji, on}. An applied response with data {message} merges by revision.
- `sf-chat-window-apply` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Group membership management (`x-members-manage`): `member.add`, `member.remove`, `member.role`, `member.transfer`, `member.leave`, kind `member`. Buttons follow application flags (`canRemove`, `canChangeRole`, `canTransfer`; `can_manage`, `can_leave`).

### Accessibility

- Role: region (`region`).
- Accessible name: supplied internally.
- Keys: `Tab`, `Enter`, `Shift+Enter`, `Escape`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `F2`, `Shift+F10`, `Mod+F`.
- Focus: Each part keeps its keyboard behavior (roving focus in the list, Enter in the composer). After starting a new conversation or changing partners, focus moves to the composer. When the conversation’s last pending reply completes, focus returns there without scrolling. If the focused item disappears, for example because its row was archived, focus moves to the return control above the composer. A temporary status line disappears only when neither hovered nor focused and returns focus to the composer. In the queue, Edit restores the question and focuses the composer. Remove focuses the card that takes its place or falls back to the composer. Opening conversation search focuses the search field. Closing it restores focus to the trigger.

### Minimal markup

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create conversation-manage"></sf-chat-window> with element.connectPort({port: 'simai.chat-port', version: '1.0.0', capabilities: [], raise: (intent, payload) => host.answer(intent, payload)}) and element.setData({me, conversations, conversation: null, messages: []})
```

### Source

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window/rule.js#name=cl-chat-window`

## See also

- [Conversation list](/en/sets/chat/chat-threads/) — The left side of the window.
- [Feed](/en/smart/content/list-feed/) — The conversation feed.
- [Chat composer](/en/sets/chat/chat-composer/) — Enter questions and attach files.
