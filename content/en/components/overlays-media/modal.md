---
title: "Modal dialog"
description: "Focus the user on one task above the page and return them to the page when the task is complete."
profile: reference
---

# Modal dialog

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

Use a modal dialog for a single task, such as confirming an action or completing a short form. The page behind the dialog is unavailable while it is open. Use a separate page for a long, self-contained workflow or a [toast](/en/components/feedback/toast/) for a message that needs no decision.

## Example

:::example {id="components/modal/overview" label="Publish confirmation dialog"}
:::

## Markup

The component script builds the dialog from its parameters. The page markup needs only the button that opens it. See the JavaScript tab for the example code.

- A button with `data-sf-modal-open="<id>"` opens the dialog with that `id`. A button inside the dialog with `data-sf-modal-close="<id>"` closes it.
- The dialog consists of an `sf-modal` block with the `dialog` role, a backdrop, a panel, and a surface. The surface contains an `sf-modal-header` with an `sf-modal-header-content` heading and an `sf-modal-close-button`, followed by an `sf-modal-body` with a scrollable region.
- Pass content as `html`, `text`, or DOM nodes in `contentNodes`. To add actions to the footer, pass them as `footerNodes` and use `contentNodes` for the body. Put the primary action first at the start of the row, with a low-emphasis Cancel action beside it. Leave a gap of 8 between them, or 4 in compact mode.
- A centered dialog uses a popup surface with a dialog shadow. The heading sits above the content, and the [close button](/en/components/actions/close/) appears in the corner of the frame.

## Variants

### Position

Set `position` to `center` (the default) or `top`. For panels that slide in from a screen edge, including a bottom sheet, use the [drawer](/en/smart/overlays/drawer/) (`<sf-drawer>`). The legacy positions `left`, `right`, `inline-start`, `inline-end`, and `bottom` remain available until 2027-01-01 and are recorded once in `SF.deprecations`.

:::example {id="components/modal/positions" label="Center and top"}
:::

### Backdrop

By default, dialogs share one black backdrop at 64% opacity. Opening a second dialog does not add another backdrop. Set `overlayPreset: 'focus'` to blur the page slightly behind the backdrop. The legacy options `blur: true` and the strengths `'small'`, `'medium'`, and `'large'` remain available until 2027-01-01. With `overlay: false`, the page stays visible without dimming and remains unavailable.

:::example {id="components/modal/backdrop" label="Default backdrop, focus backdrop, and no backdrop"}
:::

### Size

Choose a width with `size`. Use `question` (28rem) for a question, `form` (36rem, the default) for a short task with up to five to seven fields, `wide` (48rem) for reading, tables, or comparisons, and `full` for the entire screen. On phones narrower than 32rem, a centered dialog becomes a full-width bottom sheet with its actions sharing a row. A `wide` or `full` dialog, or a form with more than three fields, fills the screen. Use `width` and `height` with any CSS length for custom panel dimensions.

:::example {id="components/modal/size" label="Question, form, wide, and full dialogs"}
:::

## Accessibility

- The dialog receives `role="dialog"` and `aria-modal="true"`. Its accessible name comes from `title` through `aria-labelledby`. Choose a title that names the task.
- Opening the dialog moves focus inside it. Tab and Shift+Tab stay within the dialog, and `aria-modal="true"` tells screen readers that the page behind it is unavailable. Closing the dialog returns focus to the element that opened it.
- Press Escape, click the backdrop, or use the close button to dismiss the dialog. When several dialogs are open, Escape closes only the top one.
- The close button gets the accessible name “Close” in the page language, using `lang` on `<html>` or the nearest ancestor. It needs no custom name.
- Set `unclose: true` only when the user must make a decision. This disables all three dismissal methods, so provide buttons inside the dialog to complete the task.
- The page cannot scroll while the dialog is open. The scrollbar space is reserved to prevent a layout shift.

## JavaScript

