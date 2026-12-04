---
title: "Display settings"
description: "Use SF.displaySettings to apply text size, color scheme, spacing, image, and motion preferences across a site."
---

# Display settings

Users can enlarge text, change the color scheme, increase spacing, hide images, or reduce motion. `SF.displaySettings` stores these choices in the current browser and applies them on every page of the site, including pages without a settings panel. The preferences stay in the browser.

## Usage

```js
SF.displaySettings.write({textScale: 150, scheme: 'black-on-white'});
const now = SF.displaySettings.current();                // what is currently displayed
const stop = SF.displaySettings.subscribe((settings) => redraw(settings));
SF.displaySettings.reset();                              // standard site view
```

| Member | Behavior |
|:---|:---|
| `read()` | Returns the preferences stored in the browser, or the current page settings if none are stored. |
| `current()` | Reads the settings currently in effect from attributes on `<html>`. |
| `write(settings)` | Saves the preferences in the browser and applies them immediately. Ignores unknown fields and values. |
| `reset()` | Clears the saved preferences and restores the site’s default appearance. |
| `subscribe(listener)` | Calls `listener(settings)` when preferences change, including changes made in another tab on the same site. Returns an unsubscribe function. |
| `reducedMotion()` | Returns `true` if either the device or the user’s site preferences request reduced motion. |
| `forcedColors()` | Returns `true` if the system controls the colors, as with Windows contrast themes. |
| `installSkipLink(doc?)` | Adds a “Skip to content” link if one is missing. |
| `storageKey` | The browser storage key, `sf-display-settings`. |
| `schemes`, `textScales`, `defaults` | Supported color schemes, text size steps, and default settings. |

## Fields

| Field | Values | Attribute on `<html>` |
|:---|:---|:---|
| `scheme` | `''` (site colors), `black-on-white`, `white-on-black`, `yellow-on-black`, `blue-on-sky`, `brown-on-cream` | `data-sf-scheme` |
| `textScale` | `100`, `125`, `150`, `175`, `200`, as a percentage of the browser’s text size | `data-sf-text-scale` |
| `textSpacing` | `normal`, `wide` | `data-sf-text-spacing` |
| `images` | `colour`, `grey`, `hide` | `data-sf-images` |
| `motion` | `system`, `reduce` | `data-sf-motion` |
| `font` | `site`, `sans`, `serif` | `data-sf-font` |
| `links` | `site`, `underline` | `data-sf-links` |

A default value leaves the corresponding attribute unset. Core styles read these attributes directly. If the server includes one on `<html>`, its effect is visible on first paint. Preferences saved in the browser take precedence.

## Availability

Available from Core as soon as `core.js` runs.

## Example

The buttons save preferences with `write()`. The restore button calls `reset()`, the line below the text reads `current()`, and the log shows subscriber callbacks. Browser storage is unavailable in the example frame, so the settings last until reload.

:::example {id="guide/functions/display-settings" label="Change display settings from a script" preview=sandbox log_console=true}
:::

## Special cases

- Core inserts “Skip to content” as the first link at the start of `<body>` on pages with a main region and no existing skip link. Use `<html data-sf-skip-link="off">` to disable it.
- If browser storage is unavailable, the preferences apply until the user leaves the page.
- Until January 1, 2027, the legacy accessibility scheme names (`white`, `black`, `yellow`, `blue`, and `green`) map to their closest current equivalents. Their use is recorded in `SF.deprecations`.
- Display settings alone do not establish conformance with an accessibility standard.

## See also

- [Accessibility](/en/guide/accessibility/) covers framework behavior, standards, and the display settings panel.
- [View preferences](/en/guide/functions/person/preferences/) saves the preferred view of a table or list.
