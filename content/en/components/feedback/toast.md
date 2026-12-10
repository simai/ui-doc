---
title: "Toast"
description: "Briefly report the result of an action above the interface while the user continues working."
profile: reference
---

# Toast

:badge[sf-toast]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

A toast briefly reports the result of an action above the interface without interrupting the user. For a persistent message in the page flow, use an [alert](/en/components/feedback/alerts/). If the user must make a choice before proceeding, use a [modal dialog](/en/components/overlays-media/modal/).

## Example

:::example {id="components/toast/basic" label="Success toast"}
:::

## Markup

The example above shows the minimum markup. Inside `sf-toast`, place the `sf-icon` and `sf-toast-container`. The container holds `sf-toast-wrap`, which contains `sf-toast-text` and `sf-toast-supporting-text`. Place action buttons in `sf-toast-bottom` after `sf-toast-wrap`, and make the close button the last child of the block.

- Give `sf-toast` one status class.
- `sf-toast-text` holds the title and `sf-toast-supporting-text` holds the explanation. Only the title is required.
- The optional icon is decorative and takes the status color.
- Place a gray tonal action button (`sf-button--tonal sf-button--on-surface`) of size `1` and low height (`sf-button--height-low`) in `sf-toast-bottom`. A single action sits beside the text when the toast is wider than 24rem. On narrower toasts or with two actions, the buttons move below the text. Use `sf-toast--actions-under` to keep actions below the text at any width.
- The component script builds the close button as an `sf-icon-button--close` at size `1` with `sf-icon-button--height-low` and an `sf-close--size-1` icon.
- The component manages one toast. The application container controls screen position, order, and the number of toasts visible at once.

## Variants

### Status

