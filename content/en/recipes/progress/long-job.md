---
title: "Long-running operation"
description: "Track an import, backup, site creation, or build. Show completed work, time remaining, pause and cancel actions, errors, and a final report."
---

# Long-running operation

A server job can run for a minute or several hours, whether it imports products, backs up a site, creates a site, builds documentation, or sends a mailing. Show that work is advancing and how much remains. Let users leave the page, return later, and pause when the server supports it. Report partial failures accurately, show the first errors, and offer the full report.

## Example

Choose a scenario. The card’s buttons work and the page responds as a server would. Pause suspends the job, Minimize moves progress to a corner panel, and Cancel stops the job.

:::example {id="recipes/long-job/overview" label="Product import" preview=sandbox log="sf-progress-run-pause sf-progress-run-resume sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-expand sf-progress-run-retry sf-progress-run-close sf-progress-run-report" log_console=true log_open=false}
:::

## When to use it

| Scenario | Use |
|:---|:---|
| Server work lasting seconds to hours, with steps or an “N of M” count | Use [Operation progress](/en/smart/feedback/progress-run/) on the job page, as in this recipe. |
| The user leaves the job page while work continues | Minimize moves progress to a corner panel (`look="notice"`). A toast names the job when it finishes. |
| Multiple jobs in a table, such as backups or mailings | Use `look="row"` in a table cell for a thin bar and “62% · 3 min.” |
| Work affects the entire product, such as maintenance or an upgrade | Also display a [bar above the header](/en/smart/feedback/alert-bar/) with a Details button. |
| The amount of work is still unknown | Omit `total` for an indeterminate bar. The same bar fills once the total is known. |

Use another pattern in the following cases:

- For uploads with known per-file progress, see [File uploads with progress](/en/recipes/progress/file-upload-progress/).
- For steps the user completes in order, see [Steps](/en/smart/navigation/steps/).
- For tasks the user can complete in any order, see [Getting started checklist](/en/recipes/progress/onboarding-checklist/).
- For a result that takes a couple of minutes with no visible steps, use the processing state from [Empty state and first action](/en/recipes/progress/empty-state/).
- For a button action lasting one to three seconds, set the button’s own `loading` state.

Avoid a blocking dialog, a percentage alone without “N of M,” or extra status icons beside the card. The progress component already explains what is happening.

## States

Use the same component for every state. The server renders the card with its steps and buttons immediately, reserving its final height without a separate loading placeholder.

:::example {id="recipes/long-job/states" label="States" preview=sandbox}
:::

Disable Pause and Cancel while offline because their commands cannot reach the server. Keep the last known progress on screen and explain what to check above it.

## On phones

The card fills the column. Buttons wrap to a row below progress. On phones, the corner panel moves to the bottom and takes almost the full width. Wrap filenames as whole words. Open the example full screen and select a phone viewport.

:::example {id="recipes/long-job/phone" label="Phone" preview=sandbox}
:::

## Density

Use compact density in an admin interface. Setting `data-sf-density="compact"` on the screen root reduces text, step rows, and spacing by one step. The example shows regular density on the left and compact density on the right.

:::example {id="recipes/long-job/density" label="Density" preview=sandbox}
:::

## Messages

| Location | Use | Avoid |
|:---|:---|:---|
| Heading | Name the job and its subject: “Import products from November_prices.xlsx” or “Back up shop.test” | “Operation,” “Task #4812,” or “Please wait” |
| Progress | “4,812 of 12,000 products · 40%” and “About 6 min remaining” | “40%” alone or “5 min 47 sec remaining” |
| Partial failure | “18 rows could not be imported. Fix them and retry the failed rows.” | “Completed successfully” when some items failed |
| Failure | Give the reason and a next step: “Insufficient disk space. Free up 2 GB and retry.” | “Error 500” or “Something went wrong” |
| Completion message | Name the job: “Product import completed with errors.” | “Done” |

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Heading and caption | [Operation progress](/en/smart/feedback/progress-run/) | `label` names the job in familiar terms, `caption` gives the location and time, and `heading-level` sets its level in the page outline. |
| Bar, “N of M · %,” and approximate time remaining | [Operation progress](/en/smart/feedback/progress-run/) | `value`, `total`, `unit` (forms separated by `\|`), and `remaining` in milliseconds or estimated from the processing rate |
| Counters in a single row | [Operation progress](/en/smart/feedback/progress-run/) | `counters` property: `{id, label, value, status, zero}` |
| Steps and step log | [Operation progress](/en/smart/feedback/progress-run/) | `steps` property and `step({id, state, value})` method. Add log entries with `chunk({text, step})`. |
| Pause, Cancel, and Minimize | [Operation progress](/en/smart/feedback/progress-run/) | Use `pausable` only when the server can pause. Set `cancelable` and `minimizable` as appropriate. |
| Outcome with result, first errors, and report | [Operation progress](/en/smart/feedback/progress-run/) | `run-state`, `result-text`, `errors`, `errors-total`, `retryable`, `hideable`, and the `sf-progress-run-report` event |
| Corner panel | Page behavior | Place `look="notice"` in a container near the viewport edge. Minimize and Expand change the presentation. |
| Completion message | [`SF.notify`](/en/guide/functions/actions/notify/) | Set `status` according to the outcome. Success dismisses automatically. Partial failures and errors stay visible until dismissed. |

