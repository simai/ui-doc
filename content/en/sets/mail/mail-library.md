---
title: "Email block library"
description: "Browse email blocks by group, filter by category, search by title or description, and choose header and footer variants."
---

# Email block library

:badge[sf-mail-library]{variant=outline scheme=on-surface size=1/2} :badge[1.0.8]{variant=outline scheme=on-surface size=1/2}

The library groups the blocks available for an email by purpose. It includes category chips, search by title and description, and header and footer variants. Each row reports the user’s choice. The application decides where to insert the block and updates the email. `<sf-mail-library>` displays the choices.

**Part of the `mail` set.** This component ships separately from the SIMAI Framework release in [SIMAI Mail](/en/sets/mail/) (`simai/ui-mail`, npm `@simai-studio/mail`) under the [Pro license](/en/sets/licence/). See the [Mail set release](/en/sets/mail/#set-release) for component versions.

## Example

:::example {id="smart-components/mail-library/overview" label="Grouped blocks with the current email header variant"}
:::

## Markup

The markup needs only the tag. Pass the block data through properties in a script, using the user’s language.

- `groups` contains `{id, title}` entries in display order. A row whose group is missing stays hidden.
- `items` contains one `{type, title, purpose, icon, group, sample}` entry per block. The `sample` field is optional.
- `places` describes positions present in every email: `{family, title, current, items}`.

## Variants

### Category

Set `category` to `all` or the `id` of a group. The chips above the list update this value and scroll in a single row when needed. Selecting a specific category hides the header and footer section because categories filter content blocks. An unknown `id` shows all groups, so an outdated filter never leaves the list empty.

:::example {id="smart-components/mail-library/category" label="Products category selected"}
:::

### Single group

The component displays chips only when there is more than one group.

:::example {id="smart-components/mail-library/one-group" label="One group without chips"}
:::

## States

### No results

The search field updates `query` as the user types. Blocks match by title, purpose, or type. Groups with no matching rows are hidden. If there are no matching blocks, the component shows a no-results message.

:::example {id="smart-components/mail-library/nothing-found" label="No search results"}
:::

## Behavior

### Data and events

- `sf-mail-library-add` — `{type}` identifies the block requested from a row.
- `sf-mail-library-replace` — `{family, type}` requests another header or footer variant. The application makes the replacement as one undoable change and passes the updated `current` back in `places`.

```js
const library = document.querySelector('sf-mail-library');
library.groups = [{id: 'basics', title: 'Basics'}, {id: 'commerce', title: 'Products'}];
library.items = [
  {type: 'heading', title: 'Heading', purpose: 'Main message of the email', icon: 'title', group: 'basics'},
  {type: 'price', title: 'Price', purpose: 'Current and previous prices', icon: 'sell', group: 'commerce'},
];
library.addEventListener('sf-mail-library-add', (event) => addBlock(event.detail.type));
library.addEventListener('sf-mail-library-replace', (event) => {
  replaceVariant(event.detail.family, event.detail.type);
  library.places = currentPlaces();
});
```

### Header and footer

A checkmark marks the `current` variant. Clicking it again emits no event. The section is visible only in the All category.

### Actions

The application can perform the same actions as the user: `search {query}`, `filter {category}`, `add {type}`, and `replace {family, type}`. An unknown block or variant returns `refused unknown`. Selecting the current variant returns `refused current`.

## Accessibility

- `Tab` moves through the search field, chips, and then each row. Rows are standard buttons. Press `Enter` or `Space` to add a block or choose a variant.
- The selected chip and current variant have `aria-pressed="true"`.
- Each group has `role="group"` and a name. Each button’s accessible name includes its visible words in order: block title, purpose, and action. Voice commands can therefore address the button by its block title.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `query` | string | empty | — | Search terms updated by the field as the user types. Matches the block’s title, purpose, and type. |
| `category` | string | `all` | — | `all` or the `id` of a group, as selected by its category chip. An outdated group `id` shows all groups. |
| `items` | array of objects | `[]` | — | Available blocks, one `{type, title, purpose, icon, group, sample?}` entry per row, with user-facing text. Rows outside `groups` stay hidden. |
| `groups` | array of objects | `[]` | — | Groups in display order: `{id, title}`. With more than one group, the category selector shows All and a segment for each group. |
| `places` | array of objects | `[]` | — | Positions present in every email (header and footer) and their variants: `{family, title, current, items: [{type, title, purpose, icon}]}`. The current choice is marked and cannot be selected again. Visible only in All. |

#### Common to all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | `default` | Rendering template name. The built-in template is `default`. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding camelCase element property. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `search(args: object)` | object | Set `query` and filter immediately, as the search field would. |
| `filter(args: object)` | object | Show one group or all groups as the corresponding category segment would. |
| `add(args: object)` | object | Emit `add {type}` as from a block row. Returns `refused unknown` for an unknown block. |
| `replace(args: object)` | object | Emit `replace {family, type}` as from a variant row. Returns `refused current` for the variant already in the email. |

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-mail-library-add` | `{ type: any }` | Request to add the selected block: `{type}`. The application decides where to insert it. |
| `sf-mail-library-replace` | `{ family: any, type: any }` | Request a different variant for a position: `{family, type}`. The application replaces the block. Selecting the current variant emits no event. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-mail-library>`, contract `smart.mail-library` version `1.0.8` |
| Distribution | Package `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Requires an application connected through the port and may change in future releases. |
| Accessibility | Announced as a group. The component supplies its own name. Keyboard controls: `Tab`, `Enter`, `Space`. |
| Source | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library` |
| Class rule | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library/rule.js#name=cl-mail-library` |
