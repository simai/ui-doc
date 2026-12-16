---
title: "Cards"
description: "The view set’s sf-view-cards displays records in a grid with a cover, title, and up to four fields per card. Show more appends the next page."
---

# Cards

:badge[sf-view-cards]{variant=outline scheme=on-surface size=1/2} :badge[1.5.4]{variant=outline scheme=on-surface size=1/2}

The cards view displays records in a grid with as many columns as fit the available width. Each card has a cover image from a file field, a title, and up to four fields. Show more below the grid requests another page from the application and appends the records. Use cards for records users recognize by image, such as products, photos, or documents with covers.

**Preview component in the `view` set.** Included in [SIMAI View](/en/sets/view/) (`simai/ui-view`, npm `@simai-studio/view`) under the [Pro license](/en/sets/licence/). See [Data views](/en/sets/view/#set-release) for the component version in the set release.

## Example

This order grid displays six cards per page. Select a card to send `record.open` to the application. Show more requests the next page and adds it to the end of the grid.

:::example {id="smart-components/view-cards/overview" label="Orders as cards" preview=sandbox}
:::

## Markup

The [data view](/en/sets/view/view/) usually renders cards with `layout="cards"`. It requests a `{page, per_page}` window (24 records by default), supplies it to the cards, and handles events to open a record, select records, or act on a selection. Selecting a card opens its [record card](/en/sets/view/properties/) next to the list.

```html
<sf-view layout="cards" aria-label="Products" preferences-key="shop.products"></sf-view>
```

## Window response

```js
{
  answer: 'applied',
  sequence: payload.sequence,
  data: {
    columns: [/* record fields, as in the table */],
    records: [/* records in this batch */],
    total: 240,
    view_config: {layouts: {cards: {/* card settings */}}},
  },
}
```

If the application does not know the total, return `has_next: true` in place of `total`. Show more stays available while additional records exist.

## Card settings

The application returns settings in `view_config.layouts.cards`.

| Key | Description |
|:---|:---|
| `cover_field` | File field containing images, or `null` to omit the cover. Defaults to the first image field. |
| `cover` | `fit`: `cover` crops to fill the frame, `contain` shows the whole image. `ratio`: `1:1`, `4:3`, `3:4`, `16:9`. |
| `title_field` | Title field. Limited to two lines with an ellipsis. |
| `card_fields` | Up to four fields below the title, displayed by shared SIMAI Framework field renderers. |
| `card_labels` | Show field labels. Screen readers can still read visually hidden labels. |
| `size` | `s`, `m`, `l`: minimum card width. |
| `density` | `default` or `compact` |
| `more` | `button`: show the Show more button below the grid. |

For records grouped into columns by field value, use a [board](/en/sets/view/board/). Cards display an ungrouped grid.

## Accessibility

Arrow keys navigate the grid by row. Enter opens a record, Space selects a card, Shift+F10 opens its menu, and Escape clears the selection. Show more leaves focus in place.

## See also

- [Data view](/en/sets/view/view/) — `layout="cards"` and the data port.
- [Board](/en/sets/view/board/) — Records in columns by field value.

## API reference

This reference comes from the `view` package component manifest in release `view-b3726e054f88`, built on Framework release `ui-22467e65a6a9`. It updates with the release. To correct a description, update the manifest.

Each attribute has a corresponding camelCase element property, for example `search-placeholder` maps to `searchPlaceholder`. The property for `template` is `templateName`.

| | |
|:---|:---|
| Tag | `<sf-view-cards>` |
| Purpose | Cards from the `view` set. Display records in a responsive grid with an optional cover rendered by the layout, a title, and up to four fields in the Summary placement. Show more appends the next page. `<sf-view layout="cards">` renders cards where an author enables them. |
| Contract | `smart.view-cards`, version `1.5.4` |
| Distribution | `view` package (`SF_BOOT_CONFIG.packages.view`) |
| [Lifecycle](/en/guide/smart-components/quality/#component-readiness) | Experimental. The API may change between releases. |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | `host-required` |
| Placeholder before the script loads | The server writes `data-sf-skeleton="block"` and renders its own skeleton while data loads (see [Reserve space before the script loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads)). |

### Attributes

- `template` — `string`. Default: `default`. Values: `default`. Rendering template name. `default` is built in.
- `root-class` — `string`. Empty by default. Custom CSS classes for the rendered element.
- `root-style` — `string`. Empty by default. Custom styles for the rendered element, for example `max-width: 20rem`.
- `size` — `string`. Default: `1/2`. Values: `1/2`, `1`. Size step for card text and controls.
- `card-size` — `string`. Empty by default. Values: empty, `s`, `m`, `l`. Overrides the card size `size` from `layouts.cards`. Sizes `s`, `m`, and `l` set minimum desktop widths of 224, 288, and 352 px (`--sf-measure-28`, `--sf-measure-36`, `--sf-measure-44`). Columns adapt to the available width. Empty uses the configured size (`m`).
- `selectable` — `boolean`. Default: `true`. Adds card selection checkboxes. Space selects one and Shift+Space selects a range.
- `creatable` — `boolean`. Default: `false`. Shows Create in an empty list (event `create`).
- `total` — `integer`. Minimum: 0. Total filtered record count supplied by the host. Defaults to the number displayed.
- `has-next` — `boolean`. Default: `false`. Indicates another page is available (`has_next` in the response). If omitted, compares `total` to the displayed count.
- `count-known` — `boolean`. Default: `true`. `false` when the host does not count records. Shows “N shown” without “of M.”
- `keep-selection` — `boolean`. Default: `false`. Keeps offscreen records selected. `sf-view` sets the attribute to retain selections across card pages. Each display mode has its own selection. `selected` can include records on other pages and the toolbar counts them all.
- `all-selected` — `boolean`. Default: `false`. Selects every filtered record using Select all N in the card toolbar. The table retains its own All N selected state. Every card appears selected, the toolbar shows the total, and an action requests `scope: all`. Deselecting one card exits this mode.
- `bulk-bar` — `boolean`. Default: `true`. Controls whether cards render a selection toolbar. `sf-view` sets `false` to use the list toolbar so switching from the table shows only one toolbar.
- `current` — `string`. Empty by default. Record open in the detail card beside the list. Its grid card is highlighted.
- `aria-label` — `string`. Empty by default.
- `records` — `array`. Default: `[]`. Visible records in view order, including all requested pages (`{page, per_page}` window).
- `fields` — `array`. Default: `[]`. Field definitions (`sf-view` columns), including cover, title, and card fields. Shared SIMAI Framework field renderers display the card fields.
- `options` — `object`. Default: `{}`. `layouts.cards` in `simai.view-config/1`: `cover_field` (file field or `null`, defaults to the first image field), `cover {fit: cover|contain, ratio: 1:1|4:3|3:4|16:9}`, `title_field`, `card_fields` (up to four), `card_labels`, `size` `s|m|l`, `density` `default|compact`, `more` (`button`), and `per_page` (24). Grouping is unavailable.
- `actions` — `array`. Default: `[]`. Host actions for selected records (`sf-view` bulk actions). The card menu offers them for that individual record.
- `selected` — `array`. Default: `[]`. Selected `id`.
- `empty-context` — `object`. Default: `{}`. Empty list reason as determined by `sf-view`: `{kind: no-data|nothing-found|no-access|error, message?}`, rendered by `sf-empty-state`.

### Methods

- `appendRecords(args: object)` — Returns `object`. For a host without `sf-view`, appends the next page in response to `more`, skipping records already shown.

### Events

All events fire on the element and bubble. See [Names and common terms](/en/guide/smart-components/names/) for the verbs used in event names. Shared base element events are listed under [Component model → Base interface](/en/guide/smart-components/model/#base-interface).

- `sf-view-cards-open` — `detail`: `{ id: any, trigger: string }`. User clicked a card, pressed Enter, or chose Open from its menu (vocabulary: `open`, `trigger` is `pointer|keyboard|menu|api`). The host opens the record card (`sf-view-properties` beside the list).
- `sf-view-cards-select` — `detail`: `{ ids: array, all: boolean }`. Selection changed (vocabulary: `select`). `all` is `true` while All N selected covers the entire filtered list, and `false` when this ends.
- `sf-view-cards-more` — `detail`: `{ page: number, offset: number, per_page: number }`. Show more requests the next page from the host. `sf-view` appends it (`records`). Without a data view, the host calls `appendRecords`.
- `sf-view-cards-menu` — `detail`: `{ id: any }`. The card menu is about to open from a right-click, Shift+F10, or “⋯.” Cancel to show a custom host menu.
- `sf-view-cards-apply` — `detail`: `{ action: any, ids: array, scope: string }`. Host action from the selection toolbar (`scope: selection`) or card menu (`scope: record`). `scope: all` applies when every filtered record is selected.
- `sf-view-cards-create` — No payload. Create in an empty list.
- `sf-view-cards-reset` — No payload. Reset filter when no records match. The host clears the search and filters.
- `sf-view-cards-refresh` — No payload. Retry after a loading failure.

### Accessibility

- Role: list.
- Accessible name: supplied internally.
- Keys: `Tab`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `PageUp`, `PageDown`, `Enter`, `Space`, `Escape`.
- Focus: The list name comes from `aria-label` and includes the count, falling back to “Cards, N.” The grid has one Tab stop. Arrow keys navigate the rendered rows, Enter opens a card, and Space selects it. A polite live region announces position, selection, and deselection. Closing the record card returns focus to its grid card.

### Source

- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards`
- `simai/ui-view@b3726e054f88bcd01e33a4d5a9306b6e7b476f6c:package/src/smart/view-cards/rule.js#name=cl-view-cards`
