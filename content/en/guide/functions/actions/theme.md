---
title: "Theme"
description: "Select light, dark, or system mode with SF.Loader, read the active theme and user preference, and listen for theme changes."
---

# Theme

Loader selects the page theme and remembers the user’s preference. Page scripts use the same functions as the built-in theme controls to set a preference, toggle light and dark modes, read the current theme, and listen for changes.

## Usage

```js
SF.Loader.setTheme('dark');     // store an explicit choice
SF.Loader.setTheme('system');   // follow the system again
SF.Loader.changeTheme();        // light ↔ dark

SF.Loader.theme;                // 'light' or 'dark', the active theme
SF.Loader.themePreference;      // 'system', 'light', or 'dark', the user's choice

window.addEventListener('sf-theme-change', (event) => {
  const {theme, preference} = event.detail;
});
```

| Member | Behavior |
|:---|:---|
| `setTheme(preference)` | Saves `'light'` or `'dark'` in the `sf-theme` cookie. Passing `'system'` clears the cookie so the theme follows the device. Returns `true` on success or `false` if the value is invalid or Loader does not manage the theme. |
| `changeTheme()` | Switches from the visible theme to its opposite. Returns the same result as `setTheme`. |
| `theme` | The theme currently visible on the page. |
| `themePreference` | The user’s preference. A value of `system` means there is no explicit light or dark selection. |

The `sf-theme-change` event fires on `window` once at startup and again whenever the theme or the preference changes.

## Availability

The theme functions are available on `SF.Loader` after the `sf-loader-init` event. The `theme` and `themePreference` values become available when Loader selects the initial theme. Use [`await SF.ready`](/en/guide/functions/loading/ready/) to wait for Loader.

## Example

This documentation site manages its own theme. In the example, Loader manages the theme inside the frame. The buttons call `setTheme` and `changeTheme`, the line below displays `theme` and `themePreference`, and the log shows `sf-theme-change`. The frame has no cookies, so the preference lasts until reload.

:::example {id="guide/functions/theme" label="Set the theme from a script" theme_switch=true log_console=true}
:::

This class-based switch works on any page that uses Loader:

```html
<button type="button" class="sf-theme-button" data-theme="system">System default</button>
<button type="button" class="sf-theme-button" data-theme="light">Light</button>
<button type="button" class="sf-theme-button" data-theme="dark">Dark</button>
```

Try the switch on the [Themes](/en/guide/colour/themes/) page or in the documentation header.

## Special cases

- Set `window.SF_BOOT_CONFIG = {theme: false}` to let the project manage the theme class on `<html>`. The Loader theme functions then return `false`.
- If cookies are unavailable, as in a sandboxed frame, the selection lasts only for the current page session.
- With `system` selected, the theme updates immediately when the device preference changes.

## See also

- [Themes](/en/guide/colour/themes/) explains theme selection and applying a different theme to part of a page.
- [Segmented control](/en/smart/actions/segmented/) provides a ready-made theme selector.
