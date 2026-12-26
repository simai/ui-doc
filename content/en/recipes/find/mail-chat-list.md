---
title: "Mail and conversation list"
description: "Group inbox messages and conversations by day, showing senders, subjects, unread counts, and pending replies, with Show more and row-sized loading placeholders."
---

# Mail and conversation list

Group incoming messages and conversations by day so users can see the sender, topic, unread items, and items awaiting a reply. Put “Show more” at the bottom and reserve each row’s space with a skeleton while the list loads.

## Example

In SIMAI Mail, click a row to open its message on the right and clear the unread count. Show more loads the previous week. The “⋯” row menu offers Mark as read, Archive, and Delete.

:::example {id="recipes/mail-chat-list/overview" label="Inbox" preview=sandbox log="sf-list-open sf-list-load-more sf-list-apply" log_console=true log_open=false}
:::

## When to use it

| If | Use |
|:---|:---|
| Messages, conversations, or notifications with senders in chronological order | This recipe: a [list](/en/smart/content/list/) grouped by day |
| Messages within one conversation | A [feed](/en/smart/content/list-feed/) with older entries at the top and the user’s messages on the right |
| Files and versions without senders | A [list](/en/smart/content/list/) with icons and groups by key |
| Mail with columns for campaigns or reports | A table with the List footer recipe |

## States

:::example {id="recipes/mail-chat-list/states" label="List states" preview=sandbox}
:::

## On phones

Open the first example at phone width. Only the list remains visible, and opening a message navigates to its own page. Rows stay on one line per text field. Long subjects truncate, and the unread count stays at the edge.

## Density

Pro mail and chat use compact density on desktop: shorter rows, smaller avatars, and smaller text. Use regular density on phones.

:::example {id="recipes/mail-chat-list/density" label="Regular and compact density" preview=sandbox}
:::

## UI copy

- First line: sender’s name or company.
- Second line: subject and message preview, such as “December supply agreement — I’ll send it this afternoon.”
- Label recent days “Today” and “Yesterday,” then show the date.
- Use a short “Waiting” badge for a pending reply.
- Empty: “Your inbox is empty.” Error: “Couldn’t load messages. The mail server didn’t respond. Your messages are still there.”

## Components

| Part | Component | Configuration |
|:---|:---|:---|
| List | [List](/en/smart/content/list/) | `group-by="day"`, `sticky-headings`, and `no-wrap`. Set `selected` to the open message. |
| Avatar | [Avatar](/en/smart/content/avatar/) | Row `avatar`: `{text: "AB"}` for tinted initials, `{icon: "smart_toy"}` for a bot, or `shape: "square"` for a company or mailing list |
| Sender and subject | [List](/en/smart/content/list/) | `text` for the sender and `supporting` for the subject and preview |
| Unread messages | [List](/en/smart/content/list/) | `count` for a trailing count, a “Waiting” `badge` for a pending reply, and `pinned` for a pinned item |
| Row actions | [List](/en/smart/content/list/) | `actions`: Mark as read, Archive, and Delete (`destructive`) |
| Show more | [List](/en/smart/content/list/) | `has-more` and the `sf-list-load-more` event |
| First paint | [List](/en/smart/content/list/) | `loading` displays row skeletons. |
| Conversation | [Feed](/en/smart/content/list-feed/) | Messages in the open conversation |

## Accessibility

Keyboard navigation:

1. The list has one Tab stop. Up and Down move between rows. Enter opens a message.
2. Shift+F10 or the context menu key opens row actions. The “⋯” button serves mouse and touch users.
3. Use screen reader heading navigation to jump to day headings such as Today or Yesterday.
4. After Show more, keep focus in place and announce the new rows.

| Element | Screen reader announcement | Source |
|:---|:---|:---|
| Row | “Anna Bell, December supply agreement — I’ll send it this afternoon, 3 unread” | `text`, `supporting`, `count` |
| Open message | “Current” | `selected` |
| Loading more | “4 more messages loaded” | list |

## Implementation guidelines

:::example {id="recipes/mail-chat-list/do-dont" label="Implementation guidelines" preview=sandbox}
:::

- **Show unread state with a semibold sender name.** Add a trailing number only for conversations with multiple unread messages. Keep the cue independent of color.
- **Group by day.** Today and Yesterday headings replace repeated dates in each row.
- **Reserve row space on first paint.** Row-sized skeletons keep the list stable when messages arrive.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Mail and conversation list, release ui-1ed6b6c9a040.
Rules:
1. Use sf-list group-by="day" sticky-headings no-wrap for mail and conversation lists. For messages inside one conversation, use sf-list-feed.
2. Set text to the sender, supporting to the subject and preview, and date to the timestamp used for day groups. Set avatar to {text: initials} or {icon, shape: "square"} for companies and bots.
3. Use semibold sender text for unread items. Set count only on conversations with more than one unread message. Mark a pending reply with badge {text: "Waiting", tone: "warning"} and pinned items with pinned.
4. Provide row actions: Mark as read, Archive, and Delete (destructive: true).
5. For loading more, use has-more and sf-list-load-more. Use loading for first paint, empty-text for empty results, and sf-empty-state kind="error" for failures.
6. On desktop, use data-sf-density="compact" for mail and chat. On phones, show the list alone and open a message on its own page. -->
<div data-sf-density="compact">
  <sf-list id="inbox" label="Inbox" group-by="day" sticky-headings no-wrap has-more></sf-list>
</div>
<script>
  const inbox = document.getElementById('inbox');
  inbox.items = [
    {id: 'm2', text: 'Anna Belova', supporting: 'December supply agreement — I’ll send it after lunch', avatar: {text: 'AB'}, count: 3, date: '2026-11-15T11:20:00'},
    {id: 'm3', text: 'Pro Assistant', supporting: 'Request #4417 needs a response', avatar: {icon: 'smart_toy'}, badge: {text: 'Pending', tone: 'warning'}, date: '2026-11-15T09:05:00'}];
  inbox.actions = [{id: 'read', text: 'Read', icon: 'drafts'}, {id: 'archive', text: 'Archive', icon: 'archive'}, {id: 'delete', text: 'Delete', icon: 'delete', destructive: true}];
  inbox.addEventListener('sf-list-load-more', () => { /* load earlier messages */ });
</script>
```

## Where it is used

| Product | Screen |
|:---|:---|
| SIMAI Mail | Inbox and folders |
| SIMAI Pro chat | Conversation list |
| simai.io portal | Notifications |

## See also

- [List](/en/smart/content/list/) — all list settings
- [Feed](/en/smart/content/list-feed/) — messages within one conversation
- [Avatar](/en/smart/content/avatar/) — initials and hues
