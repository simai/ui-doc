---
title: "Getting started checklist"
description: "Offer setup tasks in any order, show a count such as “3 of 5,” and hide the checklist once every task is complete."
---

# Getting started checklist

After installing a site, connecting SIMAI Pro, or signing up for a portal, users have several things to do: choose a theme, add a logo, create a page, connect a domain, and invite colleagues. They can do these tasks in any order and postpone some of them. Use a checklist with a completion count. Each row opens its task. Once all tasks are done, show “All set” and stop displaying the list on later visits.

## Example

Click an unfinished task to mark it complete in the example. In a product, the row opens the task and the server marks it complete after the work is done. The progress bar and “N of M” count update automatically. The final checkmark displays “All set.”

:::example {id="recipes/onboarding-checklist/overview" label="Getting started" preview=sandbox log="sf-list-open sf-button-group-change" log_console=true log_open=false}
:::

## When to use it

| Scenario | Use |
|:---|:---|
| Several setup tasks in any order | Use a card with a [list](/en/smart/content/list/), an “N of M” count, and a [progress bar](/en/smart/feedback/progress-bar/). |
| A task opens a section with no content yet | Show a first-use empty state with one primary button. See [Empty state](/en/recipes/progress/empty-state/). |
| All tasks complete | Show “All set” and Hide checklist immediately after the final checkmark. Omit the checklist on the next visit. |

Use another pattern in the following cases:

- For a strict sequence, such as installation or checkout, use [Steps](/en/smart/navigation/steps/).
- For work performed by the server, see [Long-running operation](/en/recipes/progress/long-job/).
- For guidance about one part of a screen, use an [alert](/en/smart/feedback/alert/).

## States

:::example {id="recipes/onboarding-checklist/states" label="States" preview=sandbox}
:::

Show the setup list to site administrators. Omit it entirely for editors and guests. An access-denied state would add unnecessary clutter. If a task leads to a restricted section, let that section explain the restriction.

## On phones

The card fills the width, “3 of 5” remains to the right of the heading, and the bar sits below the description. Wrap long task names without breaking words. Align Hide checklist below the list on the right. Open the example full screen and select a phone viewport.

:::example {id="recipes/onboarding-checklist/phone" label="Phone" preview=sandbox}
:::

## Density

Use compact density in admin interfaces and SIMAI Pro. Set `data-sf-density="compact"` on the screen root to reduce rows, text, and the bar by one step. The example compares regular density on the left with compact density on the right.

:::example {id="recipes/onboarding-checklist/density" label="Density" preview=sandbox}
:::

## Messages

| Location | Use | Avoid |
|:---|:---|:---|
| Heading | “Getting started” or “Where to start” | “Onboarding” or “Setup wizard” |
| Task | Use a verb and an object: “Add a logo” or “Connect a domain.” | “Logo” or “Domain” without a clear action |
| Supporting line | Estimated time such as “2 minutes,” or “Done” | “Incomplete” or “Required!” |
| Progress | “3 of 5” | “60%” for a list of five tasks |
| Completion | “All set. Your site is live.” | “Congratulations! Onboarding is 100% complete.” |
| Hide | “Hide checklist.” To restore it, use Help → Getting started. | “Never show again” with no way to restore the list |

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Heading and “3 of 5” | Page markup | Use a heading at the card’s level. Give the count a muted color and hide it from screen readers because the progress bar announces it. |
| One line explaining the purpose | Text | “Complete these five tasks to launch your site. Do them in any order.” |
| Overall progress | [Progress bar](/en/smart/feedback/progress-bar/) | Set `value` to completed ÷ total × 100, add `value-text="3 of 5 tasks"` and `label`, and set `status="success"` when all tasks are complete. |
| Tasks | [List](/en/smart/content/list/) | Build rows in a script with `text`, `supporting`, and `icon`. For a completed task use `check_circle` and “Done.” For an upcoming task use `radio_button_unchecked` and a time estimate. Use `sf-list-open` to open the task. |
| Hide | [Button](/en/smart/actions/buttons/) | `appearance="ghost"` and `scheme="on-surface"` for Hide checklist, available at any time |
| Empty destination section | [Empty state](/en/smart/feedback/empty-state/) | `kind="first-use"`, the section’s `icon`, and one action such as Connect a domain |

Mark a completed task with an icon and a word in its row. No separate completed state is required. Users can distinguish the icon shape and read the word without relying on color.

## Accessibility

