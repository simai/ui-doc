---
title: "Admin settings page"
description: "Build an admin settings section with sf-form, inherited values, a sticky Save and Cancel bar, confirmation for risky changes, publication, and an unsaved-changes guard."
---

# Admin settings page

Use this screen for site settings in Larena or Pro administration. Each settings section has its own page and a row in the Site column of the menu. The page has one `sf-form` and one Save and Cancel bar at the bottom. The form shows where a value comes from, marks Save as busy during the request, displays a timestamp such as “Saved at 14:35,” and asks before the user leaves with unsaved changes.

## Example

Change the time zone. The field shows the site override and its inherited value, such as “Custom for simai.ru · All sites: Moscow, UTC+3,” with a Restore inherited value action. The language field explains why it is locked at a higher level. Turn on maintenance mode and select Save to see a confirmation that explains the change. Preview in the top bar shows what visitors will see. Publish makes it public.

:::example {id="recipes/admin-settings/overview" label="General settings section" preview=sandbox log="saved reset-field leave published" log_open=false}
:::

## When to use it

- Settings with inheritance. A site uses the All sites value until it supplies an override.
- A group of changes saved with one button, including values whose consequences require confirmation.

For screen preferences such as density and columns, use the [settings menu](/en/smart/navigation/settings/). For a user’s personal settings, see [Profile](/en/recipes/edit/profile/).

## Value source

Show a line below a field in two cases:

- **Site override.** Show text such as “Custom for simai.ru · All sites: Moscow, UTC+3” and a low-emphasis Restore inherited value action. It sets the shared value and emits `sf-form-reset-field`, which the page can cancel.
- **Locked at a higher level.** Make the field read-only and explain why, for example “Locked for all sites. Only an installation administrator can change this setting.”

Ordinary inherited values need no individual label. A single line above the form states the scope, for example “Changes apply to simai.ru.” The form’s `origin` setting supplies the wording. The field’s `origin` specifies the inherited value (`{value}`) or a lock (`{locked, reason}`).

## Saving

- Put a single Save action in a sticky footer at the bottom of the form (`footer="sticky"`).
- The page calls `preventDefault()` on `sf-form-submit` to handle saving, then sets `busy`. Save shows a loading indicator, Cancel is unavailable, and the fields become read-only. The event contains `value` and `inherited`, the keys of fields using a higher-level value.
- On success, call `saved()` to display “Saved at 14:35” in the status line until the next edit. Pass field errors to `setErrors({errors})`. On connection failure, set `busy = false` and show a notification with Retry. Keep the edits in the form.
- Confirm a consequential setting, such as enabling maintenance mode or disabling a sign-in code, before saving. Use a question dialog (`sf-modal size="question"`) with `sf-confirm status="danger"`. Explain the consequence and offer Save and Cancel.

## Publishing

Changes that affect visitors are initially visible only to administrators. Until publication, show an [alert bar](/en/smart/feedback/alert-bar/) item with an explanation, Preview (a dialog with [change confirmation](/en/smart/actions/confirm-change/) showing before and after), and Publish.

## Leaving without saving

With `guard`, clicking a menu link or breadcrumb while edits are unsaved asks “Leave without saving?” The red Discard action leaves and restores the saved values. The low-emphasis, initially focused Continue editing action stays on the page. The browser handles closing a tab. A custom router can call `confirmLeave()`.

## Read-only access

Show “Read only: …” in the alert bar and set `readonly` with a `readonly-reason` on the form. Display values as text and omit Edit and Save.

:::example {id="recipes/admin-settings/read-only" label="Read-only settings" preview=sandbox}
:::

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Admin layout | `sf-admin-shell` (SIMAI Admin package) | `width="read"`. Settings sections are rows in the Site column of `sf-admin-menu`. |
| Heading and breadcrumbs | [Page header](/en/smart/composite/page-header/) | Set `heading` to the section name. The trail goes from the site to Site settings. |
| Form | [Form](/en/smart/forms/form/) | `labels="start"`, `footer="sticky"`, and `guard`. The form’s `origin` supplies the wording. Use `origin: {value}` or `{locked, reason}` on a field. Use `propertyType: "email"` for an email address. |
| Risky setting | [Modal dialog](/en/smart/overlays/modal/), [Confirmation](/en/smart/actions/confirm/) | `size="question"` and `sf-confirm appearance="window" status="danger"` |
| Publication | [Alert bar](/en/smart/feedback/alert-bar/), [Change confirmation](/en/smart/actions/confirm-change/) | Item with `level: "info"`, Preview as the `action`, and Publish as `acknowledge` |
| Connection failure | [Toast](/en/smart/feedback/toast/) | `status="error"` and a Retry action |

## Accessibility

- Give the value-source line `role="status"` so it is announced when an edit makes it appear.
- While saving, the form has `aria-busy="true"` and Save announces that it is loading.
- Focus Continue editing in the “Leave without saving?” dialog so an accidental Enter preserves edits.
- Explain read-only access in text so users can tell why editing is unavailable.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Admin settings page.
Rules:
1. Give each settings section its own page with sf-admin-shell width="read". List the sections as rows in the Site column of sf-admin-menu.
2. Use one sf-form per page with labels="start", footer="sticky", and guard. Supply the labels for configuration levels in origin {own, above}.
3. For a field that inherits its value from a higher level, set origin {value: <inherited value>}. For a field locked at a higher level, set origin {locked: true, reason}.
4. On sf-form-submit, call preventDefault(). For a destructive value, ask for confirmation with sf-modal size="question" and sf-confirm status="danger". Then set form.busy = true. On success, call form.saved(). For validation errors, call form.setErrors({errors}). On a request failure, set form.busy = false and show a notification with “Retry”.
5. Represent unpublished changes with an sf-alert-bar item. Use “View” for its action, opening sf-confirm-change in a dialog, and “Publish” for acknowledge.
6. If the user lacks permission, add a bar item and set readonly and readonly-reason="…" on sf-form. -->
<sf-form labels="start" footer="sticky" guard label="General">
  <script type="application/json" data-sf-settings>
    {"origin": {"own": "Override for simai.ru", "above": "across all sites"},
     "fields": [
       {"key": "name", "label": "Site name", "propertyType": "string", "required": true},
       {"key": "from", "label": "Sender address", "propertyType": "email", "required": true},
       {"key": "tz", "label": "Time zone", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "msk", "label": "Moscow, UTC+3"}, {"value": "ekb", "label": "Yekaterinburg, UTC+5"}],
        "origin": {"value": "msk"}},
       {"key": "lang", "label": "Site language", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "ru", "label": "Russian"}, {"value": "en", "label": "English"}],
        "origin": {"locked": true, "reason": "Locked at the All sites level."}}],
     "value": {"name": "SIMAI", "from": "noreply@simai.ru", "tz": "ekb", "lang": "ru"}}
  </script>
</sf-form>
```
