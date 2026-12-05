---
title: "Steps"
description: "Show completed, current, and failed stages of a sequential process."
---

# Steps

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

Use steps for a process people complete in order, such as checkout, domain setup, or a setup wizard. Completed steps show a check mark, the current step is highlighted, and upcoming steps follow. For work performed by a server, use [Progress run](/en/smart/feedback/progress-run/). For tasks that can be completed in any order, use a list.

See [class-based steps](/en/components/navigation/step/) for the underlying markup. The smart component builds it from the list of stages.

## Example

:::example {id="smart-components/steps/overview" label="Result" preview=sandbox log="sf-steps-change" log_console=true log_open=false}
:::

## Markup

Provide the stages as a JSON array and identify the current stage by number.

```html
<sf-steps aria-label="Checkout steps" current="2"
  items='[{"label": "Cart"}, {"label": "Delivery"}, {"label": "Payment"}, {"label": "Confirmation"}]'></sf-steps>
```

Each stage has the form `{label, text?, state?, disabled?}`. Use `label` for its name and `text` for a second line, such as a date, time, “optional,” or an error reason. The zero-based `current` index marks the current step. Earlier steps are complete and later ones are upcoming. Set `current` to the number of stages to mark all complete. Supply the array as an attribute, through the `items` property, or in a server-rendered JSON island.

A line connects the steps. It uses the primary color up to the current stage and a thin gray line beyond it.

## Variants

### Layout

