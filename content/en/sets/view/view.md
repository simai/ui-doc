---
title: "Data view"
description: "The view set’s sf-view connects application records to a data port for search, filters, sorting, pagination, and table, board, card, or calendar display."
---

# Data view

The data view connects a list of records to an application. When the user searches, filters, sorts, pages, or chooses an action, the view reports the request. The application handles storage and network requests and returns the records. The view passes them to the table, board, cards, or calendar and its pagination controls. Use the data view as a wrapper for any of these displays.

**Part of the `view` set.** [SIMAI View](/en/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) distributes this component separately from the SIMAI Framework release under the [Pro license](/en/sets/licence/). This page demonstrates a table. See [Board](/en/sets/view/board/), [Cards](/en/sets/view/cards/), and [Calendar](/en/sets/view/calendar/) for other modes and [Data views](/en/sets/view/#set-release) for the component versions.

## Example

Here the application is a few lines of JavaScript with an array of projects. Buttons above the table select a data response, access denied, or a server failure.

:::example {id="smart-components/table/application" label="Data view connected to an application"}
:::

## Markup

```html
<sf-view aria-label="Orders" preferences-key="shop.orders">
  <sf-view-table slot="content" aria-label="Orders" layout="auto"></sf-view-table>
  <sf-pagination slot="pagination" page-sizes="10,20,50,100"></sf-pagination>
</sf-view>
```

The `toolbar`, `content`, and `pagination` slots are optional. Each has a built-in fallback.

## Display mode

The `layout` attribute selects how the view displays records.

| `layout` | Renderer | Page |
|:---|:---|:---|
| `auto`, `table`, `list` | `<sf-view-table>` table. `auto` uses a table when space permits and a list on narrow screens. | [Table](/en/sets/view/table/) |
| `board` | `<sf-view-board>` board with columns representing the values of one field | [Board](/en/sets/view/board/) |
| `cards` | `<sf-view-cards>` card grid | [Cards](/en/sets/view/cards/) |
| `calendar` | `<sf-view-calendar>` calendar | [Calendar](/en/sets/view/calendar/) |

The default is `layout="auto"`. An unknown mode logs one console warning and displays a table. Use `switchLayout(kind)` to switch without reloading. Selected records and an adjacent open card remain in place.

Each mode requests its own record window through the same `query.change` intent: a table page, board columns, a page of cards, or the calendar’s visible days. The application returns mode settings in `view_config.layouts.<mode>`.

## Data port

After the element is defined, the application connects an adapter:

```js
const view = document.querySelector('sf-view');
await customElements.whenDefined('sf-view');
view.setHostPort({
  version: '1.1.0',
  capabilities: ['saved-views', 'row-actions'],
  raise(intent, payload, {signal}) {
    return appDataViewPort.raise(intent, payload, {signal});
  },
});
```

`raise` responds immediately or via a Promise with `applied`, `conflict`, `refused`, or `unavailable`. Before writing, the application verifies permissions, allowed fields, actions, and revisions. Button visibility and client-supplied counts cannot establish authorization.

For `query.change`, the component sends `sequence` and the current query. An `applied` response includes `records`, `columns`, `total`, and `echo`. Records include `id`, `revision`, and `actions`. Only the response matching the latest `sequence` updates the screen. For an approximate total the application adds `total_exact: false`. The view displays “~N” and requests an exact count (`query.count`) before acting on all filtered records.

States `loading`, `populated`, `empty`, and `error` appear in `data-state` and emit `sf-view-state`. Previous rows remain visible on error and `sf-view-answer` explains a refusal or conflict. See [Table](/en/sets/view/table/#host-port) for intents, responses, views, and personal preferences.

## Accessibility

`aria-label` names the view region, defaulting to “Data view.” The table grid’s `aria-rowcount` reports the record count, and `aria-rowindex` on later-page rows gives their position in the list. Closing an adjacent record card returns focus to its row. See the board, cards, and calendar pages for their keyboard controls.

## See also

- [Table](/en/sets/view/table/) — Columns, rows, actions, and the API reference for `<sf-view>` and `<sf-view-table>`.
- [Record card](/en/sets/view/properties/) — View and edit a single record.
- [Load the set](/en/sets/connect/) — `data-sf-sets="view"`.
