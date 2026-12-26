---
title: "Dialog with a form"
description: "Save a short form without leaving the page. Show errors beside the fields and ask before closing a dialog with unsaved edits."
---

# Dialog with a form

Use a dialog to fill in two or three fields and save without leaving the list. Show errors beside the fields. While saving, wait for the server. If the user presses Escape with unsaved edits, ask before closing.

## Example

Select New page and then Create page without entering anything. The Title field shows an error and receives focus. Enter a space in Address to trigger a second error. A summary above the fields now links to both. Start typing and press Escape to see the discard confirmation. Enable the server error option to try a failed save.

:::example {id="recipes/dialog-form/overview" label="New page" preview=sandbox log="sf-modal-open sf-modal-close sf-modal-closed" log_console=true log_open=false}
:::

## When to use it

| Situation | What to use |
|:---|:---|
| Create or rename a record with one to five fields without leaving a list | This recipe |
| More than five fields, tabs, or sections | A separate page such as [Settings form](/en/recipes/edit/settings-form/) or a side [drawer](/en/smart/overlays/drawer/) |
| A yes-or-no question without fields | A question dialog or [confirmation](/en/smart/actions/confirm/) |
| Edit one value in a list row | Edit inline in the [list](/en/smart/content/list/) |

## States

The examples below are inline so you can compare their states. In a product, these are states of a single modal dialog above the page.

:::example {id="recipes/dialog-form/states" label="Dialog states" preview=sandbox}
:::

Limit a dialog to five fields. Use a page for longer forms.

## On phones

Open the example at phone width. Footer actions share the row equally, with the primary action first. A one-field dialog appears above the page, while a four-field dialog fills the screen.

:::example {id="recipes/dialog-form/phone" label="Dialogs on phones" preview=sandbox}
:::

## Density

In a compact admin interface, the dialog is one width step narrower, its fields and buttons are shorter, and footer actions are closer together. Set density once for the application.

:::example {id="recipes/dialog-form/density" label="Standard and compact density" preview=sandbox}
:::

## UI text

- Name the task and its object in the heading: “New page” or “Rename section.”
- Name the primary button after the action, such as “Create page” or “Save.”
- Explain the fix under the field: “Enter a page title” or “Use only Latin letters, numbers, and hyphens.”
- Give the count in the summary, such as “Fix 2 fields,” and link to the affected fields.
- Explain that input was retained after a server failure: “The server did not respond. Your entries are still here. Select Create page to try again.”
- Ask “Close without saving?” and offer Discard and Continue editing.
- Omit a separate unsaved-changes notice. The confirmation on close already protects the edits.

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Dialog | [Modal dialog](/en/smart/overlays/modal/) | Set `heading` to the task and `initial-focus="first"`. Use `close-on-overlay="false"` to keep a form dialog open when its backdrop is clicked. |
| Error summary | [Alert](/en/smart/feedback/alert/) | Use `status="error"` with field links. Focus the wrapper with `tabindex="-1"`. Show it for two or more errors. |
| Fields | [Text field](/en/smart/forms/inputs/), [Dropdown](/en/smart/navigation/dropdown/), [Checkbox](/en/smart/forms/checkbox/) | Single column with labels above fields. Use `required` and `error-message` for a required field. |
| Actions | [Button](/en/smart/actions/buttons/) | Put the primary action first at the start, with `native-type="submit"` and `form`. Put Cancel last, with `appearance="ghost"` and `scheme="on-surface"`. Separate them with `gap-1/3`. |
| Saving | [Button](/en/smart/actions/buttons/) | Set `loading` on the primary action, make fields `readonly`, disable Cancel, and keep the dialog open. |
| Close without saving? | [Modal dialog](/en/smart/overlays/modal/) | Use a second dialog with `size="question"`. On `sf-modal-close` with pending edits, call `preventDefault()` and ask for confirmation. Put Discard first with `status="danger"`. Give the low-emphasis Continue editing action focus. |

## Accessibility

Keyboard sequence:

1. Tab to New page and press Enter. The dialog opens, focus moves to Title, and focus stays in the dialog.
2. Tab through the fields, Create page, Cancel, and the close button.
3. Enter in a single-line field submits the form. For one error, focus the field. For two or more, focus the summary and use its links to reach the fields.
4. Escape closes an unchanged dialog. If there are edits, open the confirmation with focus on Continue editing. On dismissal, return focus to the opening button.

| Element | Screen reader announcement | Source |
|:---|:---|:---|
| Dialog | “New page,” dialog | `heading` |
| Close button | “Close” | Dialog, in the page language |
| Invalid field | “Title, required, invalid entry, Enter a page title” | `required`, `invalid`, `error-message` |
| Saving | “Create page, busy” | `loading` |
| Result | “Page ‘Garden pumps’ created” | Status line with `role="status"` on the page |

## Implementation guidelines

:::example {id="recipes/dialog-form/do-dont" label="Implementation guidelines" preview=sandbox}
:::

- **Keep the primary action enabled.** On an invalid submission, explain the problem and move focus to the field. A disabled button gives the user no way to find out what is missing.
- **Prevent backdrop dismissal for form dialogs.** An accidental click outside the dialog should preserve input.
- **Show each error beside its field.** Add a linked summary above the fields for two or more errors.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Dialog with a form, release ui-1ed6b6c9a040.
Rules:
1. Use sf-modal with an action-oriented heading, initial-focus="first", and close-on-overlay="false". Include at most five fields in a single column, with a label above each field.
2. Use <form slot="content" novalidate>. Make the primary footer button an sf-button with native-type="submit" and form="<form-id>". Pressing Enter in a single-line field also submits the form.
3. Put the primary action first at the start of the footer and Cancel last with appearance="ghost" and scheme="on-surface". Use gap-1/3 between them. Put a separate record action such as “Delete product” at the far edge.
4. Set invalid and error-message on affected fields. For one error, focus the field. For two or more, put sf-alert status="error" with links above the fields and focus its wrapper with tabindex="-1". Keep the primary button enabled.
5. While waiting for the server, set loading on the primary button, readonly on the fields, and disabled on Cancel. Cancel sf-modal-close during the request. On failure, show sf-alert status="error" in the dialog and keep the entered values.
6. Mark the dialog unsaved when it contains edits. On sf-modal-close with unsaved edits, call preventDefault() and open a second dialog with size="question". Put “Discard changes” first with status="danger". Use a low-emphasis “Keep editing” action and focus it with data-sf-safe and initial-focus="safe".
7. Omit the “You have unsaved changes” message inside the dialog. -->
<sf-modal id="new-page" heading="New page" initial-focus="first" close-on-overlay="false">
  <form slot="content" id="new-page-form" class="flex flex-col gap-1" novalidate>
    <sf-input name="title" label="Title" required error-message="Enter a page title"></sf-input>
    <sf-input name="slug" label="Address" hint="Preview: shop.example.ru/catalog/slug"></sf-input>
    <sf-dropdown name="parent" label="Section" options='[{"text":"Catalog","value":"catalog","selected":true}]'></sf-dropdown>
    <sf-checkbox name="menu" value="1" label="Show in site menu"></sf-checkbox>
  </form>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="Create page" native-type="submit" form="new-page-form"></sf-button>
    <sf-button text="Cancel" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-modal>
<sf-modal id="new-page-question" heading="Close without saving?" size="question" initial-focus="safe">
  <p slot="content" class="m-0">The new page title and address will be lost.</p>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="Discard changes" status="danger"></sf-button>
    <sf-button text="Keep editing" appearance="ghost" scheme="on-surface" data-sf-safe></sf-button>
  </div>
</sf-modal>
```

## Where it is used

| Product | Screen |
|:---|:---|
| Larena administration | Create a page or catalog section, or rename an item |
| SIMAI Pro | Create a folder or edit record properties |
| simai.io portal | Create a site or invite someone to a project |

## Considerations

Assemble the form from fields. The page handles discard confirmation and the phone layout, as in the examples above.

## See also

- [Modal dialog](/en/smart/overlays/modal/) — dialog settings
- [Settings form](/en/recipes/edit/settings-form/) — forms with more than five fields
- [Deletion](/en/recipes/remove/delete/) — a dialog confirming a destructive action