- Use a real Getting started heading and name the card region with `aria-labelledby`.
- Give the progress bar the name “Getting started” and a value such as “3 of 5 tasks.” Hide the count beside the heading from screen readers to avoid duplicate announcements.
- Announce each task name and its supporting line, such as “Done” or “2 minutes,” so completion is conveyed in words.
- Use a polite live region (`role="status"`) for updates such as “Done: Add a logo. 4 of 5.” Announce “All set” politely as well.
- Keyboard order: `Tab` enters the list, arrows move between rows, and `Enter` opens a task. Hide checklist comes next. After hiding, move focus to the message explaining how to restore the list.
- Use a green bar only for “All set.”

## Guidelines

:::example {id="recipes/onboarding-checklist/do-dont" label="Guidelines"}
:::

- **Make tasks independent.** A checklist allows any order. Numbered steps would imply that the user must add a logo before connecting a domain.
- **Count tasks.** “3 of 5” makes progress tangible for a five-task list.
- **Show completion once.** Display “All set” immediately after the final checkmark, then omit the checklist on the next visit.
- **Allow hiding at any time.** Offer Hide checklist and provide a way to restore it from Help.

## Copy for AI

Copy the entire block for the card markup and the rules for assembling it.

```html
<!-- SIMAI Framework recipe: Getting started checklist, release ui-1ed6b6c9a040.
Rules:
1. Use a card with sf-list and sf-progress-bar for tasks in any order. Reserve sf-steps for a fixed sequence.
2. Use a heading at the card’s level. Put “N of M” beside it in a muted color with aria-hidden="true". The bar announces progress.
3. Set sf-progress-bar value to completed ÷ total × 100, value-text to “N of M tasks,” and label to the card name. Set status="success" when all tasks are complete.
4. Each sf-list row has text naming the action and object. Use icon check_circle and supporting “Done” for completed tasks. Use icon radio_button_unchecked and a supporting time estimate for remaining tasks. No new row state is needed.
5. Open the task on sf-list-open. The server marks it complete once the work is done.
6. Announce changes with a page-owned role="status" region, for example “Done: Add a logo. 4 of 5.”
7. Show “All set” immediately after the last checkmark. Omit the list on the next visit. Use sf-button appearance="ghost" scheme="on-surface" for Hide checklist. Restore it from Help.
8. If a task opens an empty section, use sf-empty-state kind="first-use" with one action. Use data-sf-density="compact" in the admin interface. -->
<section class="sf-card flex flex-col gap-1" data-sf-density="compact" aria-labelledby="start-title">
  <div class="flex content-main-between items-cross-baseline gap-1">
    <h3 id="start-title" class="m-0 text-1 weight-medium">Getting started</h3>
    <span class="text-1/2 color-on-surface-variant" aria-hidden="true">3 of 5</span>
  </div>
  <p class="m-0 text-1/2 color-on-surface-variant">Complete these five tasks in any order to launch your site.</p>
  <sf-progress-bar value="60" label="Getting started" value-text="3 of 5 tasks"></sf-progress-bar>
  <sf-list id="start-list" label="Getting started tasks"></sf-list>
  <div class="flex content-main-end"><sf-button appearance="ghost" scheme="on-surface" text="Hide list"></sf-button></div>
  <p class="sr-only" role="status" id="start-live"></p>
</section>
<script type="module">
  const list = document.querySelector('#start-list');
  await customElements.whenDefined('sf-list');
  list.setItems({items: [
    {id: 'theme', text: 'Choose a theme', supporting: 'Done', icon: 'check_circle'},
    {id: 'logo', text: 'Add a logo', supporting: 'Done', icon: 'check_circle'},
    {id: 'page', text: 'Create your first page', supporting: 'Done', icon: 'check_circle'},
    {id: 'domain', text: 'Connect a domain', supporting: '5 minutes', icon: 'radio_button_unchecked'},
    {id: 'team', text: 'Invite colleagues', supporting: '1 minute', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/admin/start/${event.detail.id}/`; });
</script>
```

## Where it is used

| Product | Screen |
|:---|:---|
| Larena admin | First site launch |
| SIMAI Pro | Getting started |
| simai.io portal | Where to start |

## See also

- [List](/en/smart/content/list/) for rows, icons, and supporting text.
- [Progress bar](/en/smart/feedback/progress-bar/) for completion and a human-readable value.
- [Empty state and first action](/en/recipes/progress/empty-state/) for a task destination.
- [Long-running operation](/en/recipes/progress/long-job/) when the server performs the work.