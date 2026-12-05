---
title: "Task progress"
description: "Show a long-running task with step states and times, output, results, and Cancel, Retry, and Hide actions."
---

# Task progress

:badge[sf-progress-run]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

Show a long-running task from the user’s perspective, such as creating a site, updating, backing up or restoring data, importing, publishing, or installing a package. The component shows step states and times, collapsible output, a final result, and Cancel, Retry, and Hide buttons.

For a single bar without steps, use a [progress bar](/en/smart/feedback/progress-bar/). For steps users complete themselves, use [Steps](/en/smart/navigation/steps/).

## Example

The example runs automatically. Try Cancel, then Retry, then Hide once it finishes. The log beneath the example shows the events.

:::example {id="smart-components/progress-run/overview" label="Creating a site" preview=sandbox log_console=true log_open=false}
:::

## Markup

Supply the steps through a server-rendered JSON block or the `steps` property:

```html
<sf-progress-run label="Creating the Kitchenware Store site" cancelable retryable hideable>
  <script type="application/json" data-sf-settings>
    {"steps": [
      {"id": "dns", "title": "Address", "state": "done", "duration": 1200},
      {"id": "files", "title": "Site files", "state": "running", "started": "2026-11-07T09:00:00Z"},
      {"id": "ssl", "title": "Certificate", "state": "waiting"}
    ]}
  </script>
</sf-progress-run>
```

Step fields:

| Field | | Value |
|:---|:---|:---|
| `id` | required | Step identifier the host uses to update this step. |
| `title` | required | Step title. |
| `state` | | `waiting`, `running`, `done`, `failed`, or `skipped`. Other values map to `waiting`. |
| `text` | | Text below the title. |
| `started`, `finished` | | Step start and finish times in ISO 8601 format. |
| `duration` | | Step duration in milliseconds. Without it, duration is `finished` minus `started`. |

Durations appear as `m:ss` or, above an hour, `h:mm:ss`. For a running step with `started`, the elapsed time updates every second.

`label` names the task in the heading and region. The default is the localized “Progress.”

The host supplies steps, appends output, and handles Cancel, Retry, and Hide. The component performs no polling or task execution. The page supplies any surrounding drawer or confirmation dialog.

```js
const run = document.querySelector('sf-progress-run');
job.on('output', (text) => run.chunk({text}));
job.on('step', ({id, state, duration}) => run.step({id, state, duration}));
run.addEventListener('sf-progress-run-cancel', () => job.cancel());
run.addEventListener('sf-progress-run-retry', () => job.start());
```

## Variants

### Size