The page assembles the corner panel. The product chooses its position, shadow, and how to stack several jobs.

## Accessibility

- The card is a region named by `label`. Its heading uses `heading-level` and appears in the page outline.
- Name the progress bar after the job. Announce “paused” during a pause. Omit the progress value until the total is known.
- Announce state changes such as paused, complete, complete with errors, and failed through a polite page-owned live region (`role="status"`), as in the example. Avoid announcing every percentage update.
- Make the step log available on request without automatically announcing its entries.
- Keyboard order: heading → Pause → Cancel → Minimize → Output. After Minimize, the page moves focus to Expand in the corner panel.
- Identify states with words as well as color. Use the warning color for partial failures and green only for full success.

## Guidelines

:::example {id="recipes/long-job/do-dont" label="Guidelines"}
:::

- **Report the actual outcome.** For partial failures, show a warning, the number of errors, the first few errors, and Retry failed items.
- **Offer Pause only when supported.** The button must pause work on the server.
- **Let the user leave.** Keep work running while the panel is minimized or the user visits another page. Avoid blocking the interface with a dialog.

## Copy for AI

Copy the entire block for the progress markup and the rules for assembling it.

```html
<!-- SIMAI Framework recipe: Long-running operation, release ui-1ed6b6c9a040.
Rules:
1. Use sf-progress-run on the job page for server-side work. Set label to the job’s name in the user’s terms and caption to its location and time.
2. Express value and total in work units. Separate the forms in unit with “|”. Set remaining in milliseconds or calculate it from the processing rate. Omit total while the amount of work is unknown. The same bar switches from indeterminate to determinate.
3. Set steps to entries with {id, title, state waiting|running|done|failed|skipped}. Update one step with step({id, state, value}).
4. Use pausable only if the server can pause. Enable cancelable and minimizable as appropriate. Events sf-progress-run-pause/-resume/-cancel are requests. The page sets run-state.
5. Set the final run-state to done, partial, failed, or cancelled. For partial failures, use partial with errors (first 5), errors-total, and retryable.
6. On Minimize (sf-progress-run-minimize), the page displays look="notice" in its own corner panel. On Expand (sf-progress-run-expand), restore the full view. The page owns the corner panel.
7. If the user has left the job page, call SF.notify on completion and name the job. Success dismisses automatically. Partial failures and errors remain until dismissed.
8. Announce state changes in a page-owned role="status" region. In the admin interface use data-sf-density="compact". -->
<div data-sf-density="compact">
  <sf-progress-run id="import-run" label="Importing products from November_prices.xlsx" caption="Electronics catalog · started at 2:02 PM"
    value="4812" total="12000" unit="product|products|products" cancelable pausable minimizable retryable hideable>
    <script type="application/json" data-sf-settings>
      {"steps": [
        {"id": "read", "title": "Reading file", "state": "done", "duration": 8200},
        {"id": "write", "title": "Saving products", "state": "running"},
        {"id": "images", "title": "Images", "state": "waiting"}
      ],
      "counters": [
        {"id": "added", "label": "Added", "value": 3610},
        {"id": "updated", "label": "Updated", "value": 1202},
        {"id": "errors", "label": "{n} error|{n} errors|{n} errors", "value": 0, "status": "error", "zero": "no errors"}
      ]}
    </script>
  </sf-progress-run>
  <p class="sr-only" role="status" id="import-live"></p>
</div>
<script type="module">
  const run = document.querySelector('#import-run');
  const live = document.querySelector('#import-live');
  run.addEventListener('sf-progress-run-pause', async () => { await api.pause(); run.setAttribute('run-state', 'paused'); live.textContent = 'Import paused'; });
  run.addEventListener('sf-progress-run-resume', async () => { await api.resume(); run.setAttribute('run-state', 'running'); });
  run.addEventListener('sf-progress-run-cancel', async () => { await api.cancel(); run.setAttribute('run-state', 'cancelled'); });
  run.addEventListener('sf-progress-run-minimize', () => run.setAttribute('look', 'notice')); // the page moves it to a panel in the corner
  run.addEventListener('sf-progress-run-expand', () => run.setAttribute('look', 'full'));
  api.onProgress((p) => { run.setAttribute('value', String(p.done)); run.step({id: 'write', state: 'running', value: p.done, total: p.total}); });
</script>
```

## Where it is used

| Product | Screen |
|:---|:---|
| Larena admin | Product import, backups, updates |
| Docara | Documentation build |
| SIMAI Pro Mail | Mailing |
| Server control panel | Site creation |

## Implementation notes

The page assembles the corner panel from existing components.

## See also

- [Operation progress](/en/smart/feedback/progress-run/) for all component settings.
- [File uploads with progress](/en/recipes/progress/file-upload-progress/) for file transfers.
- [Getting started checklist](/en/recipes/progress/onboarding-checklist/) for tasks users can complete in any order.
- [Bar above the header](/en/smart/feedback/alert-bar/) for work that affects the entire product.