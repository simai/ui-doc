---
title: "Icon buttons"
description: "Trigger an action with a compact button that has one icon and an accessible name."
---

# Icon buttons

:badge[sf-button-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.14.2]{variant=outline scheme=on-surface size=1/2}

An icon button uses a single icon for an action such as editing, sharing, closing, or opening a menu. Use it in toolbars and table rows where space is limited and the icon is recognizable. If the meaning is uncertain, use a [labeled button](/en/smart/actions/buttons/).

For static markup without JavaScript, see [class-based icon buttons](/en/components/actions/icon-buttons/).

## Example

:::example {id="smart-components/icon-buttons/overview" label="Icon buttons side by side"}
:::

Provide an icon and a name:

```html
<sf-button-icon icon="edit" aria-label="Edit"></sf-button-icon>
```

An icon supplies no accessible name, so `aria-label` is required. Updating the name after rendering updates the button immediately.

## When to use it

- **The icon is recognizable.** A pencil, trash can, cross, or ellipsis can work without a visible label. For an unfamiliar icon, use a [labeled button](/en/smart/actions/buttons/).
- **Space is limited.** Examples include toolbars, table rows, and card headers.
- **The action repeats.** In table rows, a consistent icon is quicker to scan than repeated text.
- **Name the action and its target.** “Delete row” explains what the button does. “Trash can” describes only the icon.

## Appearance

