---
title: "Notification list"
description: "Put notifications under a bell in the header, with an unread count, daily groups, a New label, Mark all as read, and an unread filter."
---

# Notification list

Use notifications for events that happened while the user was elsewhere, such as a new order, review, or failed backup. The bell in the header shows the unread count. Activating it opens a panel grouped by day. A New label marks unread entries. Opening an entry marks it as read, and Mark all as read clears the remaining unread entries.

## Example

Open a row to clear its New label and reduce the count on the bell. Select Unread to show only unread entries. Click outside to close the panel and activate the bell to reopen it.

:::example {id="recipes/notifications/overview" label="Alerts" preview=sandbox log="sf-list-open change" log_console=true log_open=false}
:::

## When to use it

- Events occur independently of the user, who needs to learn about them even after leaving the screen.
- Users need to be able to read them later.

Show the result of a user’s own action, such as “Saved” or “Deleted,” in a [toast](/en/smart/feedback/toast/) in the corner. Put a problem that needs fixing in the dashboard’s [Needs attention list](/en/recipes/notify/dashboard/).

## States

With no notifications, use an empty state to explain what will appear here. With no unread notifications, provide a button to show all entries again. The bell shows the unread count. Use skeleton rows while the list loads.

:::example {id="recipes/notifications/states" label="States" preview=sandbox}
:::

## On phones

On phones, notifications open in a full-screen sheet. The All / Unread switcher spans the full width. Open the example in full screen and select a phone viewport.

:::example {id="recipes/notifications/phone" label="Phone" preview=sandbox}
:::

## Density

For admin notifications, set `data-sf-density="compact"` to reduce rows, the switcher, and buttons by one size step.

:::example {id="recipes/notifications/density" label="Density" preview=sandbox}
:::

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Bell | [Icon button](/en/smart/actions/icon-buttons/) | `icon="notifications"`, `appearance="ghost"`, and `scheme="on-surface"`. Use `badge-count` for the unread count and `badge-label` to express it in words. |
| Panel | [Popover](/en/smart/overlays/popover/) | Put the bell in `slot="trigger"` and the panel in `slot="content"`. Use `width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))"` and `placement="bottom-end"`. Put the bell last in its row. The popover does not automatically shift into the viewport, so this arrangement keeps the panel on screen when opened from the edge on a phone. |
| Panel header | An `h2` heading and a [button](/en/smart/actions/buttons/) | Use Mark all as read with `appearance="ghost"`, `scheme="on-surface"`, and `size="1/2"`. Disable it when nothing remains unread. |
| Filter | [Segmented control](/en/smart/actions/segmented/) | Set `size="1/2"` and `full-width`. Give the Unread segment a `count`. |
| Lines | [List](/en/smart/content/list/) | `group-by="day"` and `size="1/2"`. Use `text` for the event, `supporting` for the related item, and `date` for its timestamp. Mark unread rows with `badge: {text: 'New', tone: 'info'}`. |
| Scrolling | Wrapper | `max-h-g4 overflow-auto` keeps the panel header in place while the rows scroll. |

## Accessibility

- Name the bell “Notifications” and include the unread count, for example “3 unread.”
- The panel is a dialog with a heading. `Escape` closes it and returns focus to the bell.
- Mark unread items with a word a screen reader can announce as well as a dot.
- Each row is one `Tab` stop. `Enter` opens the item the notification refers to.

## Implementation guidelines

:::example {id="recipes/notifications/do-dont" label="Implementation guidelines"}
:::

- **Count only unread entries.** An all-time count such as “128” fades into the background. Let the count fall to zero when everything is read.
- **Describe the event in each row.** Use a specific title such as “New order 1042” and identify the related item on the second line. Generic titles like “Notification” or “System message” add little.
- **Label new entries in words.** “New” works in grayscale and for screen readers.
- **Keep notifications in a list.** A toast disappears automatically, taking unread information with it.

## Copy for AI

```html
<!-- SIMAI Framework recipe “Notification list”, release ui-1ed6b6c9a040.
Rules:
1. Use sf-button-icon icon="notifications" appearance="ghost" scheme="on-surface" aria-label="Notifications" for the bell. Set badge-count to the unread count and badge-label to its text equivalent. A count of 0 hides the badge.
2. Use sf-popover label="Notifications" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))". Place the bell in slot="trigger" and the panel in slot="content". Put the bell last, at the end edge of the row. The popover does not shift back into the viewport, so this placement keeps the panel on screen on phones.
3. Use h2 class="flex-1 m-0 text-1 weight-medium" and sf-button appearance="ghost" scheme="on-surface" size="1/2" labeled “Mark all as read” in the panel header. Set disabled when there are no unread items. Below, add sf-segmented size="1/2" full-width with “All” and “Unread” options and count.
4. Use sf-list group-by="day" size="1/2" inside a max-h-g4 overflow-auto wrapper. Set text to what happened, supporting to the affected item, and date to an ISO date. For unread rows, use badge {text: 'New', tone: 'info'}.
5. On sf-list-open, open the event, mark it as read, and recalculate badge-count and count.
6. Use sf-toast for feedback on the user’s own action. Keep it out of the notification list. -->
<sf-popover label="Notifications" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))">
  <sf-button-icon slot="trigger" icon="notifications" appearance="ghost" scheme="on-surface" badge-count="2" badge-label="2 unread" aria-label="Notifications"></sf-button-icon>
  <div slot="content" class="flex flex-col">
    <div class="flex items-cross-center gap-2 p-x-2 p-top-2 p-bottom-1">
      <h2 class="flex-1 m-0 text-1 weight-medium">Notifications</h2>
      <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="Mark all as read"></sf-button>
    </div>
    <div class="p-x-2 p-bottom-1">
      <sf-segmented size="1/2" full-width aria-label="Notifications to display" value="all" items='[{"value":"all","label":"All"},{"value":"unread","label":"Unread","count":2}]'></sf-segmented>
    </div>
    <div class="max-h-g4 overflow-auto p-x-1 p-bottom-1">
      <sf-list id="notifications" label="Notifications" group-by="day" size="1/2" empty-text="No unread notifications"></sf-list>
    </div>
  </div>
</sf-popover>
<script type="module">
  await customElements.whenDefined('sf-list');
  document.querySelector('#notifications').setItems({items: [
    {id: 'n1', text: 'New order 1042', supporting: 'Anna Belova · ₽3,490', icon: 'shopping_bag', date: '2026-11-10T09:41:00+03:00', badge: {text: 'New', tone: 'info'}},
    {id: 'n2', text: 'Order 1039 paid', supporting: 'Oleg Safin · ₽6,750', icon: 'payments', date: '2026-11-09T11:30:00+03:00'},
  ], options: {hasMore: false}});
</script>
```

## See also

- [Dashboard with metric tiles](/en/recipes/notify/dashboard/) for problems that need attention
- [Deletion](/en/recipes/remove/delete/) for a notification with Undo
