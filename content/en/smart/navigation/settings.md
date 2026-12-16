---
title: "Settings"
description: "Change switches, choices, and sliders in a compact settings panel beside its trigger or inline on the page."
---

# Settings

:badge[sf-settings]{value=1.13.4 variant=outline scheme=on-surface size=1/2}

Use a dedicated settings panel for choices people change in place, such as a reader’s theme and text size, table density, or chat sounds. The settings are data entries that hold their own values. The page applies the result, such as a dark theme or compact table. For one or two settings mixed with commands, use value rows in a [Context menu](/en/smart/navigation/context-menu/).

## Example

:::example {id="smart-components/settings/overview" label="Settings" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## Markup

Supply an `items` list through a server-rendered JSON block inside the element or the `settings.items = [...]` property. Place the trigger button inside the element without a `slot` attribute.

```html
<sf-settings look="drill" label="Reading settings">
  <sf-button-icon icon="tune" appearance="ghost" scheme="on-surface" size="1/2" aria-label="Reading settings"></sf-button-icon>
  <script type="application/json" data-sf-settings>
    {"items": [
      {"id": "theme", "type": "choice", "text": "Theme", "icon": "contrast", "value": "system", "options": [
        {"id": "system", "text": "System default", "icon": "computer"},
        {"id": "light", "text": "Light", "icon": "light_mode"},
        {"id": "dark", "text": "Dark", "icon": "dark_mode"}]},
      {"id": "sound", "type": "switch", "text": "Sound", "icon": "volume_up", "value": true}
    ]}
  </script>
</sf-settings>
```

The `type` field determines the row.

| `type` | Row | `value` |
|:---|:---|:---|
| `switch` | Label and switch | `true` or `false` |
| `choice` | Label and `options: [{id, text, icon?}]` | Selected option’s `id` |
| `range` | Label, slider, and number. Supports `min`, `max`, `step`, and `unit`. | Number |
| `color` | Current color swatch and name. Opens palette shades and Custom color. Supports `options` and `custom`. | Shade name (`blue`) or `#rrggbb` |
| `heading` | Section heading | — |
| `separator` | Divider | — |
| `group` | Settings in `items` under a `text` heading | — |

Each setting has an `id` for events and methods, `text`, and optional `icon`, `caption` (a second line), and `disabled`. The value lives on the setting itself. Read all current values through `values` as a map such as `{theme: 'dark', font: 'm', sound: true}`.

The component uses [Context menu](/en/smart/navigation/context-menu/) for its rows, switches, choices, sliders, and keyboard behavior. The menu’s public variables apply to the panel.

## Variants

### Appearance

`look` • default `drill` • [attribute reference](#attributes)

Use `look` to lay out the same settings in two ways, or choose `panel` for a dedicated list settings panel. The former `tiles` name is accepted as `drill` until January 1, 2027. Its switches render as rows.

#### Drill-down navigation

The default style shows the current value below each label and an arrow at the end. Press a row to open its options in the same panel with a back action. Options fill the panel width. A soft fill marks the selected option without a check mark. Switches stay in their own rows. Use this layout for numerous or long choices such as theme, language, or text size.

:::example {id="smart-components/settings/drill" label="Drill down" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### Rows layout

The label starts the row and the control ends it. Short choices, a switch, or a slider remain visible without opening a deeper level. Use this layout for table or list presentation.

:::example {id="smart-components/settings/rows" label="Rows" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

#### List settings panel

`look`, `apply`, `search` • [attribute reference](#attributes)

Use `look="panel"` for filters, columns, and ordering in a list or table. Place its trigger inside `sf-settings`. The panel opens below the button above the page, or as a bottom sheet on phones.

- **Sections or tabs.** Groups (`type: 'group'`) form sections in one scroll area. If the panel has search and a group contains a field list, groups become tabs.
- **Field list.** Use `type: 'fields'` for a long checklist such as table columns. A checked field shows a light theme fill and trailing check mark. With `sortable`, reorder using the leading handle or `Alt` and arrow keys. With `pinnable`, pin fields to the top.
- **Search.** Use `search` for a field above the rows that filters as you type. Consider it for ten or more rows.
- **Applying changes.** With `apply="instant"` (default), changes apply immediately and the footer offers Reset. With `apply="button"`, changes stay in the panel until Apply (N), as with a filter. Closing without applying discards them.

:::example {id="smart-components/settings/panel" label="Filter and columns" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-open sf-settings-close" log_console=true log_open=false}
:::

```html
<sf-settings look="panel" apply="button" label="Filter">
  <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filter"></sf-button>
</sf-settings>
```

### Size

`size` • default `1` • [attribute reference](#attributes)

The menu size scale step: `1` (default) gives rows
40 px high, `1/2` gives 32 px. A compact screen is set by the region (see “Density” below),
not by `size`. Panel width is independent of size.

:::example {id="smart-components/settings/sizes" label="Sizes 1/2 and 1" preview=sandbox}
:::

### Density

`data-sf-density` • [density](/en/guide/size-and-type/density/)

In compact density (`data-sf-density="compact"` on the root of a screen or
panel), panel rows move down one step together with buttons and fields. There is no separate
density attribute; an explicit `size` takes precedence over density. On phones both
samples look the same: density does not apply there.

:::example {id="smart-components/settings/density" label="Regular and compact" preview=inline}
:::

## States

### Disabled

Set `disabled` on a setting to disable its row. Arrow keys skip it and its value stays unchanged. On a choice option, `disabled` affects only that option.

:::example {id="smart-components/settings/state-disabled" label="Disabled" preview=sandbox}
:::

## Behavior

### Beside a button or inline

With a trigger, the panel opens above the page. Supply the button as unslotted content (the `trigger` slot), or use `for` with one or more space-separated page element IDs. The panel opens below its button in the page’s top layer, clear of scroll-container clipping. `Escape` or clicking outside closes it and restores focus to the button.

```html
<sf-button id="table-view-settings" icon-start="tune" text="View"></sf-button>
<sf-settings for="table-view-settings" look="rows" label="Table view">…</sf-settings>
```

:::example {id="smart-components/settings/for" label="Button" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

Without a button or `for`, the panel stays open in the page flow, such as in a sidebar or on a settings page.

### Theme and color

`type: color` • [attribute reference](#attributes)

Put theme and accent color in the same compact menu. The color row starts with the current swatch and displays the color name below the label. Open it to see ten palette swatches and Custom color. That action closes the menu and opens [Color](/en/smart/forms/color/) in its custom view. Its value is a shade name (`blue`) or custom color (`#00838f`). Set `options` for a custom palette or `custom: false` to remove Custom color.

The menu holds values. The page applies the theme with `theme-light` or `theme-dark` on its region and applies the palette generated by `SF.ThemePalette`. See the JavaScript tab.

:::example {id="smart-components/settings/theme-color" label="Theme and color in a settings menu" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

### Width

All three layouts have a default width of 280 px. Long labels wrap to a second line. Long values show an ellipsis with the full text in a tooltip. Set `--sf-context-menu-inline-size` to change the width.

:::example {id="smart-components/settings/long" label="Long names and values" preview=sandbox}
:::

### Phone and desktop

`device` • default `auto` • [attribute reference](#attributes)

Use `devices: ['phone']` or `devices: ['desktop']` on an item, choice option, or field to show it only in that layout. Hidden entries retain their values in `values`, resets, and `remember`. The menu uses `phone` below 600 px of available space in the nearest size container, or the page if none exists, and `desktop` at 600 px or above. See [Touch screens](/en/guide/size-and-type/touch-screens/). A host can specify `device="phone"` or `device="desktop"` explicitly.

Use one field list with `phoneSwitch: true` for desktop and phone columns. The checkbox controls desktop visibility. A separate “On phone” switch controls the option’s `phone` value. Both share one order. The list value becomes `[{id, checked, pinned, phone}]`. An option with `phoneSwitch: false`, such as a system column, reserves the switch space but omits the switch. Its touch target is 44 px on a touchscreen.

:::example {id="smart-components/settings/phone-columns" label="Desktop and phone columns" preview=sandbox log="sf-settings-change sf-settings-changed" log_console=true log_open=false}
:::

```js
settings.items = [{type: 'group', text: 'Columns', items: [{
  id: 'columns', type: 'fields', text: 'Columns', sortable: true, phoneSwitch: true,
  options: [
    {id: 'title', text: 'Order', checked: true, phone: true, sortable: false, phoneSwitch: false},
    {id: 'client', text: 'Client', checked: true, phone: true},
    {id: 'manager', text: 'Manager', checked: true},
  ],
}]}, {id: 'nowrap', type: 'switch', text: 'Keep text on one line', value: false, devices: ['desktop']}];
```

### Changing a value

A user change first emits a request, then a notification.

| Event | When it fires |
|:---|:---|
| `sf-settings-change` | A user requests a change before the value is written. Cancelable. `{id, value, previous, item}` |
| `sf-settings-changed` | The value is written and displayed. `{id, value, previous, item}` |
| `sf-settings-reset` | A user requests the originally declared values. Cancelable. |

Apply the setting in response to `sf-settings-changed`. For server approval, cancel `sf-settings-change` and call `setValue` when the server accepts. Until then the row displays its previous value. Internal menu events stay within the component.

```js
settings.addEventListener('sf-settings-change', async (event) => {
  event.preventDefault();
  const {id, value} = event.detail;
  if (await save(id, value)) settings.setValue(id, value);
});
```

The example server accepts every change except enabling push notifications. That switch remains off.

:::example {id="smart-components/settings/server" label="Server" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### Methods

| Method | Description | Result |
|:---|:---|:---|
| `setValue(id, value)` | Write one setting without emitting events. | `applied`, or `refused` with `not-found` or `invalid` |
| `setAll(values)` | Write an `{id: value}` map without emitting events, for example when restoring preferences. | `{outcome: 'applied', count}`, or `refused` with `not-found` if no IDs match |
| `show(id)` | Open the popup, drill down to the setting in `drill` mode, and focus it. | `applied`, `refused` with `not-found`, `unavailable` with `no-trigger`, or `cancelled` if opening was canceled |
| `reset()` | Request `sf-settings-reset`, restore declared values, and emit `sf-settings-changed` for each changed setting. | `{outcome: 'applied', count}` or `cancelled` |

Declared values are those originally supplied in `items` by the page.

:::example {id="smart-components/settings/api" label="Methods" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

### Remember the selection

Use `remember="<name>"` to save values under `sf-settings/<name>` in `SF.Preferences`. The browser stores them in `localStorage` under `sf-pref:sf-settings/<name>`. A user preference host registered with `SF.Preferences.useHost` also receives them. Values are written after each change and restored before first paint without a flash or events. Read `values` after the element is defined.

```js
await customElements.whenDefined('sf-settings');
applyTheme(settings.values.theme);
```

Change a setting and select Redraw. A new element with the same declared defaults displays the saved values.

:::example {id="smart-components/settings/remember" label="Values" preview=sandbox log="sf-settings-change sf-settings-changed sf-settings-reset" log_console=true log_open=false}
:::

## Accessibility

- The panel is a menu named by `label`, which defaults to localized “Settings.” Switches use `menuitemcheckbox`, choices `menuitemradio`, and sliders `slider`.
- The trigger gets `aria-haspopup="menu"` and `aria-expanded`. Opening the popup focuses the first row. Closing restores focus to the button. Inline panels leave focus in place.
- `↓` and `↑` move between rows. `Home` and `End` reach the first and last. `Enter` and `Space` toggle, select an option, or open choices in `drill`. `→` enters a level. `←` and `Escape` go up. At the top level `Escape` closes the popup. On a slider, `←` and `→` adjust by one step. `Tab` leaves the panel and closes a popup.
- Give an icon-only trigger an `aria-label`, as in the examples.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `look` | string | `drill` | `drill`, `rows`, `panel` | The arrangement. drill: the current value under the name and a chevron, the options open in the same panel with a way back. rows: the name at the start, the control at the end -- quiet options, a switch, a slider; a choice whose options do not fit beside its name becomes a drill row by itself, the value under the name and the options a level deeper. panel: a list's view settings in a panel of its own -- the groups as sections in one scroll, or as tabs when the panel has a search and a group holds a fields list; a checked field is the theme's light fill with a check at the inline end, a choice of one the fill alone; a dialog over the page, a bottom sheet on a phone. tiles is a former name of drill until 2027-01-01 (C176 (5)): its switches are rows, and a page that asks for deprecation notes hears it once. The menu looks are a bottom sheet on a phone (C157 (5)) |
| `apply` | string | `instant` | `instant`, `button` | In panel mode, instant applies each change immediately, emitting change then changed and offering Reset in the footer. Button keeps pending changes until Apply (N), then emits the events and closes. N counts checked fields and enabled switches. Reset restores declared values within the panel, and closing discards unapplied changes. Other layouts apply immediately. |
| `search` | boolean | false | — | A search over the panel look's rows (C106 (7), C30 R071: a setting, never by the number of rows; the docs advise it from ten rows): a header over the body; the rows are filtered as the field is typed in -- no case, variants of e treated alike, on a row's text, caption and keywords. With it, a group that holds a fields list makes the groups tabs. Down from the field enters the rows |
| `size` | string | `1` | `1/2`, `1` | The menu's rung: rows of 40 px at 1 (the default: a site and the docs are the ordinary size; compactness is the region's density, data-sf-density="compact"), of 32 px at 1/2. A value row (the value under the name) grows by its line |
| `for` | string | empty | — | The id of a page element, or several separated by spaces, that opens the panel when pressed; the trigger slot is the other way. With neither the panel stands open in the page's flow |
| `remember` | string | empty | — | Store the complete settings object after each change and restore it before first paint. The preference key is `sf-settings/<name>` and the browser key is `sf-pref:sf-settings/<name>`. The host also receives user preferences. The public JSON format maps each ID to its value: boolean, choice ID, number, shade name or hex color, or an ordered field list of `[{id, checked, pinned}]`. Before first paint, the site can call the core head reader `sfPreference('sf-settings/<name>')` (PREPAINT_READER in `core/js/preferences.js`) to read the same object or null. |
| `device` | string | `auto` | `auto`, `phone`, `desktop` | The layout the items are shown for (study S-A; core's SF.device): auto measures the element's place -- its nearest size container, else the page -- and is phone below 600 px, desktop from 600; phone or desktop is a host's own word (a host that already knows its layout). An item with devices is shown only in the layouts it names |
| `label` | string | — | — | Accessible name of the panel. Defaults to localized “Settings.” |
| `apply-count` | number | — | — | Override N on Apply (N) with a nonnegative integer when the page counts conditions outside the panel. Otherwise the panel counts checked fields and enabled switches. |
| `close-label` | string | — | — | Close button name for popups and panels inside `sf-modal`, `sf-drawer`, or `<dialog>` without their own close button. Defaults to localized “Close.” |
| `reset-label` | string | — | — | Footer reset button text. Defaults to localized “Reset.” |
| `search-placeholder` | string | — | — | Search prompt and accessible name. Defaults to localized “Find.” |
| `empty-text` | string | — | — | What the panel says when the search finds no row; “No results” / “Nothing found” in the page language when not set |
| `pin-label` | string | — | — | Tooltip and accessible name prefix for an unpinned row’s pin button, such as “Pin: Due date.” Defaults to localized “Pin.” |
| `unpin-label` | string | — | — | Action on a pinned row. Defaults to localized “Unpin.” |
| `move-label` | string | — | — | Instructions for a sortable list. Defaults to localized “Use Alt with Up and Down to reorder.” |
| `items` | array | `[]` | — | Each setting has its own value. Switches have boolean values, choices have an option ID and options with `id`, `text`, optional `icon`, and optional `swatch`. A swatch is a CSS color or a `{light, dark}` pair. A valid swatch appears as a circle before the option label in every presentation and takes precedence over its icon. Invalid colors produce no swatch. For other setting types, ranges take min, max, step, and unit, and colors take a shade name or #rrggbb. Colors default to ten shades, accept optional options and custom: false, and can open sf-input-color in its custom view. Headings take text, separators divide rows, and groups take text and items. Settings support icon, caption, and disabled. Options can be disabled. The old tile flag is ignored. Supply a property or server-rendered JSON. In panel mode, fields lists take options with id, text, checked, pinned, and disabled. Sortable enables a handle and Alt+arrows. Pinnable keeps pinned fields first. The value is ordered `[{id, checked, pinned}]`. Choices can also be sortable and pinnable for saved filter templates. Fill marks the selection, with a leading handle and trailing pin. The value stays the chosen ID. Arrange and arranged report order as `[{id, pinned}]`. Set sortable: false or pinnable: false for fixed options that reserve handle or pin space and keep their position. Items, group children, field options, and choices can use devices: ["phone"] or ["desktop"] with SF.device to hide them in other layouts while retaining their values. With phoneSwitch: true, each field also has an On phone switch, yielding `[{id, checked, pinned, phone}]`. An option with phoneSwitch: false reserves its space without the switch. |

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
| `setValue(args: object)` | object | Writes one setting's value into its item: the page's answer to a cancelled change, or a value restored on load. Raises nothing. Refused with not-found when no item carries the id, with invalid when the item cannot hold the value |
| `setAll(args: object)` | object | Writes a map of values -- {id: value} -- into the items that carry those ids: a panel restored from storage in one call. Raises nothing. Refused with not-found when no id of the map is an item's |
| `show(args: object\|string)` | `Promise<object>` | Goes straight to one setting: a popup opens against its trigger, the drill look opens the levels down to it, and the focus goes to its row. Refused with not-found when no item carries the id; unavailable with no-trigger for a popup whose trigger is not in the page; cancelled when the menu's open was cancelled |
| `reset()` | object | Puts the declared values back -- the values the items carried when the page gave them -- after asking reset; changed goes out once for each setting that moved. A listener that cancels reset keeps the current values |
| `open(args?: object)` | `Promise<object>` | The panel look's popup opens against its first trigger, as the trigger's press opens it, on the tab given by its index when the groups are tabs (an open panel turns to that tab). Refused with not-popup for another look or a panel in the page's flow; unavailable with no-trigger when the trigger is not in the page; cancelled when the page cancels open |
| `close()` | object | Closes the panel look's open popup as a script (close with reason api, cancellable); what a draft of apply="button" held is dropped. Refused with not-open when it is not open; cancelled when the page cancels close |

### Events

Events fire on the element and bubble. Event names use the [shared vocabulary](/en/guide/smart-components/names/). For base element events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-settings-change` | `{ id: string, value: any, previous: any, item: object }` | A person asks to change a setting: the request, sent before the value is written. Cancelled, nothing changes and the row keeps the value it had until the page answers with setValue |
| `sf-settings-changed` | `{ id: string, value: any, previous: any, item: object }` | The fact: the value is written into its item, the row shows it and remember has kept it. The page applies the setting here. reset raises it once for each setting it moved; setValue and setAll raise nothing |
| `sf-settings-reset` | empty object | The declared values are asked back (the reset action): the request. Cancelled, the current values stay |
| `sf-settings-open` | empty object | A popup panel of look="panel" asks to open (its trigger, show): the request, sent before it is drawn. Cancelled, it stays closed. The other looks open their inner sf-menu-context, which sends its own open |
| `sf-settings-opened` | empty object | The popup panel of look="panel" is open and drawn |
| `sf-settings-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api", unsaved: boolean }` | The popup panel of look="panel" asks to close: escape, outside (a press outside), close (the close button, the trigger again) or api (Apply, Tab out, a script); unsaved says a draft of apply="button" moved something. Cancelled, it stays open. A panel in the flow that stands in a page's window asks it too when its close button is pressed (reason close, C438 (1)); not cancelled, the window is closed by its own close |
| `sf-settings-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | The popup panel of look="panel" is closed; for a panel in a page's window, the window agreed to close by its close button (reason close) |
| `sf-settings-arrange` | `{ id: string, order: array, previous: array, value: any, item: object }` | A user requests a reorder or pin change for a sortable or pinnable choice in a panel, such as filter templates. Cancel before writing to keep the order. In button mode the event fires on Apply. For fields lists the order is part of the value and uses change and changed instead. |
| `sf-settings-arranged` | `{ id: string, order: array, previous: array, value: any, item: object }` | The fact: the choice's new order is written into its options and the rows show it; remember keeps the values only (the chosen option), not the order |

### About the component

| | |
|:---|:---|
| Tag | `<sf-settings>`, contract `smart.settings` version `1.13.4` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. May change in future releases. Documented and tested in its own scenario, with product verification pending. |
| Before the code loads | The server reserves space with a block skeleton (`data-sf-skeleton="block"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Named menu with one Tab stop. Arrows, Home, and End move between rows. Enter or Space toggles, selects, or opens a nested list. Right enters and Left or Esc returns. Left and Right adjust sliders. At the top, Esc closes the panel and restores focus to the trigger. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/settings` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-settings` |

## See also

- [Context menu](/en/smart/navigation/context-menu/) provides the underlying panel and value rows for menus that also contain commands.
- [Language selector](/en/smart/navigation/language/) provides a separate site language control.
- [Icon buttons](/en/smart/actions/icon-buttons/) can open the panel.
- Recipe: [List toolbar](/en/recipes/find/list-toolbar/)
