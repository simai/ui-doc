---
title: "Context menu"
description: "Show a short list of actions for an object with standard menu keyboard navigation."
---

# Context menu

:badge[sf-menu-context]{value=1.29.1 variant=outline scheme=on-surface size=1/2}

A context menu presents a short list of actions for a page, table row, file, or profile. Users can navigate its items with the keyboard. Supply entries as data and call `openFor` to open a self-managed menu beside a button. For form values, use [Dropdown](/en/smart/navigation/dropdown/). For a dedicated settings panel, use [Settings](/en/smart/navigation/settings/).

For static markup with the same styling and no JavaScript, see [class-based context menus](/en/components/navigation/context-menu/).

## Example

:::example {id="smart-components/context-menu/overview" label="File actions menu"}
:::

## Markup

Give the menu an accessible name and items. Use `popup` to keep it hidden until opened.

```html
<sf-menu-context popup aria-label="Page actions"></sf-menu-context>
```

All action menus follow the same pattern. Supply `entries`, set `popup`, and call `toggleFor({anchor: button})` to open it beside a button or close it if already open there. Selecting an item emits `sf-menu-context-select`.

:::example {id="smart-components/context-menu/standard" label="Action menu"}
:::

### Items from data

Set `entries` to an array as a property or JSON attribute. It overrides `items` and child markup. A record without `type` is a menu item.

- `id` identifies the item in selection events, and `text` is the label.
- `icon` names a Material Symbols icon before the label. `caption` supplies a second line.
- `value` displays the current value, such as the selected language, and `shortcut` displays a keyboard shortcut. Both are display-only at the end of the row.
- `kind: 'check'` or `kind: 'radio'` makes the item checkable. `checked` marks its state. A check item shows a leading check mark in the icon column. A selected radio item uses a row fill.
- `submenu` is an array of entries that opens beside the item.
- `danger` marks a destructive action, `disabled` an unavailable one, and `current` the current location.
- `href` turns the item into a link. `lang` identifies the label’s language.
- `avatar` displays an image, such as a logo or portrait, in place of the leading icon. Without a picture, `initials` supplies fallback initials.

Use `{type: 'separator'}` for a divider and `{type: 'heading', text}` for a group heading. If any item has an icon, all reserve the icon column to keep labels aligned.

### Items in markup

Without `entries`, the menu renders children in `slot="content"`, including `<sf-button>`, native `<button>`, and `<a href>`. A typical entry uses `<sf-button>` with `ghost`, `on-surface`, and size `1/2`. Use a consistent item size throughout the menu. Labels align to the inline start.

Alternatively, set `items` to an array of `{component, props}` objects. For `component: 'sf-button'`, supported `props` include `text`, `type` (button appearance), `scheme`, `size`, `iconLeft`, `iconRight`, `ariaLabel`, `disabled`, and the `'@click'` handler. Set `text` without items to display plain text.

## Variants

### Item size

Choose `size="1/2"` (default) or `size="1"`. Rows match a field of the same size. Text, icons, padding, search, and footer scale together. Submenus inherit the parent menu size.

:::example {id="smart-components/context-menu/sizes" label="Menu sizes 1/2 and 1"}
:::

### Density

`data-sf-density` • [density](/en/guide/size-and-type/density/)

In compact density (`data-sf-density="compact"` on the root of a screen or
panel), menu rows move down one step together with buttons and fields. There is no separate
density attribute; an explicit `size` takes precedence over density. On phones both
samples look the same: density does not apply there.

:::example {id="smart-components/context-menu/density" label="Regular and compact" preview=inline}
:::

## States

### Disabled

Set `disabled` on an entry to prevent selection and skip it during arrow navigation. Use `danger` for a destructive action and `current` for the current location.

:::example {id="smart-components/context-menu/state-disabled" label="Disabled"}
:::

### Checked

