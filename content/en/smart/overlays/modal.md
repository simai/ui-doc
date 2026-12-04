---
title: "Modal dialog"
description: "Display one task above the page, then return the user to the page when the dialog closes."
profile: reference
---

# Modal dialog

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.11.2]{variant=outline scheme=on-surface size=1/2}

A modal dialog presents a single, bounded task, such as confirming an action, filling out a short form, or viewing details. While it is open, the underlying page is unavailable and focus stays in the dialog. Closing it returns focus to the previous location. The application supplies the data and defines what the actions do. Use a separate page for a long, independent workflow.

The [class-based modal dialog](/en/components/overlays-media/modal/) provides the same component through a script that builds it from parameters without a `<sf-modal>` tag.

## Example

:::example {id="components/modal/smart-overview" label="Result"}
:::

## Markup

Give the dialog a `modal-id`, a heading, and content in slots. A button can open it without custom code.

```html
<button type="button" data-sf-modal-open="confirm">Delete</button>
<sf-modal modal-id="confirm" heading="Delete project?" size="question">
  <p slot="content">This project will be permanently deleted.</p>
  <button slot="footer" type="button" data-sf-modal-close>Cancel</button>
</sf-modal>
```

Set the opening control’s `data-sf-modal-open` to the dialog’s `modal-id`. Inside the dialog, buttons use `data-sf-modal-close` to close that instance. Supply content through the `header`, `content`, and `footer` slots. Set `heading` for the default title. Footer actions start at the beginning of the row, with the primary action first, other actions next, and a low-emphasis Cancel last. Give a separate action, such as printing or deleting a record, `data-apart` to place it at the far end. On phones, actions divide the row equally, primary first. Set their spacing with `--sf-modal-footer-gap` (default `--sf-space-1/3`). A utility in `footer-class` can override this arrangement.

## Variants

### Placement