Separate attributes control style, color, size, and shape, as with [labeled buttons](/en/smart/actions/buttons/#appearance).

### Style

`appearance` • default `default` • [reference](#attributes)

Use style to indicate the action’s relative importance.

:::example {id="smart-components/icon-buttons/appearance" label="Styles" preview=inline}
:::

| Value | When to use it |
|:---|:---|
| `default` | Primary toolbar action |
| `tonal` | Important but secondary action |
| `outline` | Secondary action beside the primary one |
| `ghost` | Low emphasis. No fill or border until hover. Use in table rows, dialog or card headers, or beside text. |
| `plain` | No background or border in any state. Only the icon color changes. Use for an action inside another element, such as a field action, help icon, copy button in a code block, or column settings gear in a table header. |
| `toggle` | Low-emphasis toggle in a control row, such as list view, panel, or favorites. No background when off. When on (`pressed`), a soft primary background and thin border mark the state while the icon remains outlined. |

### Color and status

`scheme`, `status` • default `scheme="primary"` • [reference](#attributes)

Color distinguishes an accent action from a neutral one. Status marks a destructive action.

:::example {id="smart-components/icon-buttons/scheme" label="Colors" preview=inline}
:::

| Value | When to use it |
|:---|:---|
| `primary` | Accent action |
| `on-surface` | Neutral actions in a row or toolbar |
| `on-surface-variant` | Low-emphasis button next to a field or in a panel header. The `default` style looks the same as `on-surface`. |

`status="danger"` applies the red error color for destructive or irreversible actions. The button otherwise behaves normally.

### Icon

`icon`, `filled`, `kind` • default `icon="add"` • [reference](#attributes)

The icon identifies the action. A filled icon can indicate an active state. The close button draws its own cross.

:::example {id="smart-components/icon-buttons/content" label="Icons" preview=inline}
:::

| Attribute | Purpose |
|:---|:---|
| `icon` | Material Symbols icon name |
| `filled` | Filled version of the same icon, for example a marked favorite |

Use a child with `slot="icon"` to supply a custom image.

Use the dedicated [`<sf-button-close>` component](/en/smart/actions/close/) for a close button.

### Size

`size` • default `1` • [reference](#attributes)

Match the button size to nearby fields and the row it occupies.

:::example {id="smart-components/icon-buttons/sizes" label="Sizes" preview=inline}
:::

| Value | When to use it |
|:---|:---|
| `1/3` | Densest placements, such as table rows and cells |
| `1/2` | Toolbars and compact forms |
| `1` | Forms, dialogs, and panels |
| `2` | Prominent page action |
| `3` | Primary action on an empty screen |

An icon button matches the height of a labeled button or field at the same size.

### Corner radius

`radius` • [reference](#attributes)

Match the button’s corners to adjacent controls.

:::example {id="smart-components/icon-buttons/radius" label="Corner radius" preview=inline}
:::

`square` removes rounding and `rounded` makes the button circular. Omit the attribute to use the standard control radius.

### Button group

`segment` • [reference](#attributes)

Related actions sit flush and appear as one control with several parts. Each button still runs an independent action.

:::example {id="smart-components/icon-buttons/segments" label="Flush icon buttons"}
:::

For `segment` values and accessibility guidance, see [Button group](/en/smart/actions/buttons/#button-group). To select a single option, such as text alignment, use the [segmented control](/en/smart/actions/segmented/).

### Count and dot badges

`badge-count`, `badge-dot`, `badge-cap`, `badge-label` • [reference](#attributes)

A count in the button’s corner shows how many items are new. A dot indicates that there are new items without giving a count.

:::example {id="smart-components/icon-buttons/badge" label="Count and dot badges" preview=inline}
:::

| Attribute | Purpose |
|:---|:---|
| `badge-count` | A number greater than `0`. Set `0` or leave empty to hide the badge. |
| `badge-dot` | A dot indicating new items, without a number |
| `badge-cap` | Threshold, default `99`. Higher values display as `99+`. |
| `badge-label` | Custom wording for unread items. Separate forms with `\|` and substitute `{count}` for the number |

The badge scales with the button. At sizes `1/3` and `1/2`, it appears as a dot:

:::example {id="smart-components/icon-buttons/badge-sizes" label="Badge at different sizes" preview=inline}
:::

The accessible name always includes the exact count, for example “Notifications, 3 unread.” See [Anchored badge](/en/components/feedback/badges/#anchored-badge).

## States

The button handles hover, press, and focus automatically. Set other states with attributes.

### Disabled button

`disabled` • [reference](#attributes)

A disabled button indicates that the action is currently unavailable.

:::example {id="smart-components/icon-buttons/state-disabled" label="Disabled buttons" preview=inline}
:::

A disabled button ignores activation and leaves the Tab order. Explain the reason in nearby text.

### Loading

`loading` • [reference](#attributes)

While the action runs, a spinner replaces the icon and the button ignores repeated clicks.

:::example {id="smart-components/icon-buttons/loading" label="Loading at different sizes" preview=inline}
:::

The spinner matches the icon size, preserving button dimensions and its accessible name. The [spinner](/en/smart/feedback/spinner/) uses a single arc.

### Toggle on and off

`pressed`, `label-pressed` • [reference](#attributes)

Use a toggle button for settings such as bold text or favorites.

:::example {id="smart-components/icon-buttons/toggle" label="Toggle buttons" preview=sandbox log_console=true log_open=false}
:::

`pressed` marks the button as on and `pressed="false"` marks it as off. Omit the attribute for a regular button. The page updates the toggle state.

Use `appearance="toggle"` for a row of view or panel toggles. The on state uses a soft primary background and a thin inset 1 px `primary` border. The icon remains outlined, so the state has a visual cue beyond color.

```html
<sf-button-icon appearance="toggle" pressed icon="view_list" aria-label="List"></sf-button-icon>
<sf-button-icon appearance="toggle" pressed="false" icon="grid_view" aria-label="Cards"></sf-button-icon>
```

If the name conveys the state, set `label-pressed` so that “Add to favorites” becomes “Remove from favorites” when active. The pressed appearance stays and screen readers announce the new name instead of “pressed.”

```html
<sf-button-icon pressed="false" icon="star" aria-label="Add to favorites" label-pressed="Remove from favorites"></sf-button-icon>
```

```js
const bold = document.querySelector('#bold');

bold.onClick(() => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### Cycle through values

`cycle`, `theme-cycle`, `value` • [reference](#attributes)

A cycle button advances one value per click and returns to the first after the last. Use it for repeat mode or page theme. Click the example buttons to log their `change` events.

:::example {id="smart-components/icon-buttons/cycle" label="Cycle buttons" preview=sandbox log_console=true log_open=false}
:::

The documentation site controls the examples’ theme, so the example theme button does not change it or emit `change`. On your own page each activation applies the next theme.

`cycle` lists `{value, label, icon, pressed?}` entries. `value` identifies the current entry. The accessible name and icon describe the current value, such as “Repeat: one track.” The tooltip describes the current and next values. A cycle does not require `aria-label`. Activation emits `change` with `{previous, value, item}`.

```html
<sf-button-icon value="off" cycle='[{"value":"off","label":"Repeat: off","icon":"repeat"},{"value":"one","label":"Repeat: one track","icon":"repeat_one","pressed":true}]'></sf-button-icon>
<sf-button-icon theme-cycle></sf-button-icon>
```

`theme-cycle` cycles through page themes as on [labeled buttons](/en/smart/actions/buttons/#cycle-through-values). Combining `pressed` or `label-pressed` with `cycle` has no effect.

## Using the component from code

Create, configure, and listen to the button in JavaScript like any other element.

### Activation

`native-type` • default `button` • [reference](#attributes)

Activation emits `click`. With `native-type="submit"`, the button submits its form like a native submit button.

:::example {id="smart-components/icon-buttons/press" label="Activation and form submission" preview=sandbox log_console=true log_open=false}
:::

`onClick(handler)` subscribes to `click` and returns the element.

### Properties and methods

| Property or method | Purpose |
|:---|:---|
| `loading`, `disabled`, `pressed` | State flags: `true` or `false` |
| `setDisabled(true)` | Disables the button and returns the element |
| `dataAttributes` | `data-*` attributes set on the host |

See the [method reference](#methods) for details.

```js
const remove = await SF.createAsync('icon-button', {
  icon: 'delete',
  appearance: 'ghost',
  scheme: 'on-surface',
  ariaLabel: 'Delete row',
});
row.querySelector('.row-actions').append(remove);
remove.onClick(() => deleteRow(row));
```

## Accessibility

Each button needs an `aria-label` because the icon supplies no name. Name the action and, if several buttons are present, the object, such as “Delete row.” Screen readers skip the icon.

The inner button receives focus. Tab reaches it and Enter or Space activates it. A focus ring appears for keyboard navigation but not pointer activation. Use the host method to set focus programmatically:

```js
document.querySelector('sf-button-icon').focus();
```

A toggle button exposes its state through `aria-pressed`, so its name can stay the same when enabled.

A SIMAI Framework tooltip shows the accessible name after 0.5 seconds under a stationary pointer, immediately on keyboard focus, or on a touch long press. `Escape` dismisses it. Set `tooltip` for custom wording or `tooltip="off"` if the name is already shown next to the button.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `kind` | string | `icon` | `icon`, `close` | Purpose of the button: `icon` for a regular action or `close` to dismiss. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Icon size and control size step, default `1`. Match nearby text: `size="1/2"` beside size `1/2` text gives a 32 px control with a 20 px icon, and `1` beside size `1` text gives a 40 px control with a 24 px icon. In a button row or field, match the surrounding control size. Density changes the button and row together (C103). |
| `height` | string | `default` | `low`, `default`, `high`, `highest` | Control height, as on `sf-button`. `size` sets the icon and internal scale. `height` selects `low`, `default`, `high`, or `highest` at that size. The button stays square with equal padding on all sides. Desktop heights in px: 1/3: 24/28/32/40, 1/2: 28/32/40/48, 1: 32/40/48/56, 2: 40/48/56/68, 3: 48/56/68/80. Phone heights: 1/3: 20/24/28/36, 1/2: 24/28/36/44, 1: 28/36/44/52, 2: 36/44/52/64, 3: 44/52/64/76. Compact regions (`data-sf-density`) shift down one step. `kind="close"` uses the same heights. An unsupported value falls back to `default`. |
| `appearance` | string | `default` | `default`, `tonal`, `outline`, `ghost`, `plain`, `toggle` | Icon button styles in descending emphasis: `default` (filled), `tonal`, `outline`, `ghost` (no fill or border until pointer hover or keyboard focus), and `plain`. A plain icon has no fill or border in any state. Its color changes from `on-surface-variant` at rest to `on-surface` on hover and `primary` on press. Use it inside another element, such as a field action, help icon beside a heading, or copy action in a code block. It stays neutral with any scheme or status. Use `toggle` for low-emphasis binary controls in a row. Off uses neutral `ghost`, with no fill, an `on-surface-icon` icon, and a surface-container tone on hover. On (`pressed`) uses a soft `primary-container` fill and an inset 1 px `primary` border with an outlined icon. Toggle also stays neutral with any scheme or status. Legacy `link` means `ghost`. The retired `surface` style renders as `tonal` with `on-surface`. Destructive icon buttons use `default`, `outline`, or `ghost`. Until 2027-01-01, `tonal` and `surface` with `danger` fall back to `outline` with one console warning. |
| `scheme` | string | `primary` | `primary`, `on-surface`, `on-surface-variant` | Color scheme (C15). `primary` is the primary color, `on-surface` is neutral text color, and `on-surface-variant` is muted neutral for dialog headers, table rows, or clear controls. On hover the muted icon darkens to `on-surface`. Filled `on-surface-variant` buttons use `on-surface` because of the dark background. Retired `secondary` renders as `on-surface-variant`. A `status` takes precedence over the scheme. |
| `status` | string | empty | empty, `danger` | Use danger for deletion, discarding, or irreversible actions. It applies red error roles and behaves like a primary button. The legacy name is error. Only danger is supported. Other names, including success, warning, and info, apply no status styling and log one warning per page. |
| `segment` | string | empty | empty, `start`, `middle`, `end` | Button position within a group. The group sets it automatically. |
| `icon` | string | `add` | — | Named button icon, such as `edit`. |
| `filled` | boolean | false | — | Use a filled icon instead of an outline. |
| `radius` | string | empty | empty, `default`, `square`, `rounded` | Corner shape: `square` for square corners or `rounded` for fully rounded ends. |
| `loading` | boolean | false | — | Show a spinner instead of the icon and block activation while loading. |
| `disabled` | boolean | false | — | Disable the button. |
| `native-type` | string | `button` | `button`, `submit`, `reset` | Form behavior: `button` has no form action, `submit` submits, and `reset` resets. |
| `href` | string | empty | — | Navigation URL. Renders an `<a href>` with icon button styling, as on sf-button, for example a quiet “Download &lt;name>” link at the end of a table row. Supports relative URLs, anchors, http(s), mailto, and tel. Other schemes render a button. Links ignore native-type, pressed, and cycles. A disabled or loading link has no href and exposes aria-disabled. Use aria-label for its name. |
| `target` | string | empty | — | Link target, as on a native link. `_blank` opens a new tab. Ignored on buttons. |
| `rel` | string | empty | — | Link relationship, as on `<a rel>`. A link with target _blank and no rel gets noopener noreferrer. Ignored on buttons. |
| `download` | string | empty | — | Download the link’s file, as with `<a download>`. Supply the download filename, or leave the attribute empty to use the server’s name. Ignored on buttons. |
| `badge-count` | string | empty | — | Badge count, for example `5`. Set `0` or leave empty to hide it. Values above `badge-cap` display with a plus sign, such as “99+.” The tooltip and accessible name retain the exact count. At sizes `1/3` and `1/2`, display a dot. |
| `badge-dot` | boolean | false | — | Show a dot indicating new items without a number. With `badge-count`, display that count as a dot. Screen readers announce “new items.” Customize the wording with `badge-label`. |
| `badge-cap` | integer | `99` | 1 or greater | Maximum visible count. Higher counts display with a plus sign, such as “99+.” |
| `badge-label` | string | empty | — | Badge wording for screen readers and the tooltip. For a dot, give the complete phrase, such as “new items.” For counts, separate forms with “\|” and insert `{count}` for the number, for example `{count} new item\|{count} new items\|{count} new items`. |
| `pressed` | boolean | false | — | Toggle state exposed as `aria-pressed` on the inner button. Pressed neutral `outline` and `ghost` controls use `primary-container` and its matching color with a filled icon. The outlined variant retains its border. Ghost has none. A filled (`default`) button uses its scheme’s pressed step, its own color, and a filled icon. An active `toggle` uses `primary-container` and an inset 1 px `primary` border while keeping the icon outlined. Other styles keep their appearance with `aria-pressed` and log one warning. For a single choice among alternatives, use sf-segmented. `pressed="false"` means off. Omitting the attribute leaves the button without an announced toggle state. |
| `label-pressed` | string | empty | — | Accessible name while active, such as “Remove from favorites” instead of “Add to favorites.” When supplied, the name conveys the state. |
| `tooltip` | string | empty | — | The Framework tooltip (C160 (1)) shows the name after 0.5 seconds under a stationary pointer, immediately on keyboard focus, or on a long press. It appears below the button and flips above near the bottom of the viewport. Escape or activation dismisses it. By default, it uses `aria-label`, the active toggle name, or the current and next cycle values. A host `title` overrides that wording and suppresses the browser’s native tooltip. The tooltip is created on first hover, focus, or long press. A page-provided tooltip associated through `data-tooltip` takes precedence. Use `"off"` when the name is visible nearby or the button opens its own explanation, such as the question mark on sf-help-mark. |
| `theme-cycle` | string | empty | — | Built-in theme cycle. Activation advances to the next theme. An empty attribute cycles through three settings in the designated order: the opposite of the visible theme, the other theme, then the system setting (D11d). `"light dark"` alternates between light and dark. Uses `contrast`, `light_mode`, and `dark_mode` icons and localized text such as “Theme: light. Click for dark.” Takes precedence over `cycle`. |
| `value` | string | empty | — | Current cycle `value`. Activation writes the next value. Read the attribute or `change` event. The `value` property continues to return the settings object. |
| `aria-label` | string | empty | — | Accessible name. |
| `button-attributes` | object | — | — | Attributes for the button in a custom project template. Ignored by the built-in template. |
| `cycle` | list | `[]` | For example `[{"value":"off","label":"off","icon":"repeat"},{"value":"all","label":"all tracks","icon":"repeat","pressed":true},{"value":"one","label":"one track","icon":"repeat_one","pressed":true}]` | Cycle through a list of `{value, label, icon, pressed?}` items (D11d). `value` identifies the current item. The name and icon describe the current value, such as “Repeat: one track.” The tooltip names the current and next values. Activation announces the new value politely, then emits `change` with `{previous, value, item}`. The cycle ignores `pressed` and `label-pressed` and logs one warning if they are set. |

#### Common to all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the button. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a matching camelCase property on the element. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `setButtonAttributes(attributes?: object)` | object | Set attributes for the button in a custom project template. Ignored by the built-in template. Returns the host. |
| `onClick(handler: function, options?: object\|boolean)` | object | Subscribe to `click` on the host. Returns the host. |
| `onFocus(handler: function, options?: object\|boolean)` | object | Subscribe to `focusin` on the host. Returns the host. |
| `onBlur(handler: function, options?: object\|boolean)` | object | Subscribe to `focusout` on the host. Returns the host. |
| `onMouseEnter(handler: function, options?: object\|boolean)` | object | Subscribe to `mouseenter` on the host. Returns the host. |
| `onMouseLeave(handler: function, options?: object\|boolean)` | object | Subscribe to `mouseleave` on the host. Returns the host. |
| `setDisabled(nextValue?: boolean)` | object | Disable (`true`) or enable (`false`) the button. Returns the host. |

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [base interface](/en/guide/smart-components/model/#base-interface) for inherited events.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `change` | `{ previous: string, value: string, item: object\|null }` | A cycle button (`cycle` or `theme-cycle`) advanced after user activation. Fires on the element after `press` and bubbles. Theme cycles emit it after applying the theme. Regular buttons do not emit it. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-button-icon>`, contract `smart.button-icon` version `1.14.2` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. The component may change in future releases. Its behavior is documented and tested in its own scenario. Product integration has yet to be verified. |
| Before the code loads | No placeholder. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a button. Provide a label or `aria-label`. Keyboard controls: `Tab`, `Enter`, and `Space`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-icon` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-icon` |

### Developer notes

**Data attributes.** The host forwards `data-*` attributes to the inner button, which owns the dimensions, focus, and activation. A `[data-…]` selector therefore finds the inner button. The host has no hit area of its own. Find it with `closest('sf-button-icon')`. An attribute removed only from the inner button returns on the next render. Use `removeHostDataAttribute` to remove it.

```js
const inner = menu.querySelector('[data-search-toggle]'); // inner button
const tag = inner.closest('sf-button-icon');              // custom element
tag.dataAttributes.searchToggle;                          // attribute value
```

The host forwards `focus()` and `blur()` to the inner button.

## See also

- [Buttons](/en/smart/actions/buttons/) for a labeled button.
- [Close button](/en/smart/actions/close/) to dismiss a dialog, panel, or message.
- [Class-based icon buttons](/en/components/actions/icon-buttons/) for the same control in static markup.
- Recipes: [Admin frame](/en/recipes/navigate/admin-frame/), [Record card](/en/recipes/edit/record-card/), [Copying](/en/recipes/notify/copy/), [Notification list](/en/recipes/notify/notifications/), [Deletion](/en/recipes/remove/delete/), and [Site header](/en/recipes/navigate/site-header/).