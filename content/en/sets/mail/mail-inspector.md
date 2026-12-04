---
title: "Email inspector"
description: "Render the email editor’s heading, actions, breadcrumb trail, tabs, sections, and fields from application data."
---

# Email inspector

:badge[sf-mail-inspector]{variant=outline scheme=on-surface size=1/2} :badge[1.1.5]{variant=outline scheme=on-surface size=1/2}

The inspector is the right-hand column of the email editor. It lets the user configure the selected block through a form with a heading, actions, breadcrumb trail, tabs, sections, and editor fields. The application supplies the form, including each field’s value, error, hint, and placeholder in the user’s language. It handles storage, email data, path rules, and validation. `<sf-mail-inspector>` reports the user’s actions and displays the updated form the application returns.

**Part of the `mail` set.** This component ships separately from the SIMAI Framework release in [SIMAI Mail](/en/sets/mail/) (`simai/ui-mail`, npm `@simai-studio/mail`) under the [Pro license](/en/sets/licence/). See the [Mail set release](/en/sets/mail/#set-release) for component versions.

## Example

:::example {id="smart-components/mail-inspector/overview" label="Button with all field types"}
:::

## Markup

The markup needs only the tag and its attributes. A script supplies data in the user’s language through properties.

## Variants

### Email tabs with fields on the first tab

:::example {id="smart-components/mail-inspector/letter" label="Email tabs with fields on the first tab"}
:::

### List item path and parent

:::example {id="smart-components/mail-inspector/item" label="List item with a breadcrumb trail and a parent level"}
:::

## Behavior

### Data

```js
panel.setAttribute('heading', 'Button');
panel.setAttribute('heading-icon', 'smart_button');
panel.setAttribute('form-key', 'b7');        // ID of the block that owns this form
panel.headActions = ['duplicate', 'delete']; // or ['replace'] for the header and footer
panel.levels = [{text: 'Button'}, {text: 'Advanced'}];
panel.notice = {text: 'Email settings contain the subscription reminder and unsubscribe link.', action: 'Open email settings'};
panel.sections = [
  {key: 'button:content', title: 'Content', fields: [
    {kind: 'text', path: '/text', label: 'Text', value: 'Learn more', required: true},
    {kind: 'link', path: '/url', label: 'Link', value: 'htt', placeholder: 'https://', error: 'Enter an https:// URL'},
  ]},
  {key: 'button:look', title: 'Appearance', fields: [
    {kind: 'select', path: '/tone', label: 'Tone', value: '', options: [{value: '', text: '— none —'}, {value: 'accent', text: 'Accent'}]},
  ]},
];
```

A field’s `path` identifies it in events. The component treats the path as opaque. Pass a new array for the form so the component recognizes the host’s response.

### Fields

Shared fields: `kind`, `path`, `label`, `value`, `error`, `hint`, `placeholder`, `required`, `disabled`.

| `kind` | Control | Additional properties |
|:---|:---|:---|
| `text` | `sf-input` | `inputmode`, `inheritedValue`, `ariaLabel` |
| `multiline` | `sf-input-textarea`, grows from two to twelve lines | `inheritedValue`, `ariaLabel` |
| `link` | `sf-input` for a URL | Same as `text` |
| `number` | `sf-input` with a numeric keyboard | Same as `text`. Use `inputmode: 'decimal'` for a price. |
| `select` | `sf-dropdown` | `options: [{value, text}]`. `value: ''` selects none. |
| `switch` | `sf-switch` | Boolean `value` |
| `group` | Fields under one label, for example a price | `rows: [[field, field], [field]]`. A two-field row displays the fields side by side. |
| `image` | `sf-input-image` | `value: {value, label, mime, size, href}` or `null`, `accept`, `emptyText`, `ariaLabel`, `choices: [{value, text}]`, `chooseLabel`, `choosePlaceholder` |
| `items` | A list built with `sf-sortable` | `items: [{label, problem, fields}]`, `open`, `min`, `max` |

`hint` appears as text below the field, so a screen reader can also announce an inherited brand value. Use `inheritedValue` for the brand value of an empty field.

### Text being edited

The component emits the raw text in `change`. The host validates it. If rejected, pass `error` for that field. The field retains what the user typed until the error clears. A rerender preserves focus and caret position and skips writing to the focused field entirely. When the user leaves a field without an error, it shows the host value. The host does not need to echo each keystroke in `value`. To keep a draft when the user switches to another block and back, pass the draft as `value` together with `error`.

`form-key` identifies the form. Changing it rebuilds the form and clears the previous draft, so one block’s `/title` field cannot pick up another block’s text.

### Sections

A single section displays fields without a heading. For multiple sections, the component manages expansion as a presentation state, emits `toggle`, and keeps the closed keys in `closedSections`. State follows the section key: `button:look`, for example, remembers the same collapsed state for every button. A host that persists this preference can pass the list back.

### Host tabs and panels

Pass `tabs: [{id, label, slot}]` and use `tab` to identify the active tab. The component updates `tab` and emits an event when the user selects one. The host can select another tab. A tab without a `slot` shows the form (`sections`). A tab with a `slot` shows an editor panel supplied by the host, such as Brand, Images, or Versions.

```html
<sf-mail-inspector id="panel">
  <div slot="brand" class="brand-panel">…</div>
</sf-mail-inspector>
```

Replace a panel with `panel.setSlot('brand', node)`.

### Breadcrumbs and Escape

`levels` lists the hierarchy from top to bottom, ending at the current location. Two or more levels form a breadcrumb trail. A single level uses only the heading. In the form, Escape requests the parent of the last level. With one level, `index` is `-1`, meaning the parent of the displayed hierarchy, for example from a block to email settings. Without levels, Escape is ignored. An open dropdown, menu, dialog, or drag operation handles Escape first.

### Image

The image field performs no upload. On `attach`, the host stores the file and returns the saved `value`. If rejected, return the previous `value` and `error` to restore the old image. Trying to remove a required image restores it with an explanation and emits no event. The component also explains unsupported image formats. Selecting from `choices` emits `change` with the selected value.

### Events

| Event | When it fires | `detail` |
|:---|:---|:---|
| `change` | A field changed. `typed` indicates keyboard input. The component emits its native-named event on the host element. Individual fields’ `input` and `change` events stay inside. | `{path, value, typed}` |
| `sf-mail-inspector-attach` | A file was selected or dropped on the image field. | `{path, files}` |
| `sf-mail-inspector-detach` | Remove was selected for an optional image. | `{path}` |
| `sf-mail-inspector-toggle` | A section opened or closed. | `{key, open}` |
| `sf-mail-inspector-level` | A breadcrumb was selected or Escape was pressed. | `{index}` |
| `sf-mail-inspector-tab` | A tab was selected. | `{id}` |
| `sf-mail-inspector-notice-action` | The notice action button was pressed. | `{}` |
| `sf-mail-inspector-duplicate` | Duplicate beside the heading was pressed. | `{}` |
| `sf-mail-inspector-delete` | Delete beside the heading was pressed. | `{}` |
| `sf-mail-inspector-replace` | Change variant beside the heading was pressed. | `{}` |
| `sf-mail-inspector-item-toggle` | An item was expanded or collapsed. The host passes the updated `open` value back. | `{path, index, open}` |
| `sf-mail-inspector-item-add` | Add item was selected. | `{path}` |
| `sf-mail-inspector-item-move` | Drag an item, use Alt+Arrow, or choose a move from ⋯. | `{path, from, to}` |
| `sf-mail-inspector-item-duplicate` | Select Duplicate from ⋯. | `{path, index}` |
| `sf-mail-inspector-item-delete` | Select Delete from ⋯. | `{path, index}` |

### Actions

| Action | Behavior | Result |
|:---|:---|:---|
| `duplicate`, `delete`, `replace` | Same as the button beside the heading. | `applied`; `refused unknown` |
| `level-up` | Same as Escape. | `applied`; `refused top` |
| `go-to-level {index}` | Same as clicking a breadcrumb. | `applied`; `refused unknown` |
| `open-tab {id}` | Request a tab. | `applied`; `refused unknown` |
| `toggle-section {key}` | Same as clicking a section heading. | `applied`; `refused unknown` |
| `item-toggle {path, index}` | Expand or collapse an item. | `applied`; `refused unknown` |
| `item-add {path}` | Same as Add item. | `applied`; `refused unknown`, `full` |
| `item-move {path, index, to}` or `{path, index, by}` | Request a move. | `applied`; `refused unknown`, `unchanged` |
| `item-duplicate {path, index}` | Request a copy. | `applied`; `refused unknown`, `full` |
| `item-delete {path, index}` | Request deletion. | `applied`; `refused unknown`, `least` |
| `focus-item {path, index}` | Focus the item after rendering. | `applied`; `refused unknown` |

## Accessibility

On an item’s disclosure control, Enter and Space expand it, Alt+Arrow moves it and announces its position in a status region, and Shift+F10 opens ⋯. After a list action, focus moves to the affected item once the host passes back the updated list. Each ⋯ button names the item, for example “Item actions: &lt;title>,” so two items are distinguishable by ear.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `heading` | string | empty | — | Inspector heading naming the object being edited, in the user’s language. |
| `heading-icon` | string | empty | — | Icon before the heading. |
| `form-key` | string | empty | — | Form owner, such as a block id. Changing it rerenders the form and discards text entered for the previous one. |
| `tab` | string | empty | — | Active tab id. Defaults to the first tab. |
| `levels` | array of objects | `[]` | — | Breadcrumb trail from top to bottom: [{text}]. The last level is the current location. A trail is shown for two or more levels. With one level, Escape still requests its parent. |
| `head-actions` | array | `[]` | — | Ordered actions beside the heading: any of duplicate, delete, and replace. |
| `notice` | object | `{}` | — | Notice below the heading: {text, action}. Supplying action adds a button with that label that emits notice-action. |
| `tabs` | array of objects | `[]` | — | Tabs: {id, label, slot}. A tab with slot shows the host panel in that slot. Without a slot, it shows the form (sections). If empty, show the form without tabs. |
| `sections` | array of objects | `[]` | — | Form sections: {key, title, fields}. A single section shows its fields without a disclosure control. A field has {kind, path, label, value, error, hint, placeholder, required, disabled, ...}. See x-registry.contracts.field for each type. |
| `closed-sections` | array | `[]` | — | Keys of sections the user closed. The component updates the list. The application can persist it and pass it back. Sections sharing a key across forms share the preference. |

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
| `duplicate()` | object | Same as Duplicate. Returns refused unknown if head-actions excludes it. |
| `delete()` | object | Same as Delete. Returns refused unknown if head-actions excludes it. |
| `replace()` | object | Same as Change variant. Returns refused unknown if head-actions excludes it. |
| `levelUp()` | object | Same as Escape. Returns refused top when there are no levels. |
| `goToLevel(args: object)` | object | Same as selecting a breadcrumb. Can return refused unknown. |
| `openTab(args: object)` | object | Emit tab as from a tab click. The application passes the selected tab back. Can return refused unknown. |
| `toggleSection(args: object)` | object | Open or close a section as from its heading. Can return refused unknown. |
| `itemToggle(args: object)` | object | Expand or collapse an item. Can return refused unknown. |
| `itemAdd(args: object)` | object | Same as Add item. Can return refused unknown or full. |
| `itemMove(args: object)` | object | Request a move to a position or by a number of steps. Can return refused unknown or unchanged. |
| `itemDuplicate(args: object)` | object | Same as Duplicate from ⋯. Can return refused unknown or full. |
| `itemDelete(args: object)` | object | Same as Delete from ⋯. Can return refused unknown or least. |
| `focusItem(args: object)` | object | Focus the item’s disclosure control after rendering. Returns refused unknown without path. |

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `change` | `{ path: string, value: string, typed: boolean }` | The field now has this value: {path, value, typed}. |
| `sf-mail-inspector-attach` | `{ path: string, files: array }` | Request to store files for the field: {path, files}. |
| `sf-mail-inspector-detach` | `{ path: string }` | Request to remove the image from the field: {path}. |
| `sf-mail-inspector-toggle` | `{ key: any, open: boolean }` | Section opened or closed: {key, open}. |
| `sf-mail-inspector-level` | `{ index: number }` | Request to navigate to a breadcrumb level: {index}. |
| `sf-mail-inspector-tab` | `{ id: any }` | Tab selected: {id}. |
| `sf-mail-inspector-notice-action` | empty object | The notice button was pressed. |
| `sf-mail-inspector-duplicate` | empty object | Request a copy of the object being edited. |
| `sf-mail-inspector-delete` | empty object | Request deletion of the object being edited. |
| `sf-mail-inspector-replace` | empty object | Request a different variant for the object being edited. |
| `sf-mail-inspector-item-toggle` | `{ path: string, index: number, open: boolean }` | Expand or collapse this item: {path, index, open}. |
| `sf-mail-inspector-item-add` | `{ path: string }` | Add an item to this list: {path}. |
| `sf-mail-inspector-item-move` | `{ path: string, from: number, to: number }` | Move an item within the list: {path, from, to}. |
| `sf-mail-inspector-item-duplicate` | `{ path: string, index: number }` | Request a copy of the item: {path, index}. |
| `sf-mail-inspector-item-delete` | `{ path: string, index: number }` | Request deletion of the item: {path, index}. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-mail-inspector>`, contract `smart.mail-inspector` version `1.1.5` |
| Distribution | Package `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Requires an application connected through the port and may change in future releases. |
| Accessibility | Uses the `form` role. The component supplies its own name. Keyboard controls: `Tab`, `Esc`, `Enter`, `Space`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Shift+F10`. |
| Source | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector` |
| Class rule | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector/rule.js#name=cl-mail-inspector` |
