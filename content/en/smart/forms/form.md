---
title: "Form"
description: "Build a form from field descriptions, including labels, required fields, hints, errors, groups, layout, actions, review, and responses."
---

# Form

:badge[sf-form]{variant=outline scheme=on-surface size=1/2} :badge[1.17.0]{variant=outline scheme=on-surface size=1/2}

Describe the fields and their values, and the form renders labels, required markers, help buttons, hints, errors, groups, layout, an error summary, and action buttons. It uses the shared SIMAI Framework field module used by record panels, tables, and filters. Use it for editing records, settings pages, block parameters, or site requests. For settings menu rows, see [Settings](/en/smart/navigation/settings/). To assemble a form from individual fields, see [Form fields](/en/guide/components/form-fields/).

## Example

Clear Text and Link and click Save. Errors appear beside the fields, with links in a summary above the form. See the JavaScript tab for the code.

:::example {id="smart-components/form/overview" label="Email button" preview=sandbox log="sf-form-submit sf-form-invalid sf-form-cancel" log_console=true log_open=false}
:::

## Markup

Supply fields, groups, and values through a `<script type="application/json" data-sf-settings>` configuration block or properties in script. `label` names the form for screen readers.

```html
<sf-form label="Button">
  <script type="application/json" data-sf-settings>
    {"fields": [{"key": "text", "label": "Text", "propertyType": "string", "required": true}],
     "value": {"text": "Learn more"}}
  </script>
</sf-form>
```

Each field description includes a type and parameters from the field registry (`propertyType`, `template`, `templateParams`, `required`, `readonly`, `placeholder`, `options`, `min`, `max`, `step`, `unit`, `decimals`, money as `currency`, `currencies`, `currencyDisplay`) and the following form keys:

| Key | Controls |
| :--- | :--- |
| `key` | Value name in `value`. |
| `label` | Visible label above the field and accessible name for its control. |
| `hint` | Hint below the field. An error replaces it. Screen readers read it with the field. |
| `help` | Explanation available from the help button after the label. |
| `width` | `short` caps width at 20 characters, `medium` at 28, and `full` uses the full row. Without a width, the field can share a row with its neighbor. |
| `group` | Group key from `groups`. |
| `when` | When the field is visible, required, or enabled. See [Field conditions](#field-conditions). |

`groups` lists the `{key, label}` groups in order. With two or more groups, each becomes a labeled fieldset with dividers between groups. Up to five choices appear as radio buttons or checkboxes. Longer lists use a dropdown. `readonly: true` displays the value as text. Types unsupported by the field renderer are omitted.

## Variants

### Labels

`labels` • default `top` • [Reference](#attributes)

| Value | When to use it |
| :--- | :--- |
| `top` | Place labels above fields in applications, record editors, and dialogs. |
| `start` | On settings pages and admin record cards, labels line up in a column beside their fields when the viewport is at least 44rem wide and the form is wider than 20rem. Otherwise, each label sits above its field. |

Layout follows the form’s own width. At 44rem or wider, fields without `width` can share a row in pairs. Below that, they form one column.

:::example {id="smart-components/form/labels" label="Labels above and beside fields"}
:::

## States

### Review

`mode` • default `edit` • [Reference](#attributes)

`mode="view"` displays values as text, like a record panel, with an Edit button below. Edit opens the fields. Save and Cancel return to review. Empty values display a subdued “Not specified.”

:::example {id="smart-components/form/view" label="Contact details: review and edit" preview=sandbox log="sf-form-submit sf-form-cancel" log_console=true log_open=false}
:::

### Submitted response

`apply="answer"`, `state` • [Reference](#attributes)

Use this mode for a questionnaire answered once, such as in a chat message or feed post. The buttons are Submit and Cancel. Activating the response validates the fields and moves the form to `pending`. The fields lock, “Sending…” appears, and `sf-form-answer` fires. The page sets the outcome with `state`: `accepted` displays values as text with “Sent,” `declined` displays nothing, `expired` shows “Response expired,” and `open` reopens the fields if delivery failed. `size="1/2"` makes fields and buttons one size smaller for a form inside a message.

:::example {id="smart-components/form/answer" label="Rate a chat response" preview=sandbox log="sf-form-answer" log_console=true log_open=false}
:::

## Behavior

### Saving and errors

Save stays enabled so the form can explain what needs attention. Clicking Save or pressing `Enter` in a single-line field validates the fields. If valid, the form dispatches `sf-form-submit` with `{value}`, the values of all visible fields. An uncanceled event commits the values. Cancel it to leave the form as-is while awaiting the server. Use `setErrors` to apply field errors from the server.

```js
form.addEventListener('sf-form-submit', async (event) => {
  event.preventDefault();               // wait for the server response
  const answer = await save(event.detail.value);
  if (answer.errors) form.setErrors({errors: answer.errors});
  else form.value = answer.value;       // new saved state
});
```

An invalid field shows its error after Save and after an edited field loses focus. The error clears once the value is valid. With at least two errors, a summary such as “Correct 2 fields” appears above the form with a link to each field and receives focus. With one error, focus goes directly to the field. The first edit shows “Unsaved changes” below the buttons. Cancel restores saved values and dispatches `sf-form-cancel`.

### Immediate changes

With `apply="instant"`, edits apply immediately and the form has no action buttons. Use this in a settings panel or for block parameters in an editor. A field change dispatches `sf-form-change` with `{key, value}`. Boolean settings use a switch by default.

:::example {id="smart-components/form/instant" label="Block parameters" log="sf-form-change" log_console=true log_open=false}
:::

### Field conditions

A field description’s `when` determines when it is visible (`visible`), required (`required`), and enabled (`enabled`). Conditions read the current displayed values of other fields.

| Condition | True when |
| :--- | :--- |
| `{"field": "k", "op": "eq", "value": v}` | Field `k` equals `v`. Use `ne` for inequality. |
| `{"field": "k", "op": "in", "value": [v1, v2]}` | One of the listed values. Use `not_in` for none. |
| `{"field": "k", "op": "empty"}` | The field is empty. Use `not_empty` for a nonempty value. |
| `{"field": "k", "op": "gt", "value": 1000}` | A number or date is greater. Use `gte`, `lt`, and `lte` for greater than or equal, less than, and less than or equal. |
| `{"all": […]}`, `{"any": […]}`, `{"not": {…}}` | All conditions, at least one condition, or a negated condition |

Hidden fields are excluded from validation and submission. Their values are retained and restored when the fields reappear. A disabled field displays as text, like `readonly`.

:::example {id="smart-components/form/conditions" label="Address for courier delivery only" preview=sandbox log="sf-form-submit sf-form-invalid" log_console=true log_open=false}
:::

### Values from script

- `value` contains values keyed by field. Assigning it from script establishes the saved state, displays the values, clears errors, and marks the form as unmodified. Reading it returns current field values.
- `valid` reports whether all current fields are valid, and `dirty` whether there are unsaved changes. Both are read-only.
- `checkValidity()` validates the fields and displays errors without submitting. `reset()` restores saved values without events.
- `fieldHost` is a property for a record that handles paging through record choices and uploading files. A record panel passes it to the form when editing a group.

### Appearance

Public variables include `--sf-form-field-gap`, `--sf-form-group-gap`, `--sf-form-label-color`, `--sf-form-summary-background-color`, and `--sf-form-footer-background-color`. Set `footer="sticky"` for a button bar that sticks to the bottom of the scrolling area while the form exceeds its height, for example on a long settings page.

## Accessibility

- The form is a landmark named by `label`. Prefer the heading immediately above it.
- The label names its field. Hints and errors are associated with the control and read along with it. Groups are fieldsets with headings.
- `Tab` visits the fields in order, followed by Save and Cancel, or Edit in review mode.
- After submission with one error, focus goes to the field. With two or more, focus goes to the summary (`role="alert"`). Each summary link moves focus to its field.
- Edit focuses the first field. Returning to review focuses Edit.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `apply` | string | `submit` | `submit`, `instant`, `answer` | `submit` saves via buttons. Save and Cancel appear below the fields, a required yes/no field uses a checkbox, and editing shows “Unsaved changes” below the buttons. `instant` applies each change immediately. It has no buttons, dispatches a change event per field, and uses switches for required yes/no settings in a panel or block editor. `answer` is a single-response form for a message or feed post. Submit and Cancel appear below the fields. An action sends the response (`pending`, “Sending…”), and the application sets the outcome. `accepted` displays the submitted values as text marked “Sent” without Edit and cannot be reopened. `mode` is ignored. |
| `size` | string | `1` | `1`, `1/2` | Size step for fields and buttons: `1`, or `1/2` for a form in a message. Labels, hints, and errors use text size `1/2` in both cases. |
| `state` | string | `open` | `open`, `pending`, `accepted`, `declined`, `expired` | Only for `apply="answer"`. Response states use the confirmation surface vocabulary (`sf-confirm`). `open` shows fields, Submit, and Cancel. `pending` indicates a pending response after activation: fields are locked, the activated button waits, and the form displays “Sending…” or “Canceling…”. `accepted` displays submitted values as text with “Sent.” `declined` displays nothing for a declined response. `expired` shows only “Response expired.” The application sets the outcome. Return to `open` if delivery failed, using `setErrors` for fields that need correction. |
| `labels` | string | `top` | `top`, `start` | `top` places labels above fields (default). `start` places them beside fields in a shared column fitted to the longest label, capped at 40% of the row. All fields align on one axis, useful for settings pages, admin panels, and record groups edited in place. Like `layout="auto"` on `sf-list-description`, this uses side labels above 20rem of form width and stacks them in narrower forms and on phones below `md`. |
| `footer` | string | `static` | `static`, `sticky` | `static` places buttons below the final field with the primary action first at the start. `sticky` puts the same buttons in a bar that sticks to the bottom of the scrolling area while the form exceeds its height, as on a settings page. |
| `label` | string | empty | — | Accessible name (`aria-label` on the form). Screen readers use it to identify the form landmark. Prefer the heading immediately above the form. |
| `guard` | boolean | false | — | Guard against leaving with unsaved changes. Closing or reloading a tab shows the browser’s prompt. A link leaving the page or changing an in-place route (a fragment that names no element) is held while a cancelable `leave` fires. The form asks “Leave without saving?” with Discard changes first in red (restore the fields and follow the link) and Continue editing focused (keep the page and menu). Links within the form, new-tab and download links, and modified clicks bypass the prompt. |
| `readonly` | boolean | false | — | Read-only form. Display values as text as in `view`, without Edit or Save. Show the reason (`readonly-reason`) where the buttons would appear. Ignored in `apply="answer"`. |
| `readonly-reason` | string | empty | — | For `readonly`, explain why the form cannot be edited, for example “Only the site administrator can change these settings.” Displayed in place of buttons. Defaults to “Read-only.” |
| `mode` | string | `edit` | `edit`, `view` | `edit` shows the fields. `view` displays values as text using the shared module’s review presentation, as in a record panel, with Edit below. Edit opens the fields. Save and Cancel return to review. |
| `busy` | boolean | false | — | While saving, Save shows its loading state in its own color, Cancel waits, all fields are read-only, and repeated activation or Enter has no effect. The form receives `aria-busy`. An application that cancels `submit` to save itself sets this state and clears it by responding with `saved`, `set-errors`, a new value, or `busy` false. |
| `saved-at` | string | empty | — | ISO date and time of the last save. The status line shows “Saved at 14:35” in the reader’s local time until the next change replaces it with “Unsaved changes.” Set by an uncanceled `submit` or the `saved` action, or assign it programmatically. |
| `fields` | list | `[]` | — | Fields in display order. Each entry is a SIMAI Framework field description like those passed by `sf-view-properties`, with a type from the property registry, its template, and parameters (`propertyType`, `template` and `templateParams`, `required`, `readonly`, `placeholder`, `options`, `min`, `max`, `step`, `unit`, `decimals`, `currency`, `currencies`, `currencyDisplay`, `holder` for a tax ID: `any`, `organization` for 10 digits, or `person` for 12, and `defaultCountry` for a phone’s initial ISO 3166 alpha-2 country, defaulting to the page country, as listed in `SF.fieldRenderers.registry`). Form keys include `key`, `label`, `hint`, `help`, `width`, and `group`. Set `width` to `short` (20 characters, 160 px at text size 16), `medium` (28 characters, 224 px), or `full`. Without it, fields can share a row in pairs when the form is at least 44rem wide. Unsupported field types are omitted. |
| `groups` | list | `[]` | — | Groups in display order, referenced by field `group` keys: `{key, label}`. With two or more groups, each is a fieldset with a heading and a 24-unit gap and divider between groups. Ungrouped fields and fields referencing an unknown group appear together after the listed groups. |
| `field-host` | object | `null` | — | The record-provided part of the field host interface. Set as a property only. `getFieldOptionsPage`, `getFieldOptionSearch`, `setFieldOptionSearch`, and `loadFieldOptions` page and search record, relationship, or employee choices (`reference_picker` template). `getFieldUploads`, `startFieldUpload`, and `retryFieldUpload` upload a file (`upload` template). The form renders the upload control, which reports its own errors. `getFieldText` and `formatFieldValue` provide host wording and formatting. `renderField(field, value, host, {editing, size})` renders a type supplied by the component set (`items`, `complex`, `ru.requisites`). Each call receives the field module arguments followed by the form’s host for this field. Its `setFieldValue` writes to the form value, for example after saving a file. The form owns values, validation, and submission. Without this property, choices page through the field’s own `options`, and a file field holds selected files in its value (`{name, size, mime, file}`: the application uploads each `File` with the values). |
| `origin` | object | `{}` | — | Labels for field value origins. `own` names a local override, such as “Custom for simai.ru” (default “Custom value”). `above` names the parent level before its value, such as “all sites” (default “shared”). `inherited` provides subdued text for inherited values, such as “Same as all sites” (omitted by default, so only overridden and locked values are marked). `locked` explains a parent lock (“Locked at a higher level”). Field-specific wording takes precedence. |
| `value` | object | `{}` | — | Values keyed by field: `{text: "Learn more", tone: "accent"}`. Assignment from code establishes the saved state, displays the values, and clears errors and the modified flag. Reading returns the current values that will be submitted. A field hidden by `when.visible` is excluded, but its value is restored if it becomes visible again. Values the user has never supplied are absent. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `template` | string | `default` | — | Template variant name. |
| `root-class` | string | empty | — | Classes added to the root element the component draws. |
| `root-style` | string | empty | — | Inline style declarations set on the root element the component draws, custom properties included. |

Each attribute has a corresponding camelCase property on the element. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
| :--- | :--- | :--- |
| `checkValidity()` | object | Validates each visible field and displays all errors like Save without submitting. Returns `applied` on success, otherwise a rejection with `{reason: invalid}`. Leaves focus unchanged. |
| `reset()` | object | Restores all fields to their saved state without events and clears errors and the summary. |
| `refreshFields()` | object | Rerenders fields using updated host responses, such as a new page of choices, upload progress, or a saved file. When a host call returns a promise, the form rerenders automatically when it resolves. |
| `setErrors(args: object)` | object | Application response to submission: `{key: message}`. Each named field displays its error until the user edits it. With at least two errors, focus moves to the summary as after Save. An empty object clears errors. A form in review opens for editing. Rejects with `{reason: missing}` if no key identifies a visible field. |
| `saved(args?: object)` | object | Respond to a save handled by the application after canceling `submit`. Commit the current fields, set `dirty` and `busy` false, and set `saved-at` to the supplied ISO time or now. The status shows “Saved at HH:MM.” A form opened from review returns to review. Rejects with `{reason: mode}` in review, `apply="instant"`, or `apply="answer"`. |
| `confirmLeave()` | object | Guard an application-managed navigation. Proceed immediately if the form has no unsaved changes. Otherwise ask “Leave without saving?” Discard changes restores the saved values and proceeds. Continue editing rejects with `{reason: stayed}`. |

### Events

Events fire on the element and bubble. The verbs in their names follow the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events common to all base elements.

| Event | `detail` | When it fires |
| :--- | :--- | :--- |
| `sf-form-input` | `{ key: string, value: any }` | The user changed a field. Includes the field key and new value (`undefined` if the field rejected incomplete text). Dispatched as `sf-form-input` instead of `input` so individual fields’ native `input` events can bubble through unchanged. |
| `sf-form-change` | `{ key: string, value: any }` | apply instant only: a field's value is applied (§8, one per commit of the field): typed text when the control commits it (its change: leaving the field, Enter) or the person leaves the field, a choice, a box or a file at once; only a value that differs from the one last applied. Sent as sf-form-change, not change: the fields' own native change events bubble through the form unchanged |
| `sf-form-submit` | `{ value: object, inherited: array }` | `apply="submit"`: Save or Enter in a single-line field found all fields valid. `value` contains values of visible fields keyed by name. Conditionally hidden fields are omitted. An uncanceled event commits the value (`dirty` false), returns a form opened from review to review, and displays “Saved at HH:MM” (`saved-at`). If canceled, the form remains as-is until the application responds with `set-errors` or a new `value`. When handling its own save, the application sets `busy` and responds with `saved`. |
| `sf-form-answer` | `{ accepted: boolean, value?: object }` | `apply="answer"`: Submit found all fields valid (`accepted` true, with the value), or Cancel was activated (`accepted` false). Dispatched in `pending`. The application sets the outcome immediately or later to `accepted`, `declined`, or `open` again. Canceling the event rejects the response and reopens the form for another answer. |
| `sf-form-invalid` | `{ fields: array }` | Submission or `checkValidity()` found invalid fields. Includes their keys in order. Each field displays its error. With at least two errors, a summary above the form receives focus and links to each field. A server error (`setErrors`) for a conditionally hidden field appears in the summary under its label without a link and does not block the next submission. |
| `sf-form-cancel` | `{ value: object }` | Cancel restores the fields to their saved state (`value`) and clears errors. A form opened from review returns to review. |
| `sf-form-reset-field` | `{ key: string, value: any }` | Restore the shared value for an overridden field. Includes the field key and inherited value. If allowed, this counts as a user edit (`dirty` until Save) or applies immediately in a `apply="instant"` form (`change`), and focus returns to the field. Canceling preserves the current value. |
| `sf-form-leave` | `{ href: string }` | `guard`: a link would leave the page while the form has unsaved changes. `href` identifies the destination. The click is held before other handlers receive it. By default the form asks “Leave without saving?” and activates the link again after Discard changes. Cancel the event to let the application handle confirmation and navigation, optionally using `reset`. |

### Component details

|  |  |
| :--- | :--- |
| Tag | `<sf-form>`, contract `smart.form` version `1.17.0` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product use has yet to be verified, and future releases may change its behavior. |
| Before code loads | No initial placeholder. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Role `form`. Provide a label or `aria-label`. Tab visits fields in order, then Save and Cancel, or Edit in review. Enter in a single-line input submits. With two or more submission errors, focus moves to the summary. Tab visits its links and Enter on a link focuses that field. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/form` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-form` |

## See also

- [Settings](/en/smart/navigation/settings/) for settings menu rows.
- [Form fields](/en/guide/components/form-fields/) for a manually assembled form.
- [Text field](/en/smart/forms/inputs/) for the control rendered for a string.
- [Confirmation](/en/smart/actions/confirm/) for an inline question with no fields.
