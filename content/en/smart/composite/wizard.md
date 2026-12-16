---
title: "Wizard"
description: "Guide users through a one-time process with a progress indicator, a form or action at each step, and one row of buttons."
---

# Wizard

:badge[sf-wizard]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2} :badge[sf-wizard-step]{variant=outline scheme=on-surface size=1/2} :badge[1.0.9]{variant=outline scheme=on-surface size=1/2}

Use a wizard for a one-time task where the application does work between steps, such as initial server setup, installation, CSV import, adding a package, or creating a site. The `sf-wizard` frame displays progress, the current step’s heading and description, its body, and one row of buttons. Each child `sf-wizard-step` contains the body of a step: Framework form fields, an image, a status, or a proposed list of changes.

The application owns the process. Step attributes hold each step’s state, `value` contains the answers, and the wizard emits events for navigation and button actions. Use [Task progress](/en/smart/feedback/progress-run/) for work that proceeds without user input and [Steps](/en/smart/navigation/steps/) for stages without a step body.

## Example

:::example {id="smart-components/wizard/overview" label="Create a site: form, template, review, and result" preview=sandbox log="sf-wizard-change sf-wizard-submit sf-wizard-completed" log_console=true log_open=false}
:::

## Markup

```html
<sf-wizard heading="New site">
  <sf-wizard-step name="name" label="Name" type="form"
    description="This name appears in the panel and in page titles.">
    <form>
      <sf-input name="title" label="Site name" required></sf-input>
    </form>
  </sf-wizard-step>
  <sf-wizard-step name="template" label="Template" type="info">
    <p>The Store template comes with a catalog, shopping cart, and checkout.</p>
  </sf-wizard-step>
  <sf-wizard-step name="done" label="Done" type="result">
    <p>Site created.</p>
  </sf-wizard-step>
</sf-wizard>
```

Step attributes:

| `sf-wizard-step` attribute | Purpose |
|:---|:---|
| `name` | Step key used in `current`, events, and the wizard’s `value`. Defaults to `step-1`, `step-2`, and so on. |
| `label` | Short name in the progress indicator. |
| `heading` | Heading above the step body. Defaults to `label`. |
| `description` | One or two sentences beneath the heading explaining the purpose of the step. |
| `type` | `info`, `form`, `action`, `review`, or `result`. See below. |
| `optional` | Display Skip so users can skip the step. |
| `href` | Step URL in `pages` mode. |
| `action-text` | Custom primary button label for this step. |
| `message` | A one-sentence description of the action’s outcome. |
| `state` | `done`, `skipped`, `running`, or `error`. An empty value means unstarted. |

The wizard generates the heading, description, progress indicator, result, and buttons from attributes. Put only step-specific content in the body. Users enter data and run actions within the wizard. If they need another section, open a dialog above the wizard or provide a link with a way back.

Step types and primary buttons:

| `type` | Behavior | Primary button |
|:---|:---|:---|
| `info` | Show text or an image. | Next |
| `form` | Validate Framework fields and show errors beside them. Next saves the step. | Next |
| `action` | Start a long-running operation. | Run, a busy state while running, Next on success, or Retry on failure |
| `review` | Summarize the answers with an Edit action for each item. | Apply |
| `result` | Show the outcome and where to go next. There is no Back button. | Done |

On the last step of any type, the primary button is Done. Use `action-text` for a task-specific label, such as “Issue certificate” or “Import.” Retry and Next keep their labels after an action.

Build the review step’s body as a `ul.sf-wizard-plan` list with one row per change. Put the current and proposed values on the left and an Edit button (`sf-button` with `data-wizard-step`) on the right. Separate rows with a thin line, as in the review step above.

## Variants

### Progress indicator

With the default `progress="auto"`, up to seven steps appear in a row above the body if they fit. If there are more steps or the row is too wide, the wizard shows a count such as “Step 4 of 12,” a progress bar, and an All steps button that opens the full list. The wizard measures the row when its own width changes and restores it when there is room. Choose `progress="row"` or `progress="count"` to specify either layout. An explicitly selected row scrolls horizontally if needed. With `progress="column"`, steps appear in a left-hand column when the wizard is at least 40rem wide. Below 40rem it shows a compact header with the current step and a progress bar.

