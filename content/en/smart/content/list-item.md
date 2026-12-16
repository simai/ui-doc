---
title: "List item"
description: "Define a dropdown option or a reusable list row with a label, supporting text, selection, and reordering."
---

# List item

:badge[sf-list-item]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

A list item defines one [dropdown](/en/smart/navigation/dropdown/) option with a value, label, and presentation: text, icon, checkbox, avatar, or color swatch. The dropdown owns the list, focus, selection, and form value. Admin pages, chat, and editors can use the same component as a row with supporting text, selection, keyboard interaction, and reordering inside `sf-sortable`. See [Standalone list row](#standalone-list-row).

## Example

:::example {id="smart-components/list-item/overview" label="Options with icons and colors" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

## Markup

Place `<sf-list-item>` directly inside `<sf-dropdown>`. Set `text` for the label and `value` for the machine-readable value:

```html
<sf-dropdown name="owner" label="Assignee" placeholder="Select an assignee">
  <sf-list-item value="anna" kind="avatar" text="Anna Belova" avatar-image-url="/team/anna.jpg"></sf-list-item>
  <sf-list-item value="ivan" kind="avatar" text="Ivan Petrov" avatar-image-url="/team/ivan.jpg"></sf-list-item>
</sf-dropdown>
```

The dropdown reads option attributes before its first render and builds the list from them. `value` is submitted with the form and included in the dropdown’s `change` event. Without `value`, `text` supplies the value. `text` also supplies the visible label and accessible name. `group` collects consecutive options under one heading.

Outside a dropdown, an item without `interactive` or `sortable-item` is a static row with no role, focus, or click behavior. Use an appropriate control for a button, link, or standalone checkbox.

## Variants

### Row appearance

`kind`, `text`, `icon` • [reference](#attributes)

Set `kind` to choose a variant:

- `text` displays just the label (default).
- `icon` inserts the symbol named by `icon` before the label.
- `checkbox` shows a checkmark reflecting selection.
- `avatar` shows the image from `avatar-image-url` with the name from `avatar-title` (defaults to `text`).
- `color` shows a swatch styled with a background utility in `color-class`, such as `bg-error`.

`kind` applies both inside and outside a dropdown.

:::example {id="smart-components/list-item/kinds" label="Five row variants"}
:::

### Size

`size` • default `1` • [reference](#attributes)

Set `size` to `1/3`, `1/2`, `1`, `2`, or `3`. Otherwise the item takes its dropdown’s size. A single-line row matches the height of a control at that size.

:::example {id="smart-components/list-item/sizes" label="Sizes from 1/3 to 3"}
:::

### Supporting text

`supporting`, `text`, `icon` • [reference](#attributes)

Set `supporting` or provide a child with `slot="supporting"` for a second line under the title. It uses a smaller text size: 1/3 for row sizes 1/3 and 1/2, 1/2 for size 1, 1 for size 2, and 2 for size 3. The row grows by that line’s height. Supported variants are `text`, `icon`, and `checkbox`.

:::example {id="smart-components/list-item/supporting" label="Supporting text"}
:::

## States

### Selected

`selected` • [reference](#attributes)

`selected` marks an initially selected option. In a standalone list, a selected row gets `aria-current="true"`.

:::example {id="smart-components/list-item/state-selected" label="Selected row"}
:::

### Disabled

`disabled` • [reference](#attributes)

`disabled` prevents selection. Arrow keys skip disabled rows.

:::example {id="smart-components/list-item/state-disabled" label="Disabled row"}
:::

## Behavior

### Standalone list row

Outside a dropdown, `<sf-list-item>` serves as a reusable row for messages, conversations, editor blocks, or records. Its `leading`, `text`, and `trailing` areas match those of a dropdown option. Standalone interaction features are disabled inside dropdowns to preserve option behavior.

| Attribute | Behavior |
|:---|:---|
| `interactive` | An actionable row with hover, keyboard focus, `selected` styling, a pointer cursor, and the `sf-list-item-open` event. |
| `sortable-item="<id>"` | An item in the surrounding `sf-sortable` list, with a drag handle and the supplied row ID. |
| `pinned` | A fixed row in a sortable list. It reserves the handle’s space so its text aligns with movable rows. |

:::example {id="smart-components/list-item/rows" label="Rows" preview=sandbox log="sf-list-item-open" log_console=true log_open=false}
:::

### Keyboard

**One `Tab` stop per list.** Interactive and movable rows share one Tab stop within the nearest `sf-sortable`, `[role="listbox"]`, `[role="list"]`, or `[data-sf-list]`, falling back to their parent. `Tab` returns to the last focused row, then falls back to the selected row or the first row. Up, Down, `Home`, and `End` move between enabled rows. A control in `trailing` has its own `Tab` stop. To keep a single stop, set `tabindex="-1"` on that control and provide another way to perform its action, such as a context menu.

### Reorder rows

Space or `Enter` picks up a row, arrow keys move it, and Space or `Enter` drops it. Because `Enter` controls reordering, click a movable row to activate it. The handle appears on hover and focus and stays visible on touchscreens. Its space is always reserved. A host that rerenders on `sf-sortable-move` reorders the actual `sf-list-item` elements.

## Accessibility

- Inside a dropdown, each item receives `role="option"`, `aria-selected`, and `aria-disabled`. `text` supplies its accessible name. Set `aria-label` if the visible label is abbreviated or ambiguous.
- The dropdown handles keyboard input. Arrows move between options, `Home` and `End` move to the first and last, `Enter` and Space select, and `Escape` closes the list.
- Icons, avatars, swatches, and checkboxes are decorative and have no separate `Tab` stops. Keep links, buttons, and inputs outside an option so selection is its only action.
- Name each option in words so users can distinguish swatches without relying on color.
- In standalone lists the list itself owns the role. Selected rows receive `aria-current="true"` and disabled rows `aria-disabled="true"`. Keyboard focus adds an inset row outline.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `value` | string | empty | — | Row ID: the machine-readable value consumed by the parent `sf-dropdown` and the ID sent in an open request. |
| `kind` | string | `text` | `text`, `icon`, `checkbox`, `avatar`, `color` | What the list item carries: plain text, an icon, a checkbox, an avatar or a colour. |
| `size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | The row's size on the ladder: its text, its picture and its height (one line the size's control height; two lines the next size's). |
| `text` | string | empty | — | The row's title. |
| `icon` | string | `person` | — | The glyph at the start of an icon row (a Material Symbols name). |
| `disabled` | boolean | no | — | Makes the row unavailable: it takes the disabled ink and does not answer a press. |
| `color-class` | string | `bg-tertiary` | — | The background utility of a colour row's mark, such as bg-success. |
| `avatar-image-url` | string | empty | — | The picture of an avatar row; empty draws the placeholder. |
| `avatar-title` | string | empty | — | Avatar row title. Defaults to text when empty. |
| `supporting` | string | empty | — | Supporting text beneath the title. |
| `interactive` | boolean | no | — | Interactive row with a shared list Tab stop. Open by clicking or pressing Enter. |
| `sortable-item` | string | empty | — | Row ID within the enclosing `sf-sortable` list. Displays a drag handle. |
| `pinned` | boolean | no | — | Fixed `sf-sortable` row. Reserves space for the absent handle. |
| `divided` | boolean | no | — | An inset line under the row, from its text to its end edge, none under the last row of its list (owner decision C148 (4)); off, rows have no line between them |
| `lines` | string | `1` | `1`, `2` | How many lines the title takes before its ellipsis: 1, or 2 for records and documents whose names differ at the end (owner decision C148 (5)); the supporting line is always one line, and a cut title is the row's tooltip |
| `checked` | boolean | no | — | Ticks the row's checkbox (a checkbox row, or an option row of a multiple list); selected ticks it as well. |
| `selected` | boolean | no | — | The row is the chosen one: it takes the selected look, an option row says aria-selected, a row of a roving list aria-current, and its checkbox is ticked. |
| `aria-label` | string | empty | — | Accessible name of an option row or of a row in a roving list, in place of its text; an option row also shows it as its tooltip. Empty: the text names it. |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute maps to its camelCase element property, such as `icon-start` to `iconStart`. `template` maps to `templateName` and `value` maps to `itemValue`.

### Methods

The component exposes no public methods.

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-list-item-open` | `{ id: string, trigger: "pointer" \| "keyboard" }` | Dispatched when the user clicks an interactive row or presses Enter on it. The open request includes `{id}`, where id is the row value. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-list-item>`, contract `smart.list-item`, version `1.7.1` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Used in products and subject to change in future releases. |
| Before the code loads | While the code loads, a line skeleton occupies the component’s space. The server sets `data-sf-skeleton="line"`. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | No explicit screen reader role. Provide a label or `aria-label`. Keyboard: `↓`, `↑`, `Home`, `End`, `→`, `←`, `Enter`, `Space`, `Esc`. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/list-item` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-list-item` |

## See also

- [Dropdown](/en/smart/navigation/dropdown/) — owns the list options.
- [Class-based dropdown](/en/components/navigation/dropdown/) — list item classes.
