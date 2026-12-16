---
title: "Settings form"
description: "Group record or application settings into cards with labeled fields and checkboxes, provide one Save action, and notify the user of the result."
---

# Settings form

Use this page for settings that belong to a site, project, or user profile. Give each section a card with a heading. Put Save and Cancel below the last section. Show errors at the fields and confirm a successful save with a toast in the corner.

## Example

Clear the name and select Save. The field explains what to fix and receives focus. Enter a name and save to see the confirmation in the corner. Cancel restores the original values.

:::example {id="recipes/settings-form/overview" label="Site settings" preview=sandbox log="change" log_console=true log_open=false}
:::

## When to use it

- More than five or six settings fall into meaningful sections.
- The user applies the changes together with one button.

For one or two settings that apply immediately, place switches on the page without a Save button. Use the [settings menu](/en/smart/navigation/settings/) for view preferences such as density, columns, and sort order. Put a short form with two or three fields in a dialog. For settings inherited from All sites, see [Admin settings page](/en/recipes/edit/admin-settings/).

## States

After Save, display an error at each invalid field with instructions for fixing it. While saving, mark the button as busy and ignore repeat presses. Confirm success briefly. If saving fails, keep the edits in the form and offer Retry in the notification.

:::example {id="recipes/settings-form/states" label="Settings form states" preview=sandbox}
:::

## On phones

On phones, stack sections vertically. Fields span the full width with labels above them. Keep Save and Cancel in a row below the form. Open the example full screen and select phone width.

:::example {id="recipes/settings-form/phone" label="Phone" preview=sandbox}
:::

## Density

Use compact density for admin settings. Set `data-sf-density="compact"` on the screen root to reduce fields, checkboxes, and buttons by one size step.

:::example {id="recipes/settings-form/density" label="Density" preview=sandbox}
:::

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Heading and breadcrumbs | [Page header](/en/smart/composite/page-header/) | `heading` and a trail through the record that owns these settings |
| Section | [Card](/en/components/content/card/) | `section.sf-card` with an `h2`. Use `gap-3` between cards and their own padding inside. Limit the form column to `max-w-h0`. |
| Text fields | [Text field](/en/smart/forms/inputs/), [Text area](/en/smart/forms/textarea/) | Place `label` above the field. Supply guidance with `hint` and use `required` and `error-message` on required fields. |
| One choice | [Radio buttons](/en/smart/forms/radio/) | Group in a `fieldset` with a `legend`. Give options a `description`. |
| On or off | [Checkbox](/en/smart/forms/checkbox/) | Use `label` and `description`. Use a checkbox for a value submitted with Save. A switch takes effect immediately. |
| Parts of one answer | [Text field](/en/smart/forms/inputs/) | Put city and postal code in one `flex flex-wrap gap-1` row. Size the field wrappers to the answer: `w-e6` for the postal code and `flex-auto w-f6` for the city. |
| Actions | [Button](/en/smart/actions/buttons/) | Save uses `native-type="submit"` with the default appearance. Cancel uses `native-type="reset"`, `appearance="ghost"`, and `scheme="on-surface"`. |
| Result | [Toast](/en/smart/feedback/toast/) | `status="success"` and `duration="5000"` in a corner container with `role="status"` |

## Accessibility

- Give every field a visible label. Associate the hint and error with the field so a screen reader announces them together.
- After Save with errors, move focus to the first invalid field.
- Use a `fieldset` and `legend` for the “Who can see the site?” radio group.
- Announce the save result, for example “Settings saved.”
- Keyboard order follows the fields in each section, then Save and Cancel.

## Implementation guidelines

:::example {id="recipes/settings-form/do-dont" label="Implementation guidelines"}
:::

- **Use low emphasis for Cancel.** Red implies deletion or an irreversible action. Give Cancel an unfilled appearance.
- **Explain the fix at the field.** A generic error banner above the form forces the user to search for the problem.
- **Place labels above fields.** They remain visible while the user types. Reserve the placeholder for a format example.
- **Use one Save button per form.** Separate buttons on each card leave users unsure which settings were saved.
- **Use outlined fields.** Reserve filled fields for search and filters above a table. Put fields in a section card before placing them on a gray area. See [Forms: backgrounds and grouping](/en/guide/colour/forms/).

