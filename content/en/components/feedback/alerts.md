---
title: "Alerts"
description: "Highlight a tip, warning, error, or confirmation within a page."
profile: reference
---

# Alerts

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.3.5]{variant=outline scheme=on-surface size=1/2}

An alert appears in the page flow and gives a tip, warns about a problem, reports an error, or confirms a result for the current page or section. Use an [alert bar](/en/smart/feedback/alert-bar/) for product-wide status, a [toast](/en/components/feedback/toast/) for brief feedback on an action, or a [confirmation dialog](/en/smart/actions/confirm/) to ask the user to make a choice.

## Example

:::example {id="components/alerts/basic" label="Informational alert"}
:::

## Markup

The example above shows the minimum markup. Inside `sf-alert`, place the `sf-icon` icon and `sf-alert-wrap`. The wrapper holds `sf-alert-content`, which contains `sf-alert-text` and `sf-alert-supporting-text`.

- Apply one status class and one appearance class to the `sf-alert` block.
- Use `sf-alert-text` for the heading and `sf-alert-supporting-text` for the explanation. Both use the same font size. The heading uses a medium weight.
- The optional icon is decorative. Give it `aria-hidden="true"`.
- Place action buttons in `sf-alert-buttons` inside `sf-alert-wrap`. Make the close button the last child of the block.

## Variants

### Status