:::example {id="smart-components/wizard/count" label="Twelve steps with a count, progress bar, and step list" preview=sandbox}
:::

`navigation` controls which steps users can select in the progress indicator. The default, `linear`, allows navigation up to the first unfinished, unskipped step. Use `free` for any step or `visited` for previously visited steps and the current step. Next and Back always follow the sequence. An element with `data-wizard-step="<name>"` opens the named step under the same rules.

### Placement

`place` • default: `inline` • [reference](#attributes)

- `inline` embeds the wizard on the page. Next validates the fields and emits `sf-wizard-submit`. Unless the page cancels the event, the wizard marks the step complete and displays the next one.
- `modal` opens a form-width dialog (36rem, or 48rem with a step column, and full screen on phones). Open it with a page element identified by `for` or the `open()` method. This works for most wizards. After the last step, the dialog closes and the wizard emits `sf-wizard-completed`.
- `drawer` opens a 30rem drawer at the inline end edge in the same way. Use it for a short, two- to four-step process within a record.
- `pages` uses a server-rendered page per step and stores nothing in the browser. See [One page per step](#one-page-per-step).

:::example {id="smart-components/wizard/modal" label="CSV import in a dialog" preview=sandbox log="sf-wizard-open sf-wizard-close sf-wizard-completed" log_console=true log_open=false}
:::

## States

### Step action

A step can be unstarted, current, completed (`done`), skipped (`skipped`), running (`running`), or failed (`error`). The `current` attribute identifies the current step regardless of its state. In `inline` and `modal` modes, the wizard marks a step `done` or `skipped` when the user advances. For action steps, the application sets `state` and `message`.

While an action runs, the step shows an indicator and its `message` or `running-text`. The body has `aria-busy`, and the primary button shows its own indicator and prevents duplicate requests. When the action finishes, an alert shows success or failure. In the example, the first attempt fails and the second succeeds.

:::example {id="smart-components/wizard/action" label="Import failure, retry, and result" preview=sandbox log_console=true log_open=false}
:::

```js
wizard.addEventListener('sf-wizard-submit', async (event) => {
  if (event.detail.action !== 'run' && event.detail.action !== 'retry') return;
  event.preventDefault();               // the application performs the action
  const step = wizard.querySelector('sf-wizard-step[name="run"]');
  step.setAttribute('state', 'running');
  try {
    await importContacts(event.detail.value);
    step.setAttribute('message', 'Added 124 contacts.');
    step.setAttribute('state', 'done');  // result and “Next”
  } catch (error) {
    step.setAttribute('message', error.message);
    step.setAttribute('state', 'error'); // result and “Retry”
  }
});
```

## Behavior

### Field validation

Next uses native browser validation for `required`, `type`, `pattern`, `min`, `max`, and any custom form field constraints. Each invalid Framework field receives `invalid` and a localized message: “Fill in this field” for an empty required field or “Check the value” for other errors. The wizard focuses the first invalid field, emits `sf-wizard-invalid`, and stays on the step. As the user edits, the wizard clears errors it set itself and keeps errors supplied by the server. Pressing `Enter` in a field submits the step just like the primary button.

### Buttons

The footer has a single row in a fixed order: Back at the start (except on the first or result step), Skip for an optional step, and one primary button at the end. All buttons use `sf-button`. For coarse pointers such as touch, header and footer buttons, steps in the row, and list rows are at least 44 px tall.

In a dialog or drawer narrower than 30rem, the footer sticks to the bottom while the step scrolls. Back and the primary action share the row, one at each end. This applies both to a full-screen phone dialog and a narrow dialog on a wide screen. A wizard at least 30rem wide keeps its regular layout even on a narrow screen.

### Continue later and close

Set `later` or `later-href` to show Continue later. Activating it emits `sf-wizard-close` with `reason: later`, the current step, each step’s state, and all answers. The dialog then closes or the browser follows `later-href`. The close button, Escape, and backdrop also save the draft before closing without a confirmation prompt.

In `inline`, `modal`, and `drawer` modes the wizard saves a draft after each transition and shortly after each edit. The draft contains the current step, step states, and answers. It uses [personal preferences](/en/guide/smart-components/view-preferences/) under `sf-wizard/<key>`. Set `remember` to specify the key. Otherwise the element’s `id` supplies it. Without an `id`, the draft lasts only while the page is open. Next time, the wizard reopens at the same step. A line beneath the buttons shows when the draft was saved. Completing the wizard removes the draft.

### A single value

`value` contains all answers, keyed by step name and field name:

```json
{"address": {"host": "panel.example.ru"}, "backups": {"keep": "7", "daily": "1"}}
```

The wizard collects answers from named fields. Repeated field names produce a list. The `value` property is read-only and travels with the `change`, `submit`, `close`, and `completed` events. In `modal` mode, the steps move into the open dialog. Find a step by its `id` instead of using `wizard.querySelector`.

## Usage

### One page per step

With `place="pages"`, each step has its own server-rendered page. Render the wizard with every step’s `name`, `label`, `href`, and `state`, but include body content only for the step named in `current`:

```html
<sf-wizard place="pages" heading="Server setup" current="protection" later-href="/" focus-title>
  <sf-wizard-step name="address" label="Panel address" href="/setup/address" state="done"></sf-wizard-step>
  <sf-wizard-step name="notify" label="Notifications" href="/setup/notify" optional state="skipped"></sf-wizard-step>
  <sf-wizard-step name="protection" label="Security" type="action" href="/setup/protection"
    action-text="Issue certificate" state="error"
    message="Let’s Encrypt did not respond: the domain does not yet point to this server.">
    <form method="post" action="/setup/protection">…</form>
  </sf-wizard-step>
  <sf-wizard-step name="backups" label="Backups" href="/setup/backups"></sf-wizard-step>
</sf-wizard>
```

- The primary button submits the step form. It is an `sf-button` with `native-type="submit"`, `form` pointing to the step form, `name="wizard-action"`, and a `value` of `next`, `run`, `retry`, `apply`, or `done`. The browser includes the activated button’s value in the submission. The wizard adds no hidden fields. Use `action-name` to change the parameter name. The wizard assigns an ID to a form that lacks one.
- Skip submits `skip` without validating the fields.
- Back and the progress indicator link to the steps’ `href` values.
- A step without a form follows the next step’s `href`, or `done-href` on the final step.
- The server returns the same wizard with field errors (`invalid`, `error-message`), an action outcome (`state`, `message`), or the next step. Use `focus-title` to focus the step heading.

To prevent flicker, the server renders the frame, progress indicator, and buttons as static markup (`data-sf-static`). Render the steps once inside a `data-sf-live` container in the frame. The wizard adopts those live steps in the same frame in which it renders. The page retains one form, including its field values and server errors. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads).

## Accessibility

- The wizard is a region (`role="region"`) named by `heading`, then `label`, or “Step-by-step setup.”
- The current step has `aria-current="step"` in the row and list, and each step’s accessible name includes its state.
- After navigation, focus moves to the step heading. A visually hidden status line announces, for example, “Step 3 of 6: Notifications.”
- While a step is running, its body has `aria-busy`.
- All controls use `sf-button` with native buttons and links.

## Reference

### `<sf-wizard>`

#### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `place` | String | `inline` | `inline`, `modal`, `drawer`, `pages` | Placement: inline embeds the wizard on the page. A modal dialog (36rem, 48rem with a step column, full screen on phones) suits most tasks. Open it with a trigger or open(). A 30rem drawer at the inline end edge (sf-drawer size 2) suits two to four steps within a record and opens the same way. In pages mode the server renders the current step’s form and returns field errors or the next step. The browser stores no progress. |
| `navigation` | String | `linear` | `linear`, `free`, `visited` | Choose which steps users can select. Linear allows navigation up to the first unfinished, unskipped step. Free allows any step. Visited allows completed, skipped, failed, and current steps. Next always follows the sequence. |
| `progress` | String | `auto` | `auto`, `row`, `count`, `column` | Choose the progress layout. Row uses sf-steps across the top. Count shows a step count, progress bar, and on-demand list. Column shows steps on the left when the wizard is at least 40rem wide. Auto measures the single-line row on resize and uses it for up to seven steps when it fits, otherwise switching to count. Below 40rem, the compact header shows the current step and a bar. |
| `size` | String | `1` | `1/2`, `1` | Size step for the progress indicator, buttons, text, and spacing. |
| `heading` | String | Empty | — | Title above the progress indicator, such as “Server setup.” Omit it to hide the title row. |
| `label` | String | — | — | Accessible region name. The wizard uses the heading when present and defaults to “Step-by-step setup.” |
| `level` | Integer | `2` | 1–6 | Step heading level, exposed through the heading role and aria-level. |
| `for` | String | Empty | — | For modal and drawer placements, space-separated IDs of page elements that open the wizard. |
| `later` | Boolean | False | — | Show Continue later. Save the draft, emit close with reason later, current location, and answers, then close or follow later-href. The dialog’s close button also saves the draft. |
| `later-href` | String | Empty | — | Destination for Continue later. Setting it also displays the button. |
| `remember` | String | Empty | — | Draft key for inline, modal, and drawer modes. SF.Preferences saves the current step, states, and answers after navigation and shortly after edits (browser localStorage key sf-pref:sf-wizard/&lt;key&gt;). Products managing user preferences also receive the draft. Reopening resumes the draft and displays its save time. Completion clears it. The default key is the element ID. With neither key nor ID, the draft lasts only for the current page. In pages mode the server tracks progress. |
| `done-href` | String | Empty | — | Destination of Done on a final step without a form. |
| `action-name` | String | `wizard-action` | — | In pages mode, the name under which the footer button submits its action (next, run, retry, apply, done, or skip). |
| `running-text` | String | — | — | Text beside the running indicator when the step has no message. Defaults to “Working…” in the page language. |
| `focus-title` | Boolean | False | — | In pages mode, focus the step heading after rendering. Include this attribute on the server’s response to a step form. |
| `current` | String | Empty | — | Name of the displayed step. Defaults to the first unfinished, unskipped step, or the first step if none qualify. User navigation updates current and emits change. |
| `open` | Boolean | False | — | Whether the modal dialog is open. |
| `value` | Object | `{}` | — | Read-only answers keyed by step and field, for example {address: {host: "panel.example.ru"}, notify: {email: "…"}}. The wizard updates this object as fields change and includes it in change, submit, close, and completed. |

##### Shared component attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | String | `default` | — | Rendering template name. `default` selects the built-in template. |
| `root-class` | String | Empty | — | Additional CSS classes for the rendered element. |
| `root-style` | String | Empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding camelCase element property, such as `iconStart` for `icon-start`. The property for `template` is `templateName`.

#### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `open()` | Object | In modal mode, open the current step. Refused if the placement is not modal or the page cancels sf-wizard-open. |
| `close()` | Object | In modal mode, close with reason api. Refused if already closed or the page cancels sf-wizard-close. |
| `goToStep(args: object\|string)` | Object | Show the named step regardless of navigation rules. Returns refused with reason missing for an unknown name or current for the displayed step. Programmatic navigation emits no change event. |
| `next()` | Object | Activate the primary button: validate, submit, and advance. Returns refused with reason busy while running, invalid for invalid fields, or prevented for a canceled submit. |

#### Events

Events fire on the element and bubble. Names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for shared base element events.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-wizard-change` | `{ previous: string, current: string, value: object }` | The user navigated with Next, Back, Skip, the progress indicator, or Edit in a review. The current field identifies the newly displayed step. Calling goToStep or setting current programmatically does not emit this event. |
| `sf-wizard-submit` | `{ step: string, action: "next" \| "run" \| "retry" \| "apply" \| "done" \| "skip", values: object, value: object }` | The user activated the primary action or Skip. The values field contains this step’s answers and value contains all answers. Cancel the event to handle work in the application. For an action step, set running and then done or error with a message. By default, pages mode submits the form. Inline and modal modes mark the step complete or skipped and advance, or emit completed on the last step. |
| `sf-wizard-invalid` | `{ step: string, fields: array }` | Validation failed after the primary action. Each invalid field displays its message, the first gets focus, and fields lists their names. Nothing is submitted. |
| `sf-wizard-navigate` | `{ id: string, href: string }` | In pages mode the user followed a step URL using Back, the indicator, or Next or Done without a form. The id identifies the step. Cancel the event to handle navigation in the application. Otherwise the browser follows the URL. |
| `sf-wizard-open` | Empty object | A trigger or open() requested the modal dialog. Cancel to keep it closed. |
| `sf-wizard-close` | `{ reason: "later" \| "close" \| "escape" \| "outside" \| "api", current: string, steps: array, value: object }` | The user leaves via Continue later, the close button, Escape, the backdrop, or close(). The wizard saves the draft without prompting. The steps array contains each step’s name and state, and value contains all answers so the product can persist them with its drafts. |
| `sf-wizard-completed` | `{ steps: array, value: object }` | In inline and modal modes, the final step was submitted. In modal mode the dialog then closes. |

#### About this component

| | |
|:---|:---|
| Tag | `<sf-wizard>`, contract `smart.wizard` version `1.5.5` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Trial component. Documented and tested in its own scenario. It has yet to be tested in products and may change in future releases. |
| Before the code loads | A block skeleton reserves space while the code loads (the server writes `data-sf-skeleton="block"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a named page region. Tab moves through Continue later, available steps, fields, Back, Skip, and the primary action. Enter in a field submits the step. Escape in a modal or drawer saves the draft and closes without prompting, emitting close with reason escape. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/wizard` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-wizard` |

### `<sf-wizard-step>`

#### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `name` | String | Empty | — | Step key used by current, events, and the wizard’s value. Defaults to the positional name step-1, step-2, and so on. |
| `label` | String | Empty | — | Short step name in the progress indicator, such as “Panel address.” |
| `heading` | String | Empty | — | Heading above the step body. Defaults to label. |
| `description` | String | Empty | — | One or two sentences below the heading explaining the step’s purpose. |
| `type` | String | `info` | `info`, `form`, `action`, `review`, `result` | Determines the step and its primary action: info displays content (Next), form validates fields and saves the step (Next), action starts work (Run, then Next on success or Retry on failure), review summarizes changes and links back to each step (Apply), and result shows the outcome (Done). |
| `optional` | Boolean | False | — | Display Skip and announce a skipped step as skipped. |
| `href` | String | Empty | — | The step URL in pages mode, used by Back and the progress indicator. |
| `action-text` | String | Empty | — | Custom primary action label, such as “Issue certificate” or “Import.” Defaults to the step type’s label. Retry and subsequent navigation keep their labels. |
| `message` | String | Empty | — | One sentence describing the outcome. An sf-alert shows success for done or an error for error. While running, the text appears beside the indicator. |
| `state` | String | Empty | Empty, `done`, `skipped`, `running`, `error` | Empty means unstarted. The application sets done, skipped, running, or error. In inline and modal modes the wizard sets done and skipped as the user advances. |

##### Shared component attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | String | `default` | — | Rendering template name. `default` selects the built-in template. |
| `root-class` | String | Empty | — | Additional CSS classes for the rendered element. |
| `root-style` | String | Empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding camelCase element property, such as `iconStart` for `icon-start`. The property for `template` is `templateName`.

#### Methods

There are no public methods.

#### Events

The step emits no component-specific events. See [Component model](/en/guide/smart-components/model/#base-interface) for shared base element events.

#### About this component

| | |
|:---|:---|
| Tag | `<sf-wizard-step>`, contract `smart.wizard-step` version `1.0.9` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Trial component. Documented and tested in its own scenario. It has yet to be tested in products and may change in future releases. |
| Before the code loads | A block skeleton reserves space while the code loads (the server writes `data-sf-skeleton="block"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | The component supplies its own name and has no dedicated screen reader role. Keyboard control: Tab. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/wizard-step` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-wizard-step` |

## See also

- [Steps](/en/smart/navigation/steps/)
- [Task progress](/en/smart/feedback/progress-run/)
- [Modal dialog](/en/smart/overlays/modal/)
