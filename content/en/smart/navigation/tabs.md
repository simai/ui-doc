---
title: "Tabs"
description: "Switch between related content panels in one place on a page."
profile: reference
---

# Tabs

:badge[sf-tabs]{value=1.7.3 variant=outline scheme=on-surface size=1/2}

Tabs show one of several peer panels in the same space. Supply a shorthand string, child markup, or structured data. Tabs support keyboard and screen reader navigation.

For the underlying classes and static HTML without JavaScript, see [Tabs](/en/components/navigation/tabs/).

## Example

:::example {id="components/tabs/smart-overview" label="Result" preview=sandbox log="sf-tabs-change sf-tabs-settings-change sf-tabs-settings-reset" log_console=true log_open=false}
:::

## Markup

Give the group a name, items, and panels.

```html
<sf-tabs aria-label="Project resources" items="Overview|Team">
  <p slot="panel-0">Project summary.</p>
  <p slot="panel-1">Team members and their roles.</p>
</sf-tabs>
```

Supply `items` as a string separated by `|`, or call `setData()`. Associate content with items using `panel-0`, `panel-1`, and subsequent slots. Each panel’s number is its index in the declared list, even after users reorder or hide tabs. The component sets `role`, `aria-selected`, and `aria-controls`, maintains one `Tab` stop, and implements arrow-key navigation. Set `active-index` to the initial tab’s declared index, regardless of its displayed position.

After `::`, specify comma-separated fields. Use `icon-start` and `icon-end` for icons.

```html
<sf-tabs items="Overview::icon-start=home|Settings::icon-start=settings"></sf-tabs>
```

