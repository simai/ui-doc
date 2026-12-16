---
title: "Profile"
description: "Personal admin settings let users save their details, apply appearance changes immediately, and manage passwords and sessions separately."
---

# Profile

A profile page lets users edit their details and personalize the admin interface. The three sections make their behavior visible. Users save personal details with Save, appearance settings take effect immediately, and sign-in and session actions each have their own button.

## Example

Change the email address and select Save. The button becomes busy, then “Saved at 14:35” appears below it. Changing the theme takes effect immediately. Signing out of other sessions asks for confirmation in the same row.

:::example {id="recipes/profile/overview" label="Profile" preview=sandbox log="saved look password sign-out" log_open=false}
:::

## When to use it

- Personal details such as a name, sign-in email, and phone number.
- Personal appearance preferences such as the theme or table density.

Users can also change the theme, language, and text size in the user menu (the avatar at the bottom of the menu rail). Changes there apply immediately. The profile contains the full list and the menu provides quick access.

## Three sections

- **Personal details.** Use `sf-form` with `guard`. Save submits edits, `busy` marks the request in progress, and `saved()` records a successful response. Use `propertyType: "email"` for address validation, the email keyboard, and browser autofill with `autocomplete="email"`.
- **Appearance.** With `sf-form apply="instant"`, each change takes effect immediately. No buttons are needed. A status line below the form reads “Applied.”
- **Sign-in and security.** Place a button at the end of each row. Change password opens its own step. Signing out of other sessions uses inline confirmation (`sf-confirm appearance="inline" status="danger"`).

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Personal details | [Form](/en/smart/forms/form/) | `labels="start"`, `guard`, and `string`, `email`, and `phone` fields |
| Appearance | [Form](/en/smart/forms/form/) | `apply="instant"`. Use `choice` with `template: "buttons"` for the theme and `boolean` for density. |
| Sign-in and sessions | [Button](/en/smart/actions/buttons/), [Confirmation](/en/smart/actions/confirm/) | `appearance="outline"`. Use `status="danger"` and an inline question for signing out. |

## Implementation guidelines

- **Keep immediate changes in a separate form.** Users can then tell which settings have taken effect and which still need Save.
- **Give password changes a separate step.** Ask for the current password there. A password field in the personal-details form might be saved accidentally along with a name change.
- **Use the email field type.** It provides address validation, an email keyboard, and browser autofill without a custom validator on a string field.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Profile.
Rules:
1. Use sf-form labels="start" guard for profile details. On sf-form-submit, call preventDefault() and set form.busy = true. On success, call form.saved().
2. Set propertyType to "email" for email and "phone" for the phone number.
3. Use a separate sf-form apply="instant" for appearance settings. Apply changes immediately without action buttons.
4. Show the password and sessions as rows with buttons. For signing out of other sessions, use sf-confirm appearance="inline" status="danger". -->
<sf-form labels="start" guard label="Details">
  <script type="application/json" data-sf-settings>
    {"fields": [
       {"key": "name", "label": "Name", "propertyType": "string", "required": true},
       {"key": "mail", "label": "Email", "propertyType": "email", "required": true}],
     "value": {"name": "Anna Kotova", "mail": "anna@example.ru"}}
  </script>
</sf-form>
```
