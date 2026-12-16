---
title: "Drawer"
description: "Panels that slide in from a screen edge, including modal and nonmodal drawers, docked columns, and bottom sheets."
profile: reference
---

# Drawer

:badge[sf-drawer]{variant=outline scheme=on-surface size=1/2} :badge[1.22.2]{variant=outline scheme=on-surface size=1/2}

A drawer slides in from a screen edge. Use it as a modal panel with a backdrop (the default), a nonmodal panel (`modal="false"`), a docked page column (`docked`), or a bottom sheet (`placement="bottom"`). Drawers work well for filters, record details, help beside a form, a block library, or page editor properties. The `modal` setting can be combined with the other settings.

`sf-modal` with `position="inline-start"`, `"inline-end"`, or `"bottom"` is the legacy way to create a drawer or bottom sheet. It works until 2027-01-01 and appears in `SF.deprecations.list()`. Use `sf-drawer` for new drawers.

## Example

:::example {id="smart-components/drawer/overview" label="Nonmodal drawer" preview=sandbox}
:::

## Markup

Give the drawer an `id`, a heading, and a mode. A button can open it without custom code.

```html
<button type="button" data-drawer="toggle" aria-controls="help">Hint</button>
<sf-drawer id="help" modal="false" placement="inline-end" heading="Hint">
  <p>The name appears in the browser tab.</p>
</sf-drawer>
```

On the button, set `data-drawer="toggle"` (or use `open` or `close`), and set `aria-controls` to the drawer’s `id`. The `open` attribute on `<sf-drawer>` shows it immediately. The drawer provides its own header close button. Set `show-close="false"` to hide it, `close-placement="outside"` to position it outside the edge, or `close-label` to change its name. Use `close-on-esc` and `close-on-overlay` to control dismissal with `Escape` and backdrop clicks.

By default, the drawer dims the page, traps focus, prevents scrolling, and returns focus to its trigger when closed. On opening, focus goes to an element with `autofocus`, then to the first field if present, otherwise to the drawer itself, named by its heading. Read-only record details, a value with a copy button, or a list of links therefore do not automatically focus the first button. Set `modal="false"` to remove the backdrop, scroll lock, and focus trap. On a modal drawer, `overlay="false"` hides only the backdrop.

The close control uses the [close button](/en/smart/actions/close/), `sf-button-close`.

Use `heading` for a visible title or `label` for an accessible name without a title.

## Variants

### Side

