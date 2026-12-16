---
title: "Buttons"
description: "Trigger an action with a labeled button that supports icons and a loading state."
---

# Buttons

:badge[sf-button]{value=1.20.0 variant=outline scheme=on-surface size=1/2}

A button runs an action such as saving, sending, or opening a dialog. Set its style, color, size, icons, and loading indicator with attributes. Use the smart component when a template or script creates the button and its state changes at runtime.

For static markup without JavaScript, see [class-based buttons](/en/components/actions/buttons/).

## Example

:::example {id="smart-components/buttons/overview" label="Buttons side by side"}
:::

A button requires only a label:

```html
<sf-button text="Save"></sf-button>
```

You can also supply the label as text inside the tag or in an element with `slot="text"`.

## When to use it

- **Button or link.** Use a button to save, send, or open a dialog. Use a link to navigate to another page. See [Style a link as a button](#style-a-link-as-a-button).
- **One primary action per screen.** Give `default` to the action the user came to perform. Use a lighter style for the rest: `tonal`, `outline`, or `ghost`.
- **Label with a verb.** “Save” and “Send report” tell the user what will happen. Avoid vague labels such as “OK” or “Yes.”
- **Destructive action.** Mark deletion with `status="danger"` and identify what will be lost in the label, such as “Delete project.”

## Common tasks

### Save with a loading indicator

While the request is pending, the button shows a spinner and ignores repeated activation.

```js
const save = document.querySelector('#save');

save.addEventListener('sf-button-press', async () => {
  save.loading = true;
  try {
    await saveProfile();
  } finally {
    save.loading = false;
  }
});
```

### Deletion

The red `danger` color and a label that names the object signal an irreversible action.

```html
<sf-button status="danger" icon-start="delete" text="Delete project"></sf-button>
```

Destructive buttons have three common styles. Use `appearance="outline"` for the button that opens a confirmation, a filled `default` button for final confirmation in a dialog, or `ghost` with an icon for an action in a list or table row.

### Menu button

`menu` • [reference](#attributes)

When the user chooses from several actions and none is primary, set `menu` to turn the button into a menu trigger. It gains a trailing arrow and opens a [context menu](/en/smart/navigation/context-menu/) below the button. Choosing an item emits `sf-button-select` with `{id, entry}`. The menu button does not emit `sf-button-press`. Set the entries using the property and the same entry format as the context menu.

```js
const exportButton = document.querySelector('#export');
exportButton.menu = [
  {id: 'xlsx', text: 'Excel spreadsheet', icon: 'table_view'},
  {id: 'csv', text: 'Delimited text', icon: 'description'},
];
exportButton.addEventListener('sf-button-select', (event) => download(event.detail.id));
```

:::example {id="smart-components/buttons/menu" label="Choose a file format" preview=sandbox log="sf-button-select" log_console=true log_open=false}
:::

### Split button

`split`, `menu` • [reference](#attributes)

Use a split button for one frequent action and several less common alternatives. The labeled part runs the frequent action and emits `sf-button-press`. The arrow opens the alternatives menu. Choosing one emits `sf-button-select`. Keep the primary action out of the menu. The two parts sit flush at the same height with a 1 px divider and receive focus in sequence.

Only primary buttons (`default` with `primary`) and regular buttons (`outline` with `on-surface`) support split mode. Use two buttons for two frequent actions or a menu button when no action is more frequent.

:::example {id="smart-components/buttons/split" label="Add product and Save with alternatives" preview=sandbox log="sf-button-press sf-button-select" log_console=true log_open=false}
:::

### Style a link as a button

Navigation remains a link even with button styling. Enter follows it, the browser can open it in a new tab, and hovering shows the destination. The example logs the URL instead of navigating.

:::example {id="smart-components/buttons/link" label="Links" preview=sandbox log_console=true log_open=false}
:::

```html
<sf-button href="/en/guide/" appearance="outline" text="Guide"></sf-button>
```

Relative paths, anchors, HTTP and HTTPS URLs, email addresses, and telephone links render as links. Other schemes such as FTP leave the component as a button. Disabled and loading links have no URL and cannot navigate.

### Submit a form

A submit button includes its name and value in the form submission, like a native button.

:::example {id="smart-components/buttons/form" label="Form" preview=sandbox log_console=true log_open=false}
:::

Set `native-type="submit"` to submit the form. The default type, `button`, does not submit.

## Appearance

Separate attributes control style, color, size, and shape. Set one value per attribute.

### Style

`appearance` • default `default` • [reference](#attributes)

Use style to indicate the action’s relative importance.

:::example {id="smart-components/buttons/appearance" label="Styles" preview=inline}
:::

| Value | When to use it |
|:---|:---|
| `default` | Primary: the screen’s main action, usually just one |
| `tonal` | Soft emphasis: important but secondary |
| `outline` | Regular: secondary actions such as Back or Edit |
| `ghost` | Low emphasis: no background or border until hover. Use for Cancel or for actions in table rows or next to text. |
| `plain` | No background or border in any state, including hover. A low-emphasis text control beside text or fields. The label gains an underline on hover. |

On a toolbar, colored background, or image, use `tonal` with `scheme="on-surface"`.

For an icon-only button that stays background-free in every state, such as a column settings gear in a table header, use an [icon button](/en/smart/actions/icon-buttons/#style) with `appearance="plain"`.

### Color and status

`scheme`, `status` • default `scheme="primary"` • [reference](#attributes)

Color distinguishes an accent action from a neutral one. Status marks a destructive action.

:::example {id="smart-components/buttons/scheme" label="Colors" preview=inline}
:::

| Value | When to use it |
|:---|:---|
| `primary` | Accent action |
| `on-surface` | Neutral action beside a primary action, such as a `ghost` Cancel button or a toolbar control |
| `on-surface-variant` | Field-like button, such as Search beside input fields, using `outline` or `tonal`. With `default`, it has the same appearance as `on-surface`. |

`status="danger"` overrides any scheme with the red error color for destructive or irreversible actions. Its behavior is otherwise the same as a regular button.

### Size

`size` • default `1` • [reference](#attributes)

Match the button size to nearby fields and the row it occupies.

:::example {id="smart-components/buttons/sizes" label="Sizes" preview=inline}
:::

| Value | When to use it |
|:---|:---|
| `1/3` | Densest placements, such as table rows and cells |
| `1/2` | Toolbars and compact forms |
| `1` | Forms, dialogs, and panels |
| `2` | Prominent page action |
| `3` | Primary action on an empty screen or splash screen |

Buttons and fields at the same size have the same height. Match sizes when placing them in a row.

### Height

`height` • default `default` • [reference](#attributes)

Height changes the button’s height independently of the text and icon sizes set by `size`. Use it to align with taller or shorter neighbors or to emphasize an action without enlarging its label.

:::example {id="smart-components/buttons/height" label="Height" preview=inline}
:::

| Value | Height at `size="1"` | When to use it |
|:---|:---|:---|
| `low` | 32 | Dense tables and toolbars |
| `default` | 40 | Most placements |
| `high` | 48 | Prominent standalone action |
| `highest` | 56 | Largest standalone action |

Side insets grow with height to preserve the edge-to-icon spacing. In compact regions (`data-sf-density="compact"`), all steps shift down one. The underlying class-based button controls height. The `height` attribute adds `sf-button--height-{value}` as described in [Button height](/en/components/actions/buttons/#height).

### Corner radius

`radius` • [reference](#attributes)

Match the button’s corners to adjacent controls.

:::example {id="smart-components/buttons/radius" label="Corner radius" preview=inline}
:::

`square` removes corner rounding. `rounded` gives fully rounded ends. Without the attribute the button uses the standard control radius.

### Full width

`full-width` • default false • [reference](#attributes)

Fill the container width and center the icon and label. Use in a narrow column, such as a sign-in form, sheet, or mobile card with stacked buttons.

:::example {id="smart-components/buttons/full-width" label="Full column width" preview=inline}
:::

The height stays the same. Without the attribute, the button fits its label.

### Icons

`icon-start`, `icon-end` • [reference](#attributes)

An icon before or after the label helps users recognize the action quickly.

:::example {id="smart-components/buttons/icons" label="Icons" preview=inline}
:::

| Attribute | Icon position | When to use it |
|:---|:---|:---|
| `icon-start` | Before the label | Recognizable actions such as Download or Add |
| `icon-end` | After the label | Navigation or disclosure, such as Next or More |

```html
<sf-button text="Download report" icon-start="download"></sf-button>
```

For a single icon, set `icon` and choose the side with `icon-position`. To supply a custom image, use a child with `slot="icon-start"` or `slot="icon-end"`. For a button without a label, see [Icon buttons](/en/smart/actions/icon-buttons/).

### Button group

`segment` • [reference](#attributes)

Place related actions flush together so the group reads as one control with several parts.

:::example {id="smart-components/buttons/segments" label="Button groups"}
:::

| Value | When to use it |
|:---|:---|
| `start` | First button in the group |
| `middle` | Any button between the first and last |
| `end` | Last button in the group |

Give the group `role="group"` and a shared `aria-label`. Use `segment` for independent actions. To select one option from a group, use the [segmented control](/en/smart/actions/segmented/) with built-in selection, keyboard support, and a `change` event.

## States

The button handles hover, press, and focus automatically. Set other states with attributes.

### Disabled button

`disabled` • [reference](#attributes)

A disabled button indicates that the action is currently unavailable.

:::example {id="smart-components/buttons/state-disabled" label="Disabled buttons" preview=inline}
:::

A disabled button ignores activation and leaves the Tab order. Explain the reason in nearby text.

### Loading

`loading` • [reference](#attributes)

While the action runs, the button shows a spinner and ignores repeated clicks.

:::example {id="smart-components/buttons/loading" label="Loading" preview=inline}
:::

| Button | Spinner position |
|:---|:---|
| With an icon | Replaces the leading icon, or the trailing icon if there is no leading icon |
| Without an icon | Over the label, preserving the button width |
| [Icon only](/en/smart/actions/icon-buttons/) | In place of the icon |

The spinner scales with the button:

:::example {id="smart-components/buttons/loading-sizes" label="Loading at different sizes" preview=inline}
:::

The [spinner](/en/smart/feedback/spinner/) uses a single arc.

### Toggle on and off

`pressed`, `text-pressed` • [reference](#attributes)

Use a toggle button for settings such as bold text or favorites.

:::example {id="smart-components/buttons/toggle" label="Toggle buttons" preview=sandbox log_console=true log_open=false}
:::

`pressed` marks the button as on and `pressed="false"` marks it as off. Omit the attribute for a regular button. The page updates the toggle state.

If the label describes the state, set `text-pressed` so “Add to favorites” becomes “In favorites” while active. The button keeps its pressed styling and the screen reader announces the new label instead of “pressed.”

```html
<sf-button id="bold" pressed="false" icon-start="format_bold" text="Bold"></sf-button>
<sf-button pressed="false" icon-start="star" text="Add to favorites" text-pressed="In favorites"></sf-button>
```

```js
const bold = document.querySelector('#bold');

bold.addEventListener('sf-button-press', () => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### Cycle through values

`cycle`, `theme-cycle`, `value` • [reference](#attributes)

One button can cycle through several values, returning to the first after the last. Use it for playback speed, sort order, or theme. Click the examples to log a `change` event. The speed button displays the current value beside a shared icon. The sort button uses a distinct icon for each value.

:::example {id="smart-components/buttons/cycle" label="Cycle buttons for speed and sorting" preview=sandbox log_console=true log_open=false}
:::

The theme button changes the page theme. This example has a scoped theme, so the change applies only inside it.

:::example {id="smart-components/buttons/cycle-theme" label="Theme button" theme_switch=true log_console=true log_open=false}
:::

`cycle` is a list of `{value, label, icon, pressed?}` entries. `value` is the current entry. The label and icon identify the current value, and the tooltip gives both the current and next values. An entry with an `icon` displays only the icon but keeps the label in the accessible name. Use distinct icons for distinct values. Without an `icon`, the label appears as text. Set `icon-start` for a shared icon and `aria-label` for a name prefix, such as “Speed: 1.5×.” Set `pressed: true` on an entry to show a pressed state at that value. Activation emits `change` with `{previous, value, item}`.

```html
<sf-button icon-start="speed" aria-label="Speed" value="1" cycle='[{"value":"1","label":"1×"},{"value":"1.5","label":"1.5×","pressed":true}]'></sf-button>
<sf-button theme-cycle></sf-button>
```

`theme-cycle` cycles through page themes. With an empty value it cycles through three settings, starting with the opposite of the visible theme and including the system setting. `theme-cycle="light dark"` alternates between light and dark only. A cycle button ignores `pressed` and `text-pressed` alongside `cycle`.

## Keyboard shortcut

`shortcut`, `shortcut-listen` • [reference](#attributes)

Display a shortcut on the button and set `shortcut-listen` to let the shortcut activate it. In the example, press Alt+K (⌥ K on Mac) to activate Search and log the event.

:::example {id="smart-components/buttons/shortcut" label="Keyboard shortcuts" preview=sandbox log_console=true log_open=false}
:::

| Notation | On Mac | On other systems |
|:---|:---|:---|
| `mod+k` | ⌘ K | Ctrl K |
| `shift+mod+p` | ⇧ ⌘ P | Ctrl Shift P |
| `alt+n` | ⌥ N | Alt N |
| `escape` | Esc | Esc |

Separate the parts with `+` and put the key last. `mod` means Cmd on Mac and Ctrl on other systems. [Keyboard keys](/en/components/content/kbd/) renders the keycaps.

| Notation | Keys |
|:---|:---|
| `ctrl`, `alt`, `shift`, `meta` | Modifiers |
| `enter`, `escape`, `tab`, `space`, `backspace`, `delete` | Enter, Esc, Tab, Space, Delete |
| `up`, `down`, `left`, `right`, `home`, `end`, `pageup`, `pagedown` | Arrows and page navigation |
| `plus` | Plus key |

A shortcut without a modifier, such as `/`, is ignored while focus is in an input.

## Using the component from code

Create, configure, and listen to the button in JavaScript like any other element.

### Activation

Listen for `sf-button-press` to handle user activation.

| Interaction | `sf-button-press` | `click` |
|:---|:---|:---|
| Click, Enter, or Space on the button or link | yes | yes |
| A `shortcut-listen` shortcut | yes | yes |
| Calling `click()` on the host from code | false | yes |
| Clicking a disabled link | false | yes |
| A disabled or loading button, or a loading link | false | false |

The `detail` of `sf-button-press` is an empty object. Use `onClick(handler)` to subscribe to `click`.

### Properties and methods

Frequently used properties are listed below. Every attribute also has a matching camelCase property. See the [attribute reference](#attributes).

| Property | Purpose |
|:---|:---|
| `loading`, `disabled` | Loading and disabled flags, each `true` or `false` |
| `pressed` | `true`, `false`, or `undefined` for a button that is not a toggle |
| `text` | Label |
| `dataAttributes` | `data-*` attributes on the host, for example `data-add` maps to `.add` |

See the [method reference](#methods).

```js
const button = await SF.createAsync('button', {
  text: 'Export',
  iconStart: 'download',
  appearance: 'outline',
});
document.querySelector('#toolbar').append(button);
```

## Accessibility

The button’s label supplies its accessible name. Give an icon-only button an `aria-label` or use [Icon buttons](/en/smart/actions/icon-buttons/):

```html
<sf-button-icon icon="close" aria-label="Close"></sf-button-icon>
```

The inner button receives focus. Tab reaches it, and Enter or Space activates it. To focus it programmatically, call the host method:

```js
document.querySelector('sf-button').focus();
```

Explain why an action is unavailable and associate that text with the button:

```html
<sf-button text="Send" disabled aria-describedby="send-hint"></sf-button>
<p id="send-hint">Enter an address to send.</p>
```

A button that opens a menu or panel reports whether it is expanded:

```js
menuButton.expanded = true; // aria-expanded="true" on the inner button
```

Visual keycaps are hidden from screen readers. The button exposes the shortcut through `aria-keyshortcuts` automatically. Use a meaningful label alongside red styling (see [Deletion](#deletion)).

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Button size, from `1/3` (smallest) to `3` (largest). |
| `height` | string | `default` | `low`, `default`, `high`, `highest` | Control height independent of size (owner decision C27). Size sets the text, icons, and internal scale. Height selects the low, default, high, or highest step from the responsive control height scale. Desktop heights in px: 1/3: 24/28/32/40, 1/2: 28/32/40/48, 1: 32/40/48/56, 2: 40/48/56/68, 3: 48/56/68/80. Phone heights: 1/3: 20/24/28/36, 1/2: 24/28/36/44, 1: 28/36/44/52, 2: 36/44/52/64, 3: 44/52/64/76. Side padding increases by half the height increase to maintain edge-to-icon spacing. Compact regions (data-sf-density) shift down one step before height selects a neighboring height. An unsupported value falls back to default with one console warning. |
| `appearance` | string | `default` | `default`, `tonal`, `outline`, `ghost`, `plain` | Button style: `default` (filled), `tonal`, `outline`, `ghost` (transparent and borderless until hover), or `plain`. A plain button fits its contents and stays transparent and borderless in all states. Use it as a low-emphasis text action near text or fields. Its label uses the `ghost` color and gains a link-like underline on hover, press, keyboard focus, and while its menu is open. This corresponds to the icon button’s `plain` style. The legacy `link` name means `ghost`. Set `href` to create a link. Until 2027-01-01, legacy `surface` renders as `tonal` with `on-surface` and logs one warning per page. Destructive buttons use `default`, `outline`, or `ghost`. Through 2027-01-01, `tonal` and `surface` with `danger` render as `outline`. |
| `scheme` | string | `primary` | `primary`, `on-surface`, `on-surface-variant` | Button color family. on-surface-variant uses on-surface fills and borders with the more muted --sf-on-surface-variant for the label and icons, useful for field-like search buttons. Through 2027-01-01 the legacy secondary name renders as on-surface and logs one warning per page. The core retains secondary for badges, tabs, and segments. A status takes precedence over the scheme. |
| `status` | string | empty | empty, `danger` | Button status. Use danger for deletion, discarding, or an irreversible action. It uses red error roles and behaves like a primary button. The legacy status name is error. Only danger is supported. Other values, including success, warning, and info, apply no status styling and log one warning per page. |
| `text-position` | string | `center` | `start`, `center`, `end`, `justify` | Label alignment when the button is wider than its contents: `start`, `center`, or `end`. |
| `text` | string | empty | — | Button label, such as `Save`. |
| `segment` | string | empty | empty, `start`, `middle`, `end` | Position in a flush group. `start`, `middle`, and `end` square off corners facing neighbors. Omit for a standalone button. |
| `icon` | string | empty | For example `home`, `settings`, `search`, `edit`, `check`, `close` | Named button icon, such as `edit`. |
| `icon-start` | string | empty | For example `home`, `settings`, `search`, `edit`, `check`, `close` | Icon before the label, such as `add`. |
| `icon-end` | string | empty | For example `home`, `settings`, `search`, `edit`, `check`, `close` | Icon after the label, such as `arrow_forward`. |
| `icon-position` | string | `start` | `start`, `end` | Position of the `icon`: `start` before the label or `end` after it. |
| `radius` | string | empty | empty, `default`, `square`, `rounded` | Corner shape: `square` for square corners or `rounded` for fully rounded ends. |
| `full-width` | boolean | false | — | Fill the container width like `full-width` on `sf-segmented`, keeping the content centered and height unchanged. Without the attribute, the button fits its contents. |
| `overflow` | string | `wrap` | `wrap`, `truncate` | Overflow behavior, with the same values as `overflow` on `sf-list-description`. The default, `wrap`, preserves the full label. `truncate` keeps it to one line with an ellipsis at the smaller of `max-width` and the container width. Icons, the menu arrow, and shortcut keycaps keep their dimensions. On hover or keyboard focus, a Framework tooltip shows the full truncated label or the host’s `title` if supplied. It suppresses the native title tooltip, and the accessible name stays complete. No tooltip appears when the label fits. |
| `max-width` | string | empty | — | With `overflow="truncate"`, the maximum button width before truncation. Use a CSS length such as rem or vw, a `min()` expression, or `var(--sf-...)`. This overrides `--sf-button-max-width` on the button or an ancestor. Without an explicit width, use the variable if set, otherwise the container width. Values containing `;`, `{`, `}`, `<`, `>`, `"`, or a backslash are rejected. |
| `loading` | boolean | false | — | Show an icon-sized spinner in place of the leading icon, or the trailing icon if needed. With no icon, overlay the spinner on the label and reserve the label’s space to keep the width stable. The spinner uses the page’s `data-sf-spinner` style and the label color. A loading button cannot be activated but keeps its scheme colors. A button that is also disabled uses disabled styling. |
| `disabled` | boolean | false | — | Disable the button. |
| `native-type` | string | `button` | `button`, `submit`, `reset` | Native button type: `button`, `submit`, or `reset`, as on a regular button. |
| `form` | string | empty | — | `id` of the form to submit or reset. This lets an external button, such as one in a wizard footer, submit the form. Ignored on links. |
| `name` | string | empty | — | Name under which the button submits its `value` with the form. |
| `value` | string | empty | — | Value submitted under `name` when this button submits the form, such as `next` or `skip`. For a cycle, the value identifies the current item and activation advances to the next. |
| `href` | string | empty | — | Navigation URL. A supported URL makes the button a regular link styled as a button and allows opening in a new tab. Supported forms are relative paths, fragment IDs, `http(s)`, `mailto`, and `tel`. Other schemes leave the element a button. Links ignore `native-type`, `expanded`, and `pressed`. Disabled or loading links cannot navigate. |
| `target` | string | empty | — | Link target, as on a native link. `_blank` opens a new tab. Ignored on buttons. |
| `rel` | string | empty | — | Link relationship, as on a native link. A link with `target="_blank"` and no `rel` gets `noopener noreferrer` to prevent the new page from controlling the current one. Ignored on buttons. |
| `shortcut` | string | empty | — | Keyboard shortcut at the end of the button, drawn as subtle keys of the kbd component in the label color. Separate keys with +, for example `mod+k` (⌘K on Mac, Ctrl K elsewhere), `shift+mod+p` (⇧⌘P, Ctrl Shift P), `shift+/`, `/`, or `escape`. `mod` means Cmd on Apple platforms and Ctrl elsewhere. This is the only input: the page does not style the keys. The value is also written to `aria-keyshortcuts` of the inner button. The id of an action registered in `SF.shortcuts` (`block.duplicate`) draws that action's keys. Leave empty for no keys. |
| `shortcut-listen` | boolean | false | — | The button listens for its shortcut on the page and is pressed by it like a click, through the page's single registry (`SF.shortcuts`): of two buttons with the same shortcut, only the later one that can be pressed is pressed. A shortcut that types a character is not heard while focus is in an editable field; an action id is drawn but not listened for. |
| `shrink` | string | `none` | `none`, `icon` | How the button makes room when its parent bar requests it. `icon` collapses it to a square `ghost` icon button as tall as the original. It keeps its accessible name (the label unless `aria-label` overrides it), `aria-keyshortcuts`, and a Framework tooltip with the label and shortcut, such as “Search ⌘K.” `none` prevents collapsing. An `sf-header-site` with `collapse="auto"` requests this via the host’s `data-shrunk` state before collapsing navigation. An icon is required. |
| `expanded` | boolean | false | — | Whether a panel or menu controlled by the button is open. `true` announces expanded and `false` announces collapsed. Without the attribute, no expanded state is announced. |
| `pressed` | boolean | false | — | Toggle state, exposed as `aria-pressed` on the inner button. A pressed neutral `outline` or `ghost` control uses `primary-container` fill and its matching color, with a filled icon. The outlined style keeps its border. Ghost has none. A filled (`default`) button of any scheme uses that scheme’s pressed step, color, and a filled icon. Other styles keep their appearance with `aria-pressed` and log one warning that the style is unsuitable for a toggle. Use sf-segmented for one choice among several. `pressed="false"` means off. Without the attribute there is no toggle state to announce. |
| `text-pressed` | string | empty | — | Label while the toggle is on, such as “In favorites” in place of “Add to favorites.” If supplied, the label conveys the state. |
| `theme-cycle` | string | empty | — | Built-in theme cycle. Activation advances to the next theme. An empty attribute cycles through three settings in the designated order: the opposite of the visible theme, the other theme, then the system setting (D11d). `"light dark"` alternates between light and dark. Uses `contrast`, `light_mode`, and `dark_mode` icons and localized text such as “Theme: light. Click for dark.” Takes precedence over `cycle`. |
| `split` | boolean | false | — | With menu, split the control into a labeled primary action (press) and a square arrow of the same height named “More options: &lt;label>.” The arrow opens an end-aligned menu below it. There are two Tab stops. On the arrow, Enter, Space, and ArrowDown open the menu at the first item. ArrowUp opens at the last. Escape closes it and restores focus to the arrow. The adjoining parts have square inner corners and a 1 px seam. Supported for default primary and regular outline. Other styles or destructive buttons fall back to a menu button with one console warning. Omit the main action from the menu. With no menu entries, split renders a regular button. |
| `aria-label` | string | empty | — | Accessible name, required for a button without a label. |
| `cycle` | list | `[]` | For example `[{"value":"off","label":"off","icon":"repeat"},{"value":"all","label":"all tracks","icon":"repeat","pressed":true},{"value":"one","label":"one track","icon":"repeat_one","pressed":true}]` | Cycle through a list of `{value, label, icon, pressed?}` entries (D11d). `value` identifies the current entry. The accessible name and icon describe the current value, such as “Speed: 1.5×.” The tooltip gives the current and next values. Activation politely announces the new value, then emits `change` with `{previous, value, item}`. Combining a cycle with `pressed` or `text-pressed` ignores those attributes and logs one warning. |
| `menu` | list | `[]` | — | Menu entries in sf-menu-context format: {id, text, icon?, caption?, shortcut?, disabled?, status?}, plus separators and headings. With menu alone, activation opens a menu instead of emitting press. The button exposes aria-haspopup="menu" and aria-expanded and adds expand_more at the end unless icon-end is set. Selecting a row emits select {id, entry}. Ignored with href or a cycle, with one console warning. |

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
| `sf-button-press` | empty object | Activation by click, Enter, or Space on the button or link, or a key from `shortcut-listen`. Not emitted while disabled or loading. |
| `change` | `{ previous: string, value: string, item: object\|null }` | A cycle button (`cycle` or `theme-cycle`) advanced after user activation. Fires on the element after `press` and bubbles. Theme cycles emit it after applying the theme. Regular buttons do not emit it. |
| `sf-button-select` | `{ id: string\|null, entry: object\|null }` | The user selected a menu item (menu or split). The menu closes and focus returns to its trigger. Fires on the component, bubbles, and crosses the shadow boundary. The menu’s own sf-menu-context-select stays inside. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-button>`, contract `smart.button` version `1.20.0` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. The component may change in future releases. Its behavior is documented and tested in its own scenario. Product integration has yet to be verified. |
| Before the code loads | No placeholder. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a button. Provide a label or `aria-label` where possible. Keyboard controls: `Tab`, `Enter`, `Space`, `↓`, `↑`, and `Esc`. |
| [Layout document](/en/guide/layouts/building/smart-component/#declarative-contract) | `smart.button` node. Properties are the attributes listed above except `root-class`, `root-style`, `cycle`, and `menu`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/button` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-button` |

### Developer notes

**Data attributes.** The host forwards `data-*` attributes to the inner button, which owns dimensions, focus, and activation. An attribute removed only from the inner button returns on the next render. Use `removeHostDataAttribute` to remove it.

```js
const inner = panel.querySelector('[data-action="save"]'); // inner button
const tag = inner.closest('sf-button');                    // custom element
tag.dataAttributes.action;                                 // 'save'
```

**Button value.** The host’s `value` property contains a button settings object. Form submission uses the `value` attribute.

```js
const tag = document.querySelector('sf-button');
tag.value;                 // {size: '1', appearance: 'default', …}
tag.getAttribute('value'); // 'save' — submitted with the form
```

**Other attributes.** Attributes outside the reference, such as `title` and `aria-describedby`, are copied to the inner button. Documented attributes, `class`, `style`, `id`, and `slot` stay on the host.

## See also

- [Icon buttons](/en/smart/actions/icon-buttons/) for an icon-only action.
- [Segmented control](/en/smart/actions/segmented/) for choosing one option from buttons or segments.
- [Class-based buttons](/en/components/actions/buttons/) for the same control in static markup.
- [Spinner](/en/smart/feedback/spinner/) for the page’s spinner style.
- [Keyboard keys](/en/components/content/kbd/) for shortcut keycaps.
- Recipes: [Choice cards](/en/recipes/find/choice-cards/), [Row selection and bulk actions](/en/recipes/remove/bulk-actions/), [Record card](/en/recipes/edit/record-card/), [Copying](/en/recipes/notify/copy/), [Bottom of a list](/en/recipes/find/list-bottom/), [Dialog with a form](/en/recipes/edit/dialog-form/), [Checkout](/en/recipes/edit/checkout/), [Brand colors and themes](/en/recipes/edit/brand-theme/), [List toolbar](/en/recipes/find/list-toolbar/), [Getting started](/en/recipes/progress/onboarding-checklist/), [First paint](/en/recipes/progress/first-paint/), [Hero sections and promotions](/en/recipes/decorate/hero-and-promo/), [Empty state and first action](/en/recipes/progress/empty-state/), [Saving and form errors](/en/recipes/edit/save-and-errors/), [Record list](/en/recipes/find/resource-list/), [Notification list](/en/recipes/notify/notifications/), [Deletion](/en/recipes/remove/delete/), [Filters in a drawer](/en/recipes/find/filter-drawer/), and [Settings form](/en/recipes/edit/settings-form/).