`sf-toast--neutral`, `sf-toast--info`, `sf-toast--success` • [class reference](#classes)

Status sets the fill, border, text, and icon colors. Choose the Framework status that matches the message: `sf-toast--neutral`, `sf-toast--info`, `sf-toast--success`, `sf-toast--warning`, or `sf-toast--error`.

:::example {id="components/toast/overview" label="Toast statuses"}
:::

### Duration

Without `data-duration`, the toast stays until dismissed. Set `data-duration` to a time in milliseconds to dismiss it automatically. The timer pauses while the pointer or keyboard focus is inside the toast. Warning and error toasts always require manual dismissal, even with `data-duration`. Keep toasts with actions open as well so users have time to read and act.

:::example {id="components/toast/lifetime" label="Duration"}
:::

## Accessibility

- For dynamically inserted toasts, set `role="status"` for a routine outcome or `role="alert"` for an urgent error. A toast present on initial page load needs no live region role.
- Convey the meaning in text. Color and the icon reinforce it.
- Give the close button an accessible name, such as `aria-label="Close message"`.
- Keep required steps and information the user needs to continue outside temporary messages.
- If focus was inside the toast when it closed, have the application move focus to the next logical element. Removing the toast also removes the focused element.

## JavaScript

The component script finds `.sf-toast` blocks on page load and in subsequently inserted markup and handles clicks inside them:

| Button attribute | Behavior |
|:---|:---|
| `data-action="value"` | The block dispatches `sf-toast-action` and the toast stays in place. |
| `data-close` | The block dispatches `sf-toast-close` and is then removed. |

Both events bubble. The `detail` object for `sf-toast-action` contains `action` (the attribute value), `toast`, and `trigger`. For `sf-toast-close`, it contains `toast` and `trigger`. On timed dismissal, `trigger` is `null`. Disabled buttons (`disabled` or `aria-disabled="true"`) dispatch neither event. On removal the block receives the `closing` class and fades out. With reduced motion enabled, it disappears immediately. The application performs the action itself.

:::example {id="components/toast/actions" label="Toast with an Undo action"}
:::

`SF.Toast` functions:

| Function | Behavior |
|:---|:---|
| `SF.Toast.show(target, options)` | Builds a toast, appends it to `target` (an element or selector), and returns the block. |
| `SF.Toast.create(options)` | Builds and returns the toast block without adding it to the page. |
| `SF.Toast.dismiss(toast)` | Dismisses the toast in the same way as a `data-close` button. |

```js
SF.Toast.show('#toasts', {
  status: 'success',
  title: 'Link copied',
  duration: 5000,
  role: 'status',
  closeLabel: 'Dismiss notification',
});
```

Parameters include `status`, `icon` (icon name), `title`, `supportingText`, `actionText` and `action` (action button label and value), and `actions` (up to two buttons as a list of `{text, action}` objects). Use `link` for one lightweight navigation action (`{text, href, target}`). It renders a link button in the action position and overrides `actions`. Other parameters are `actionsLayout` (`auto` or `under`), `closable` (defaults to `true`), `closeLabel`, `duration` (ignored for warnings and errors), and `role` (`status` or `alert`). The `status` values are `neutral`, `info`, `success`, `warning`, and `error`. Unknown values produce a neutral toast. The component also registers a `Toast` class with the same parameters. `SF.Loader.ready('Toast', callback)` passes the class after `sf-loader-init`.

### Page notifications

Use `SF.notify` for messages that appear and disappear. The page has one notification region for all such messages, so there is no need to insert a toast beside the originating component.

### Page notification example

:::example {id="components/toast/notify" label="Success and error page notifications"}
:::

### Notification options

```js
const handle = SF.notify({
  status: 'success',         // neutral, info, success, warning, error
  title: 'Funds added',
  text: 'The funds will be available within a minute.',
  action: {label: 'Open', onSelect: (record) => {}}, // or use actions for up to two actions
  duration: 5000,            // 0 keeps the toast open until dismissed. The default is 5 seconds. Warning and error toasts always stay open until dismissed.
  source: 'billing',         // source of the notification
  key: 'topup:42',           // notifications with the same key are treated as one
});
handle.close();
```

- The region sits at the edge of the viewport in the page’s top layer, at the bottom inline end by default. It also appears above an open modal, so an error can be shown while the modal stays open. Use `SF.notifications.configure({placement: 'top-end', max: 4})` to choose a corner (`top-start`, `top-end`, `bottom-start`, or `bottom-end`) and set how many notifications appear at once.
- Notifications stack with the newest in front and the two previous ones peeking out behind it, each slightly narrower. Hover, focus, or touch expands the stack into a list and pauses the timers. Escape dismisses the focused notification and moves focus to the next one. Use `SF.notifications.configure({layout: 'list'})` for an unstacked list. Up to four notifications appear at once and the rest wait. A repeated notification with the same key, or the same status, title, and text, increments a counter such as `×2` on the existing toast.
- Without `duration`, a notification stays for five seconds. Warnings and errors require manual dismissal even if `duration` is set. The timer pauses while the pointer or keyboard focus is on the notification.
- Use `action` or `actions` for up to two `{label, onSelect}` buttons. One action with an `href`, such as `{label: 'Open order', href: '/orders/42'}`, places a link button in the action slot.
- Errors are announced immediately (`role="alert"`). Other statuses use a polite announcement (`role="status"`).
- Before each notification appears, the document dispatches `sf-notification` with `id`, `status`, `title`, `text`, `source`, and `time` in `detail`. The notification center records it at this point. Canceling the event with `preventDefault()` keeps the record and suppresses the toast. `SF.notifications.history()` returns the page’s last fifty records.

The first call to `SF.notify` loads the toast component.

## Classes

| Role | Classes |
|:---|:---|
| Block | `sf-toast` |
| Parts | `sf-toast-bottom`, `sf-toast-container`, `sf-toast-supporting-text`, `sf-toast-text`, `sf-toast-wrap` |
| Modifiers | `sf-toast--actions-under`, `sf-toast--error`, `sf-toast--info`, `sf-toast--neutral`, `sf-toast--success`, `sf-toast--warning` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

Use these variables to customize the component. Like attributes, their names are stable. Renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset, so you can set them on the component itself (`.sf-toast`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence so those states remain visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-toast-background-color` | Overlay on the raised toast surface. A status class such as `sf-toast--neutral` or `sf-toast--info` sets it. Without a status the overlay is absent and this variable has no effect. | `var(--sf-surface-container)` (varies by status) |
| `--sf-toast-color` | Color of the title and supporting text. | `var(--sf-on-surface)` (varies by status) |
| `--sf-toast-border-color` | Border color. | `var(--sf-outline-variant)` |
| `--sf-toast-border-width` | Border width on all sides. | `var(--sf-px)` |
| `--sf-toast-radius` | Corner radius. | `var(--sf-radius--surface)` |
| `--sf-toast-padding-inline` | Padding before and after the content on the inline axis. | `calc(var(--sf-space-1) - var(--sf-toast-border-width, var(--sf-px)))` |
| `--sf-toast-padding-block` | Padding above and below the content. The first line fits within the height of a low-height control. | `var(--sf-space-1/2)` |
| `--sf-toast-gap` | Gap between the icon, text, and close button. | `var(--sf-space-1/2)` |

```css
.sf-toast {
  --sf-toast-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change in any release, so avoid setting them in project styles. Defaults come from the base block rule (`.sf-toast`). Where no default is listed, only modifiers set the variable.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-toast--background-color` | Unset. Modifiers set it, for example `:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-background-color, var(--sf-surface-container))` | `background-image` |
| `--sf-toast--content-color` | Unset. Modifiers set it, for example `:is(.sf-toast--neutral, .sf-toast--default)`: `var(--sf-toast-color, var(--sf-on-surface))` | `--sf-close-icon--background-color`, `color`, `--sf-button-close--ink` |
| `--sf-toast--lead` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-block-start`, `margin-inline-end`, `padding-top`, `padding-bottom`, `padding-block`, `padding-block-end` |
| `--sf-toast-bottom--background-color` | Unset. Modifiers set it, for example `.sf-toast .sf-toast-bottom`: `transparent` | `background-color` |
| `--sf-toast-container--background-color` | Unset. Modifiers set it, for example `.sf-toast .sf-toast-container`: `transparent` | `background-color` |
| `--sf-toast-container--gap` | Unset. Modifiers set it, for example `.sf-toast .sf-toast-container`: `var(--sf-space-1/2)` | `gap` |
| `--sf-toast-supporting-text--color` | Unset. Modifiers set it, for example `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-supporting-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-supporting-text--font-family` | Unset. Modifiers set it, for example `.sf-toast .sf-toast-supporting-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-supporting-text--font-size` | Unset. Modifiers set it, for example `.sf-toast .sf-toast-supporting-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-supporting-text--font-weight` | Unset. Modifiers set it, for example `.sf-toast .sf-toast-supporting-text`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-toast-supporting-text--line-height` | Unset. Modifiers set it, for example `.sf-toast .sf-toast-supporting-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-text--color` | Unset. Modifiers set it, for example `.sf-toast:is(.sf-toast--neutral, .sf-toast--default) .sf-toast-text`: `var(--sf-toast-color, var(--sf-on-surface))` | `color` |
| `--sf-toast-text--font-family` | Unset. Modifiers set it, for example `.sf-toast .sf-toast-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-toast-text--font-size` | Unset. Modifiers set it, for example `.sf-toast .sf-toast-text`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-toast-text--font-weight` | Unset. Modifiers set it, for example `.sf-toast .sf-toast-text`: `var(--sf-font-weight-medium)` | `font-weight` |
| `--sf-toast-text--line-height` | Unset. Modifiers set it, for example `.sf-toast .sf-toast-text`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-toast-wrap--background-color` | Unset. Modifiers set it, for example `.sf-toast .sf-toast-wrap`: `transparent` | `background-color` |
| `--sf-toast-wrap--gap` | Unset. Modifiers set it, for example `.sf-toast .sf-toast-wrap`: `var(--sf-0)` | `gap` |

## See also

- [Alerts](/en/components/feedback/alerts/)
- [Toast smart component](/en/smart/feedback/toast/)