The component registers the `Modal` class. `SF.Loader` is available when `window` receives `sf-loader-init`. Call `SF.Loader.ready('Modal', callback)` to receive the class once it registers. The constructor immediately adds the dialog to the page and registers it by `id`, enabling its `data-sf-modal-open` triggers.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Modal', (Modal) => {
  const modal = new Modal({
    id: 'delete-project',
    param: {title: 'Delete project?', text: 'This action cannot be undone.', position: 'center'},
  });
  document.querySelector('#delete').addEventListener('click', () => modal.open());
}));
```

Dialog parameters (`param`)

| Parameter | Controls |
|:---|:---|
| `title`, `text`, `html` | Title and content |
| `contentNodes`, `headerNodes`, `footerNodes` | DOM nodes for the body, header, and footer |
| `size`, `position`, `width`, `height`, `fullscreen` | Size and position |
| `overlay`, `overlayPreset` | Backdrop. `blur` is the legacy name for the `focus` preset. |
| `unclose`, `showClose`, `closeOnEsc`, `closeOnOverlay` | Dismissal methods |
| `container` | Container the dialog covers, supplied as a selector (`'#stage'`) or an element. See below. |
| `open` | Open the dialog as soon as it is created |
| `mode`, `src`, `preload` | `mode: 'ajax'` or `'iframe'` loads content from `src` |
| `display: 'inline'` | Insert the dialog into the `root` element in normal page flow with the `region` role, without a backdrop, focus trap, or scroll lock |
| `beforeOpen`, `afterOpen`, `beforeClose`, `afterClose` | Lifecycle callbacks. Returning `false` from a `before…` callback cancels the transition. |

**Dialog inside a container.** A dialog normally covers the browser viewport and locks page scrolling. Set `param.container` to mount the dialog in a specific container and cover only that element. The container receives `data-sf-overlay-container` if needed and uses `contain: layout`. The page can still scroll. Without an explicit `container`, each `open()` checks whether focus is inside an element with `data-sf-overlay-container` and, if so, covers that element. Pass `container` when the dialog must always cover the same element regardless of focus. Outside these containers, the usual viewport behavior applies. The [smart dialog `<sf-modal>`](/en/smart/overlays/modal/#dialog-inside-a-container) supports the same behavior.

```js
const modal = new Modal({
  id: 'preview',
  param: {container: '#editor-pane', title: 'Preview', text: 'This dialog covers only the editor pane.'},
});
```

Instance methods include `open({animate})`, `close()`, `toggle()`, `setSrc(url)` and `reloadContent()` for remote content, `setOverlay(value)`, and `destroy()`. Look up an instance by `id` in `Modal.registry`. While waiting for remote content, the dialog shows a size 3 [spinner](/en/components/feedback/spinner/) and a localized “Loading…” label. The loading region has `role="status"` and uses the same label for `aria-label`. Opening a dialog while `preload` is in progress also shows this state. If loading fails, the dialog displays the error text or a fallback message indicating that the content or embedded `iframe` page could not be loaded. The class-based dialog and `<sf-modal>` share the `sf-modal` dictionary, so registering a language translates both (see [Interface language](/en/guide/size-and-type/language/)).

Events originate on the dialog block, bubble, and are also dispatched on `window`. The block emits `modal:before-open` and `modal:before-close` before a transition. Call `preventDefault()` on the block to cancel it. After the transition, it emits `modal:after-open` or `modal:after-close`. Content loading is bracketed by `modal:before-content-upload` and `modal:after-content-upload`. The event’s `detail` contains `modal`, `id`, and `isOpen`.

In this example, the page cancels `modal:before-close` while a profile name has unsaved changes. The close button, Escape key, and backdrop click all leave the dialog open.

:::example {id="components/modal/before-close" label="Dialog with unsaved changes" preview=sandbox log="modal:before-close modal:after-close" log_open=true}
:::

## Classes

| Element | Classes |
|:---|:---|
| Block | `sf-modal` |
| Parts | `sf-modal-close-button`, `sf-modal-close-button--inline-end`, `sf-modal-focus-guard`, `sf-modal-footer`, `sf-modal-header`, `sf-modal-header-action`, `sf-modal-header-content`, `sf-modal-hide-button`, `sf-modal-hide-button--inline-end`, `sf-modal-hide-icon`, `sf-modal-loading`, `sf-modal-skeleton`, `sf-modal-skeleton-line`, `sf-modal-spinner`, `sf-modal-surface`, `sf-modal-surface--elevated`, `sf-modal-title` |
| Modifiers | `sf-modal--inline` |
| Sizes | `sf-modal--size-form`, `sf-modal--size-question`, `sf-modal--size-wide` |

The class and variable lists come from the release CSS and are updated with each release.

## Variables

### Customization

These variables customize the component. Renaming or removing one requires advance notice in the change log, just like an attribute change. The Framework leaves them unset, so you can define them on the component (`.sf-modal-surface`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles still take effect.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-modal-background-color` | Panel fill. The backdrop has its own fill. | `var(--sf-surface-popup)`; varies by appearance |
| `--sf-modal-border-color` | Panel border color. | `var(--sf-outline-variant, transparent)` |
| `--sf-modal-border-width` | Panel border width on all sides. | `var(--sf-border-width, var(--sf-px))` |
| `--sf-modal-radius` | Panel corner radius. A full-screen panel keeps square corners. | `var(--sf-radius--surface)` |
| `--sf-modal-padding-inline` | Inline padding inside the panel. The dialog’s `surface-padding` attribute takes precedence. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-padding-block` | Top and bottom padding inside the panel. The dialog’s `surface-padding` attribute takes precedence. | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-gap` | Gap between header, body, and footer. | `var(--sf-space-1)` |
| `--sf-modal-footer-gap` | Gap between end-aligned footer actions. | `var(--sf-gap--actions)` |