Use `placement="inline-start"` or `inline-end` to follow the writing direction. The side mirrors in right-to-left text. Use `placement="bottom"` for a [bottom sheet](#bottom-sheet).

:::example {id="smart-components/drawer/placement" label="Drawer side" preview=sandbox}
:::

### Size

Choose from three widths or full screen. The settings `size="1/2"`, `"1"` (default), and `"2"` correspond to 44, 52, and 64 characters on the width scale (`--sf-measure-44/52/64`), or 352, 416, and 512 px with 16 px text. The widths scale with text size. `full` fills the width with square corners. Each size describes the outer panel width. On desktop, content has 20 px of padding on each side. For a custom width, add a [resizer](/en/smart/overlays/resizer/) with limits from `1/2` to `2`. A `width` outside the scale is supported until 2027-01-01 and reported once in the console and in `SF.deprecations.list()`.

A drawer with a side column for record sections or a table of contents declares the extra column width in `aside-width`. The column adds to the drawer’s size so fields retain the full size step. Size `1` with `aside-width="240px"` gives 416 + 240 px. The drawer stays within the viewport. On phones the column adds no width.

Below 44rem, any side drawer fills the screen with no border or rounded corners. Swipe toward its edge to close it. The drawer follows the finger and closes after a quarter-width drag or a quick swipe. The gesture leaves fields, buttons, and independently scrollable horizontal content alone.

The example uses a 1280 px desktop viewport and scrolls horizontally in its column. In a viewport narrower than 44rem, all four drawers would fill the screen.

:::example {id="smart-components/drawer/sizes" label="Sizes" preview=sandbox viewport=desktop}
:::

### Docked drawer

Use `docked` to make the drawer a `role="region"` column alongside the page, without a backdrop, scroll lock, or focus trap. Mark the page container with `data-sf-drawer-dock-host`. SIMAI Framework pads it by the total width of open docked drawers on each side, supporting both sides at once.

:::example {id="smart-components/drawer/docked" label="Docked drawers" preview=sandbox}
:::

The width of the `data-sf-drawer-dock-host` determines whether the drawer reserves space. At or above the breakpoint, it shifts the page. Below the breakpoint, it overlays the page. The component watches the host for width changes or uses viewport width if there is no host. The example host is narrower than the breakpoint. Open the example’s responsive preview at Desktop width to see the page shift.

### Bottom sheet

Use `placement="bottom"` for the shared bottom sheet. It slides up across the available width with rounded top corners and a 24 × 4 handle at every screen size. It is centered and at most 44rem wide. Phone menus, settings, pop-up forms, and dialogs use the same sheet appearance and swipe-down behavior.

- Set `snap="auto|half|full"` to choose the resting height. Use the content height up to the available space below the application header, half that space, or all of it.
- The handle is a size 1/2 control button. Clicking it or pressing `Enter` switches between half and full height. The Up and Down keys step through `auto`, `half`, and `full`. Each change emits `sf-drawer-snapped`. Use `setSnap()` to set the height from code.
- Swipe down on the handle or header to close the sheet, or move from `full` to `half`. Swipe up for full height. The sheet follows the finger.
- A modal sheet traps focus and restores it on close. `Escape` closes only the topmost layer.
- The sheet respects the bottom safe area. With reduced motion, it appears without animation.

A bottom sheet always overlays the page. The `docked` setting has no effect on it.

:::example {id="smart-components/drawer/sheet" label="Bottom sheet" preview=sandbox}
:::

## Behavior

### Docking breakpoint

The default breakpoint is 48rem. Override it for an individual drawer with `dock-breakpoint`, or set `--sf-drawer-dock-breakpoint` on the root, host, or an ancestor. The attribute takes precedence. Specify a length in `rem`, `em`, or `px`. Each drawer evaluates its own breakpoint. A page with a reading column and side panels may need a wider breakpoint so that panels overlay the text before the column gets too narrow. For example, set `--sf-drawer-dock-breakpoint: 64rem` on the page root and `dock-breakpoint="80rem"` on one drawer.

A docked column uses the page background (`--sf-surface-page`), with a border separating it from the page and no shadow. When space runs out, the drawer becomes a raised overlay with a shadow. Its root reports the placement with `data-sf-drawer-column="true"` or `"false"`. Override the background in both forms with `--sf-drawer-background`.

Open drawer widths are exposed as `--sf-drawer-dock-inline-start` and `--sf-drawer-dock-inline-end`. Use `--sf-drawer-dock-block-start` for the header height above docked drawers.

### Drawers below the application header

By default, a sliding drawer starts at the viewport’s top edge and covers the application header, including its back button, title, and actions. Set `--sf-drawer-block-start` to the header height so that all drawers, including modal drawers, bottom sheets, and their backdrops, start below it. The header remains available. Use `block-start` to offset one drawer. For docked drawers, `--sf-drawer-dock-block-start` takes precedence and falls back to `--sf-drawer-block-start`.

```html
<html style="--sf-drawer-block-start: var(--app-bar-height)">
<sf-drawer id="structure" modal="false" placement="inline-start" heading="Structure">…</sf-drawer>
<sf-drawer id="preview" block-start="4rem" placement="inline-end" heading="Preview">…</sf-drawer>
```

### Drawer with an external toggle

If an external control such as phone bottom navigation or a header button opens and closes the drawer, add `controlled`. The drawer hides its own close button while a visible outside control identifies its `id` in `aria-controls`. If the toggle disappears in another layout, the close button returns. `Escape` still closes the drawer. To hide the close button at all times, set `show-close="false"`.

```html
<nav><button type="button" aria-controls="structure" data-drawer="toggle">Structure</button></nav>
<sf-drawer id="structure" controlled modal="false" placement="inline-start" heading="Structure">…</sf-drawer>
```

The same toggle can hide a docked drawer and return its space to the page. Its `aria-expanded` is `true` when the drawer is visible and `false` when hidden. Without `controlled`, a docked drawer keeps its own close button.

```html
<button type="button" data-drawer="toggle" aria-controls="chats">Chats</button>
<sf-drawer id="chats" docked open controlled placement="inline-start" label="Chats">…</sf-drawer>
```

### Footer

Put drawer actions in `slot="footer"`. The footer stays at the bottom as the body scrolls. As in other dialogs and panels, buttons start at the beginning of the row, primary first, followed by Cancel, with a gap of 8 (4 in compact density). For filters, use “Apply (N)” followed by “Reset.” A record-level action marked `data-apart` sits at the far edge. On phones the buttons split the row equally. The divider above the footer appears only while content extends beneath it. The divider below the header appears only when content has scrolled underneath.

```html
<sf-drawer id="filters" heading="Filters" size="1/2">
  …fields…
  <div slot="footer">
    <sf-button text="Apply (3)"></sf-button>
    <sf-button text="Reset" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-drawer>
```

:::example {id="smart-components/drawer/footer" label="Filters with a footer" preview=sandbox}
:::

### Header and headings inside the drawer

The drawer’s `heading` uses the dialog title size: 20 on desktop and 16 on phones, in bold, independent of density.

Content headings are all one size smaller than the drawer title: 20 and 16 respectively on desktop, 16 and 14 on tablets and phones. Inside the body and footer, `h1` renders at the `h5` size and `h2`–`h4` at the `h6` size. Screen readers retain the heading levels specified in the markup. Spacing and order distinguish sections within the drawer. Explicit sizes set by the page are preserved.

Alongside the title and close button, the header can show one action in `slot="header-action"`, such as Edit for a record. Give the header action and `edge` buttons `size="1/3"` to match the close button. A default button would be taller. Put additional actions in the footer. On touchscreens, the close button, Back, and the header action have 44 px targets.

### Edge buttons

Buttons in the `edge` slot, such as “Open full view” and “Copy link,” form a column outside the drawer alongside the close button (`close-placement="outside"`). Like controls over a photo, they have a dark circular surface and a white icon in both themes. They stay outside only while there is room. For a full-screen drawer (on phones or with `size="full"`), or when the column cannot fit, they become regular icon buttons in the header row, with the close button last.

```html
<sf-drawer id="record" heading="Order 1042" size="1" close-placement="outside">
  <sf-button-icon slot="header-action" icon="edit" size="1/3" appearance="ghost"
    scheme="on-surface" aria-label="Edit"></sf-button-icon>
  <sf-button-icon slot="edge" icon="open_in_full" size="1/3" appearance="tonal"
    scheme="on-surface" aria-label="Open in full view"></sf-button-icon>
  …
</sf-drawer>
```

### Opening a drawer from another drawer

Opening another drawer from the same edge replaces the current drawer’s content in place and adds a Back arrow in the header. Back and `Escape` restore the previous content. The close button, backdrop, and swipe gesture dismiss the entire drawer. Both views share one backdrop. Use the opposite edge or a [modal dialog](/en/smart/overlays/modal/) for a separate layer.

The example shows order details with a header action and edge buttons. Selecting the company name opens the customer record in the same drawer.

:::example {id="smart-components/drawer/record" label="Record with edge buttons and a nested drawer" preview=sandbox}
:::

### Aligning the close button with the trigger

The close button aligns with the opening button when that trigger identifies the drawer (`aria-controls` or `data-drawer`), sits on the drawer’s side of the screen, and is the outermost button in its row, like a menu button at the edge of a header. For an inline-start drawer, the close button comes first, followed by the heading. This mirrors in RTL. If the trigger is on the other side or the drawer opens without such a trigger (for example, via `open()` or from a list row), the close button stays at the end of the header. Bottom sheets, nested drawers, docked columns, and outside close buttons keep their existing positions.

```html
<header><sf-button-icon icon="menu" aria-label="Sections" aria-controls="nav" data-drawer="toggle"></sf-button-icon>…</header>
<sf-drawer id="nav" placement="inline-start" heading="Sections">…</sf-drawer>
```

### Header and content padding

The header and body share the same inline padding, aligning the title with the content. Increase both with `gutter`, for example `gutter="var(--sf-space-3)"`, or set `--sf-drawer-gutter` in the theme. Extra padding inside the body alone would move the content out of alignment. Set classes using `overlay-class`, `panel-class`, `header-class`, `body-class`, and `close-class`. Set drawer variables with `panel-style`.

### Drawer inside a container

By default, the drawer renders at the end of `body` above the page. When `<sf-drawer>` is inside an element with `data-sf-overlay-container`, it renders within that element’s bounds and matches its height. The container receives `contain: layout`, and a modal drawer inside it leaves page scrolling unlocked. This lets editor regions and documentation examples contain their own drawers. Both examples on this page use this pattern. The same attribute contains a [modal dialog](/en/smart/overlays/modal/#dialog-inside-a-container).

```html
<div data-sf-overlay-container class="h-e6">
  <sf-drawer id="preview" open modal="false" heading="Hint">…</sf-drawer>
</div>
```

The page sets the container height. The drawer fills it.

### Methods and events

Use `open()`, `close()`, `toggle()`, `getState()`, and `setState(state)` to control one instance. The `sf-drawer-open` and `sf-drawer-close` events are cancelable. The `sf-drawer-opened` and `sf-drawer-closed` events fire on a completed transition, and `drawer:ready` and `drawer:update` report rendering.

Events bubble to `document` like other `sf-*` events. Read `event.detail.drawerId` to identify the source. Use `onBeforeOpen()`, `onAfterOpen()`, `onBeforeClose()`, and `onAfterClose()` for events from a single drawer. An ordinary listener on an outer drawer also receives events from a nested drawer, so check `event.detail.drawerId`.

In the example, `unsaved` marks uncommitted changes in the drawer. Its `onBeforeClose()` handler prevents the close button, Escape, or a click on the backdrop from closing it until the user saves or discards the changes. The log below the example shows each dismissal request and its reason.

:::example {id="smart-components/drawer/unsaved" label="Drawer with unsaved changes" preview=sandbox log="sf-drawer-close sf-drawer-closed" log_open=true}
:::

## Accessibility

- Give the drawer an accessible name. `heading` provides both a visible title and the name. Use `label` to give a drawer a name without a visible title.
- A modal drawer traps focus, locks page scrolling, and returns focus to its trigger when dismissed.
- Nonmodal and docked drawers allow interaction with the page. `Tab` moves freely between the drawer and the page. Focus stays on the trigger when the drawer opens and returns to its previous location on close.
- `Escape` closes the topmost drawer unless an editor or drag interaction has already handled it. An open `sf-popover` within a drawer closes first. Each press closes only the innermost layer, such as a calendar, list, or tooltip. The drawer stays open and preserves text entered in its fields.
- The close button has the localized accessible name “Close drawer.”
- Placement follows the writing direction. `prefers-reduced-motion` disables animation.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `placement` | string | `right` | `left`, `right`, `inline-start`, `inline-end`, `bottom` | Edge the drawer opens from. Prefer `inline-start` and `inline-end`, which follow the document direction. The physical `left` and `right` do not mirror. The default `right` remains on the right in RTL. Use `bottom` for a bottom sheet. |
| `snap` | string | `auto` | `auto`, `half`, `full` | Resting sheet height: fit the content, occupy half the space below the application header, or use all that space. |
| `overlay` | boolean | true | — | Show the backdrop behind a modal drawer. Nonmodal drawers have no backdrop. |
| `modal` | boolean | true | — | A modal drawer uses a shared backdrop, traps focus, locks page scrolling, and restores focus on close. This is the default setting (C157 (1): use sf-drawer for screen-edge panels). With `false`, the drawer is nonmodal and the page remains available. A docked drawer is nonmodal while it has enough space. |
| `docked` | boolean | false | — | Reserve space for a page column when the dock host (or viewport) is at least `dock-breakpoint` wide. At smaller widths, the drawer overlays the page. |
| `size` | string | `1` | `1/2`, `1`, `2`, `full` | Three named widths and full screen. `1/2`, `1` (default), and `2` give 44, 52, and 64 characters (`--sf-measure-44/52/64`): 352, 416, and 512 px at a 16 px text size, scaling with the text. `full` fills the screen. The step specifies outer width. The content sits inside `--sf-space-2` padding (20 px per side on desktop, 16 in compact density and on phones), leaving 312, 376, or 472 px on desktop. For adjustable widths, use sf-resizer between `1/2` and `2`. An explicit `width` overrides the step. |
| `close-on-esc` | boolean | true | — | Allow Escape to dismiss the topmost dismissible drawer. |
| `close-on-overlay` | boolean | true | — | Allow a backdrop click to dismiss the topmost dismissible drawer. |
| `preserve-scroll-gap` | boolean | true | — | Add the scrollbar width to the page’s end padding while a modal drawer locks scrolling. This prevents a layout shift. With `false`, leave the padding unchanged. |
| `show-close` | boolean | true | — | Show the close button, except while a controlled drawer’s external toggle is visible. A drawer that covers its own trigger still displays the button if the content has no other close button (C104). |
| `controlled` | boolean | false | — | Use an external toggle (an element naming the drawer in `aria-controls`). Hide the close button while the toggle is visible and unobscured by the open drawer. |
| `close-placement` | string | `inside` | `inside`, `outside` | Place the close button inside the header or outside on the backdrop at the drawer edge. Outside, sf-button-close uses `appearance="media"` with a dark circular plate, white ×, and white focus ring. If a full-screen drawer or limited side space leaves too little room, move the edge controls into the header row as regular icon buttons, with close last (C14). |
| `heading` | string | empty | — | Title in the header, using the dialog heading size (h4: bold, 20 on desktop, 16 on phones, C157 (7), as in sf-modal, C159 (5)). Density does not change it (C44). It names the drawer when `label` is empty. |
| `label` | string | empty | — | Accessible name (`aria-label`). Falls back to the heading. |
| `close-label` | string | — | — | If empty, use the localized page text, “Close drawer” in English. |
| `width` | string | empty | — | Drawer width as a CSS length (sets `--sf-drawer-width`). If empty, use the size step. A width outside the scale (44, 52, 64 characters, or full screen) is supported until 2027-01-01 and reported once per element in the console and `SF.deprecations.list()`. Use a size step, or sf-resizer between `1/2` and `2` for an adjustable width. |
| `aside-width` | string | empty | — | Declared side column width as a CSS length. Use the system value where available. The column adds to the content panel’s size step (or `width`). For size `1` with a 240px `aside-width`, the total is 416 + 240 px and the step remains 52 characters. Each step specifies panel width. With 16 px text and `--sf-space-2` padding (20 px per side on desktop, 16 in compact density and on phones), the desktop steps of 352, 416, and 512 px leave 312, 376, and 472 px for content. Sets `--sf-drawer-aside-width`. The drawer stays within the viewport. On phones it fills the screen and the column adds no width. This attribute does not trigger an out-of-scale width warning. |
| `stack-offset` | string | empty | — | Retained for compatibility. No longer offsets drawers at the same edge (C157 (6)). Opening another drawer from a floating drawer at the same edge displays the new content inside it with Back in the header. Previously set how much of each underlying drawer remained visible. |
| `dock-breakpoint` | string | empty | — | Minimum dock host width (or viewport width without a host) for a docked page column. Below it, the drawer overlays the page and becomes modal unless `modal=false`. Use rem, em, or px. If empty, use the local `--sf-drawer-dock-breakpoint` value, falling back to 48rem. |
| `block-start` | string | empty | — | Top offset of the drawer, usually the application header height. Use --sf-drawer-block-start to set it for all drawers. |
| `gutter` | string | empty | — | Shared inline padding for header and content. Supply a length, for example var(--sf-space-3), to keep their start edges aligned. The default is --sf-space-2 (20 px). |
| `z-index` | string | empty | — | Override the panel’s `z-index` on the shared layer scale. Defaults to `var(--sf-drawer-z-index)` raised by its depth in the stack. |
| `overlay-class` | string | empty | — | Backdrop classes. |
| `panel-class` | string | empty | — | Classes for the drawer panel. |
| `panel-style` | string | empty | — | Set declarations on the panel itself for the custom properties it reads, such as background, radius, and shadow. Styling only the content leaves the heading and padding in the panel’s original color. |
| `header-class` | string | empty | — | Drawer header classes. |
| `body-class` | string | empty | — | Drawer body classes. |
| `close-class` | string | empty | — | Close button classes. |
| `unsaved` | boolean | false | — | The drawer contains unsaved changes. The dismissal request (`sf-drawer-close`) includes this as `detail.unsaved`, allowing the page to ask for confirmation. |
| `dismissible` | boolean | true | — | With `false`, Escape and backdrop clicks do not dismiss the drawer. The close button, `close()`, and page buttons still work. |
| `open` | boolean | false | — | — |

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
| `open()` | object | Open the drawer or bring an open drawer to the front. Emits cancelable sf-drawer-open followed by sf-drawer-opened unless options.emit is false. Returns the element. |
| `close(args?: object)` | object | Close the drawer. If topmost, return focus to its trigger. Closing a drawer beneath another layer leaves focus in place. Emit cancelable sf-drawer-close followed by sf-drawer-closed unless options.emit is false. Both events carry options.reason (close, escape, outside, cancelled, or api, default api). Returns the element. |
| `toggle()` | object | Call close() if open, otherwise open(). Returns the element. |
| `setState(state?: object)` | object | Use `open` to open or close the drawer. Other keys become element attributes. Returns the element. |
| `getState()` | object | Return the current template context and open state. |
| `onBeforeOpen(handler: function, options?: object\|boolean)` | object | Subscribe to `sf-drawer-open` on this instance only. Returns the element. |
| `onAfterOpen(handler: function, options?: object\|boolean)` | object | Subscribe to `sf-drawer-opened` on this instance only. Returns the element. |
| `onBeforeClose(handler: function, options?: object\|boolean)` | object | Subscribe to `sf-drawer-close` on this instance only. Returns the element. |
| `onAfterClose(handler: function, options?: object\|boolean)` | object | Subscribe to `sf-drawer-closed` on this instance only. Returns the element. |
| `setSnap(snap: string)` | object | Set the resting height of a bottom sheet (auto, half, or full). Emit sf-drawer-snapped on change. Returns the element. |

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-drawer-open` | `{ drawerId: string }` | — |
| `sf-drawer-opened` | `{ drawerId: string }` | — |
| `sf-drawer-close` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | — |
| `sf-drawer-closed` | `{ drawerId: string, reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |
| `sf-drawer-snapped` | `{ drawerId: string, snap: "auto" \| "half" \| "full" }` | — |
| `drawer:ready` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | The portal surface is ready. Bubbles and is composed. detail.drawer identifies the drawer that fired the event. |
| `drawer:update` | `{ component?: any, drawer?: any, drawerId?: string, root?: any }` | The portal surface has updated. Bubbles and is composed. detail.drawer identifies the drawer that fired the event. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-drawer>`, contract `smart.drawer` version `1.22.2` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Used in products. May change in future releases. |
| Before the code loads | No placeholder. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a dialog. Provide a label or `aria-label`. Keyboard controls include `Tab`, `Shift+Tab`, and `Esc`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/drawer` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-drawer` |

## See also

- [Modal dialog](/en/smart/overlays/modal/) — modal side panel and dialog.
- [Popover](/en/smart/overlays/popover/) — a small panel beside a button.
- Recipes: [Admin layout](/en/recipes/navigate/admin-frame/), [Filters in a drawer](/en/recipes/find/filter-drawer/)
