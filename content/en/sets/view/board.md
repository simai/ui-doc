---
title: "Board"
description: "The view set’s sf-view-board groups records by one field. Moving a card changes that field. Column headers show record counts and totals."
---

# Board

:badge[sf-view-board]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

The board groups records into columns by a field such as order status, choice, assignee, or yes/no. Each card represents a record. Moving a card to another column changes its field value, and the application saves the change. Each column header shows its name, record count, and monetary totals. The interface calls this view Kanban. Use it when records move through stages.

**Preview component in the `view` set.** Included in [SIMAI View](/en/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) under the [Pro license](/en/sets/licence/). See [Data views](/en/sets/view/#set-release) for the component version in the set release.

## Example

Cards represent orders and columns represent their status. Move a card using a mouse, touch, or a keyboard (press Enter to pick it up and the arrow keys to move it). The board shows the new placement immediately. The application saves or rejects it. In this example, the application refuses to ship an unpaid order. The card returns to its original location and a message below the example explains why.

:::example {id="smart-components/view-board/overview" label="Orders by status" preview=sandbox}
:::

## Markup

The [data view](/en/sets/view/view/) normally renders the board with `layout="board"`. It requests a window of columns from the application, passes the result to the board, and handles its events.

```html
<sf-view layout="board" aria-label="Orders" preferences-key="shop.orders"></sf-view>
```

You can also place the board on a page by itself and handle its events in page code.

## Column window

The view requests columns using the same `query.change` intent as the table, with the `window` field: `{lanes: "status", per_lane: 20, totals: ["count", {sum: "amount"}]}`. The application returns one response containing the first cards in each column, its record count, and its totals.

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* record fields, as in the table */],
    records: [],
    total: 40,
    lanes: [
      {value: 'new', total: 12, records: [/* first 20 */], cursor: 'new:20',
       totals: {amount: {RUB: '418000.00'}}},
      {value: 'paid', total: 3, records: [/* … */], cursor: null,
       totals: {amount: {RUB: '214500.00'}}},
    ],
    view_config: {layouts: {board: {/* board settings */}}},
  },
}
```

`cursor` is the cursor for Show more in the column (`null` means no more cards). Show more sends the same request with `lane` and `cursor` in the window.

## Board settings

The application returns settings in `view_config.layouts.board`.

| Key | Description |
|:---|:---|
| `lane_field` | Field whose values define the columns. Its options provide their names, order, and colors. |
| `lanes` | Column order, hidden columns, and collapsed columns |
| `empty_lanes` | Whether to show empty columns |
| `card_fields` | Up to four fields below the card title, displayed by the shared SIMAI Framework field renderers |
| `totals` | Record count and monetary totals in each column header |
| `limits` | Soft column limit. A count such as “5 / 4” is highlighted, but users can still move cards into the column. |
| `order` | `sort` uses the view’s sort order. `manual` uses manual order when the source has an order field and no sort is selected. |
| `per_lane` | Number of cards per column in the first window |

## Move a card

`board.moves` supplies the move rules. While a card is being moved, unavailable columns are dimmed and explain why. They are disabled in the card’s Move to menu. A standalone board emits an event for the move. Pass the application’s response to `settleMove()`.

```js
board.moves = {sent: {from: ['paid'], reason: 'Only paid orders can be marked as shipped'}};
board.addEventListener('sf-view-board-move', async (event) => {
  const {id, field, to, revision} = event.detail;
  const answer = await save(id, field, to, revision);
  board.settleMove(id, answer.ok ? {answer: 'applied'} : {answer: 'refused', reason: answer.reason});
});
```

If the application rejects the move, the card returns to its original location. A message and a live region report the reason. Focus stays on the card.

## Accessibility

The board has one Tab stop. Left and Right move between columns. Up, Down, Home, and End navigate within a column. Space selects a card, Enter picks it up, and arrow keys move it. Shift+F10 opens the card menu and Escape clears the selection. Below 600 px, one column appears at a time beneath a column switcher with counts.

## See also

- [Data view](/en/sets/view/view/) — `layout="board"` and the data port.
- [Cards](/en/sets/view/cards/) — A record grid without board columns.

## API reference

This reference comes from the `view` package component manifest in release `view-b3726e054f88`, built on Framework release `ui-22467e65a6a9`. It updates with the release. To correct a description, update the manifest.

Each attribute has a corresponding camelCase element property, for example `search-placeholder` maps to `searchPlaceholder`. The property for `template` is `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-board>` |
| Purpose | Board from the `view` set. Columns represent values of one field. Cards display up to four fields in the Summary placement. Moving a card changes the grouping field, subject to host acceptance. `<sf-view layout="board">` renders the board from a column window. |
| Contract | `smart.view-board`, version `1.5.2` |
| Distribution | `view` package (`SF_BOOT_CONFIG.packages.view`) |
| [Lifecycle](/en/guide/smart-components/quality/#component-readiness) | Experimental. The API may change between releases. |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | `host-required` |
| Placeholder before the script loads | The server writes `data-sf-skeleton="block"`. There is no built-in skeleton during data loading (see [Reserve space before the script loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads)). |

### Attributes

- `template` — `string`. Default: `default`. Values: `default`. Rendering template name. `default` is built in.
- `root-class` — `string`. Empty by default. Custom CSS classes for the rendered element.
- `root-style` — `string`. Empty by default. Custom styles for the rendered element, for example `max-width: 20rem`.
- `size` — `string`. Default: `1/2`. Values: `1/2`, `1`. Size step for column headers, cards, and their contents.
- `title-field` — `string`. Default: `title`. Record key for the card title, falling back to `title`, `name`, or `id`.
- `order-field` — `string`. Empty by default. Source field for manual ordering (`describe().order_field`). Without it the column follows the view’s sort order.
- `sort-active` — `boolean`. Default: `false`. Indicates an active sort, which disables manual ordering within columns.
- `selectable` — `boolean`. Default: `true`. Adds selection checkboxes to cards. Space selects a card.
- `creatable` — `boolean`. Default: `false`. Adds “+” to the column header and New record to its menu. Emits `create` with the column value.
- `movable` — `boolean`. Default: `true`. Offers card moves. `false` rejects each move with “You do not have permission to edit.”
- `sums-pending` — `boolean`. Default: `false`. Reserves an empty totals row in each header until `setLaneTotals` supplies totals. Use it for pages that calculate totals after displaying cards. `sf-view` omits this attribute because totals arrive with the cards.
- `aria-label` — `string`. Empty by default.
- `lanes` — `array`. Default: `[]`. Host response containing the first `per_lane` records in each column, its total filtered record count, monetary totals, and a Show more cursor.
- `fields` — `array`. Default: `[]`. Field definitions (`sf-view` columns). Options for the grouping field determine column order, titles, and colors. Shared SIMAI Framework field renderers display the card fields.
- `options` — `object`. Default: `{}`. `layouts.board` in `simai.view-config/1`: `lane_field`, `lanes {order, hidden, collapsed}`, `empty_lanes` `show|hide`, `card_fields` (up to four), `totals` (`count`, `{sum: key}`), `limits {lane: n}` (soft limits), `order` `sort|manual`, `per_lane` (20), `swimlane_field` (reserved).
- `moves` — `object`. Default: `{}`. Host move rules: `{<destination>: {from: [...], reason}}`. While a card is held, a column that rejects it is dimmed and explains why. It is disabled in Move to.
- `actions` — `array`. Default: `[]`. Host actions for selected cards, listed after Move to.
- `selected` — `array`. Default: `[]`. Selected `id`.

### Methods

- `settleMove(args: object)` — Returns `object`. Host response to a move. `{answer: applied, record?}` keeps the new position. `refused` or `conflict` (`{reason, message}`) restores the card and reports the reason.
- `appendLane(args: object)` — Returns `object`. Appends the next records from the host to one column (response to `more`).
- `setLaneTotals(args: object)` — Returns `object`. Applies column totals received after the cards (`[{value, totals}]`, amounts by currency). Cards and cursors stay in place.

### Events

All events fire on the element and bubble. See [Names and common terms](/en/guide/smart-components/names/) for the verbs used in event names. Shared base element events are listed under [Component model → Base interface](/en/guide/smart-components/model/#base-interface).

- `sf-view-board-move` — `detail`: `{ id: any, field: string, from: string, to: string, before: any, revision: string|null, how: string }`. A card moved using drag and drop, the keyboard, the card menu, or the action bar. The card appears in its new position, dimmed until the host responds with `settleMove`. Canceling the event rejects the move immediately.
- `sf-view-board-open` — `detail`: `{ id: any }`. The user selected the card title or Open in its menu (vocabulary: `open`). The host opens the record card (`sf-view-properties`).
- `sf-view-board-create` — `detail`: `{ field: string, value: string }`. The user selected “+” in a column. The host opens a new record with the column’s value.
- `sf-view-board-more` — `detail`: `{ lane: string, cursor: string|null, offset: number }`. The user selected Show more in a column. The host responds with `appendLane` and the next records for that column.
- `sf-view-board-select` — `detail`: `{ ids: array }`. Selection changed (vocabulary: `select`).
- `sf-view-board-save` — `detail`: `{ collapsed: array, hidden: array, order: array }`. A column was collapsed, expanded, or hidden. The view persists the resulting board settings (`layouts.board.lanes`).
- `sf-view-board-apply` — `detail`: `{ action: any, ids: array, scope: string }`. A host action was selected for the checked cards from the action bar.

### Accessibility

- Role: region (`region`).
- Accessible name: supplied internally.
- Keys: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`, `Escape`.
- Focus: The region takes its name from `aria-label`, falling back to “Kanban.” It has one Tab stop. Left and Right move between columns. Up and Down move between the header, cards, and Show more. A polite live region announces each move and rejection. Focus stays on the card after an accepted move.

### Source

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-board`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-board/rule.js#name=cl-view-board`
