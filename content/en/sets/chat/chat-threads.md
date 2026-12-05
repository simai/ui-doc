---
title: "Conversation list"
description: "List conversations newest first, group them by day, mark the open conversation, rename or archive conversations, and load additional pages."
---

# Conversation list

:badge[sf-chat-threads]{variant=outline scheme=on-surface size=1/2} :badge[2.0.5]{variant=outline scheme=on-surface size=1/2}

The conversation list shows a person’s chats with assistants or other people, newest first. It groups them by the date of the last change, marks the open conversation, supports inline renaming and archiving, and requests another page when the end becomes visible. The application supplies the conversations. Use the list in the chat sidebar.

**Part of the `chat` set.** [SIMAI Chat](/en/sets/chat/) (`simai/ui-chat`, npm `@simai-studio/chat`) distributes this component separately from the SIMAI Framework release under the [Pro license](/en/sets/licence/). The example and reference use the set release loaded by this site. The badge shows the component version in that release. See [Chat](/en/sets/chat/#set-release) for all component versions.

## Example

:::example {id="smart-components/thread-list/overview" label="Conversations grouped by day with the second conversation open"}
:::

## Markup

Add the element in markup. Supply conversations from a script using `setThreads()`.

- A conversation has the shape `{id, title, updated_at, archived, caption, unread, avatar}`. `caption` is the line below its title, such as the partner name or latest message. `unread` is the unread count and `avatar` is `{image_url, text}`.
- `selected` identifies the open conversation. The list leaves it to the application to open a conversation after `sf-chat-threads-open` and assign `selected`.
- Use the `footer` slot for content below the list.

## Variants

### Ungrouped list

Use `group-by="none"` for a single list without Today, Yesterday, or Earlier headings, for example in conversations between people where the latest message is more important. Use `no-archive` to remove the archive, `no-create` to remove the new conversation button, and `no-manage` to remove row actions.

:::example {id="smart-components/thread-list/ungrouped" label="Single conversation list without an archive"}
:::

## States

### Loading

While the first page loads, `setLoading(true)` displays a list skeleton and marks the list busy.

:::example {id="smart-components/thread-list/state-loading" label="Loading the first page"}
:::

### Empty

When there are no conversations, the list says so and offers to start one.

:::example {id="smart-components/thread-list/state-empty" label="No conversations yet"}
:::

## Usage

### Data and events

Use `setThreads()`, `appendThreads()`, `upsert()`, and `removeThread()` to update the list. Use `setStatus()` to replace it with a message, for example an error. User interactions emit the following events.

- `sf-chat-threads-open` — `{id}`. The user opens a conversation.
- `sf-chat-threads-create` — New conversation.
- `sf-chat-threads-rename` — `{id, title}`. The conversation was renamed inline.
- `sf-chat-threads-archive` and `sf-chat-threads-restore` — `{ids, id}`.
- `sf-chat-threads-apply` — `{action, id}`. A custom application action from the `actions` property.
- `sf-chat-threads-load-more` — The end of the list became visible while `has-more` was set. If the next page fails to load, call `moreFailed()`.
- `sf-chat-threads-toggle` — `{archived}`. Navigate to or from the archive.

```js
const list = document.querySelector('sf-chat-threads');
list.setThreads(await api.threads(), {hasMore: true});
list.addEventListener('sf-chat-threads-open', (event) => {
  openConversation(event.detail.id);
  list.selected = event.detail.id;
});
list.addEventListener('sf-chat-threads-load-more', async () => {
  try {
    const page = await api.threads({after: cursor});
    list.appendThreads(page.items, {hasMore: page.hasMore});
  } catch {
    list.moreFailed();
  }
});
```

### Row avatar

`avatar`: `shape` is `circle` (default, one person) or `square` (group or channel). `icon` is a Framework icon name to use in place of initials, for example for a channel, agent, or bot. An image in `image-url` takes precedence. Without `avatar`, the row omits the avatar column, leaving no empty space in an AI-only list. Initials use a consistent muted color derived from the conversation title (`sf-avatar` `hue="auto"`, see [Initials color](/en/smart/content/avatar/#initials-color)). `activity` (`running`, `waiting`, `done`, `stopped`, `failed`) shows the current stage of work as a small `sf-badge` in the row, with its text as the accessible name. A pinned conversation (`pinned: true`) appears at the top under Pinned (`pinned`) with a subtle Pinned label (`pinned-text`). Without groups (`group-by="none"`), pinned conversations simply appear first. The application supplies pin and unpin commands via `actions` (`{id: "pin", text: "Pin"}`), receives `sf-chat-threads-apply`, and passes back the record with an updated `pinned`. The list contains only conversations for the current view: archived with `archived`, otherwise unarchived. Inline renaming limits a title to 120 characters.

## Accessibility

- The list is a navigation region with one `Tab` stop. Use `↑`, `↓`, `Home`, and `End` to move between conversations and `Enter` or `Space` to open one.
- The open conversation has `aria-current="page"`.
- `F2` starts renaming. `Enter` saves and `Escape` cancels. `Shift+F10` or the Menu key opens row actions.

## API reference

This reference comes from the `chat` package’s component manifest in release `chat-1b76c55e12c8`, built against Framework release `ui-22467e65a6a9`. It updates with each release. To correct a description, edit the manifest.

Each attribute has a corresponding camelCase property on the element, for example `search-placeholder` becomes `searchPlaceholder`. The property for `template` is `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-threads>` |
| Purpose | The user’s conversations, newest first and grouped by day. Marks the open conversation, supports inline renaming, provides archive and row actions through the Framework menu, uses one Tab stop, and requests another page when the end becomes visible. |
| Contract | `smart.chat-threads`, version `2.0.5` |
| Distribution | `chat` package (`SF_BOOT_CONFIG.packages.chat`) |
| [Lifecycle](/en/guide/smart-components/quality/#component-readiness) | Experimental. The API may change between releases. |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | `host-required` |
| Placeholder before the script loads | The server writes `data-sf-skeleton="rows"`. While data is pending, it renders its own skeleton (see [Reserve space before the script loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads)). |

### Attributes

- `template` — `string`. Default: `default`. Values: `default`. Rendering template name. `default` is built in.
- `root-class` — `string`. Empty by default. Custom CSS classes for the rendered element.
- `root-style` — `string`. Empty by default. Custom styles for the rendered element, for example `max-width: 20rem`.
- `has-more` — `boolean`. Default: `false`. Indicates another page is available. The list requests it when the end becomes visible.
- `archived` — `boolean`. Default: `false`. Archive view. Offers a way back, shows Restore instead of Archive, and omits new conversation.
- `no-create` — `boolean`. Default: `false`. Hides the New conversation button.
- `no-manage` — `boolean`. Default: `false`. Disables row actions, including the menu and F2.
- `no-archive` — `boolean`. Default: `false`. Hides the archive link and the Archive row action.
- `group-by` — `string`. Default: `day`. Values: `day`, `none`. `day` groups by `updated-at` in the reader’s time zone, using Today, Yesterday, a weekday, or a date (as in `sf-list`). `none` displays a single list.
- `label` — `string`. Accessible name for the navigation region. When empty, uses “Conversations” or “Archive” in the page language.
- `loading` — `boolean`. Default: `false`. Shows a list skeleton while the first page loads.
- `status` — `string`. Empty by default. Displays a message, such as an error, in place of the list. Clear it with an empty string.
- `selected` — `string`. Empty by default. The open conversation. A click requests it via open {id}, and the application writes it back.
- `threads` — `array` of `object`. Default: `[]`.
- `create-commands` — `array` of `object`. Default: `[]`. Header commands replacing New conversation: [{id, text, icon?}], supplied as a property. A selected command emits create {kind: id}. An empty list retains the single New conversation command. Both no-create and archive mode hide these commands.
- `actions` — `array`. Default: `[]`.

### Methods

- `setThreads(args: object|list)` — Returns `object`. Replaces the list, keeping only conversations matching the current archive view.
- `appendThreads(args: object|list)` — Returns `object`. Appends the next page without duplicating existing conversations.
- `upsert(args: object)` — Returns `object`. Inserts or updates a conversation in date order.
- `removeThread(args: object|string)` — Returns `object`. Removes one conversation from the list.
- `moreFailed()` — Returns `object`. Signals that the next page failed to load. Reaching the end of the list requests it again.
- `rename(args: object|string)` — Returns `object`. Starts inline renaming, like F2.
- `openMenu(args: object|string)` — Returns `object`. Opens conversation actions, like the row’s “⋯” button or Shift+F10.
- `setLoading(loading: boolean)` — Returns `null`. Shows a skeleton and marks the list busy while the first page loads.
- `setStatus(message: string)` — Returns `null`. Displays a message in place of the list, for example an error. An empty value clears it.

### Events

All events fire on the element and bubble. See [Names and common terms](/en/guide/smart-components/names/) for the verbs used in event names. Shared base element events are listed under [Component model → Base interface](/en/guide/smart-components/model/#base-interface).

- `sf-chat-threads-create` — `detail`: `{ kind?: string }`. The user selected New conversation or a creation command (`kind` is its `id`).
- `sf-chat-threads-open` — `detail`: `{ id: any }`. The user requested a conversation. The application writes back `selected`.
- `sf-chat-threads-rename` — `detail`: `{ id: any, title: string }`. The user renamed a conversation inline. The new title appears immediately. If saving fails, restore the previous title via upsert.
- `sf-chat-threads-archive` — `detail`: `{ ids?: array, id: any }`. Archive `{ids, id}` (id remains available for version 1.0 listeners).
- `sf-chat-threads-restore` — `detail`: `{ ids?: array, id: any }`. Restore `{ids, id}`.
- `sf-chat-threads-apply` — `detail`: `{ action: string, scope?: any, ids?: array, id: any }`. The user selected an application-defined row action: `{action, scope: entry, ids, id}`.
- `sf-chat-threads-load-more` — `detail`: `{ direction: any }`. The end of the list became visible while `has-more` was set: `{direction: after}`.
- `sf-chat-threads-toggle` — `detail`: `{ archived: boolean }`. Navigate to or from the archive.

### Accessibility

- Role: navigation (`navigation`).
- Accessible name: supplied internally.
- Keys: `Tab`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`, `F2`, `Shift+F10`, `ContextMenu`, `Escape`.
- Focus: The list has one Tab stop using a roving tabindex. It targets the last visited row, otherwise the open row, otherwise the first. The open row has aria-current=page, medium font weight, and a system highlight in forced colors mode. F2 starts inline renaming. Enter saves, Escape cancels without reaching the surrounding panel, and leaving the field saves. Focus returns to the row. Shift+F10 or the Menu key opens row actions. The “⋯” button is outside the Tab order.

### Minimal markup

```html
<sf-chat-threads selected="t1"></sf-chat-threads>
```

### Source

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-threads`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-threads/rule.js#name=cl-chat-threads`