Use `kind: 'check'` for independent checkboxes and `checked` for their state. A check mark appears in the leading icon column. When any row at that level is checkable, all rows reserve that space to align labels. An unchecked row can display its own icon there. The application stores the check states (see [Selecting an item](#selecting-an-item)).

:::example {id="smart-components/context-menu/state-checked" label="Checked"}
:::

### Selected row

For a single choice (`kind: 'radio'` or a drill-down choice list), a soft fill marks the selected row. There is no trailing check mark or reserved space, so `value` aligns with the panel’s end padding. Neutral hover fills and keyboard focus outlines distinguish these states from selection. The selected fill comes from `.sf-context-menu-item--chosen`.

:::example {id="smart-components/context-menu/state-chosen" label="Selected row"}
:::

## Behavior

### Opening next to a button

`openFor({anchor: button, options})` opens the menu in the page’s top layer, clear of scroll-container clipping and table overlays. It aligns below the button at its inline start and flips or shifts near a viewport edge. If the menu is taller than the viewport, its rows scroll. A submenu opens to the side with its first item aligned to the parent item. Menu width fits the longest item between `--sf-e8` and `--sf-g2`. Set `--sf-context-menu--min-inline-size` for a wider minimum.

Use `options` to set `side` (`block-end` by default, `block-start`, `inline-start`, or `inline-end`), `align` (`start` by default, `center`, or `end`), and `focus` (`first` by default, `last`, or `none`). `toggleFor({anchor: button, options})` closes the menu if already open there and opens it otherwise. `close()` closes the menu and its submenus.

With `openFor`, `Escape` closes one level, while `Tab`, an outside click, or selecting an item closes the entire menu and restores the previous focus, falling back to the trigger. `sf-menu-context-open` and `sf-menu-context-close` report opening and closing. Both `openFor` and `toggleFor` return a promise. Its result is `{outcome: 'applied', value}` with the resulting open state, `refused` with `prevented` (opening canceled) or `invalid` (argument is not an element), or `unavailable` if no opening location exists. Await the result when the next step depends on it.

Each button opens the same example menu on a different side. The log reports opening and closing.

:::example {id="smart-components/context-menu/open-side" label="Menu on each side of a button" preview=sandbox log="sf-menu-context-open sf-menu-context-close" log_console=true log_open=false}
:::

### Selecting an item

Selection at any depth emits one `sf-menu-context-select` event on the menu. Its `event.detail` contains the selected `id` and `entry`. For a checkable item, `checked` is the requested state. Otherwise it is `null`. The menu closes after selection. To keep it open for multiple checks, call `preventDefault()` on the event or set `keepOpen: true` on the item.

The application owns `check` and `radio` states. On selection, write the new `checked` and `value` into `entries`, as in the example above.

The column checklist uses `keepOpen: true` so users can enable several columns without reopening the menu.

:::example {id="smart-components/context-menu/select" label="Table column checkboxes" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### Width and footer

Set the `width` attribute or pass `openFor({anchor: button, options: {width}})`.

- `content` (default) fits the longest row within `--sf-context-menu--min-inline-size` and `--sf-context-menu--max-inline-size`.
- `trigger` matches the width of the triggering button, as in a site picker or profile menu. Long text is truncated with an ellipsis.
- Supply a CSS length such as `16rem` for a specific width.

Use the same parts in a custom panel with `slot="content"`: `.sf-context-menu-top` for search or a heading, `.sf-context-menu-body` for scrollable rows, and `slot="footer"` for actions such as Reset and Apply. The footer stays in place below the scrolling rows. Its buttons share the width equally.

```html
<sf-menu-context popup size="1/2" aria-label="Settings">
  <div slot="content" class="sf-context-menu-body">…</div>
  <sf-button slot="footer" size="1/2" appearance="outline" scheme="on-surface" text="Reset"></sf-button>
  <sf-button slot="footer" size="1/2" text="Apply"></sf-button>
</sf-menu-context>
```

The site menu matches the trigger width and truncates long rows. The filter panel has equally wide footer buttons.

:::example {id="smart-components/context-menu/width-footer" label="Match the button width and add footer actions"}
:::

### Page-controlled menu

Without `popup`, the menu renders in place. The page shows it in response to a button or context click, then calls `focus()` after rendering. On `Escape` or selection, hide the menu and restore focus to its trigger. Each button performs an ordinary `click` action. Hide the wrapper: `<sf-menu-context>` itself takes up no layout space, so `hidden` on the element has no effect.

```js
const layer = document.querySelector('#file-menu-layer');
const menu = layer.querySelector('sf-menu-context');
const opener = document.querySelector('#file-menu-button');

opener.addEventListener('click', async () => {
  layer.hidden = false;
  opener.setAttribute('aria-expanded', 'true');
  await menu.whenRendered();
  menu.focus();
});

layer.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  layer.hidden = true;
  opener.setAttribute('aria-expanded', 'false');
  opener.focus();
});
```

The File button shows and hides the example menu. `Escape` or selecting an item hides it and restores focus to the button.

:::example {id="smart-components/context-menu/page-owned" label="Menu displayed by the page"}
:::

### One menu for the page

Call `SF.menu.open()` for a standard page action menu without custom markup. Anchor it to a button or place its corner at viewport coordinates. One menu is shared per page. On first use, the Loader loads `<sf-menu-context>`. Inside an open dialog, the menu opens within that dialog. The returned promise resolves to `{id, entry}` or `null` if dismissed without selection. It does not reject.

```js
const choice = await SF.menu.open({
  anchor: button,                       // or x and y coordinates in the viewport
  label: 'File actions',            // menu name for screen readers
  entries: [{id: 'rename', text: 'Rename'}, {id: 'delete', text: 'Delete', danger: true}],
  returnTo: row,                        // where to return focus
});
if (choice?.id === 'delete') remove(row);
```

Pressing the same trigger again closes its menu. Opening another menu closes the previous one, resolving its request to `null`. Pass the same `entries` as for `<sf-menu-context>`. Specify `size` or inherit the trigger’s size step. Focus returns to `returnTo` or the previously focused element. The row ellipsis, toolbar More button, context click, and menu key can open the same actions.

:::example {id="smart-components/context-menu/page-menu" label="Row actions menu" preview=sandbox log_console=true log_open=false}
:::

### Submenus in the same panel

Submenus open beside their parent by default (`submenu="flyout"`). Set `submenu="drill"` to replace the rows within one panel, adding a back arrow and the parent item title to the header. Panel width stays constant at every level.

```html
<sf-menu-context id="menu" popup submenu="drill" width="280px" aria-label="View"></sf-menu-context>
```

In drill mode, a submenu item’s `value` appears below the title. Long values truncate with an ellipsis and a tooltip without moving the arrow. Long titles can wrap to a second line within the fixed panel width.

`Escape` and `←` go up one level and return focus to the entry that opened it. Only the root level closes the menu. `→` and `Enter` enter a submenu. Mouse activation also moves focus without a focus ring so keyboard input continues to work. Reopening starts at the root. Use `drillInto(path)` and `drillBack()` from code.

A page-controlled menu without `popup` also uses `Escape` and `←` to go up. At nested levels it handles Escape itself, allowing the page to hide the menu only at the root.

Open Sort to view its submenu in the same panel. The long value truncates below the title, and the header arrow returns to the parent.

:::example {id="smart-components/context-menu/drill" label="Submenus in one panel" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

### Profile menu

A profile menu adds three row types. With `{type: 'header'}`, use `text` for a name, `caption` for one or more lines, and `avatar` for a photo. Without a photo, initials come from the name or `initials`. With `{type: 'choice'}`, display several `options` side by side, for example themes. Selecting highlights the option immediately and emits its `id` and the row’s `id` as `group`. The menu stays open unless the choice row sets `keepOpen: false`. Use `{type: 'note'}` for small explanatory text.

Give a submenu item `search: {placeholder, empty}` for a search field that filters labels, captions, and `keywords`. The `empty` text appears for no matches. Opening with mouse or keyboard focuses the field.

:::example {id="smart-components/context-menu/profile" label="Profile menu"}
:::

### Rows with values

Rows of `type` `switch`, `choice`, or `range` display and change values. Use them for one or two settings alongside commands, as in the profile theme example. `sf-menu-context-change` fires before a write and can be canceled. `sf-menu-context-changed` fires afterward. Programmatic methods include `setValue`, `setAll`, `show`, and `reset` (see the reference). For a dedicated panel, use [Settings](/en/smart/navigation/settings/) (`<sf-settings>`), with three layouts, trigger or inline placement, and preference persistence.

The example mixes two commands with a switch and a zoom slider. The log shows `sf-menu-context-changed` with the previous and new values.

:::example {id="smart-components/context-menu/value-rows" label="Commands and settings in one menu" preview=sandbox log="sf-menu-context-changed" log_console=true log_open=false}
:::

### Search

Set the menu’s `search: {placeholder, empty}` property for a search field above its rows, or add the same field to a submenu entry. Search matches labels, captions, and `keywords`. Use `empty` for the no-match message. Opening focuses the field. Press `↓` to move to the rows.

The field remains fixed above the scrolling rows. Its 8 px margin matches the panel padding in both menu sizes. Row positions match a menu without search. This layout applies at the top level, in submenus, and in drill-down panels.

:::example {id="smart-components/context-menu/search" label="Search" preview=sandbox log_console=true log_open=false}
:::

### Host-side search

For too many entries to load at once, let the host search. Set the menu’s `search` property to add the field and use `search: {remote: true}` to disable local filtering. Each query emits `sf-menu-context-search` with `detail.query`. The host writes results into `entries`. Use the same `search: {remote: true}` on an entry for remote submenu search. Closing the menu emits no search request.

```js
menu.search = {placeholder: 'Find a site', empty: 'No results found', remote: true};
menu.addEventListener('sf-menu-context-search', async (event) => {
  menu.entries = await findSites(event.detail.query);
});
```

The host decides how many rows to return and how to handle stale requests. The example simulates a delayed server, returns the first six sites, and discards an older response that arrives after a newer one.

:::example {id="smart-components/context-menu/host-search" label="Site search" preview=sandbox log_console=true log_open=false}
:::

### List settings panel

For list presentation, columns, and filters in sections or tabs, use [Settings](/en/smart/navigation/settings/) with `look="panel"`.

## Usage

### Language selector in a header

A button with a `translate` icon opens the language menu. Label each entry in its own language and set its `lang`. The selected `radio` entry has a filled row. The page calls `SF.language.use(code)` and sets document `lang` and `dir`. In the example, Arabic uses right-to-left direction. The button’s accessible name identifies the current language (“Language: English”), while its icon stays the same. See [Interface language](/en/guide/size-and-type/language/).

:::example {id="smart-components/context-menu/language" label="Language menu"}
:::

## Accessibility

- On touchscreens, commands, checkboxes, and choices have a minimum row height of 44 px. With a mouse, rows follow the size scale.
- Give `<sf-menu-context>` an `aria-label`. Submenus take their name from the parent item’s label.
- Entries use `menuitem`, `menuitemcheckbox`, or `menuitemradio` with `aria-checked` where appropriate. Submenu parents expose `aria-haspopup` and `aria-expanded`. Profile headings and notes are plain text. Choice options are grouped `menuitemradio` elements.
- One item remains in the `Tab` order. Up and Down cycle through items. `Home` and `End` go to the first and last. `Enter` and `Space` select. Disabled and hidden items are skipped.
- With `openFor`, `→` opens a submenu, `←` and `Escape` close the current level, and `Tab` closes the menu. Type letters to focus the next item whose label starts with them. Left and Right cycle through choices in a choice row.
- In searchable menus and submenus, the field keeps focus for typing and horizontal arrows. Press `↓` to reach items.
- A selected `radio` row exposes `aria-checked="true"` alongside its visual fill.
- The trigger for an open menu has `aria-haspopup="menu"` and `aria-expanded`. For page-controlled menus, the page updates `aria-expanded` on the trigger.
- A `role` other than `menu` disables standard menu keyboard behavior. Override it only for items that are not commands.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `text` | string | empty | — | — |
| `content-class` | string | empty | — | — |
| `popup` | boolean | false | — | Not drawn until opened through openFor(). A menu without it is drawn in place, as before, and stays drawn after openFor() closes it; since 1.25.5 such an openFor() warns once in the console. |
| `submenu` | string | `flyout` | `flyout`, `drill` | How a row's submenu opens: flyout (a second panel beside the row, the default) or drill (the same panel shows the submenu instead of its own rows, with the way back and the parent's label in a head). A drilling panel's width never grows with the depth. |
| `size` | string | `1/2` | `1/2`, `1` | The menu's size, a step on the region's ladder: rows as tall as a field of that size and its text, insets, search and footer. 1/2, the default, is 32px rows and 14px text on a page, 28 and 12 in a compact region, rows of at least 44 under a finger on a phone; 1 is a step above (40/16, compact 32/14). The density is the one of the control that opens the menu, or of what stands under the point it opens at. A submenu takes its parent's size. |
| `width` | string | `content` | — | How wide openFor() opens the menu, by what it holds (the steps are core's --sf-popup-*-width, compact density moves them with the text): content (a menu: its longest line, between --sf-popup-menu-min-width and --sf-popup-menu-max-width, 10-18rem, 9-16rem compact), list (choices at a field: at least the trigger, up to --sf-popup-list-max-width or the trigger, whichever is wider), panel (a panel with a search and actions: --sf-popup-panel-width or the trigger, whichever is wider, fixed), form and form-wide (a form: --sf-popup-form-width or --sf-popup-form-wide-width; on a phone (below 44rem) a sheet at the bottom of the screen, its whole width, over the scrim; focus goes to its first field and Escape closes it), trigger (exactly the control that opened it; a long line ends in an ellipsis) or a CSS length. Every kind stays inside the screen. While open the menu publishes the trigger's width as --sf-context-menu-trigger-inline-size. openFor(anchor, {width}) overrides it. |
| `active-tab` | string | empty | — | The chosen tab's id or index; the host renders that tab's rows into the content slot. |
| `closable` | boolean | false | — | A close button at the end of the panel's head. |
| `for` | string or array | empty | — | Identify one or more list, table, or tree regions by space-separated IDs. Context click, the menu key (Shift+F10), or a long press opens the object’s menu. The object is the originating table body row, element with row/option/treeitem/listitem role, list item, or the region itself. Its ellipsis opened through openFor() identifies the same object, so one open handler supplies actions for all triggers. On a row with aria-selected="true", act on all selected rows and announce their count. An unselected selectable row is first selected alone. Links, text inputs, textareas, editable text, text-entry textbox/searchbox/combobox controls, selected text, and Shift+right-click keep the browser menu. Since 1.27.3, a selection checkbox, radio, switch, select, or button can open the row menu. Phones use a bottom sheet. An area can be inside a shadow root. Look up its ID in the menu’s root, the trigger’s root, then the document. When an ID cannot reach it, assign elements or IDs directly using `menu.for = [table, ...]`. The assignment lasts until a string replaces it. Since 1.27.0, shadow events use the first element of the composed path. |
| `aria-label` | string | empty | — | — |
| `role` | string | `menu` | — | — |
| `items` | array of objects | `[]` | — | — |
| `entries` | array of objects | `[]` | — | The menu as data (set as a property, or JSON in the attribute). See item_contract. When present, it replaces items and the content slot. |
| `search` | object | — | — | {placeholder, empty, remote}: a search field above the rows (set as a property). Local by default; with remote: true the menu raises sf-menu-context-search {query} and shows the entries the host sets. A submenu entry passes it with `search`. |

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
| `openFor(args: object)` | `Promise<object>` | Open beside an element: top layer, anchored by SF.Position with flip and shift, focus on the first item (or 'last', or 'none'). The menu then owns its lifecycle: Escape, Tab, a press outside and a choice close it and return the focus -- to where it was, or to the anchor's own control when it was nowhere. |
| `toggleFor(args: object)` | `Promise<object>` | Close when already open for this anchor, otherwise openFor(). |
| `openAt(args: object)` | `Promise<object>` | Open with the menu's corner exactly at a point of the screen -- the pointer's -- with no gap, flipping and shifting at the screen's edges. The menu then owns its lifecycle as with openFor(); the focus goes back to the target given, or to where it was. |
| `close(args: object)` | boolean | Close this menu and any submenu. |
| `chooseTab(args: object)` | object | Choose a tab by index and emit sf-menu-context-tab. |
| `requestClose()` | boolean | Close an owned menu; for a menu its host placed, emit sf-menu-context-close for the host to close it. |
| `setValue(args: object)` | object | Write a setting's value into its own entry: the host's answer to change, or a value restored on load. The value lives in the entry and nowhere else, so there is no second map to disagree with it; the menu raises nothing. Refused when no entry carries that id. |
| `setAll(args: object)` | object | Write a whole map of settings at once -- {id: value} -- into the entries that carry those ids: a panel restored from storage in one call rather than one set-value per row. The menu raises nothing. Refused when no id in the map is an entry's. |
| `show(args: object\|string)` | object | Go straight to one setting: in a drilling menu the panel opens the levels down to it (its own submenu when it has one, otherwise the level its row stands on) and the focus goes to the row. Refused when no entry carries that id; unavailable in a flyout menu, which has no level to go to. |
| `reset()` | object | Put the declared values back -- the values the entries carried when the host set them -- and raise reset. A listener that cancels reset keeps the current values. |
| `focus(options?: object)` | empty | Focus the current available item. A host that renders the menu itself waits for rendering and owns opening and dismissal. |

### Events

Events fire on the element and bubble. Event names use the [shared vocabulary](/en/guide/smart-components/names/). For base element events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-menu-context-select` | `{ id: string\|null, entry: object, checked: boolean\|null, group: string\|null }` | An entry was chosen, at any depth. Cancel it to keep the menu open. |
| `sf-menu-context-change` | `{ id: string\|null, value: any, previous: any, entry: object }` | A person asks to change a value row's setting: the request, sent before the value is written. Raised after select and only when select was not cancelled; a command row raises select alone. Cancelled, nothing changes and the row keeps the value it had -- the view never shows a value its host did not take. |
| `sf-menu-context-changed` | `{ id: string\|null, value: any, previous: any, entry: object }` | The fact of change: the value is written into its entry and the row shows it. A host that only persists what a person did listens to this one and nothing else. reset raises it once for each row it moved; set-value and set-all raise nothing, as a value set from outside is not reported back (standard §8). |
| `sf-menu-context-reset` | empty object | The person asked for the declared values back: the request. Cancelled, the current values stay; otherwise the menu shows the declared ones, says changed once for each row that moved, and waits for the host to persist them, as sf-tabs-settings-reset does. |
| `sf-menu-context-open` | `{ target: object\|null, targets: array }` | Opened through openFor() or openAt(), or by an object of an area named by for: the request, cancelable. Bubbles and is composed; carries the object and the objects the menu acts on, so the host sets the entries for them in its listener. |
| `sf-menu-context-opened` | empty object | — |
| `sf-menu-context-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | A menu opened through openFor() was closed. Bubbles and is composed; carries no detail. |
| `sf-menu-context-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | — |
| `sf-menu-context-search` | `{ query: string }` | The query of a search the host answers (search.remote). |
| `sf-menu-context-tab` | `{ id: string, index: number }` | A tab of the panel was chosen; the host shows its rows. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-menu-context>`, contract `smart.menu-context` version `1.29.1` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. May change in future releases. Documented and tested in its own scenario, with product verification pending. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Named menu. Supply a label or `aria-label`. Supports `↓`, `↑`, `Home`, `End`, `→`, `←`, `Enter`, `Space`, `Esc`, `Tab`, and typeahead. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/menu-context` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-menu-context` |

## See also

- [Popover](/en/smart/overlays/popover/) opens beside a button and handles dismissal and focus restoration.
- [Dropdown](/en/smart/navigation/dropdown/) selects values from a list.
- [Class-based context menus](/en/components/navigation/context-menu/) use static markup.
- Recipe: [Record card](/en/recipes/edit/record-card/)