`sf-alert--neutral`, `sf-alert--info`, `sf-alert--success` • [class reference](#classes)

Status sets the fill, border, text, and icon colors. The Framework shares five statuses: `sf-alert--neutral`, `sf-alert--info`, `sf-alert--success`, `sf-alert--warning`, and `sf-alert--error`. Use `neutral` for an ordinary tip. Choose the other statuses according to what the message means.

:::example {id="components/alerts/overview" label="Alert statuses"}
:::

### Appearance

`sf-alert--default`, `sf-alert--outlined`, `sf-alert--flat` • [class reference](#classes)

Use `sf-alert--default` for a prominent standalone message with a fill and border. Use `sf-alert--outlined` for a quieter, border-only message on the page. Use `sf-alert--flat` for a filled message inside a surface whose container provides the border. Keep the appearance consistent within a given workflow.

:::example {id="components/alerts/appearance" label="Alert appearances"}
:::

### Actions

For the first action, use a gray tonal button (`sf-button--tonal sf-button--on-surface`) in size `1` with `sf-button--height-low`. For a second action, use the quieter `sf-button--ghost sf-button--on-surface` at the same height. The button surface stays the same across statuses. The close button uses `sf-icon-button--close` at the same low height with `sf-close--size-1`. Its × icon measures 16 px (14 px on phones) and uses the theme text color at 64% opacity: black in the light theme, white in the dark theme. It keeps that tone across statuses and appearances and takes the alert text color on hover.

When the alert is wide enough, the buttons sit alongside the text: one button at 36rem (576 px) or wider, two at 48rem (768 px) or wider. On narrower alerts they move below the text. Use `sf-alert--actions-under` to keep them below at any width, especially for long messages. In that layout, the space below the last button matches the space above the status icon.

:::example {id="components/alerts/actions-layout" label="Action button placement"}
:::

### Explain an upcoming action

To explain an upcoming action, use `sf-alert--info sf-alert--outlined` with a border only, no close button, and no actions. An inline link is reserved for help (“Learn more”) and takes the alert text color. Put other actions in `sf-alert-buttons`.

:::example {id="components/alerts/callout" label="Explain an upcoming action"}
:::

### Anatomy

Only the heading is required. Add supporting text, an icon, action buttons, and a close button as needed. The icon takes the status color automatically, or the secondary text color for `neutral`. Alerts use the base text size and have no size variants.

:::example {id="components/alerts/composition" label="Parts of an alert"}
:::

## Accessibility

- For dynamically inserted alerts, use `role="status"` for routine messages and `role="alert"` for urgent errors. A message present on initial load needs no live region role.
- Convey the meaning in text. Color and the icon reinforce it.
- Give the close button an accessible name such as `aria-label="Close alert"`.
- If focus was inside the alert when it closed, have the application move focus to the next logical element. Removing the alert also removes the focused element.

## JavaScript

The component script handles clicks inside `.sf-alert`:

| Button attribute | Behavior |
|:---|:---|
| `data-action="value"` | The block dispatches `sf-alert-action` and the alert stays in place. |
| `data-close` | The block dispatches `sf-alert-close` and is then removed. |

In the example, Download reports the selected action and leaves the alert open. The × button removes it. After closing the alert, you can restore it in the example.

Both events bubble. The `detail` object for `sf-alert-action` contains `action` (the attribute value), `alert`, and `trigger`. For `sf-alert-close`, it contains `alert` and `trigger`. Disabled buttons (`disabled` or `aria-disabled="true"`) dispatch neither event. During removal the block receives the `closing` class and fades out using motion tokens. With the system reduced motion preference enabled, it disappears immediately.

:::example {id="components/alerts/actions" label="Alert with a Download button" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

Listen for an action:

```js
document.addEventListener('sf-alert-action', (event) => {
  if (event.detail.action === 'download') startDownload();
});
```

## Classes

| Role | Classes |
|:---|:---|
| Block | `sf-alert` |
| Parts | `sf-alert-buttons`, `sf-alert-content`, `sf-alert-supporting-text`, `sf-alert-text`, `sf-alert-wrap` |
| Modifiers | `sf-alert--actions-under`, `sf-alert--default`, `sf-alert--error`, `sf-alert--flat`, `sf-alert--info`, `sf-alert--neutral`, `sf-alert--outlined`, `sf-alert--success`, `sf-alert--warning` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these variables to customize the component. Like attributes, their names are stable. Renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset, so you can set them on the component itself (`.sf-alert`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence so those states remain visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-alert-background-color` | Alert fill color. | `var(--sf-surface-container)` (varies by appearance and status) |
| `--sf-alert-border-color` | Border color. | `var(--sf-outline)` (varies by appearance and status) |
| `--sf-alert-color` | Text color. | `var(--sf-on-surface)` (varies by appearance and status) |
| `--sf-alert-border-width` | Border width on all sides. | `var(--sf-px)` |
| `--sf-alert-radius` | Corner radius. | `var(--sf-radius--surface)` |
| `--sf-alert-padding-inline` | Padding before and after the content on the inline axis. | `calc(var(--sf-space-1) - var(--sf-alert-border-width, var(--sf-px)))` |
| `--sf-alert-padding-block` | Padding above and below the content. The first line fits within the height of a low-height control. | `var(--sf-space-1/2)` |
| `--sf-alert-gap` | Gap between the icon, text, and buttons. | `var(--sf-space-1/2)` |

```css
.sf-alert {
  --sf-alert-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change in any release, so avoid setting them in project styles. Defaults come from the base block rule (`.sf-alert`). Where no default is listed, only modifiers set the variable.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-alert--background-color` | Unset. Modifiers set it, for example `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`: `var(--sf-alert-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-alert--border-color` | Unset. Modifiers set it, for example `.sf-alert:is(.sf-alert--neutral, .sf-alert--clear).sf-alert--default`: `var(--sf-alert-border-color, var(--sf-outline))` | `border-color` |
| `--sf-alert--color` | `var(--sf-alert-color, var(--sf-on-surface))` | `color`, `--sf-alert-supporting-text--color`, `--sf-alert-text--color`, `--sf-close-icon--background-color` |
| `--sf-alert--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end`, `margin-top`, `margin-block-start`, `margin-inline-end` |
| `--sf-alert--opacity` | Unset. Modifiers set it, for example `.sf-alert.closing`: `0` | `opacity` |
| `--sf-alert-buttons--background-color` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-buttons`: `transparent` | `background-color` |
| `--sf-alert-buttons--gap` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-buttons`: `var(--sf-gap--actions)` | `gap` |
| `--sf-alert-content--background-color` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-content`: `transparent` | `background-color` |
| `--sf-alert-content--gap` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-content`: `var(--sf-0)` | `gap` |
| `--sf-alert-supporting-text--color` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-supporting-text`: `var(--sf-alert--color)` | `color` |
| `--sf-alert-supporting-text--font-family` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-alert-supporting-text--font-size` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-supporting-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-supporting-text--font-weight` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-alert-supporting-text--line-height` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-supporting-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-text--color` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-text`: `var(--sf-alert--color)` | `color` |
| `--sf-alert-text--font-family` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-alert-text--font-size` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-alert-text--font-weight` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-text`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-alert-text--line-height` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-alert-wrap--background-color` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-wrap`: `transparent` | `background-color` |
| `--sf-alert-wrap--gap` | Unset. Modifiers set it, for example `.sf-alert .sf-alert-wrap`: `var(--sf-space-1/2)` | `gap` |

## See also

- [Toast](/en/components/feedback/toast/)
- [Alert smart component](/en/smart/feedback/alert/)
