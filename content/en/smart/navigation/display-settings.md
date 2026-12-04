---
title: "Display settings"
description: "Give visitors a panel for choosing site-wide text size, color scheme, spacing, images, and motion."
---

# Display settings

:badge[sf-display-settings]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

Visitors can enlarge text, switch color schemes, increase spacing, show images in grayscale or hide them, and stop motion when device settings do not meet their needs. The panel saves each choice. The SIMAI Framework core applies it across the site, including pages without the panel. Use it on school, library, or government sites that offer a low-vision display mode, or wherever visitors would benefit from control over text size and contrast. See [Display settings](/en/guide/accessibility/display-settings/) for its role in site accessibility.

## Example

The example library page includes a header, news, messages, cards, a table, a form, and code. Open the low-vision display controls above the header. Try A+, wider spacing, or hiding images to see the entire page change. Press `Escape` to close the panel. The code is on the JavaScript tab.

:::example {id="smart-components/display-settings/overview" label="Site page with the panel above the header" preview=sandbox log="sf-display-settings-change" log_console=true log_open=false}
:::

The documentation frame passes its own colors into this example and overrides its color schemes. On a site page, the chosen scheme applies to text, borders, buttons, indicators, and links.

## Markup

```html
<sf-display-settings label="Low-vision mode"></sf-display-settings>
```

- `label` sets the button text and the panel’s name. The default is “Display settings.” If visitors know the control by another name, such as “Low-vision version,” use that familiar label.
- The panel saves the choice in the visitor’s browser and the core applies it to every page automatically.

## Variants

### Button or panel

`layout` • default `disclosure` • [attribute reference](#attributes)

| Value | When to use it |
|:---|:---|
| `disclosure` | Place a button in the header or footer. The panel expands below it. |
| `panel` | Show the panel open without a button, for example on a settings page or in a footer. |

:::example {id="smart-components/display-settings/panel" label="Panel on the page" preview=sandbox}
:::

### Font and links

`show-font`, `show-links` • off by default • [attribute reference](#attributes)

The site author can enable two more groups. Font offers the site font, sans serif, or serif. Links offers underlining. Links are always underlined when a color scheme is active.

:::example {id="smart-components/display-settings/extra" label="Font and link options" preview=sandbox}
:::

## Behavior

### Panel contents

| Group | Options |
|:---|:---|
| Text | 100%, 125%, 150%, 175%, or 200% of the browser’s text size. The browser setting remains the baseline. |
| Color | Site colors, black on white, white on black, yellow on black, blue on light blue, or brown on cream. |
| Spacing | Normal or wider line, paragraph, letter, and word spacing, following WCAG 1.4.12. |
| Images | Color, grayscale, or hidden. When an image is hidden, its `alt` text takes its place. |
| Motion | Follow the system or stop animations and transitions. |
| Standard view | Restore the site’s own appearance and clear saved choices. |

When the operating system uses forced colors (`forced-colors`), the Color group is disabled and explains that the system controls the colors. The Motion group indicates when the device already requests reduced motion.

### Where preferences are stored

Preferences stay in the visitor’s browser in `localStorage`. The panel sets no cookie and sends nothing to the server. The core writes `data-sf-scheme`, `data-sf-text-scale`, `data-sf-text-spacing`, `data-sf-images`, `data-sf-motion`, `data-sf-font`, and `data-sf-links` on `<html>`. The site can also set these attributes directly. Use [`SF.displaySettings`](/en/guide/functions/person/display-settings/) to read and write preferences from JavaScript.

### Change event and reset

After a user changes a setting and the page displays the result, `sf-display-settings-change` fires with `{settings, previous, setting}`. The `setting` field identifies what changed: `scheme`, `textScale`, `textSpacing`, `images`, `motion`, `font`, `links`, or `reset`. The read-only `settings` property holds the current choices. Call `reset()` for the same result as choosing Standard view.

```js
const panel = document.querySelector('sf-display-settings');
panel.addEventListener('sf-display-settings-change', (event) => {
  console.log(event.detail.setting, event.detail.settings);
});
```

### Appearance

Public variables include `--sf-display-settings-background` for the panel surface, `--sf-display-settings-border-color` for its border, `--sf-display-settings-label-color` for group labels, `--sf-display-settings-gap` for spacing between groups, and `--sf-display-settings-group-gap` for spacing within a group.

## Accessibility

- The native button exposes `aria-expanded`. Pressing `Escape` closes the panel and returns focus to the button.
- The panel is a group named by `label`. Each setting has a labeled group and its choices use toggle buttons with `aria-pressed`. The A− and A+ buttons have descriptive names such as “Decrease text size” and “Increase text size.”
- The panel gives visitors additional controls. Its label and nearby text should not promise conformance to an accessibility standard. The site itself must meet WCAG.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `label` | string | — | — | Button text and panel name. Defaults to “Display settings.” Use a familiar local label if users expect one. |
| `layout` | string | `disclosure` | `disclosure`, `panel` | disclosure: a button that opens the panel in place under it (aria-expanded), Escape closes it and the focus goes back to the button; panel: the panel stands open, with no button (a page of its own, a footer) |
| `open` | boolean | false | — | Whether the panel of layout disclosure is open; the button turns it, Escape closes it |
| `show-font` | boolean | false | — | Offer the font group: the site's font, sans serif or serif (the system's --sf-sans and --sf-serif). Off by default: the site's author turns it on |
| `show-links` | boolean | false | — | Offer “Underline links.” The author must enable this option. Links in a color scheme are always underlined. |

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
| `reset()` | object | Restore the site’s appearance, clear saved choices, and emit a change with `setting` set to `reset`. Returns a refusal with `{reason: unchanged}` if nothing changed. |

### Events

Events fire on the element and bubble. Event names use the [shared vocabulary](/en/guide/smart-components/names/). For base element events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-display-settings-change` | `{ settings: object, previous: object, setting: string }` | Fires after a visitor changes a setting or restores the standard view, once the root reflects the change and the browser has saved it. The page can listen locally. No data is transmitted. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-display-settings>`, contract `smart.display-settings` version `1.3.0` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. May change in future releases. Documented and tested in its own scenario, with product verification pending. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Exposed as a group. Supply a label or `aria-label`. Tab reaches the trigger and each panel button. Enter or Space activates it. In `disclosure` mode, Escape closes the open panel and restores focus to its trigger. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/display-settings` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-display-settings` |

## See also

- [Display settings](/en/guide/accessibility/display-settings/) explains the panel’s purpose and scope.
- [`SF.displaySettings`](/en/guide/functions/person/display-settings/) reads and writes preferences from JavaScript.
- [Settings](/en/smart/navigation/settings/) provides a product settings menu for theme, language, and text size.
- [Language selector](/en/smart/navigation/language/)