`position` • default `center` • [reference](#attributes)

Place the dialog in the center (`center`) or at the top (`top`). Use a [drawer](/en/smart/overlays/drawer/) for a panel that slides in from an edge, including a bottom sheet.

:::example {id="components/modal/smart-positions" label="Center and top"}
:::

### Size

`size` • default `form` • [reference](#attributes)

Choose a size for the task: `question` for a single question, `form` for a short form with up to five to seven fields, `wide` for a table, comparison, or long text, and `full` to fill the screen. An explicit `width` overrides the named size. On phones, centered dialogs up to `form` size become full-width bottom sheets. A `wide` dialog or a form with more than three fields fills the screen.

:::example {id="components/modal/smart-sizes" label="Question, form, and wide dialogs"}
:::

### Backdrop

`overlay-preset="default"` applies consistent dimming. The `focus` preset also blurs the background. Reserve `fullscreen` for a bounded task that needs the entire viewport.

:::example {id="components/modal/smart-overlay" label="Result"}
:::

### Dialog in the page flow

`display="inline"` keeps the surface in the normal page flow. It does not create a separate layer, block the page, trap focus, or restore focus.

An inline dialog appears immediately without `open`. Call `close()` to remove it from the page and `open()` to restore it in place. Use `toggle()` to switch between these states. Its own close button also dismisses the dialog if shown. The example omits `open`.

:::example {id="components/modal/smart-inline" label="Result"}
:::

## States

### Minimized

Add `minimizable` to show a minimize action. The minimized instance stays open but no longer presents a visible interactive layer. Provide an external button with `data-sf-modal-show` to restore it, since its own content is inaccessible while minimized.

:::example {id="components/modal/smart-minimized" label="Result"}
:::

## Behavior

### Dismissal

By default, press `Escape`, click the backdrop, or use the close button to dismiss the dialog. Use `dismissible="false"` when a decision is required and provide clear actions inside the dialog. When several dialogs are open, only the top one handles `Escape`, `Tab`, and page locking.

### Content source

The default `mode="inline"` uses the slots. `mode="ajax"` accepts a URL or a selector for a page element in `src`. A selector requires no network request. `mode="iframe"` creates a separate document. While loading, the dialog shows a size 3 [spinner](/en/smart/feedback/spinner/) above a localized “Loading…” label. The loading region has `role="status"` with the same label in `aria-label` so that screen readers announce the wait. The dialog also displays this state if opened while `preload` is still running.

If the request fails, the dialog displays the request error text. If no message is available, it reports that the content or embedded page could not be loaded. These messages follow the [page language](/en/guide/size-and-type/language/). Register another language with `SF.language.register('sf-modal', …)`.

:::example {id="components/modal/smart-local-content" label="Result"}
:::

Markup inside `<sf-modal>` without a `slot` attribute also becomes dialog content. It follows the `content` slot, as in `sf-drawer`. For example, `<sf-modal modal-id="about" heading="About"><p>…</p></sf-modal>` displays the paragraph inside the dialog.

For remote sources, the application defines permissions, CSP, error handling, and which content to trust. An embedded document occupies one `Tab` stop. The dialog does not read a cross-origin document and retains its own close button.

### Slots render as copies

When `<sf-modal>` connects, it takes the slotted elements and unslotted content from its markup and renders copies. A regular dialog renders them in a separate `[data-sf-modal-portal]` container at the end of `body`. An inline dialog renders them inside the element itself. A rerender can replace the copies. A reference captured before rendering therefore points to a detached node, and an `addEventListener` handler attached to that node will not fire in the rendered dialog.

Delegate events within the dialog: listen for `submit` or `click` on `document` and inspect `event.target`. To access the rendered element itself, look it up after `await modal.whenRendered()`.

:::example {id="components/modal/smart-form" label="Result"}
:::

Use the same approach for field validation. Listen for `focusout` and `submit` on `document` and get the field from the event. `SF.Input.setState` updates the visible copy of the field. Calling `close()` from the handler returns focus to the element that opened the dialog.

### Form validation in a dialog

:::example {id="smart-components/modal/validation" label="Result"}
:::

### Customize the surface

`show-header`, `show-close`, `show-footer`, `close-on-esc`, `close-on-overlay`, `overlay`, `position`, `fullscreen`, `width`, and `height` control independent aspects of the dialog. Style its parts with `root-class`, `overlay-class`, `surface-class`, `panel-class`, `header-class`, `body-class`, `content-class`, and `footer-class`. Use SIMAI Framework tokens for dimensions. The surface uses the large-block radius `--sf-radius--surface`. The close and minimize controls are compact icon buttons with their own radius.

### Dialog inside a container

By default, a dialog renders at the end of `body` and covers the browser viewport. If `<sf-modal>` is inside an element with `data-sf-overlay-container`, the backdrop and surface render inside that element and cover only its bounds. The container receives `contain: layout`, and the page can still scroll. This lets an editor region or documentation example contain its own dialog. The form, content source, and validation examples on this page use this approach. The same attribute contains a [drawer](/en/smart/overlays/drawer/#drawer-inside-a-container).

```html
<div data-sf-overlay-container class="h-e6">
  <sf-modal modal-id="preview" heading="Example">…</sf-modal>
</div>
```

Set the container height on the page. The dialog follows its bounds.

### Methods and events

`open()`, `close()`, `toggle()`, `hide()`, `show()`, `setSrc()`, and `reloadContent()` control the same instance. The events `sf-modal-open`, `sf-modal-close`, `sf-modal-minimize`, and `sf-modal-expand` are cancelable. Their counterparts `sf-modal-opened`, `sf-modal-closed`, `sf-modal-minimized`, and `sf-modal-expanded` fire only after the transition is accepted and completed. The events `sf-modal-content-upload` and `sf-modal-content-uploaded` report content loading.

Events bubble to `document`, as with `sf-drawer`. Read `event.detail.modalId` to identify the source. `modal:ready` and `modal:update` report rendering. Helpers such as `onBeforeOpen()` and `onAfterOpen()`, as well as handlers passed to `SF.create`, receive only the current dialog’s events. An ordinary listener on an outer dialog receives events from nested dialogs, so check `event.detail.modalId`. The helper’s second argument accepts `addEventListener` options. For example, `modal.onAfterClose(handler, {once: true})` runs on the next close of that dialog and unsubscribes.

```js
const modal = await SF.createAsync('modal', {
  modalId: 'confirm-delete',
  heading: 'Delete project?',
  html: '<p slot="content">This project and its files will be permanently deleted.</p>',
  onAfterClose: () => refreshList(),
});
document.body.append(modal);
await modal.whenRendered();
modal.open();
```

## Accessibility

- Give the dialog an accessible name with a visible `heading` or `aria-label`. Otherwise, it uses a generic name in the page language, “Dialog” in English.
- An open dialog has the `dialog` role and `aria-modal="true"`. Focus moves to the panel. `Tab` and `Shift+Tab` stay inside, and the rest of the page is unavailable. After dismissal by button, `Escape`, or `close()`, focus returns to the element that opened it. Press `Tab` to reach the first form field.
- `Escape` closes the top dialog unless `dismissible="false"` or `close-on-esc="false"`. An open `sf-popover` inside the dialog closes first. Each press dismisses only the innermost layer, such as a calendar, list, or tooltip. If `dismissible="false"`, provide visible actions that complete the task.
- The close and minimize buttons have localized names, “Close” and “Minimize” on an English page.
- An inline dialog (`display="inline"`) is a `region` and does not trap focus.
- SIMAI Framework does not set `aria-haspopup`, `aria-expanded`, or `aria-controls` on a `data-sf-modal-open` trigger. Set the attributes your button needs, such as `aria-haspopup="dialog"`.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `modal-id` | string | empty | — | Dialog `id` used by buttons with `data-sf-modal-close` and `data-sf-modal-hide`. If omitted, the component uses the tag’s `id`, then a name based on the dialog’s position on the page. |
| `heading` | string | — | — | Title in the standard header. If empty, uses the page language’s default title, “Dialog” in English. |
| `text` | string | empty | — | Plain body text when no content is provided. |
| `autoload` | boolean | false | — | Open once without animation immediately after rendering. |
| `minimizable` | boolean | false | — | Show a minimize button in the header, except for inline dialogs. `minimize()` and `minimized` keep the instance open but hide it. |
| `hide-modifier` | string | empty | — | Classes for the minimize button. |
| `overlay` | boolean | true | — | Draw a backdrop behind the dialog. Inline dialogs never have a backdrop. |
| `show-header` | boolean | true | — | Show the header with its title (or header slot) and buttons. |
| `show-close` | boolean | true | — | Show the header’s close button if the dialog can be dismissed. |
| `show-footer` | boolean | true | — | Render the footer slot. |
| `close-on-esc` | boolean | true | — | Allow Escape to close the topmost dismissible dialog. |
| `close-on-overlay` | boolean | true | — | A backdrop click closes the top dialog if it is dismissible and contains no form fields (C159 (6)). |
| `initial-focus` | string | `auto` | `auto`, `safe`, `first`, `panel` | Initial focus (C25, C39). With `auto`, prefer the page’s `[autofocus]` element, then the safe Cancel action in a question dialog with a destructive action or sf-confirm, then the first field in a form (C159 (9)), then the panel. Use `safe` for a safe action when present, `first` for the first content element (excluding the header’s ×), or `panel` for the panel. |
| `preserve-scroll-gap` | boolean | true | — | While the page is locked, add the scrollbar width to its end padding to prevent a layout shift. With `false`, leave the padding unchanged. |
| `position` | string | `center` | `center`, `left`, `right`, `inline-start`, `inline-end`, `top`, `bottom` | Place a dialog at `center` or `top`. Side panels (`inline-start`, `inline-end`, or the physical `left` and `right`) and bottom sheets belong to sf-drawer (C157 (1)). The legacy positions work until 2027-01-01 and are reported in `SF.deprecations`. Side panels use drawer size `1` (24rem). The standard bottom sheet is at most 44rem wide, has a drag handle, and closes on a downward swipe. |
| `size` | string | `form` | `form`, `question`, `wide`, `full`, `auto` | Named width (C159 (1), C39 for questions). The default `form` is 36rem (32rem compact) for tasks with up to five to seven fields. `question` is 28rem (26rem compact), with the frame, title, content, and footer aligned at the start, the × in the frame corner, and the actions at the start. `wide` is 48rem (44rem compact) for reading, tables, and comparisons. `full` fills the screen. `auto` is the legacy default name. Below `sm` (32rem), centered dialogs become full-width bottom sheets with one scale step of space above and equally wide actions. A `wide` or `full` dialog, or a form with more than three fields, fills the screen (C159 (2)). Explicit `width` takes precedence. Side drawers (`position` `inline-*`) retain their own width. |
| `mode` | string | `inline` | `inline`, `ajax`, `iframe` | Content source: `inline` for the element’s content, `ajax` for a `src` URL or the contents of a `#id` element, or `iframe` to display `src` in a frame. |
| `display` | string | `modal` | `modal`, `inline` | `modal` displays a dialog above the page. `inline` displays a region in the page flow without requiring `open`. |
| `src` | string | empty | — | For `ajax`, the URL to fetch or the `#id` of a source element. For `iframe`, the frame URL. |
| `preload` | boolean | true | — | Load `src` before opening. With `false`, load on first opening. |
| `fullscreen` | boolean | false | — | Fill the viewport. |
| `width` | string | empty | — | Panel width as a CSS length. Sets `--sf-modal-width`. |
| `height` | string | empty | — | Panel height as a CSS length. Sets `--sf-modal-height`. |
| `backdrop-blur` | string | empty | — | Blur the page behind the backdrop. A bare attribute or `true` uses `blur-type`. Alternatively, specify `none`, `small`, `medium`, or `large`. |
| `blur-type` | string | `medium` | `none`, `small`, `medium`, `large` | Strength used by `backdrop-blur`. |
| `overlay-preset` | string | `default` | `default`, `focus` | The default uses a shared black backdrop at 64% opacity. The focus preset also adds a light background blur. |
| `overlay-class` | string | empty | — | Backdrop classes. Applied last, overriding the default styling. |
| `close-class` | string | empty | — | Close button classes. |
| `surface-class` | string | empty | — | Classes for the dialog surface. |
| `surface-padding` | string | empty | — | Surface padding as a CSS length. Sets `--sf-modal-surface-padding`. |
| `panel-class` | string | empty | — | Classes for the panel that holds the surface. |
| `header-class` | string | empty | — | Header classes. |
| `body-class` | string | empty | — | Classes for the scrollable body. |
| `content-class` | string | empty | — | Classes for the slot content wrapper. |
| `footer-class` | string | empty | — | Footer classes. Footer buttons are end-aligned with a small gap. Custom classes take precedence. |
| `unsaved` | boolean | false | — | Indicates unsaved changes. Editing a field also sets this flag, which `sf-modal-close` carries as `detail.unsaved`. If the handler allows dismissal, a dialog with fields asks whether to close without saving (C159 (6)) before Escape, ×, Cancel, or an outside click closes it. The first action, a red “Don’t save,” closes the dialog. The low-emphasis, initially focused “Continue editing” keeps it open. The primary action, an accepted answer, or a scripted `close()` bypasses this prompt. |
| `dismissible` | boolean | true | — | With `false`, Escape, the backdrop, and the close button cannot dismiss the dialog. Use `close()` or the page’s action buttons. |
| `open` | boolean | false | — | — |
| `minimized` | boolean | false | — | — |
| `aria-label` | string | empty | — | — |

#### Common to all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Rendering template name. The built-in template is `default`. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding camelCase element property. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `open(args?: object\|boolean)` | object | Open the dialog or bring an open instance to the front. Fires cancelable sf-modal-open, then sf-modal-opened after projection. Loads remote content if src is set. options.animate (or a boolean argument) controls opening animation. Returns the element. |
| `close(args?: object)` | object | Close after cancelable sf-modal-close, animate the closing transition, restore focus, and fire sf-modal-closed. Both events carry options.reason (close, escape, outside, cancelled, or api, default api). Returns the element. |
| `minimize()` | object | Minimize the dialog. |
| `expand()` | object | Expand the dialog. |
| `toggle()` | object | Call close() if open, otherwise open(). Returns the element. |
| `reloadContent()` | object | Clear remote content and load src again, even if the dialog is closed and preload is off. Returns the element. |
| `confirm(args?: object)` | object | Run the confirm action. |
| `getSlotHtml(name: string)` | string | Return the captured HTML from a named slot for inspection. The dialog places the page’s own nodes when rendering. |
| `hide()` | object | Minimize the open overlay after cancelable sf-modal-minimize and emit sf-modal-minimized. Has no effect in inline mode. Returns the element. |
| `show()` | object | Restore a minimized dialog after cancelable sf-modal-expand and emit sf-modal-expanded. Returns the element. |
| `setSrc(src: string)` | object | Set the src attribute, cancel and clear the current remote content, and load the new source if loading is currently allowed. Returns the element. |
| `getModalRoot()` | object or null | Return the rendered .sf-modal element, or null before rendering. |
| `onKeyDown(event: KeyboardEvent)` | empty | Document keydown handler bound by the dialog itself. Escape closes the topmost open dialog when close-on-esc allows it. Tab stays inside. Applications should not call this handler directly. |
| `resetRemoteContent()` | empty | Clear remote HTML, errors, and loading state, and abort any pending request. |
| `clearPortal()` | empty | Unmount the rendered content and remove its portal root if present. |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | object | Subscribe to `sf-modal-open` on this instance only. Returns the element. |
| `onAfterOpen(handler: function, options?: object\|boolean)` | object | Subscribe to `sf-modal-opened` on this instance only. Returns the element. |
| `onBeforeClose(handler: function, options?: object\|boolean)` | object | Subscribe to `sf-modal-close` on this instance only. Returns the element. |
| `onAfterClose(handler: function, options?: object\|boolean)` | object | Subscribe to `sf-modal-closed` on this instance only. Returns the element. |
| `onBeforeHide(handler: function, options?: object\|boolean)` | object | Subscribe to `sf-modal-minimize` on this instance only. Returns the element. |
| `onAfterHide(handler: function, options?: object\|boolean)` | object | Subscribe to `sf-modal-minimized` on this instance only. Returns the element. |
| `onBeforeShow(handler: function, options?: object\|boolean)` | object | Subscribe to `sf-modal-expand` on this instance only. Returns the element. |
| `onAfterShow(handler: function, options?: object\|boolean)` | object | Subscribe to `sf-modal-expanded` on this instance only. Returns the element. |
| `onModalReady(handler: function, options?: object\|boolean)` | object | Invoke the handler immediately with modal:ready if the dialog has already rendered. Otherwise, subscribe it to this dialog’s modal:ready. Returns the element. |
| `onModalUpdate(handler: function, options?: object\|boolean)` | object | Subscribe to `modal:update` on this instance only. Returns the element. |

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-modal-open` | `{ modalId: string, phase: string }` | — |
| `sf-modal-opened` | `{ modalId: string, phase: string }` | — |
| `sf-modal-close` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-modal-closed` | `{ modalId: string, phase: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", accepted: boolean }` | — |
| `sf-modal-minimize` | `{ modalId: string, phase: string }` | — |
| `sf-modal-minimized` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expand` | `{ modalId: string, phase: string }` | — |
| `sf-modal-expanded` | `{ modalId: string, phase: string }` | — |
| `sf-modal-content-upload` | `{ modalId: string, src: string, remote: object }` | — |
| `sf-modal-content-uploaded` | `{ modalId: string, src: string, remote: object }` | — |
| `modal:ready` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | Fires after the first render. Bubbles with composed: true. detail.modal identifies the sf-modal that dispatched it. |
| `modal:update` | `{ component?: any, modal?: any, modalId?: string, root?: any }` | Fires after subsequent renders. Bubbles with composed: true. detail.modal identifies the sf-modal that dispatched it. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-modal>`, contract `smart.modal` version `1.11.2` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product validation is pending, and the component may change in future releases. |
| Before the code loads | No placeholder. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a dialog. Provide a label or `aria-label`. Keyboard controls include `Tab`, `Shift+Tab`, and `Esc`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/modal` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-modal` |

## See also

- [Drawer](/en/smart/overlays/drawer/) — edge panels, including modal panels with backdrops, nonmodal panels, docked panels, and bottom sheets.
- [Popover](/en/smart/overlays/popover/) — a small panel beside a button.
- [Class-based modal dialog](/en/components/overlays-media/modal/) — the same dialog without a `<sf-modal>` tag.
- Recipes: [Row selection and bulk actions](/en/recipes/remove/bulk-actions/), [Dialog with a form](/en/recipes/edit/dialog-form/), [Deletion](/en/recipes/remove/delete/)