```css
.sf-modal-surface {
  --sf-modal-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them, and the component’s parts read them. Their names and structure may change in any release. Avoid setting them in a project. Defaults come from the base block rule (`.sf-modal`). Only modifiers set variables that have no default.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-modal--body-inset` | Unset. Set by modifiers such as `[data-sf-modal-surface]`: `var(--sf-focus-room)` | `--sf-modal--body-outset`, `padding`, `--sf-modal--padding-end`, `--sf-modal-surface-padding`, `--sf-modal-surface-gap`, `padding-inline`, `gap`, `padding-bottom`, `padding-block-end`, `padding-block`, `margin-bottom`, `margin-block-end` |
| `--sf-modal--body-outset` | Unset. Set by modifiers such as `[data-sf-modal-surface]`: `0` | `margin-left`, `margin-right`, `margin-inline` |
| `--sf-modal--frame` | Unset. Set by modifiers such as `.sf-modal-surface`: `var(--sf-space-2)` | `margin-top`, `margin-block`, `--sf-bar--inset`, `margin-inline`, `margin-block-start`, `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `--sf-modal-surface-padding`, `padding-top`, `padding-block-start`, `padding-inline`, `padding-bottom`, `padding-block-end`, `padding-block`, `padding-inline-end`, `padding-inline-start`, `--sf-modal--body-outset`, `--sf-modal--question-block`, `--sf-modal--question-inline`, `--sf-modal--padding-end`, `padding` |
| `--sf-modal--frame-block` | Unset. Set by modifiers such as `.sf-modal-surface`: `var(--sf-modal-padding-block, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `margin-top`, `margin-block-start`, `--sf-modal-surface-padding`, `--sf-modal--question-block` |
| `--sf-modal--frame-inline` | Unset. Set by modifiers such as `.sf-modal-surface`: `var(--sf-modal-padding-inline, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `--sf-bar--inset`, `margin-left`, `margin-right`, `margin-inline`, `--sf-modal-surface-padding`, `--sf-modal--body-outset`, `--sf-modal--question-inline`, `padding` |
| `--sf-modal--padding-end` | Unset. Set by modifiers such as `.sf-modal--size-question [data-sf-modal-surface]`: `max(0px, calc(var(--sf-modal--question-block) - var(--sf-modal--body-inset)))` | `padding-bottom`, `padding-block-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-block` | Unset. Set by modifiers such as `.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-block)` | `--sf-modal--padding-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-inline` | Unset. Set by modifiers such as `.sf-modal--size-question [data-sf-modal-surface]`: `var(--sf-modal--frame-inline)` | `--sf-modal-surface-padding` |
| `--sf-modal-close-right` | Unset. Set by modifiers such as `.sf-modal-close-button`: `var(--sf-space-1/3)` | `inset-inline-end` |
| `--sf-modal-close-top` | Unset. Set by modifiers such as `.sf-modal-close-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-header-gap` | Unset. Set by modifiers such as `.sf-modal-header`: `var(--sf-space-1)` | `gap` |
| `--sf-modal-hide-right` | Unset. Set by modifiers such as `.sf-modal-hide-button`: `var(--sf-space-2)` | `inset-inline-end` |
| `--sf-modal-hide-top` | Unset. Set by modifiers such as `.sf-modal-hide-button`: `var(--sf-space-1/3)` | `top` |
| `--sf-modal-iframe-min-height` | `var(--sf-g2)` | — |
| `--sf-modal-overlay-background` | `var(--sf-scrim-color)` | `background-color` |
| `--sf-modal-overlay-opacity` | `var(--sf-scrim-opacity, 1)` | `opacity` |
| `--sf-modal-skeleton--bar` | Unset. Set by modifiers such as `.sf-modal-skeleton`: `calc(var(--sf-text-size-1) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-block-start` |
| `--sf-modal-surface-bg` | Unset. Set by modifiers such as `.sf-modal-surface`: `var(--sf-modal-background-color, var(--sf-surface-area))` | `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-modal-surface-border-color` | Unset. Set by modifiers such as `.sf-modal-surface`: `var(--sf-modal-border-color, var(--sf-outline-variant, transparent))` | `border` |
| `--sf-modal-surface-border-style` | Unset. Set by modifiers such as `.sf-modal-surface`: `solid` | `border` |
| `--sf-modal-surface-border-width` | Unset. Set by modifiers such as `.sf-modal-surface`: `var(--sf-modal-border-width, var(--sf-border-width, var(--sf-px)))` | `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `border` |
| `--sf-modal-surface-gap` | Unset. Set by modifiers such as `.sf-modal-surface`: `var(--sf-modal-gap, var(--sf-space-1))` | `margin-bottom`, `margin-block`, `gap` |
| `--sf-modal-surface-padding` | Unset. Set by modifiers such as `.sf-modal-surface`: `var(--sf-modal--frame-block) var(--sf-modal--frame-inline)` | `padding` |
| `--sf-modal-surface-radius` | Unset. Set by modifiers such as `.sf-modal-surface`: `var(--sf-modal-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-modal-surface-shadow` | Unset. Set by modifiers such as `.sf-modal-surface`: `var(--sf-shadow-flat)` | `box-shadow` |

## See also

- [Modal dialog smart component](/en/smart/overlays/modal/)
- [Toasts](/en/components/feedback/toast/)
