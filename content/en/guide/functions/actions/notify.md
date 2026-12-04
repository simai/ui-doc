---
title: "Notifications"
description: "Use SF.notify and SF.notifications to show a message with a status, title, action, and duration in the shared notification area."
---

# Notifications

Call `SF.notify` to report an outcome, such as a successful save, a sent message, or a failure. All components share one notification area at the edge of the viewport. Messages queue there without overlapping. Use `SF.notifications` to configure the area and read its message history.

## Usage

```js
const handle = SF.notify({status: 'success', title: 'Saved', text: 'Everyone can see the changes.'});
SF.notify('Link copied');      // string containing the message text
handle.close();

SF.notifications.configure({placement: 'top-end', max: 3});
SF.notifications.history();          // the last 50 messages, newest first
```

| Parameter | Behavior |
|:---|:---|
| `status` | Accepts `neutral` (default), `info`, `success`, `warning`, or `error`. Unknown values fall back to `neutral`. |
| `title`, `text` | Notification title and body. Supply at least one. |
| `action` | Adds a button described by `{label, onSelect(record)}`. Selecting it closes the message. |
| `actions` | Adds two buttons using an array, `[{label, onSelect}, …]`. |
| `duration` | Time to display the message, in milliseconds. Use `0` to keep it open until dismissed. The default is five seconds. Warnings and errors stay open until dismissed by default. |
| `icon` | Overrides the status icon. |
| `key` | Messages with the same key share a notification. Repeats increment its counter. Without a key, messages are grouped by status, title, and text. |
| `source` | Identifies who raised the notification. Included in its history record. |
| `silent` | When `true`, records the message and dispatches its event without displaying it. |

`SF.notify` returns `{id, close()}`. Use `SF.notifications.configure({placement, max})` to choose a corner (`top-start`, `top-end`, `bottom-start`, or the default `bottom-end`) and the maximum number of visible messages (four by default). Use `close(id)` to dismiss a message and `history()` to read records with `{id, status, title, text, source, time}`.

## Availability

Available from Core as soon as `core.js` runs. The notification component loads on the first call.

## Example

The buttons raise notifications with three different statuses. The third includes an action. The log shows the `sf-notification` event dispatched before each message appears and records selection of the action.

:::example {id="guide/functions/notify" label="Notifications" preview=sandbox log_console=true}
:::

## Special cases

- Without a title or text, `SF.notify` returns `null`, logs a console warning, and displays nothing.
- Before display, the document receives an `sf-notification` event with the record in `detail`. A notification center can save the record and call `preventDefault()`. The message then remains in history without appearing on screen.
- Screen readers announce errors immediately and other statuses politely.
- The timer pauses while the pointer or keyboard focus is on the notification.

## See also

- [Toast notifications](/en/components/feedback/toast/#page-notifications) describes the appearance and options for a message.
- [Windows and panels](/en/guide/smart-components/layers/) explains how the notification area stays above dialogs.
