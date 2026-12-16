---
title: "Display settings"
description: "Use the sf-display-settings panel for text scaling up to 200%, five color schemes, spacing, images, and reduced motion."
---

# Display settings

The Display settings panel gives users direct access to preferences that may be missing or hard to find on their device. They can enlarge text, change the color scheme, widen spacing, display images in grayscale or hide them, and stop motion. Preferences apply across the site and stay in the user’s browser. The panel sends nothing to the server and sets no cookies.

## Example

Use the panel buttons to change text size, colors, and spacing throughout the example. The JavaScript tab shows the code.

:::example {id="guide/accessibility/display-settings" label="Display settings" preview=sandbox log="sf-display-settings-change" log_open=false}
:::

## Setup

Use `sf-display-settings` to add the panel. The default, `layout="disclosure"`, provides a header or footer button that opens the panel below it. Use `layout="panel"` to keep the panel open on a dedicated settings page.

```html
<sf-display-settings></sf-display-settings>
<sf-display-settings label="Low-vision mode"></sf-display-settings>
<sf-display-settings layout="panel" show-font show-links></sf-display-settings>
```

The default button label is “Display settings.” If your audience knows the control by an older name, supply that name through `label`, as shown above. Enable `show-font` and `show-links` to offer font and link underline controls. Both are hidden by default.

## Panel controls

| Group | Options | Effect |
|:---|:---|:---|
| Text | 100%, 125%, 150%, 175%, 200% | Scales the user’s browser text size. The 200% setting supports enlargement without horizontal page scrolling (WCAG 1.4.4 and Order No. 953). |
| Color | Site colors, black on white, white on black, yellow on black, blue on sky blue, brown on cream | The five framework schemes provide at least 13:1 contrast for text and 7:1 for links. Links are underlined in each scheme. |
| Spacing | Normal, wide | Wide uses the WCAG 1.4.12 spacing values relative to font size: 1.5 for line height, 2 for paragraph spacing, 0.12 for letter spacing, and 0.16 for word spacing. |
| Images | Color, grayscale, hidden | A hidden image displays its `alt` text in its place. |
| Motion | System, stop | Stops animations, automatic scrolling, and effects even if the user has not changed the system setting. |
| Restore defaults | — | Restores the site’s usual appearance and clears the saved choice. |

## Device settings take precedence

The panel respects preferences already set on the device:

- Text size steps multiply the browser’s text size.
- In a Windows contrast theme (`forced-colors`), the Color group is disabled and indicates that the system controls the colors.
- The System motion option indicates when the device already requests reduced motion.

## Applying settings without the panel

Core applies display preferences on every page, including pages without the panel. A site can also set a scheme through an attribute on `<html>` or through [`SF.displaySettings`](/en/guide/functions/person/display-settings/).

## Scope of the panel

The panel leaves text-to-speech to assistive technology. It does not supply a dyslexia-specific font, a reading ruler, or condition-specific profiles. The benefit of these features is unproven or the operating system provides them more effectively. Site conformance requires separate evaluation. See [Standards and conformance statements](/en/guide/accessibility/standards/).

## Accessibility

- The trigger is a native button with `aria-expanded`. Escape closes the panel and returns focus to the button.
- The panel is a group named by `label`. Each setting is a group of buttons with `aria-pressed`, with one button pressed.
- The decrease and increase text size buttons announce the new size politely, without interrupting the screen reader.
