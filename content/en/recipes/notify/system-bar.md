---
title: "System alert bar"
description: "Show product-wide conditions that need attention, such as license expiration, low disk space, an unresponsive site, or scheduled maintenance, in a bar above the header. Show the most severe notice first and the rest under More N."
---

# System alert bar

Some conditions matter on every page: a license is about to expire, a disk is nearly full, a customer site has stopped responding, or maintenance is scheduled overnight. Use a bar above the header. It shows the most serious notice first, provides one action to address it, and opens a “More N” list for other notices. Keep the bar visible as long as the condition persists.

## Example

Choose what the server reports. The bar shows the most severe notice and takes its color. “3 more” opens the remaining notices. Mark as read removes the warning.

:::example {id="recipes/system-bar/overview" label="Server panel" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-minimize" log_console=true log_open=false}
:::

## When to use it

| What happened | Where to show it |
|:---|:---|
| A product-wide or server-wide condition needs action, such as an expiring license, low disk space, or an unresponsive site | Bar above the header |
| A condition affects one page or section, such as a read-only section or filtered records | An [alert](/en/smart/feedback/alert/) at the start of the page |
| The user’s action succeeded or failed, such as saving a record or sending a message | [Toast](/en/smart/feedback/toast/) |
| A history of events and who performed each action | Notification center in the admin menu |

Keep the bar for as long as the condition persists. For example, keep it while the disk is full. Use a separate control for cookie consent. See [Choosing a message](/en/recipes/notify/which-message/) for other placements.

## Variants

### Scheduled maintenance

Announce maintenance in advance with an informational notice. Mark as read hides it for one day. One hour before maintenance starts it reappears and stays visible. Activate Mark as read, then advance the clock.

:::example {id="recipes/system-bar/variants" label="Scheduled maintenance" preview=sandbox log="sf-alert-bar-acknowledge" log_console=true log_open=false}
:::

## States

All states use the same bar with different lists. Until the server supplies the list, the bar is absent. It appears above the header without shifting the content below.

- **All clear.** An empty list leaves no bar and occupies no space. Omit a separate confirmation that everything is fine.
- **First paint.** The server renders the list into the page so the bar is visible immediately. If the list arrives later, the bar appears and a screen reader announces it.
- **Unable to retrieve status.** Omit the bar and record the failure in the page log. A failed status request does not establish a product condition.

:::example {id="recipes/system-bar/states" label="States" preview=sandbox}
:::

## On phones

The buttons move below the text and align with its start. The space below the last button matches the space above the icon. Open the example in full screen and select a phone viewport.

:::example {id="recipes/system-bar/phone" label="Phone" preview=sandbox}
:::

## Density

In the admin interface, set `data-sf-density="compact"` on the root to reduce the bar’s text, spacing, and buttons by one step along with the rest of the screen.

:::example {id="recipes/system-bar/density" label="Density" preview=sandbox}
:::

## Writing the message

| Situation | Use | Avoid |
|:---|:---|:---|
| License | “Your SIMAI Pro license expires on November 30. You will stop receiving updates after that date.” · “Renew” | “Attention! License!” |
| Disk | “The disk is 98% full. Sites will stop saving files and databases.” · “Free up space” | “Disk error” |
| Site | “shop.example.ru has been unresponsive for 12 minutes.” · “Open site” | “Site unavailable (code 502)” |
| Maintenance | “The panel will be unavailable during scheduled maintenance on November 16 from 02:00 to 03:00 Moscow time.” | “Maintenance!!!” |
| Acknowledgment | “Mark as read” | “Mark that you have seen this” |

Describe what happened and its consequences. Name the action on the button. Avoid exclamation marks and error codes.

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Full-width bar with a strong fill above the header | [Alert bar](/en/smart/feedback/alert-bar/) | Use `size="1/2"` in the admin interface and `size="1"` on a site. `label` names the region. |
| Most severe message first | [Alert bar](/en/smart/feedback/alert-bar/) | `items[].level` in order: `error`, `warning`, `info`. Newer items come first by `time` within each level. |
| Action button and Mark as read | [Alert bar](/en/smart/feedback/alert-bar/) | `action: {label, href}`, `acknowledge: {label: 'Mark as read'}`. Use low-height buttons. |
| “More N” | [Alert bar](/en/smart/feedback/alert-bar/) | Appears automatically when more than one notice exists. |
| Keep errors visible | [Alert bar](/en/smart/feedback/alert-bar/) | An item with `level: 'error'` has only Minimize. It has no acknowledgment or close button. |
| Hide scheduled maintenance for a day | Page | On `sf-alert-bar-acknowledge`, store the expiry time: one day from now or one hour before maintenance, whichever comes first. |
| Switcher in the example | [Segmented control](/en/smart/actions/segmented/) | For demonstrating states only |

## Accessibility

- The bar is a region named “Important notices” (`label`). It is not announced on initial load.
- A new error is announced immediately. Other new notices are announced politely. The bar leaves focus in place.
- Keyboard order: action button, Mark as read, More N, then Minimize. Enter and Space activate controls. Esc closes the More N list and returns focus to its button.
- State the severity in words such as “Error” or “Warning” as well as with color.

## Implementation guidelines

- **Use a single bar for the product.** Show the most serious notice in the bar and group the others under More N.
- **Reserve the bar for product status.** Use a toast for action outcomes such as “Saved” or “Could not send.”
- **Keep errors visible.** While the disk is full, the bar remains available even if minimized.

## Copy for AI

```html
<!-- SIMAI Framework recipe “System alert bar”, release ui-1ed6b6c9a040.
Rules:
1. Use sf-alert-bar for a product-wide condition that requires action. Keep it visible until the condition clears. Use sf-alert for a page-level issue and sf-toast for feedback after an action.
2. Place one bar above the header, with size="1/2" in an admin application or size="1" on a website. Set label="Important notifications".
3. Use items: {id, level: error|warning|info, text, source, time, action: {label, href}, acknowledge: {label: 'Mark as read'}}. Show the most severe item first and group the rest under “N more.”
4. Omit acknowledge for an error. Users may only collapse it.
5. For scheduled maintenance, handle sf-alert-bar-acknowledge by hiding the notice until min(now + 24 hours, start − 1 hour). From one hour before the start, show it without acknowledge.
6. Explain what happened and its impact. Use an action verb on the button. Omit exclamation marks and error codes. -->
<sf-alert-bar id="system-bar" size="1/2" label="Important notifications"></sf-alert-bar>
<script type="module">
  const HOUR = 3600000;
  const bar = document.querySelector('#system-bar');
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const hiddenUntil = Number(localStorage.getItem('work-hidden-until') || 0);
  const soon = Date.now() >= start - HOUR;
  const work = {id: 'work', level: 'info', text: 'The panel will be unavailable during scheduled maintenance on November 16 from 2:00 to 3:00 AM Moscow time.'};
  bar.items = [
    {id: 'disk', level: 'error', text: 'Disk usage is at 98%. Sites will soon run out of space to save files and databases.', source: 'Server', action: {label: 'Free up space', href: '/server/disk'}},
    {id: 'licence', level: 'warning', text: 'Your SIMAI Pro license expires on November 30.', action: {label: 'Renew', href: '/licence'}, acknowledge: {label: 'Read'}},
    ...(soon ? [work] : Date.now() >= hiddenUntil ? [{...work, acknowledge: {label: 'Read'}}] : []),
  ];
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => {
    if (event.detail?.id === 'work') localStorage.setItem('work-hidden-until', String(Math.min(Date.now() + 24 * HOUR, start - HOUR)));
  });
</script>
```

## Where it is used

- SIMAI Pro server panel for license, disk, or site availability issues.
- Larena admin interface for license, trial period, and maintenance notices.
- Customer sites for maintenance and outages, with `size="1"`.

## Layout considerations

The More N list expands below the bar in the page flow and pushes the content down. For many events that users can read later, use the notification center, which opens a panel over the page.

## See also

- [Alert bar](/en/smart/feedback/alert-bar/) component
- [Choosing a message](/en/recipes/notify/which-message/)
- [Alert](/en/smart/feedback/alert/) and [toast](/en/smart/feedback/toast/)
