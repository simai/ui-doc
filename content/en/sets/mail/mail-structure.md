---
title: "Email structure"
description: "Show email settings, list the blocks in email order, and request a new block. The application updates the email."
---

# Email structure

:badge[sf-mail-structure]{variant=outline scheme=on-surface size=1/2} :badge[1.1.2]{variant=outline scheme=on-surface size=1/2}

The structure panel lists email settings, one row per block in email order, and an action for adding a block. The panel reports what the user requests. The application updates the email and returns the rows. Place the panel in the left column of the email editor next to the block library.

**Part of the `mail` set.** This component ships separately from the SIMAI Framework release in [SIMAI Mail](/en/sets/mail/) (`simai/ui-mail`, npm `@simai-studio/mail`) under the [Pro license](/en/sets/licence/). See the [Mail set release](/en/sets/mail/#set-release) for component versions.

## Example

:::example {id="smart-components/mail-structure/overview" label="Heading selected"}
:::

## Markup

The markup needs only the tag and its attributes. A script supplies data in the user’s language through properties.

## Variants

### Email settings selected

:::example {id="smart-components/mail-structure/settings" label="Email settings selected"}
:::

## States

### Email with no blocks

:::example {id="smart-components/mail-structure/empty" label="Email with no blocks"}
:::

## Behavior

### Data

```js
structure.rows = [
  {id: 'b1', title: 'Header · Logo', icon: 'image', family: 'header'},
  {id: 'b2', title: 'Heading', summary: 'Fall newsletter', icon: 'title'},
  {id: 'b5', title: 'Footer · Simple', icon: 'view_agenda', family: 'footer'},
];
structure.setAttribute('selected', 'b2');
structure.inserterItems = [{type: 'heading', label: 'Basics'}, {value: 'text', label: 'Text', icon: 'notes'}];
```

An empty `selected` means email settings are selected. If `inserterItems` is absent, there are no insertion points between rows.

### Header and footer

A row with `family` is pinned. A pin replaces its drag handle, and the row cannot be moved, copied, or deleted. These actions return `refused pinned` and display a status message. Blocks stay between the header and footer. If a drag or insertion targets a position outside those bounds, the event’s `index` is the nearest allowed position. If there are no other blocks, an “Add your first block” card appears before the footer and the separate Add block row is omitted.

### Events

| Event | When it fires | `detail` |
|:---|:---|:---|
| `sf-mail-structure-select` | Select a row or email settings. An empty `id` means settings. `keyboard` indicates a keyboard selection. | `{id, keyboard}` |
| `sf-mail-structure-move` | Drag a row, use Alt+Arrow, or choose a move action from ⋯. | `{id, index}` |
| `sf-mail-structure-insert` | Choose an insertion point between rows. | `{type, index}` |
| `sf-mail-structure-add` | Select Add block. The host chooses the position. | `{}` |
| `sf-mail-structure-duplicate` | Select Duplicate from ⋯. | `{id}` |
| `sf-mail-structure-delete` | Select Delete from ⋯ or press Delete. | `{ids: [id], id}` |
| `sf-mail-structure-replace` | Select Change variant from the header or footer’s ⋯ menu. | `{family}` |

### Actions

| Action | Behavior | Result |
|:---|:---|:---|
| `select {id}` | Select as from a row. | `applied`; `refused unknown` |
| `move {id, index}` or `{id, by}` | Request a move. | `applied`; `refused unknown`, `pinned`, `unchanged` |
| `insert {type, index}` | Request a new block. | `applied`; `refused unknown` |
| `add` | Same as Add block. | `applied` |
| `duplicate {id}` | Request a copy. | `applied`; `refused unknown`, `pinned` |
| `delete {id}` | Request deletion. | `applied`; `refused unknown`, `pinned` |
| `replace {id}` | Request another variant for a pinned position. | `applied`; `refused unknown`, `not-pinned` |

## Accessibility

The settings row comes first. The block list has one Tab stop on the selected row. Arrow keys, Home, and End navigate. Enter and Space select. Alt+Arrow moves a block, Delete removes it, and Shift+F10 opens ⋯. Each ⋯ button names the block, for example “Block actions: &lt;title>,” so rows are distinguishable by ear. The selected row has `aria-current` in addition to its visual highlight.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `selected` | string | empty | — | Selected block. An empty value selects email settings. |
| `rows` | array of objects | `[]` | — | One row per block in email order: {id, title, summary, icon, family}. The family identifies a position present in every email (header or footer). These positions stay pinned, and blocks cannot move outside them. |
| `inserter-items` | array of objects | `[]` | — | Block types offered at insertion points between rows, in sf-sortable format: {value, label, icon, caption, keywords} and {type: 'heading', label}. An empty array hides the insertion points. |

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
| `select(id: any)` | object | Select the block as from its row, or select email settings without an id. Returns refused unknown for a block absent from the data. |
| `move(id: any, index: number, by: number)` | object | Request a move to index or by a number of positions between the pinned rows. Returns refused pinned for a pinned position, or unchanged if the block would stay in place. |
| `insert(type: any, index: number)` | object | Request a new block as from an insertion point. Returns refused unknown if the type is not offered. |
| `add()` | object | Request a block as from Add block. |
| `duplicate(id: any)` | object | Request a copy. Returns refused pinned for a pinned position. |
| `delete(id: any)` | object | Emit delete to request removal. Returns refused pinned for a pinned position. |
| `replace(id: any)` | object | Request another variant for a pinned position. Returns refused not-pinned for an ordinary block. |

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-mail-structure-select` | `{ id: any, keyboard?: boolean }` | Block selected: {id, keyboard}. An empty id selects email settings. |
| `sf-mail-structure-move` | `{ id: any, index: number }` | Move this block to this position: {id, index}. |
| `sf-mail-structure-insert` | `{ type: any, index: number }` | Insert a new block of this type at this position: {type, index}. |
| `sf-mail-structure-add` | empty object | A block was requested. The application chooses its position. |
| `sf-mail-structure-duplicate` | `{ id: any }` | Request a copy of this block: {id}. |
| `sf-mail-structure-delete` | `{ ids: array, id: any }` | Request deletion of this block: {ids: [id], id}. |
| `sf-mail-structure-replace` | `{ family: any }` | Request another variant for this position: {family}. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-mail-structure>`, contract `smart.mail-structure` version `1.1.2` |
| Distribution | Package `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Requires an application connected through the port and may change in future releases. |
| Accessibility | Announced as a list. The component supplies its own name. Keyboard controls: `Tab`, `Enter`, `Space`, `↑`, `↓`, `Home`, `End`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Delete`, `Shift+F10`. |
| Source | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure` |
| Class rule | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure/rule.js#name=cl-mail-structure` |
