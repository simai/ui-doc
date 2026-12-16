---
title: "Theme"
description: "Switch the interface between light and dark themes or restore the system preference."
profile: reference
---

# Theme

:badge[sf-theme-button]{value=1.3.3 variant=outline scheme=on-surface size=1/2}

:badge[sf-theme-button]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

## Example

:::example {id="components/theme/overview" label="Dark theme button" preview=sandbox}
:::

The documentation site controls its theme through its settings panel, so the preview shows the button markup without changing the page theme. On a regular page, the buttons work as soon as Core loads.

## Markup

The example above shows the minimum markup: a backgroundless icon button with the `sf-theme-button` class and an empty icon. The Framework supplies its accessible name, icon, and tooltip.

- Add `sf-theme-button` to any standard Framework button or icon button. The class adds no styling of its own.
- A button without `data-theme` switches between light and dark, like `<sf-button-icon theme-cycle>`. Its icon reflects the current theme: a moon for dark or a sun for light. Its name identifies that theme (“Theme: dark”), and its tooltip explains the action (“Theme: dark. Click to switch to light.”). The button has no pressed state. The Framework updates the icon, name, and tooltip at startup and after each theme change. It replaces only an empty icon or one of the two theme icons, preserving custom icons.
- A button with `data-theme="system"`, `"light"`, or `"dark"` selects that mode.
- The Framework applies `theme-light` or `theme-dark` to the `html` element. Component and utility colors follow the selected theme.

## Variants

### Mode selection

Use the [segmented control](/en/smart/actions/segmented/) `<sf-segmented theme-switch>` for an explicit choice of system, light, or dark. The track is the height of a button and highlights the selected mode. For class-based markup, place `sf-theme-button` buttons with `data-theme` 8 px apart (`gap-1/3`). The selected button matches the current mode, which defaults to `system` until the user makes a choice. A single button without `data-theme` works well in a site header. Use a mode selector in a header that needs a system option or on a settings page.

:::example {id="components/theme/preferences" label="Select a mode" preview=sandbox}
:::

## Usage

### Theme selection in profile settings

When space allows, three `sf-theme-button` buttons with icons and labels make the choices clearer than a single toggle. An explicit mode selector also lets the user restore the system preference. The example card shows the selected theme. Because this site manages its own theme (`SF_BOOT_CONFIG.theme = false`), the example applies the selection to the card. On your page, SIMAI Framework changes the theme for the whole page without the example’s extra code.

:::example {id="components/theme/settings-card" label="Theme in settings"}
:::

Use a single button in a header when theme selection is a secondary action. Use a [segmented control](/en/smart/actions/segmented/) with `theme-switch` in a header that also needs a system option. Use a labeled button group on a settings page.

## Accessibility

- On startup and after each theme change, the Framework sets `role="radio"` and `aria-checked` on buttons with `data-theme`, including buttons added later. They represent a single choice among several modes. Wrap them in an element with `role="radiogroup"` and an `aria-label` such as “Choose a theme.”
- Along with `aria-checked`, the Framework adds `active` to the selected button (the inner button for a smart button) to mark the selected mode visually.
- A button without `data-theme` receives a name such as “Theme: dark” or “Theme: light” in the page language. Its `title` tooltip describes what activation will do. It has no `aria-pressed` attribute.
- Changing the theme preserves focus.

## JavaScript

`SF.Loader.setTheme(preference)` accepts `system`, `light`, or `dark` and returns `false` for other values. An explicit choice is stored for 30 days in the `sf-theme` cookie with path `/` and no domain attribute. This shares the preference across pages on the current host and keeps it separate from subdomains. `setTheme('system')` deletes the cookie.

After the theme changes, `window` receives an `sf-theme-change` event with
`theme` (`light` or `dark`, the active theme) and `preference` (`system`,
`light`, or `dark`, the selected mode) in `detail`.

```js
window.addEventListener('sf-theme-change', (event) => {
  chart.setColors(event.detail.theme);
});
```

If your page manages its own theme, set `SF_BOOT_CONFIG.theme = false` before Core starts. The Framework then leaves theme classes alone and skips reading the saved preference.

## See also

- [Light and dark themes](/en/guide/colour/themes/#themes)
- [All variables](/en/guide/colour/all-tokens/)