`size` • default `1` • [reference](#attributes)

Use `1` for a page or `1/2` for a narrow drawer. Size affects step titles, text, timing, output, and buttons.

:::example {id="smart-components/progress-run/sizes" label="Sizes 1 and 1/2" preview=sandbox}
:::

## States

### Completed, failed, or canceled

`run-state`, `result-text` • default `auto` • [reference](#attributes)

With `run-state="auto"`, a failed step makes the task failed, a running step makes it running, and all steps completed or skipped make it done. Otherwise it is waiting. Only the host sets `cancelled`, after stopping the task. Read the displayed state from the element’s `data-state` attribute.

`result-text` summarizes the finished task, such as “Site created” or the reason for failure. Without it, the component displays “Done,” “Failed,” or “Canceled.”

:::example {id="smart-components/progress-run/states" label="Completed, failed, and canceled" preview=sandbox}
:::

### Buttons

`cancelable`, `retryable`, `hideable` • [reference](#attributes)

`cancelable` shows Cancel while running, `retryable` shows Retry after failure or cancellation, and `hideable` shows Hide after completion. Try all three in the first example.

:::example {id="smart-components/progress-run/buttons" label="Cancel, Retry, and Hide" preview=sandbox}
:::

## Behavior

### Output

`output`, `output-open`, `output-label`, `file-name` • [reference](#attributes)

`output` holds the task output as plain text. Use `chunk({text})` to append and `clear()` to clear it. The Output button toggles the panel, or the page can open it with `output-open`, for example after failure. The panel follows new lines while the reader is at the bottom and preserves their position if they scroll up. It retains the latest 500,000 characters, dropping whole lines from the start.

Users can copy or download the output. Download dispatches `sf-progress-run-download` with `{fileName}`. Unless canceled, the browser saves a text file named by `file-name`. A page with a complete log can cancel the event and supply its own file. Toggling the panel dispatches `sf-progress-run-toggle` with `{open}`.

:::example {id="smart-components/progress-run/output" label="Output" preview=sandbox log_console=true log_open=false}
:::

### Update a step from code

`step({id, state, text, started, finished, duration})` replaces the supplied fields on one step until the host supplies a new list. An unknown `id` returns `{reason: 'missing'}`. The opening example advances steps this way.

### Events

| Event | `detail` | When |
|:---|:---|:---|
| `sf-progress-run-cancel` | `{}` | The user activated Cancel. The host stops the task and sets `run-state="cancelled"`. |
| `sf-progress-run-retry` | `{}` | The user activated Retry. The host restarts the task and supplies the steps. |
| `sf-progress-run-close` | `{reason: 'close'}` | The user activated Hide. Unless canceled, the host removes the task or closes its panel. |
| `sf-progress-run-download` | `{fileName}` | The user requested an output download. |
| `sf-progress-run-toggle` | `{open}` | The output panel opened or closed. |

## Accessibility

- The task is a page region named by `label`.
- Steps form an ordered list. Each announces its state after its title. The running step is marked current.
- The result is announced when the task finishes. Individual step changes are silent.
- The Output button exposes its expanded state. The output is a keyboard-scrollable log.
- `Tab` moves through the Output button, output, copy, download, and action buttons. `Enter` or `Space` activates a button. The component does not take focus.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `look` | string | `full` | `full`, `row`, `notice` | Appearance. full displays a card with a title and status badge, overall progress (“N of M · %”), time remaining, counters, first errors, steps with individual logs, actions, and a final result. row gives a table row a thin bar (“62 % · 3 min”) while running, a status badge once stopped, and icon actions. Another cell names the task. Outside a table, use notice to include a name. notice displays a single row in a corner panel with a ring in the icon slot, the name, numbers, and Expand. All appearances share data. The application switches them on minimize or expand. Use look because the base element reserves view. Until 2027-01-01, legacy compact renders as row and logs use in SF.deprecations. Compact describes density only. |
| `label` | string | empty | — | User-facing task name, for example “Import products from November prices.xlsx.” It supplies the `heading-level` heading and region name. Without it, the region is named “Progress” in the page language and the full appearance omits the heading row. |
| `heading-level` | string | `3` | `1`, `2`, `3`, `4`, `5`, `6` | Heading level in the page outline (h1–h6, default 3). The level carries semantic meaning. The heading always uses a semibold line of text at the appropriate size, following density and the phone size scale. |
| `caption` | string | empty | — | Plain text beneath the title giving context and time, such as “Electronics catalog · started at 14:02.” |
| `value` | number | — | 0 or greater | Completed quantity in the units of `total` (for example `4812`). With `total`, the overall bar shows the fraction and the label reads “4,812 of 12,000 products · 40%.” Without `total`, the bar is indeterminate and the number reports work completed so far. |
| `total` | number | — | 0 or greater | Total quantity (for example 12000). With an unset or zero total, the bar is indeterminate without a percentage while the task is running or paused, with or without steps. Once the total is set, the same bar fills to the measured value. |
| `unit` | string | empty | — | Unit label for counts. Separate plural forms with `\|` in the order of the page language’s plural categories (for example `item\|items` in English). A single form applies to all numbers. |
| `remaining` | number | — | 0 or greater | Time remaining in milliseconds when the application knows it. Otherwise the component estimates it from the rate of change of `value`, waits for five seconds of changes to establish a rate, and rounds up (“about 6 min remaining” or “less than a minute”). |
| `started-at` | string | empty | — | Task start time (ISO 8601). Used for elapsed time while the total is unknown and “took 8:08” after completion. Without it, timing starts when the component first observes the task running. |
| `finished-at` | string | empty | — | Task finish time (ISO 8601) for a server-rendered result. Elapsed time is `finished-at` minus `started-at`. |
| `run-state` | string | `auto` | `auto`, `running`, `paused`, `done`, `partial`, `failed`, `cancelled` | Task state (the base element reserves state). auto derives failed from a failed step, running from an active step, done when all steps finish or are skipped, or waiting (displayed as queued) otherwise. With a total but no steps, it runs while value is below total and finishes when it reaches total. Completed work with errors-total or an error count above 0 becomes partial (“With errors”) in all appearances. paused means work can resume and uses a warning badge and bar. partial means finished with errors and also uses warning. cancelled means stopped permanently and uses a neutral appearance. |
| `result-text` | string | empty | — | Result after completion, such as “Site created” for success, “Insufficient disk space” for failure, or the next action for partial success. Defaults are “Done,” “Done with errors,” “Failed,” and “Canceled.” |
| `errors-total` | number | — | 0 or greater | Total errors in the task (for example 40). If some are hidden, “35 more errors” dispatches report. A positive count makes a completed automatic run partial when all steps finish, or when value reaches total if there are no steps. |
| `output` | string | empty | — | Current plain-text output supplied by the server. The chunk action appends to it. Rendered in monospace without interpreting markup. The first chunk makes the Output button available. |
| `output-label` | string | — | — | Output panel button label. Defaults to the localized “Output.” |
| `file-name` | string | `output.txt` | — | File name for downloaded output. |
| `cancelable` | boolean | false | — | Shows Cancel while running. Activation dispatches `sf-progress-run-cancel`. |
| `pausable` | boolean | false | — | Shows Pause while running and Resume while paused, dispatching `pause` and `resume`. Enable only when the application can pause the task. |
| `retryable` | boolean | false | — | Shows Retry after failure, cancellation, or partial success and dispatches `retry {scope, from?}`. “Retry failed” (`scope: failed`) retries failures in a partial result. Retry (`scope: all`, starting at the failed step) restarts after failure. |
| `hideable` | boolean | false | — | Shows Hide when finished. Activation dispatches `sf-progress-run-close`. |
| `minimizable` | boolean | false | — | Shows Minimize in full view and dispatches `minimize`. The application shows the notice appearance in a corner panel provided by the page. |
| `size` | string | `1` | `1/2`, `1` | Size controls step title, text, time, output, and step height. Use `1/2` for a narrow drawer. |
| `output-open` | boolean | false | — | Opens the output panel. Users toggle it with a button or the page can open it after a failure. It follows new lines only when the reader is at the bottom. |
| `steps` | list | `[]` | — | Ordered steps, each `{id, title, state waiting\|running\|done\|failed\|skipped, text?, value?, total?, unit?, log?, started?, finished?, duration?}`. Supply the property or a server-rendered JSON block. Replace the full list or update a step with `step`. Duration is `duration` in milliseconds (such as 800 or 4000), otherwise `finished` minus `started` (ISO 8601). A running step with `started` updates every second. Durations round to seconds, with any positive duration displayed as at least 0:01. Unknown states map to `waiting`. `value` and `total` show counts before the step text (“18,240 of 42,600 files”). `log` supplies the current plain-text step log from the server, and `chunk({text, step})` appends to it. |
| `counters` | list | `[]` | — | Summary counters appear on one line in tabular figures, such as “Added 9,227 · Updated 2,755 · 18 errors.” Each is `{id, label, value, status?, zero?}`. The value follows the label, or replaces `{n}`. Separate plural forms with `\|` (“{n} error\|{n} errors”). Zero counts are omitted except a completed task’s zero error counter, which displays its subdued `zero` label (“no errors”). Only a nonzero error count is highlighted and linked to a `report` request. |
| `errors` | list | `[]` | — | First task errors, each `{where?, key?, text}` identifying where it occurred (row “218”), what it affected (SKU “TV-55-QL”), and why. The result shows the first five. `errors-total` gives the total. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Rendering template name. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes on the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, for example `max-width: 20rem`. |

Each attribute has a corresponding camelCase property on the element: for example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
|:---|:---|:---|
| `chunk(args: object\|string)` | object | Appends output with `chunk({text, step?})` or shorthand `chunk(text)`. With `step`, text goes to that step’s log. Activate its row to expand the log, which opens automatically for failed steps. Without `step`, text goes to the overall output. A newline ends a line. The panel follows incoming text only when the reader is at the bottom. Returns `{reason: invalid}` for missing text or `{reason: missing}` for an unknown step. |
| `clear()` | object | Clears the output, for example when restarting a task. |
| `step(args: object)` | object | Updates the supplied fields on one step (`state`, `text`, `value`, `total`, `started`, `finished`, `duration`). Returns `{reason: missing}` for an unknown step. |

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). For inherited events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-progress-run-cancel` | empty object | The user requested cancellation while running. The host stops the task and sets `cancelled` (or marks a failed step). The component does not change state on its own. |
| `sf-progress-run-retry` | `{ scope: "all" \| "failed", from?: string }` | The user requested Retry. `{scope: failed}` after partial success retries only failed items. `{scope: all, from?}` follows failure (`from` identifies the failed step) or cancellation. The application restarts work and supplies the steps again. |
| `sf-progress-run-close` | `{ reason: any }` | The user requested Hide after completion. Unless canceled, the host removes the task or closes its panel. The component does not hide itself. |
| `sf-progress-run-download` | `{ fileName: string }` | The user requested an output download. Unless canceled, the browser saves text under `file-name`. A page with the full log can cancel and supply its own file. |
| `sf-progress-run-toggle` | `{ open: boolean }` | The Output button toggled the panel. `open` reports the new state. |
| `sf-progress-run-pause` | empty object | The user requested Pause for a running task (`pausable`). The application pauses it and sets `run-state="paused"`. The component makes no state change itself. |
| `sf-progress-run-resume` | empty object | The user requested Resume for a paused task (`pausable`). The application resumes it and sets `run-state="running"`. |
| `sf-progress-run-minimize` | empty object | The user requested Minimize in full view (`minimizable`). The application displays notice view in its corner panel. |
| `sf-progress-run-expand` | empty object | The user requested Expand in notice view. The application displays full view in a drawer or in place. |
| `sf-progress-run-report` | empty object | The user requested errors through the count link or “N more errors.” Unless canceled, the link leads to the result’s error list. The application can provide a complete report as a file or page. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-progress-run>`, contract `smart.progress-run` version `1.6.1` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Covered by its own documented test scenario. Product validation is pending and the component may change in later releases. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a named page region. Tab visits the errors link, step logs, output toggle, output, copy, download, and actions in order. Enter or Space activates a button. Enter follows the errors link. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/progress-run` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-progress-run` |

## See also

- [Progress bar](/en/smart/feedback/progress-bar/) for a single progress bar.
- [Steps](/en/smart/navigation/steps/) for steps completed by the user.
- [Copy button](/en/smart/actions/copy-button/) for the standalone copy action.
- Recipes:  [Long job](/en/recipes/progress/long-job/), [File upload progress](/en/recipes/progress/file-upload-progress/)