`layout` • default `auto` • [attribute reference](#attributes)

- `row` arranges stages in a row with labels below their markers.
- `column` stacks stages with a label and a second `text` line for each.
- `count` displays a line such as “Step 2 of 4 · Delivery” above a progress bar for narrow cards or phones.
- `auto` (default) displays a row while the stages fit on one line, then a column. Below 20rem it displays the count.

:::example {id="smart-components/steps/layout" label="Row, column, and count"}
:::

### Marker

`marker` • default `number` • [attribute reference](#attributes)

Use `marker="number"` (default) for numbered stages, a check mark for completed stages, and an exclamation point for errors. Use `marker="dot"` for a simple status or compact card. Both use a filled marker for a completed step, a filled marker with a ring for the current step, and an empty marker for an upcoming step.

:::example {id="smart-components/steps/marker" label="Numbers and dots"}
:::

### Size

`size` • default `1` • [attribute reference](#attributes)

Use `size` of `1` (default) or `1/2` for compact cards and panels. The marker matches the line height at that size, 24 or 20 pixels respectively.

:::example {id="smart-components/steps/sizes" label="Two sizes"}
:::

## States

### Step position

`current` • default `0` • [attribute reference](#attributes)

By default, position determines state. A step before the current one is complete, the current step is marked as such, and later steps are upcoming.

:::example {id="smart-components/steps/current" label="First step and all steps complete"}
:::

### Explicit step state

`items` • [attribute reference](#attributes)

Use `state` on the item to override its positional state. Choose `done`, `skipped`, `running`, `error`, or `ahead` for a step before the current one that remains incomplete. Describe an error on the second line with `text`.

:::example {id="smart-components/steps/error" label="Failed, skipped, and running steps"}
:::

### Disabled

`items` • [attribute reference](#attributes)

Set `disabled: true` to prevent activating a step even when navigation is enabled.

:::example {id="smart-components/steps/disabled" label="Disabled step"}
:::

## Behavior

### Step navigation

`navigation` • empty by default • [attribute reference](#attributes)

Without `navigation`, the steps form a passive list. The page advances the process using its own Back and Next buttons. With `navigation="visited"`, each previous step becomes a button, whether completed, skipped, or failed. With `navigation="free"`, every available step can be activated. The current step is never a button.

When a user activates a step, it becomes current and emits a bubbling `sf-steps-change` event. The payload contains the zero-based indices `detail.previous` and `detail.current`, the selected item in `detail.item`, and all items in `detail.items`. A programmatic call to `goToStep(index)` does not emit this event. If it returns `outcome: "applied"`, display the panel for the current step.

:::example {id="smart-components/steps/navigation" label="Return to a previous step" log="sf-steps-change" log_open=false}
:::

```js
const steps = document.querySelector('sf-steps');
steps.addEventListener('sf-steps-change', (event) => showPanel(event.detail.current));

document.querySelector('#next').addEventListener('click', () => {
  if (!validateCurrentPanel()) return;
  const result = steps.goToStep(Number(steps.getAttribute('current')) + 1);
  if (result.outcome === 'applied') showPanel(steps.current);
});
```

## Accessibility

- Give `<sf-steps>` an accessible group name with `aria-label`. By default it uses the localized name “Steps.”
- The current step has `aria-current="step"`. Screen readers announce each label with its state: completed, current, upcoming, error, skipped, or running. These terms follow the page language. Override them with `completed-label`, `current-label`, and the other attributes in the reference.
- With `navigation`, a step the user can return to is a native button. `Tab` focuses it and `Enter` or `Space` activates it.
- Markers and connecting lines are hidden from assistive technology. Text communicates the state independently of color.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `size` | string | `1` | `1`, `1/2` | The rung: 1, or 1/2 for dense cards and panels. The marker is the rung's text line (24 at 1, 20 at 1/2 on a desktop). |
| `marker` | string | `number` | `number`, `dot` | What marks a step: its number (a check when done, “!” on an error), or a dot for a passive status and dense cards. The same three shapes either way: filled done, filled with a ring current, empty ahead. |
| `layout` | string | `auto` | `auto`, `row`, `column`, `count` | In auto mode, stages form a row if they fit on one line and a column with two-line labels otherwise. Below 30rem of list width, CSS switches to a column before the script measures the list (1.5.0). Below 20rem, a “Step N of M · label” count appears above sf-progress-bar. Explicit modes keep the chosen layout. An oversized explicit row scrolls internally. |
| `navigation` | string | empty | empty, `visited`, `free` | Empty makes the list passive. With visited, a previous, completed, skipped, or failed step becomes a navigation button. With free, every enabled step can be selected. As with sf-wizard, the current step is never a button. |
| `error-step` | integer | — | 0 or greater | The former way to mark one step failed (sf-steps 1.3 and before): read until 2027-01-01 and noted in SF.deprecations. Today an item says state "error". |
| `completed-label` | string | — | — | The word a screen reader hears after a done step's label. Empty: the text of the page's language ("Completed" in English). |
| `current-label` | string | — | — | The word a screen reader hears after a current step's label. Empty: the text of the page's language ("Current" in English). |
| `ahead-label` | string | — | — | The word a screen reader hears after a not yet started step's label. Empty: the text of the page's language ("Upcoming" in English). |
| `error-label` | string | — | — | The word a screen reader hears after a failed step's label. Empty: the text of the page's language ("Error" in English). |
| `skipped-label` | string | — | — | The word a screen reader hears after a skipped step's label. Empty: the text of the page's language ("Skipped" in English). |
| `running-label` | string | — | — | The word a screen reader hears after a running step's label. Empty: the text of the page's language ("In progress" in English). |
| `count-label` | string | — | — | The count line's position, {n} and {count} filled in. Empty: the text of the page's language ("Step {n} of {count}" in English). |
| `current` | integer | `0` | 0 or greater | The current step, from 0. Equal to the number of steps: all are done and none is current. |
| `aria-label` | string | empty | — | Empty: the text of the page's language ("Steps" in English). |
| `items` | array | `[]` | — | The steps in order, as JSON: {label, text?, state?, disabled?}. text is the second line a column shows (a date, a time, “optional”, the reason of an error). state is the step's own: done, skipped, running or error, or ahead for a step before current that was never done; without it the place decides (before current: done, at current: current, after: ahead). completed and default are the former words of done and ahead, read until 2027-01-01. |

#### Shared by all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Template variant name. |
| `root-class` | string | empty | — | Classes added to the root element the component draws. |
| `root-style` | string | empty | — | Inline style declarations set on the root element the component draws, custom properties included. |

Each attribute has a corresponding camelCase property on the element. For example, `icon-start` becomes `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `goToStep(args: object\|number)` | object | Moves current to the step at index, clamped to the list; refuses a disabled or the current step. It moves whatever navigation says (navigation is what a person may press). Sends no sf-steps-change: that is a person's press. |
| `setState(nextState: object)` | object | Writes each key as its kebab-case attribute; an array (items) is written as JSON. false, null, undefined or empty removes the attribute, true sets it empty. |
| `onStepChange(handler: function, options?: object\|boolean)` | object | Adds a listener for sf-steps-change; the handler is called with (current, detail, event). Ignores a non-function handler. |

### Events

Events fire on the element and bubble. Event names use the [shared vocabulary](/en/guide/smart-components/names/). For base element events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-steps-change` | `{ previous: number, current: number, item: object, items: array }` | — |

### About the component

| | |
|:---|:---|
| Tag | `<sf-steps>`, contract `smart.steps` version `1.5.1` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. May change in future releases. Documented and tested in its own scenario, with product verification pending. |
| Before the code loads | The server reserves space with a block skeleton (`data-sf-skeleton="block"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Exposed as a list. Supply a label or `aria-label`. Supports `Tab`, `Enter`, and `Space`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/steps` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-steps` |

## See also

- [Class-based steps](/en/components/navigation/step/) displays stages in static markup.
- [Breadcrumbs](/en/smart/navigation/breadcrumbs/) shows a path through the page hierarchy.
- [Tabs](/en/smart/navigation/tabs/) displays panels that can be visited in any order.
- Recipes: [Checkout](/en/recipes/edit/checkout/), [Order or request status](/en/recipes/progress/order-status/)
