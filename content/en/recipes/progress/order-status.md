---
title: "Order or request status"
description: "Show order or request stages in a dated column, explain delays and cancellations in an alert above it, and list the change history below."
---

# Order or request status

A customer opens an order or an employee opens a request. Show the current stage, when previous stages finished, when the next stage is expected, and the reason for any delay or cancellation. Below the stages, show who changed what. The stages report progress and do not accept clicks.

## Example

Choose the server’s response for the order. For a delay or cancellation, an alert at the top explains why. For a canceled order, mark the stage where it stopped as an error and use dashed lines for the remaining stages.

:::example {id="recipes/order-status/overview" label="Order #48,215" preview=sandbox log="sf-list-timeline-navigate sf-list-timeline-expand" log_console=true log_open=false}
:::

## When to use it

| Scenario | Use |
|:---|:---|
| An order follows three to six fixed stages and the user is waiting for the next one. | This recipe |
| Dates matter: when a stage finished and when the next is expected | Use this recipe with a date beneath each stage. |
| The user completes the stages personally. | Use [Checkout](/en/recipes/edit/checkout/) or a step-by-step wizard. |
| A server job reports its progress. | [Operation progress](/en/smart/feedback/progress-run/) |
| There are events but no fixed stages. | Use an [event timeline](/en/smart/content/list-timeline/) on its own. |

## Variants

### Canceled order

Keep completed stages marked complete. Mark the stage where the order stopped as an error and put the reason in its caption. Use dashed lines for later stages that will never occur. In an alert above the stages, explain why the order was canceled and what happens next.

:::example {id="recipes/order-status/variants" label="Canceled order" preview=sandbox}
:::

### Request in a compact card

When status is one of many parts of a request card, use smaller stage markers with dots.

:::example {id="recipes/order-status/variants-2" label="Time-off request" preview=sandbox}
:::

### Status in an order list

In an order list, show the status as a tonal [badge](/en/components/feedback/badges/). Map eight stages to four status colors by meaning: warning for an action the user needs to take, info for normal progress, success for delivery, and error for cancellation. Use explicit stage names so color serves only as a cue. Assign a separate static palette color to the catalog section with `--sf-badge-background-color`, as in [Palette colors](/en/components/feedback/badges/#palette-colors). Keep section colors separate from status colors.

| Stage | Color |
|:---|:---|
| Awaiting payment, Return | `warning` |
| Paid, Packing, Handed to carrier, In transit | `info` |
| Delivered | `success` |
| Canceled | `error` |

:::example {id="recipes/order-status/list-badges" label="Order list"}
:::

## States

:::example {id="recipes/order-status/states" label="States" preview=sandbox}
:::

## On phones

Stack the stages above the history. Keep the stages in a column as on desktop. Open the example full screen and select a phone viewport.

:::example {id="recipes/order-status/phone" label="Phone" preview=sandbox}
:::

## Density

Use compact density for an admin order card. Set `data-sf-density="compact"` on the screen root to reduce the stages along with the other parts.

:::example {id="recipes/order-status/density" label="Density" preview=sandbox}
:::

## Messages

| Slot | Use | Avoid |
|:---|:---|:---|
| Stage | “Handed to the carrier” | “SHIPPED” or “Status 3” |
| Completed stage date | “November 12, 3:40 PM” | “11/12/2026 15:40:07” |
| Expected date | “Expected November 15” | “ETA 15.11” |
| Delay | “Delivery delayed until November 17 because the carrier’s warehouse is full.” | “Delays possible” |
| Cancellation | “Order canceled on November 12” · “Your refund will reach your card within 3 days.” | “Order voided” |

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Vertical stages with a date beneath each one | [Steps](/en/smart/navigation/steps/) | `layout="column"`, `items[].text`. Introduce future dates with “Expected.” |
| Complete, current, upcoming, error, skipped | [Steps](/en/smart/navigation/steps/) | `current`, `items[].state`: `error`, `skipped` |
| Read-only stages | [Steps](/en/smart/navigation/steps/) | Omit `navigation`. |
| Dot markers for status in a compact card | [Steps](/en/smart/navigation/steps/) | `marker="dot"`, `size="1/2"` |
| History with who changed what and when, before-and-after values, and long runs collapsed | [Event timeline](/en/smart/content/list-timeline/) | `items[].actor`, `change`, `collapse` |
| Delay or cancellation above the stages | [Alert](/en/smart/feedback/alert/) | `status="warning"` or `"error"`, with the reason in `supporting-text` |
| Order status in a list and a separate color for the catalog section | [Badges](/en/components/feedback/badges/) | `sf-badge--tonal` and a status class. For the section, set `--sf-badge-background-color: var(--sf-<hue>-50--alfa-24)`. |

## Accessibility

- Present stages as an ordered list named “Order status.” Mark the current step and give each stage a state in words: complete, current, upcoming, error, or skipped.
- Keep read-only stages outside the Tab order.
- Give the history list an accessible name and announce each time as a full date.
- Put a delay or cancellation alert above the stages so it is read first without moving focus.

## Guidelines

- **Explain cancellation prominently.** Show the reason and what will happen to the payment in an alert above the stages. Mark the cancellation stage as an error.
- **Use dashed markers for future stages of a canceled order.** An empty marker implies that the stage is still expected.
- **Keep stages read-only.** Provide independent action buttons on the order card.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Order or request status, release ui-1ed6b6c9a040.
Rules:
1. Use sf-steps layout="column" without navigation. Set items[].text to the date a stage finished or “Expected <date>.”
2. Set current to the index of the current stage, or to the number of stages when all are complete.
3. For a delay, set items[current].state = 'error' and show sf-alert status="warning" above the stages with the revised date and reason.
4. For cancellation, mark the cancellation stage state: 'error' and explain the reason in text. Set later stages to state: 'skipped' for dashed markers. Above the stages, show sf-alert status="error" with “Order canceled on <date>,” the reason, and the payment outcome. Use existing states.
5. For a compact card, use marker="dot" size="1/2".
6. Use sf-list-timeline for history. Include actor, time, title, and text or change {label, before, after}. Use collapse for runs of events.
7. In order lists, use sf-badge sf-badge--tonal with a semantic status class: warning for user action, info for normal progress, success for delivery, and error for cancellation. For catalog sections use --sf-badge-background-color: var(--sf-<hue>-50--alfa-24) and --sf-badge-color: var(--sf-on-surface). Avoid hardcoded colors. -->
<sf-alert status="error" heading="Order canceled November 12"
  supporting-text="The clay teapot was out of stock. Your card will be refunded within 3 days."></sf-alert>
<sf-steps layout="column" aria-label="Order status" current="1" items='[
  {"label":"Order received","text":"November 12, 10:14 AM"},
  {"label":"Packed at warehouse","text":"canceled: out of stock","state":"error"},
  {"label":"Handed to carrier","state":"skipped"},
  {"label":"Delivered","state":"skipped"}]'></sf-steps>
<sf-list-timeline id="history" label="Order history" collapse="3"></sf-list-timeline>
<script type="module">
  const answer = await fetch('/api/orders/48215/history').then((response) => response.json());
  document.querySelector('#history').items = answer.items; // {id, icon, actor, time, title, text | change}
</script>
```

## Where it is used

- Larena store order cards for customers and managers.
- Portal requests for time off, access passes, or purchases.

## See also

- [Checkout](/en/recipes/edit/checkout/)
- [Steps](/en/smart/navigation/steps/) and [Event timeline](/en/smart/content/list-timeline/)
- [Choosing a message](/en/recipes/notify/which-message/)