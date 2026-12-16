---
title: "Email list"
description: "Search the user’s emails by title, sort them, and open, copy, rename, or delete an email from its row."
---

# Email list

:badge[sf-mail-letters]{variant=outline scheme=on-surface size=1/2} :badge[1.1.3]{variant=outline scheme=on-surface size=1/2}

The email list shows the user’s messages in the editor. Users can search by title, choose a sort order, open an email, or choose Copy, Rename, or Delete from the row’s ⋯ menu. The component reports the user’s choice. The application supplies, stores, and updates the emails. Use the list on the first page of the email editor.

**Part of the `mail` set.** This component ships separately from the SIMAI Framework release in [SIMAI Mail](/en/sets/mail/) (`simai/ui-mail`, npm `@simai-studio/mail`) under the [Pro license](/en/sets/licence/). See the [Mail set release](/en/sets/mail/#set-release) for component versions.

## Example

:::example {id="smart-components/mail-letters/overview" label="Four emails, with the first open in the editor"}
:::

## Markup

The markup needs only the tag. Pass the emails through the `letters` property in your script.

- Each email has the shape `{id, title, at, blocks}`. Set `at` to the modification timestamp. The row formats it in the page language, for example “5 minutes ago.” Set `blocks` to a count. The row chooses the correct word form, such as “1 block” or “4 blocks.”
- Set `current` to the ID of the email open in the editor.

## Variants

### Sort order

Use `order="changed"` for most recently changed first, or `title` to sort titles in the page language. The component’s sort control updates the `order` attribute.

:::example {id="smart-components/mail-letters/by-title" label="Emails sorted by title"}
:::

## States

### No results

The `query` attribute searches titles. The component’s search field updates it as the user types. If no titles match, the list displays a no-results message.

:::example {id="smart-components/mail-letters/nothing-found" label="No search results"}
:::

### Empty

When there are no emails at all, the component displays an empty-list message and keeps the New email button available. Users can distinguish an empty list from an unsuccessful search.

:::example {id="smart-components/mail-letters/empty" label="No emails yet"}
:::

## Behavior

### Data and events

The component emits an event for each user action. The application makes the change and passes the new list back through `letters`.

- `sf-mail-letters-open` — `{id}` when the user selects Open.
- `sf-mail-letters-copy` — `{id}` when the user selects Copy from ⋯.
- `sf-mail-letters-rename` — `{id}` when the user selects Rename from ⋯. The application prompts for the new title.
- `sf-mail-letters-delete` — `{ids: [id], id}` when the user selects Delete from ⋯. The application confirms and performs the deletion.
- `sf-mail-letters-create` — the user selects New email.

```js
const list = document.querySelector('sf-mail-letters');
list.letters = await api.letters();
list.addEventListener('sf-mail-letters-open', (event) => {
  openLetter(event.detail.id);
  list.setAttribute('current', event.detail.id);
});
list.addEventListener('sf-mail-letters-delete', async (event) => {
  if (await confirmDelete(event.detail.id)) list.letters = await api.remove(event.detail.id);
});
```

### Open email

The row matching `current` is marked as open and says so in text as well as color. It omits the Open action.

### Search and sort order

Use the existing search field and sort control. The application can set `query` and `order` as attributes or call `search {query}` and `sort {order}`. An unsupported sort order returns `refused unknown`.

## Accessibility

- `Tab` moves through the toolbar first: search, sort order, and New email. It then moves through each row’s Open button and ⋯ menu.
- The row menu uses `sf-menu-context` with its own keyboard controls.
- Each ⋯ button includes the email title in its accessible name, for example “Email actions: &lt;title>,” so users can distinguish rows by ear.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `query` | string | empty | — | Search by title. The component’s search field updates this as the user types. |
| `order` | string | `changed` | `changed`, `title` | Use `changed` for most recently changed first or `title` for titles sorted in the page language. The sort control updates the attribute. |
| `current` | string | empty | — | The email open in the editor. Its row is marked as open, displays a text status, and omits the Open action. |
| `letters` | array of objects | `[]` | — | An array of emails with one row per `{id, title, at, blocks}`. The row formats the modification timestamp `at` and block count in the page language, for example “5 minutes ago” and “4 blocks.” |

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
| `search(args: object)` | object | Set `query` as the search field would. |
| `sort(args: object)` | object | Sort the rows as the sort control would. Returns `refused unknown` for any order other than `changed` or `title`. |
| `choose(args: object)` | object | Emit `open`, `copy`, `rename`, `delete`, or `create` as the row or toolbar would. Opening the current email returns `refused current`. |

### Events

Events fire on the element and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See the [component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-mail-letters-open` | `{ id: any }` | Request to open the email identified by `{id}`. The current email has no Open action. |
| `sf-mail-letters-copy` | `{ id: any }` | Request a copy of the email identified by `{id}`. |
| `sf-mail-letters-rename` | `{ id: any }` | Request to rename the email identified by `{id}`. The application asks for the new title. |
| `sf-mail-letters-delete` | `{ ids: array, id: any }` | Request to delete this email: `{ids: [id], id}`. The application confirms and performs deletion. |
| `sf-mail-letters-create` | empty object | A new email was requested. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-mail-letters>`, contract `smart.mail-letters` version `1.1.3` |
| Distribution | Package `mail` (`SF_BOOT_CONFIG.packages.mail`) |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Requires an application connected through the port and may change in future releases. |
| Accessibility | Announced as a list. The component supplies its own name. Keyboard controls: `Tab`, `Enter`, `Space`. |
| Source | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters` |
| Class rule | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters/rule.js#name=cl-mail-letters` |