The `items` shorthand supports icons and `disabled`. Use `setItems()` for `key`, `count`, `href`, and `pinned` (see [Icon, count, and link](#icon-count-and-link)).

Before the component code renders the tab row, slotted panels are ordinary page elements. On initial load the loader overlay covers the page (see [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads)). For tabs inserted later, hide all panels until the element is defined using `sf-tabs:not(:defined) > [slot] { display: none; }` in `@layer project`. The manifest declares a `block` skeleton. Set `data-sf-skeleton="block"` on the server-rendered `<sf-tabs>` to reserve the row. Set its height with `--sf-skeleton-block-size`. It defaults to the height of a size 1 control.

## Variants

### Appearance

`type` • underline by default • [attribute reference](#attributes)

Choose between two styles.

- **Underline** is the default when `type` is omitted. Labels use the text color. A 2 px primary line sits directly under the selected label. Space is reserved for its semibold weight so neighboring tabs do not shift. Tabs touch, making the entire row clickable.
- **Pills** (`type="pills"`) give the selected tab a light theme fill. Other labels have no fill or border.

:::example {id="components/tabs/smart-appearance" label="Underline and pills"}
:::

### Size

`size`, `type` • [attribute reference](#attributes)

Use `size` of `1/2`, `1` (default), or `2`. With `type="underline"`, the label has an underline and no side padding. Gaps are 20, 24, and 32 px respectively. The whole 32, 40, or 48 px control height is clickable, and the underline is 2, 2, or 3 px thick.

:::example {id="smart-components/tabs/sizes" label="Size"}
:::

### Density

`data-sf-density` • [density](/en/guide/size-and-type/density/)

In compact density (`data-sf-density="compact"` on the root of a screen or
panel), tabs move down one step together with buttons and fields. There is no separate
density attribute; an explicit `size` takes precedence over density. On phones both
samples look the same: density does not apply there.

:::example {id="smart-components/tabs/density" label="Regular and compact" preview=inline}
:::

### Orientation

`type` • [attribute reference](#attributes)

With `type="vertical"`, tabs form a menu-like column. Labels align to the inline start, and the active tab uses the current menu item fill. Navigate with Up and Down. On phones, the column becomes a row with More.

:::example {id="smart-components/tabs/vertical" label="Vertical tabs"}
:::

### Icons only

`variant`, `items` • [attribute reference](#attributes)

Use `variant="icons"` for compact icon-only tabs. Each label in `items` remains the item’s accessible name.

:::example {id="smart-components/tabs/icons" label="Icon-only items"}
:::

## States

### Selected

`active-index` • default `0` • [attribute reference](#attributes)

Set `active-index` to the initial tab’s zero-based index in the declared list.

:::example {id="smart-components/tabs/active" label="Second tab selected"}
:::

### Disabled

Add `disabled` to an item’s shorthand entry to exclude it from navigation.

:::example {id="smart-components/tabs/disabled" label="Disabled tab"}
:::

## Behavior

### Keyboard

Arrow keys along the group’s axis switch tabs and skip disabled ones. Vertical groups use Up and Down. See Accessibility below for the complete keyboard behavior.

:::example {id="components/tabs/smart-keyboard" label="Result"}
:::

### Two-option switch

Use tabs if each choice displays its own panel. For two or three options without panels, use `<sf-segmented appearance="track">`.

```html
<sf-segmented appearance="track" aria-label="View" value="edit"
  items='[{"value":"edit","label":"Editor"},{"value":"code","label":"Code"}]'></sf-segmented>
```

This `radiogroup` supports one `Tab` stop, the arrow keys, `Home`, and `End`. Its track is as high as an `sf-button` of the same `size`, so it aligns with buttons in a row. Pill tabs follow a different height scale. See [Segmented control](/en/smart/actions/segmented/).

### When tabs overflow

With `overflow="more"` (default), tabs that do not fit move into a trailing “More (n)” menu. Use `overflow="scroll"` to scroll the row or `overflow="wrap"` for multiple lines. More opens a standard menu, and selecting a tab makes it active. Active and pinned tabs always stay visible, including beside each other on narrow screens. Other tabs yield their space. The forward arrow moves from the last visible tab to More, then to the first tab. The backward arrow moves from More to the last tab.

### Icon, count, and link

An item passed to `setItems` can have an `icon`, a `count` badge after its label, and an `href`. Choose the icon name from the [icon list](/en/components/content/icons/).

If every tab has `href`, the row becomes a `<nav>` of ordinary, identically styled links with no panels. Use this for record sections with separate URLs. The current link has `aria-current="page"`. `Cmd` or `Ctrl` plus click opens a new browser tab. Use a stable `key` for settings. Without one, the component uses the index.

```js
tabs.setItems([
  {key: 'all', label: 'All', count: 128},
  {key: 'mine', label: 'Mine', count: 7, icon: 'person'},
  {key: 'archive', label: 'Archive'},
]);
```

:::example {id="smart-components/tabs/links" label="Link bar"}
:::

### Tab in the URL

`hash` • [attribute reference](#attributes)

Enable `hash` to add `#<key>` to the URL in a new history entry. Back restores the previous tab, a direct link selects the target tab, and reloading preserves the selection. A link to an element inside a panel also opens its tab.

### Sticky row and on-demand panels

`sticky`, `lazy` • [attribute reference](#attributes)

Use `sticky` to keep the tab row visible while scrolling a long record or settings panel. Set the top offset with `--sf-tabs-sticky-top`. Enable `lazy` to render each panel when first opened and retain it afterward, deferring expensive panels until needed.

:::example {id="smart-components/tabs/sticky" label="Tab URL and sticky row" preview=sandbox}
:::

### Configuring tabs

With `configurable`, a “Configure tabs” gear opens a sortable menu. Reorder tabs with a mouse, touch, or keyboard and toggle visibility with checkboxes. A pinned tab (`pinned: true`) has a pin icon instead of a checkbox or drag handle. Pinned tabs stay first in declared order. Other tabs cannot precede them, `order` in `sf-tabs-settings-change` starts with their keys, and `setSettings()` moves them first even if saved in another order. They never enter More. Changes apply immediately. Reset is the only footer action.

:::example {id="smart-components/tabs/configurable" label="More"}
:::

The component does not persist preferences. It emits `sf-tabs-settings-change` with `{order, hidden}` and `sf-tabs-settings-reset`. The application restores saved preferences with `setSettings({order, hidden})`.

- Unknown keys are ignored.
- A tab missing from the saved order appears in its declared position and is visible.
- Hidden tabs stay out of More and can be restored in settings. If opened by link or from code, a hidden tab appears in its position while active.
- After reset, the declared order is shown until the host calls `setSettings`. The host can call `setSettings({order: [], hidden: []})` or leave the default order in place.
- The event’s `reason` is `order` after a reorder or `visibility` after showing or hiding a tab.
- When `sf-tabs-settings-change` fires, the change is already visible. Save it without calling `setSettings()` again.

For the first render to reflect the user’s order, call `setSettings()` immediately after `setItems()` in the same task after `customElements.whenDefined('sf-tabs')`. To store a [personal view](/en/guide/smart-components/view-preferences/), write `{v: 1, order, hidden}` through `SF.Preferences.write('sf-tabs/<key>', …)` and read it with `SF.Preferences.read()`.

### Nested tabs

Each `<sf-tabs>` manages only its immediate items. Nested groups keep their own selection, focus, and panels.

:::example {id="components/tabs/smart-nested" label="Result"}
:::

### Data and custom item presentation

`setData({data})` takes `tabs` and `panels` arrays in `data`. Supply a smart component descriptor for custom tab content. The tab wrapper alone provides the accessible name and handles focus. The nested presentation is decorative.

:::example {id="components/tabs/smart-data" label="Result"}
:::

### Switching tabs from code

`goTo(index)` opens a tab by its zero-based declared index even after reordering. It cannot activate a disabled tab. It returns `{outcome: 'applied'}` or `{outcome: 'refused', reason}` without an event. User selection emits a bubbling `sf-tabs-change` with `detail.previous`, `detail.current`, `detail.item`, and `detail.items`. The previous and current indices refer to the declared order. The complete `item` includes `key`, `label`, and `count`. Use `onTabChange(handler)` to receive the new index as the first argument.

In the example, the button calls `goTo(2)` and displays the outcome. Clicking a tab calls the `onTabChange` handler.

:::example {id="components/tabs/smart-go-to" label="Select a tab from code" preview=sandbox log="sf-tabs-change" log_open=true}
:::

To store the selection in a query parameter instead of the hash, write the tab’s `key` to the URL and read it back. Use `replaceState` for arrow keys, which change tabs with every press, and `pushState` for clicks.

```js
const keys = tabs.getData().tabs.map((item) => item.key);
const fromAddress = () => Math.max(0, keys.indexOf(new URL(location.href).searchParams.get('tab')));
tabs.goTo(fromAddress());
let byKeyboard = false;
tabs.addEventListener('keydown', () => { byKeyboard = true; });
tabs.addEventListener('pointerdown', () => { byKeyboard = false; });
tabs.addEventListener('sf-tabs-change', ({detail}) => {
  const url = new URL(location.href);
  if (url.searchParams.get('tab') === detail.item.key) return;
  url.searchParams.set('tab', detail.item.key);
  history[byKeyboard ? 'replaceState' : 'pushState'](null, '', url);
});
window.addEventListener('popstate', () => tabs.goTo(fromAddress()));
```

If the server knows the URL, set `active-index` on the server so the first render shows the right tab.

## Accessibility

- Give each `<sf-tabs>` group an accessible name with `aria-label` or `aria-labelledby`.
- The tabs share one `Tab` stop. Arrows along the group’s axis cycle through visible, enabled tabs, moving focus and opening each one. After the last tab, the forward arrow reaches More if present. More and the gear are separate `Tab` stops. Horizontal arrows reverse in right-to-left layouts. `Home` and `End` go to the first and last available tabs.
- Supply a label in `items` even for `variant="icons"`. It provides the icon-only tab’s accessible name.
- `count` is included in the accessible name. A tab labeled “Disks” with a count of 3 is announced as “Disks 3.”

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `type` | string | empty | `underline`, `pills`, `full`, `vertical` | Default and underline use a 2 px primary line under the selected label with on-surface text. Pills fill the selected tab with primary-container. Vertical displays a menu-style column with leading labels and the menu’s selected fill, folding into a row with More on phones. The retired full style uses underline with fit always. Usage is reported in SF.deprecations until 2027-01-01 (journal entry value-tabs-full-to-underline). |
| `size` | string | `1` | `1/2`, `1`, `2` | — |
| `variant` | string | `buttons` | — | — |
| `top-position` | string | `start` | — | — |
| `active-index` | integer | `0` | 0 or greater | — |
| `top-class` | string | empty | — | — |
| `panel-class` | string | empty | — | — |
| `overflow` | string | `more` | `scroll`, `wrap`, `more` | Move whole tabs into a trailing “More (n)” menu, scroll the row, or wrap tabs onto multiple lines. More keeps the active tab in the row. |
| `fit` | string | `auto` | `auto`, `always`, `never` | Share available width equally when tabs fit, with each at least its intrinsic width. Auto applies to two to four tabs below a row width of 44rem (container step h1). Items that overflow still move into More. Applies to horizontal tabs only. |
| `fold` | string | `auto` | `auto`, `never` | For vertical tabs, auto folds into a row with More below a container width of 44rem. Use never to keep the column at any width when the host manages its size. |
| `configurable` | boolean | false | — | Add a settings gear with a sortable list, visibility checkboxes for unpinned tabs, and Reset. The host persists settings through sf-tabs-settings-change, sf-tabs-settings-reset, and setSettings({order, hidden}). |
| `lazy` | boolean | false | — | Render a panel on first selection and keep its state afterward. Until then, the hidden empty panel remains a target for aria-controls. The first change event fires after rendering. Existing page-authored `<div role="tabpanel">` panels are unaffected. |
| `hash` | boolean | false | — | Add the selected item’s ID as a URL hash in a new history entry, preserving path and query. Loading the URL, Back, Forward, or a link to an item or its descendant selects its tab. Give every item an ID. Enable on only one sf-tabs per page. Does not apply to link bars. |
| `sticky` | boolean | false | — | The tab row stays in sight while its panels scroll past (position sticky at --sf-tabs-sticky-top, 0 by default), on the page surface. For long record and settings views. |
| `selected` | string | empty | — | the id of the selected tab's entry (its key, else its place) |
| `aria-label` | string | empty | — | — |
| `items` | array | `[]` | — | Items passed to setItems accept key (stable settings ID, default index), icon, count, href, and pinned. Giving every item an href creates a nav of ordinary links with aria-current="page" on the current link, native Tab and Enter behavior, and no tablist or arrow navigation. A single href among tabs navigates from that tab. Pinned tabs cannot be hidden. Disabled tabs can retain focus but expose aria-disabled and cannot be selected. A hint supplies a Framework tooltip and accessible description, such as the reason a tab is disabled. Errors adds a count announced with the label, such as “Access, 2 errors.” Set counts by ID with setErrors({id: n}). The attribute accepts `label::flags\|label` or a JSON array. Use JSON for labels containing a pipe or double colon. |
| `settings` | object | — | — | — |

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
| `setData(args: object)` | object | Merges data into the current data (a function receives the current data and returns the next) and re-renders. tabs or items become tab items; panels or content become panels. A non-object is ignored. |
| `setPanels(args: object)` | object | Replaces the panels in the data (a function receives the current panels) and re-renders. |
| `goTo(args: object\|number)` | object | Activates the tab at index (an index out of range means 0); does nothing for a disabled or the active tab. Sets active-index and emits sf-tabs-change. |
| `goToError()` | object | Opens the first tab, in the order the tabs stand, whose item has errors and focuses the first wrong field in its panel ([aria-invalid=true], [invalid] or :invalid), as a form's Save does after a failed check; refused with no-errors when none has. Not reported as a change. |
| `getData()` | object | Returns the data set with setData: {tabs, panels, ...}; {tabs: [], panels: []} when none was set. |
| `setItems(items: array\|function, reason?: string)` | object | Replaces the tabs in the data (a function receives the current tabs) and re-renders. |
| `setState(nextState: object)` | object | Writes each key as a kebab-case attribute. Serializes items as label:flags entries separated by a pipe. False, null, undefined, or an empty value removes the attribute. True sets an empty attribute. |
| `onTabChange(handler: function, options?: object\|boolean)` | object | Adds a listener for sf-tabs-change; the handler is called with (current, detail, event). Ignores a non-function handler. |
| `setSettings(settings: object)` | object | Applies the person's stored arrangement: {order: [keys], hidden: [keys]}. A key the items no longer have is ignored; an item the order does not name follows in its declared place, visible; a pinned tab is never hidden; the active tab is shown in place even when hidden. |
| `setErrors(errors: object)` | object | Gives the errors of each panel by entry id ({profile: 0, access: 2}); the tabs show the count and say it with the tab's name. An id not given keeps the item's own errors. |

### Events

Events fire on the element and bubble. Event names use the [shared vocabulary](/en/guide/smart-components/names/). For base element events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-tabs-change` | `{ selected: any, previous: number, current: number, item: object, items: array }` | — |
| `sf-tabs-settings-change` | `{ order: array, hidden: array, reason?: "order" \| "visibility" }` | The person ordered or showed/hid a tab in the settings; applied at once. The host keeps it and gives it back with setSettings. |
| `sf-tabs-settings-reset` | empty object | The user requested the declared order. The component displays it until the host responds with setSettings. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-tabs>`, contract `smart.tabs` version `1.7.3` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. May change in future releases. Documented and tested in its own scenario, with product verification pending. |
| Before the code loads | The server reserves space with a block skeleton (`data-sf-skeleton="block"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Exposed as tabs. Supply a label or `aria-label`. Supports `Tab`, `←`, `→`, `↑`, `↓`, `Home`, `End`, `Enter`, and `Space`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tabs` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tabs` |

## See also

- [Class-based tabs](/en/components/navigation/tabs/) use static markup without the smart element.
- [Segmented control](/en/smart/actions/segmented/) switches between two or three options without panels.
- [Dropdown](/en/smart/navigation/dropdown/) offers a collapsible list for many choices.
- Recipe: [Saving a form and handling errors](/en/recipes/edit/save-and-errors/)