When the same settings appear in a drawer, separate groups with headings and dividers, as in [Filters in a drawer](/en/recipes/find/filter-drawer/). Omit nested cards. On phones, stack the city and postal code fields and keep the buttons at the end of the form.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Settings form, release ui-1ed6b6c9a040.
Rules:
1. Set data-sf-density="compact" on the admin screen root. Use sf-header-page with a breadcrumb path through the record.
2. Lay out the form in one column with max-w-h0. Use section.sf-card for each section and give its h2 class="m-0 text-1 weight-medium".
3. Put a label above every field. Use placeholder only for a format example and hint for guidance. Use the default bordered fields and omit appearance="filled". Group parts of one answer, such as city and postal code, in one row with flex flex-wrap gap-1. Size each wrapper for its answer. Use div class="w-e6" for the postal code and div class="flex-auto w-f6" for the city.
4. Give required fields required and error-message. On error, the page sets invalid and focuses the field. Omit a form-wide error banner.
5. For a single choice, group sf-radio controls in a fieldset with a legend. For an on/off setting, use sf-checkbox with label and description. Avoid sf-switch in a form with a Save button because it applies changes immediately.
6. Provide one set of form actions below the last section. Use sf-button native-type="submit" text="Save" with its default appearance and sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="Cancel". Omit status="danger".
7. After saving, show sf-toast status="success" icon="check_circle" duration="5000" in a role="status" container in the corner. -->
<div data-sf-density="compact">
  <sf-header-page heading="Site settings">
    <sf-breadcrumbs slot="path" aria-label="Page path" items='[{"label":"Sites","href":"/sites/"},{"label":"North Wind store","href":"/sites/s1/"},{"label":"Settings"}]'></sf-breadcrumbs>
  </sf-header-page>
  <form id="settings-form" class="flex flex-col gap-3 max-w-h0" novalidate>
    <section class="sf-card" aria-labelledby="settings-main">
      <h2 id="settings-main" class="m-0 text-1 weight-medium">General</h2>
      <sf-input id="settings-name" name="name" label="Site name" required error-message="Enter a name"></sf-input>
      <sf-input name="domain" label="Address" input-type="url" placeholder="https://example.ru" hint="Visitors use this address to open the site"></sf-input>
    </section>
    <section class="sf-card" aria-labelledby="settings-access">
      <h2 id="settings-access" class="m-0 text-1 weight-medium">Access</h2>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-2">
        <legend class="p-0 m-bottom-1 text-1/2 color-on-surface-variant">Who can see the site</legend>
        <sf-radio name="access" value="all" label="All visitors" checked></sf-radio>
        <sf-radio name="access" value="link" label="Anyone with the link" description="The site is excluded from search"></sf-radio>
      </fieldset>
      <sf-checkbox name="index" label="Show in search engines" checked></sf-checkbox>
    </section>
    <section class="sf-card" aria-labelledby="settings-address">
      <h2 id="settings-address" class="m-0 text-1 weight-medium">Mailing address</h2>
      <sf-input name="street" label="Street address"></sf-input>
      <div class="flex flex-wrap gap-1">
        <div class="flex-auto w-f6"><sf-input name="city" label="City"></sf-input></div>
        <div class="w-e6"><sf-input name="postcode" label="Postal code" inputmode="numeric"></sf-input></div>
      </div>
    </section>
    <div class="flex flex-wrap gap-2">
      <sf-button native-type="submit" text="Save"></sf-button>
      <sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="Cancel"></sf-button>
    </div>
  </form>
  <div id="settings-toasts" class="fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2" role="status"></div>
</div>
<script type="module">
  const form = document.querySelector('#settings-form');
  const name = document.querySelector('#settings-name');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!String(name.value ?? '').trim()) { name.setAttribute('invalid', ''); name.focus(); return; }
    await fetch(form.action || location.href, {method: 'POST', body: new FormData(form)});
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('title', 'Settings saved');
    toast.setAttribute('duration', '5000');
    document.querySelector('#settings-toasts').append(toast);
  });
</script>
```

## See also

- [Record details](/en/recipes/edit/record-card/) — where users open the settings
- [Deletion](/en/recipes/remove/delete/) — destructive settings such as deleting a site or resetting its data
