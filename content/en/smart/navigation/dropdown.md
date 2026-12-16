---
title: "Dropdown"
description: "Select one or more values from a searchable list with grouped items and a grid layout."
---

# Dropdown

:badge[sf-dropdown]{value=1.25.3 variant=outline scheme=on-surface size=1/2}

Use a dropdown to select one or more values from a searchable list. It suits more choices than fit comfortably in [radio buttons](/en/smart/forms/radio/) or [checkboxes](/en/smart/forms/checkbox/), or when selected values should appear as tags.

For static markup without JavaScript, see [class-based dropdowns](/en/components/navigation/dropdown/).

## Example

:::example {id="smart-components/dropdown/overview" label="Selection" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## Markup

Give the field a name, label, and options as child [list items](/en/smart/content/list-item/).

```html
<sf-dropdown name="status" label="Status" placeholder="Select a status">
  <sf-list-item value="open" text="Open"></sf-list-item>
  <sf-list-item value="done" text="Done"></sf-list-item>
</sf-dropdown>
```

The submitted value uses the machine-readable `name`. The user sees `label`. Use `placeholder` to prompt a selection, while keeping the label. Use `search-placeholder` for the search field inside the open list. It defaults to “Search” in the page language.

Setting `aria-label` on `<sf-dropdown>` overrides the visible label as its accessible name. Use it only when an adapter requires a separate name, and preserve the localized meaning of `label`. To visually hide a toolbar label, handle it in the compact toolbar’s layout.

Alternatively, pass an `options` array as a property instead of adding `sf-list-item` children.

Use `help` to add a question mark beside the label without increasing its height. Its name includes the subject, such as “More about: Delivery zone.” Use `hint` for a help line below the field.

## Variants

### Field appearance

`appearance` • default `bordered` • [attribute reference](#attributes)

Use `appearance` to choose `bordered` (default for fields), `filled`, or `band` for a full-width gray strip without a border.

:::example {id="smart-components/dropdown/appearance" label="Outlined and filled fields"}
:::

### Selection display

`multiple`, `mode` • [attribute reference](#attributes)

Enable `multiple` for multiple values. Use `mode="tag"` to display selections as tags or `select` (default) for a line of labels.

In multiple selection, each option has a checkbox so color alone does not indicate selection. An item with an icon, color swatch, or avatar shows that visual in place of its checkbox.

:::example {id="smart-components/dropdown/mode" label="Selection display"}
:::

### Size

`size` • default `1` • [attribute reference](#attributes)

Choose `size` of `1/2`, `1` (default), or `2` to match other form fields.

:::example {id="smart-components/dropdown/sizes" label="Sizes 1/2, 1, and 2"}
:::

### Density

`data-sf-density` • [density](/en/guide/size-and-type/density/)

In compact density (`data-sf-density="compact"` on the root of a screen or
panel), the field and list items move down one step together with buttons and fields. There is no separate
density attribute; an explicit `size` takes precedence over density. On phones both
samples look the same: density does not apply there.

:::example {id="smart-components/dropdown/density" label="Regular and compact" preview=inline}
:::

### Item grid

`layout`, `columns` • [attribute reference](#attributes)

Use `layout="grid"` for several items per row and set their number with `columns`. A tall grid scrolls within the height set by `--sf-dropdown--grid-height`. Each cell matches a field of the same size. A grid with its own trigger is as wide as its columns. Each cell displays the item’s image, while its label remains searchable and appears on hover. This works well for selecting among many icons.

:::example {id="smart-components/dropdown/grid" label="Item grid"}
:::

### Groups

`options` • [attribute reference](#attributes)

Group items using `group` in `options` or as an attribute on `sf-list-item`. Consecutive items with the same group appear under one heading, dividing a long list into sections without repeating their names.

:::example {id="components/dropdown/groups" label="Grouped items"}
:::

### Custom trigger

The standard trigger looks like a field with a border, selected text, and a chevron. To open from another control, such as a plus button on a group header or an icon button, place it in `slot="trigger"`. The dropdown handles activation and leaves the custom trigger’s appearance to its owner. The list then uses its own width.

:::example {id="components/dropdown/trigger" label="Dropdown with an icon button trigger"}
:::

## States

### Selected

`value` • [attribute reference](#attributes)

Set `value` to the selected machine-readable value. The field displays the corresponding label.

:::example {id="smart-components/dropdown/state-selected" label="Field with a selected value"}
:::

### Disabled

`disabled` • [attribute reference](#attributes)

Set `disabled` to prevent opening the list.

:::example {id="smart-components/dropdown/state-disabled" label="Disabled field"}
:::

### Required

`required` • [attribute reference](#attributes)

Set `required` to require a selection in the form.

:::example {id="smart-components/dropdown/state-required" label="Required field in a form"}
:::

### Help beside the label

`help` • [attribute reference](#attributes)

Put optional guidance behind the question mark after the label. Activate it to read the explanation.

:::example {id="smart-components/dropdown/help" label="Question mark beside the label"}
:::

### Error

`invalid`, `error-message` • [attribute reference](#attributes)

Errors match the [input field](/en/smart/forms/inputs/#error) pattern. The border uses the error color (or the background for filled fields), and a field message appears below without an error icon. The page controls the state through `invalid` and `error-message` or `setError({message})`. Pass an empty message to clear it. In the example, press Save without a status, then select one to clear the error.

:::example {id="smart-components/dropdown/state-error" label="Error status" preview=sandbox log_console=true log_open=false}
:::

## Behavior

### Value and event

The `value` property returns a string: one machine-readable value, comma-separated values for `multiple`, or an empty string when nothing is selected. Assign a string or string array to select matching items. There is no clear button. Set `value = ''` to clear programmatically without a `change` event. Assigning a new `options` array redraws the list and preserves selections still present.

Selecting an item or removing a tag emits a bubbling `change` event. Its `event.detail` contains the following fields.

| Field | Contents |
|:---|:---|
| `value` | Activated item’s value, or an empty string after removing a tag |
| `label` | Activated item’s label, or an empty string after removing a tag |
| `values` | All selected values after the change |
| `item` | Activated item’s data, or `null` after removing a tag |
| `root` | The `<sf-dropdown>` element |
| `multiple` | `true` if multiple selection is enabled |

Because `root` is a live element, `JSON.stringify(event.detail)` fails on a circular structure. Extract data fields such as `value`, `label`, and `values` for storage or transmission.

```js
field.addEventListener('change', (event) => {
  const {value, label, values, multiple} = event.detail;
  save(multiple ? values : value);
});
```

Read the full selection after a change from `event.detail.values` or `event.target.value`. Selecting the current item again in single-select mode emits no `change`. In multiple selection, it deselects the item and emits `change`.

Only the component emits `change` from the host. It stops its internal search field’s native `change`. A listener on an ancestor such as a form also receives other fields’ events, so check `event.target`.

The `selectedOptions` property returns selected item data, in the same form as `event.detail.item`. The `triggerText` property returns their labels separated by commas, matching the display. In `mode="tag"`, it is empty because the tags show the selection.

```js
const view = document.querySelector('sf-dropdown[name="view"]');
view.addEventListener('change', (event) => {
  applyView(event.detail.values);
});
view.value = 'archived';
```

### Dropdown inside a panel or dialog

An open list handles `Escape`. The shared `data-sf-popover-open` marker on the page root tells a sidebar, modal, or record panel to leave that press to the list. The first press closes only the list. A second closes the surrounding panel or dialog.

## Usage

### Language in profile settings

In a settings form, use a field for language selection. A searchable list can hold any number of languages. Name each in its own language so users recognize it even if they cannot read the current interface. On `change`, call `SF.language.use(value)` and persist the choice in the page. SIMAI Framework does not remember it automatically.

For the same field without custom code, use [Language selector](/en/smart/navigation/language/) with `mode="field"`. It calls `SF.language.use()` and can persist the choice with `remember="site"`.

:::example {id="smart-components/dropdown/language" label="Language"}
:::

## Accessibility

- Give each dropdown an accessible name with a visible `label` or `aria-label`. A `placeholder` alone provides no name.
- The trigger is one `Tab` stop. Arrow keys open the list and move between items. `Home` and `End` go to the first and last items. `Enter` or `Space` selects. `Escape` closes the list and restores focus to its trigger, leaving a surrounding sidebar or dialog open.
- The search field preserves normal `Home` and `End` behavior when editing text.
- Use a named button in `slot="trigger"`. Give an icon-only trigger an `aria-label`.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `appearance` | string | `bordered` | `filled`, `bordered`, `band` | How the field looks: bordered (the default, the field look of every field, FM-9) or filled; band: a grey band across its place with no frame and no radius, the height of a dropping panel's search header (48, 44 on a phone), a hairline under it, its text and chevron where the open list's rows put theirs, grey under the pointer (darker), with the list open and after a choice; --sf-dropdown-background-color tints it, --sf-dropdown-band-edge lets it reach past its place (a sheet's inset). outlined, the former name of bordered, draws the same until 2027-01-01 (a dated alias, noted in SF.deprecations and said once per page in the console). |
| `columns` | number | `6` | — | How many options a row holds in the grid layout. Ignored in a list. |
| `disabled` | boolean | false | — | — |
| `error-message` | string | empty | — | The text shown under the field while it is invalid, in the error color, in the field-message style; it is the trigger's error message for assistive technology (aria-describedby, aria-errormessage). |
| `invalid` | boolean | false | — | Marks the choice as wrong: the error border (filled: the error fill), aria-invalid on the trigger and error-message under the field. No error icon is drawn. |
| `label` | string | empty | — | — |
| `hint` | string | empty | — | The help line under the field, as sf-input's hint (field parity): the hint's ink, a step below the value, and the trigger's description (aria-describedby); on an error the error message takes its place. |
| `help` | string | empty | — | Explanation behind a question mark (`sf-help-mark`) after the label, styled one step below the value, like the label. The row keeps its height. The mark’s accessible name includes the label. Empty hides the mark. |
| `layout` | string | `list` | `list`, `grid` | How the options are laid out. A list is one option a row; a grid puts several in a row, which is the only way a hundred glyphs can be looked at -- a column of them is a column nobody scrolls to the end of. In a grid an option shows its picture and keeps its text as the name a search reads and a pointer sees. |
| `list-width` | string | `field` | `field`, `list`, `trigger` | How wide the open list is. field: at least the field and up to the list's step by its longest option. list: the list's step (--sf-popup-list-max-width) whatever the field, for a list opened from a narrow button such as a filter's; never narrower than the field, never wider than the screen. trigger (FF-10): exactly the trigger's width, edges flush with it -- the field's or a trigger handed in -- for a trigger as wide as its place, such as the filter window's condition band. |
| `mode` | string | `select` | `tag`, `select` | — |
| `multiple` | boolean | false | — | Allow several values while preserving their serialized selection order. Tag mode is multiple by default. |
| `name` | string | empty | — | Native form field name for the selected machine value. |
| `placeholder` | string | — | — | Text displayed with no selection. Defaults to localized “Not selected.” The value stays empty until the user chooses an option. |
| `portal` | boolean | true | — | Anchor the popup with the shared Framework positioning (SF.Position): native top layer, flip, shift and viewport-limited height. On by default; portal="false" keeps the in-flow list. |
| `required` | boolean | false | — | — |
| `search` | boolean | true | — | — |
| `search-placeholder` | string | — | — | Empty: the text of the page's language ("Search" in English). |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | The step of the field ladder, as sf-input's (1/3, 1/2, 1, 2, 3): the field as tall as sf-input, sf-button and sf-button-icon of the size (28 / 32 / 40 / 48 / 56 on a desktop), the value on the size's text, the label, help and message a step below, the open list's rows a control of the size. |
| `width` | string | empty | empty, `short`, `medium`, `long` | How wide the field is, by the value it is made for: short, 20 characters of the width ladder (--sf-field--width-short; a date, a number, a code), medium, 28 (a name, a phone), or long, 44 (a path, an e-mail, an address). The field is at most that wide and the container's width below it; the characters follow the text size, the density and the phone (160 / 224 / 352 px at text 16, 140 / 196 / 308 compact and on a phone). Empty, the default: the container's whole width. |
| `value` | string | empty | — | Selected machine value, or a comma-separated list of values for multiple selection. |
| `aria-label` | string | empty | — | — |
| `options` | array | `[]` | — | Options given as data instead of as sf-list-item children: [{value, label, type?, size?, icon?, selected?, disabled?, colorClass?, avatarImageUrl?, avatarTitle?, ariaLabel?, group?, color?, dot?, ink?}]. dot names a status color -- primary, tertiary, info, success, warning, error or neutral -- drawn as sf-dot's 8 px disc before the name. ink names an ink for the name, error (the filter window's excluding conditions). A string or a number is taken as both the label and the value. label is the option's name, as in sf-input-choice and sf-input-lookup; text, its first spelling, is still read until 2027-01-01 and noted in SF.deprecations. A parent that renders this dropdown from a template passes its options this way, because capturing child elements means removing them, and the parent can then no longer put a changed list back. Options carrying the same `group`, one after another, are drawn under one heading, so a long list says where each stretch of it comes from instead of repeating that in every row. |
| `inherited-value` | string | empty | — | The option value (values joined by commas when several may be chosen) the field falls back to while nothing is chosen. Its options' labels are shown as inherited, in the placeholder's ink with an “inherited” marker, never as a choice: the form value stays empty. Once something is chosen, a reset button returns it here. Select mode; a tag-mode field does not draw it. |
| `inherited-text` | string | empty | — | Marker shown while an inherited value applies. Defaults to localized “inherited.” |
| `reset-label` | string | empty | — | Accessible name of the button that restores the inherited value. Defaults to localized “Reset to inherited.” |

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
| `openDropdown()` | object | Opens the option list unless the control is disabled or already open. Returns the element. |
| `closeDropdown()` | object | Closes the option list and clears the search text. Returns the element. |
| `toggleDropdown()` | object | Closes the list when open, opens it otherwise. Returns the element. |
| `setError(args: object)` | object | Show an error message and the invalid state, or clear both with an empty message. Writes error-message and invalid and sets the custom error the form will not submit over. Returns the element. |
| `resetToInherited()` | boolean | Returns the field to its inherited value, as the reset button does: fires the cancellable sf-field-reset, then empties the own value and focuses the control. Returns whether it was reset (false without an inherited value, without an own value, while disabled or readonly, or when the event was prevented). |

### Events

Events fire on the element and bubble. Event names use the [shared vocabulary](/en/guide/smart-components/names/). For base element events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `change` | `{ value: string, label: string, values: array, item: object, multiple: boolean }` | The selection changed; dispatched on the host. The name to bind. |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | The person pressed the reset back to the inherited value. The event of the trait field-inherit@1: one name for every field of the family, so a form hears them all at once and tells them apart by detail.tag. Fired before the field is emptied and cancellable: preventDefault keeps the value. When it is not prevented the field empties, says so with its ordinary change, shows the inherited value again and takes focus back. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-dropdown>`, contract `smart.dropdown` version `1.25.3` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. May change in future releases. Documented and tested in its own scenario, with product verification pending. |
| Before the code loads | No skeleton. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Exposed as a combobox. Supply a label or `aria-label`. Supports `Tab`, `↓`, `↑`, `Home`, `End`, `PageDown`, `PageUp`, `Enter`, `Space`, and `Esc`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/dropdown` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-dropdown` |

## See also

- [Context menu](/en/smart/navigation/context-menu/) shows actions for an element.
- [List item](/en/smart/content/list-item/) supplies an option.
- [Class-based dropdowns](/en/components/navigation/dropdown/) provide the same field in static markup.
- Recipe: [Dialog with a form](/en/recipes/edit/dialog-form/)
