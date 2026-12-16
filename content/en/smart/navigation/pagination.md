---
title: "Pagination"
description: "Navigate a long list with a page field between arrows, page size controls, and incremental loading."
---

# Pagination

:badge[sf-pagination]{value=1.11.0 variant=outline scheme=on-surface size=1/2}

Use pagination to navigate a long list such as a catalog, search results, or an admin table. It shows the current position and lets users change pages. The application supplies the counts and loads records in response to events.

For the next related article or record, use [Pager](/en/smart/navigation/pager/). For static markup, see [class-based pagination](/en/components/navigation/pagination/).

## Example

:::example {id="smart-components/pagination/overview" label="Result" preview=sandbox log="sf-pagination-change sf-pagination-count sf-pagination-load-more" log_console=true log_open=false}
:::

## Markup

Supply the list counts, appearance, and navigation landmark name.

```html
<sf-pagination appearance="numbers" aria-label="Catalog pages"
  current="1" total="240" page-size="20"></sf-pagination>
```

Set `total` to the record count, `page-size` to the number per page, and `current` to the current page number, starting at 1. The component calculates the page count and keeps `current` within range.

## Variants

Use `appearance` to select a layout. At either end of the list, the unavailable button stays in place and is disabled. The row keeps its width as users navigate.

### Page field

`appearance` • default `field` • [attribute reference](#attributes)

Use `appearance="field"` for a compact admin table: “|‹ ‹ [3] of 12 › ›|.” Enter a number and press `Enter`. Out-of-range values are clamped to the first or last page. The field fits the longest possible number, so its width stays stable.

:::example {id="smart-components/pagination/field" label="Page field"}
:::

### Page numbers

`appearance` • default `field` • [attribute reference](#attributes)

Use `appearance="numbers"` for a site, catalog, or search: “‹ 1 … 4 [5] 6 … 12 ›.” The row has up to seven positions, or five on a phone. The first and last pages stay visible. An ellipsis marks a gap.

:::example {id="smart-components/pagination/numbers" label="Page numbers"}
:::

### Previous and next

`appearance` • default `field` • [attribute reference](#attributes)

Use `appearance="arrows"` for an unknown or approximate page count: “‹ Previous · Page 3 · Next ›.” There is no last-page control or page field. Next stays available while `has-next` indicates another page.

:::example {id="smart-components/pagination/arrows" label="Previous and next"}
:::

### Start and continue

`appearance` • default `field` • [attribute reference](#attributes)

Use `appearance="cursor"` for a list that returns batches and knows only whether another batch exists (`has-next`). It shows “Start · Continue ›” without page numbers or a last-page control.

:::example {id="smart-components/pagination/cursor" label="Start and continue"}
:::

### Load more

`appearance` • default `field` • [attribute reference](#attributes)

Use `appearance="more"` for a “Show 20 more” button with a “Showing 40 of 240” status line and a thin progress bar. Pressing the button requests another batch to append (`sf-pagination-load-more`). The `current` value counts the batches shown. When all records are visible, the button disappears and the status remains. This layout always stands separately from navigation arrows.

:::example {id="smart-components/pagination/more" label="Load more" log="sf-pagination-load-more" log_open=false}
:::

### Size

`size` • default `1` • [attribute reference](#attributes)

`size` is the size scale step for fields, buttons, and page numbers: `1`
(default) or `1/2`. Admin density is set by the region, not by `size` (see
“Density” below).

:::example {id="smart-components/pagination/sizes" label="Two sizes"}
:::

### Density

`data-sf-density` • [density](/en/guide/size-and-type/density/)

In compact density (`data-sf-density="compact"` on the root of a screen or
panel), fields, buttons, and page numbers move down one step together with buttons and fields. There is no separate
density attribute; an explicit `size` takes precedence over density. On phones both
samples look the same: density does not apply there.

:::example {id="smart-components/pagination/density" label="Regular and compact" preview=inline}
:::

## States

### List boundaries

On the first page, First and Previous are disabled. On the last page, Next and Last are disabled. The buttons stay in position.

:::example {id="smart-components/pagination/ends" label="First and last pages"}
:::

### Loading more records

`show-more-busy` • [attribute reference](#attributes)

Set `show-more-busy` to mark the Load more button busy while the application fetches records.

:::example {id="smart-components/pagination/show-more-busy" label="Busy Load more button"}
:::

### Unknown count

`count-known`, `has-next`, `can-count` • [attribute reference](#attributes)

If the list does not count records on every request, set `count-known="false"` and use `has-next` to indicate whether more pages exist. The field omits “of 12.” With `can-count`, the Last arrow requests a count first, emitting `sf-pagination-count` with the reason in `detail.reason`. The component shows a short waiting state. Supply `total` and `count-known` and clear `counting` when the count arrives.

:::example {id="smart-components/pagination/unknown-count" label="Unknown count"}
:::

## Behavior

### Data from a source

`data-sf-source` • `data-sf-for`

Pagination reads a source itself (`data-sf-source`) or follows a list next to it: `data-sf-for="<id>"` takes the source of the element with that id and shows its pages, and navigation, “Show more”, and page size changes read the same source. Its `page-size` and current page define the list's first read, and a new query returns it to the first page. While there are no pages, pagination renders none and sets `aria-busy`; the list it follows shows the error and “Retry”. See [Page data](/en/guide/smart-components/data/#page-data-data-sf-source) for details.

```html
<sf-list id="orders" label="Orders" data-sf-source="orders"></sf-list>
<sf-pagination data-sf-for="orders" page-size="20"></sf-pagination>
```

### Navigation and events

The component updates `current` and emits a bubbling event. The application then loads the records. The `event.detail` payload contains data only and omits the element.

| Event | When it fires | `event.detail` fields |
|:---|:---|:---|
| `sf-pagination-change` | A different page opens. | `previous`, `current`, `total`, `pageCount`, `pageSize` |
| `sf-pagination-load-more` | The user presses Load more. | `direction` (always `after`), `current`, `total`, `pageSize`, `pageCount`, `hasNext` |
| `sf-pagination-count` | The component requests the total count. | `reason`, `current`, `pageSize` |

Use `goToPage(n)` and `showMore()` for the same actions from code. The `onPageChange(handler)` helper passes the new page number as its first argument.

```js
const pagination = document.querySelector('sf-pagination');

pagination.addEventListener('sf-pagination-change', async (event) => {
  const {current, pageSize} = event.detail;
  renderRows(await loadOrders({page: current, size: pageSize}));
});
```

### Links and the page URL

`href`, `page-param`, `page-in-title` • [attribute reference](#attributes)

Set `href` to a URL template with `{page}` for the number and `{page-size}` for the size, such as `?page={page}`. Numbers and arrows then render as links, including `rel="prev"` and `rel="next"`, so a server-rendered list works without JavaScript. Cancel `sf-pagination-change` to load a page in place without following the link. Use `page-param` to store the number in the URL and support browser Back and Forward. Use `page-in-title` to append the number to the document title, as in “News — Page 3.”

```html
<sf-pagination appearance="numbers" aria-label="News pages"
  current="3" total="240" page-size="20"
  href="/news/?page={page}" page-param="page" page-in-title></sf-pagination>
```

### Admin list footer

The record range (“41–60 of 240”) and page size selector (“20 per page ▾”) belong to the list. The [data view](/en/sets/view/table/) footer renders them beside `field` pagination, together with actions for selected rows.

### Labels

Button labels and accessible names, including Previous, Next, First, Continue, Load more, and Page, follow the page language. Override individual terms with `previous-label`, `next-label`, `first-label`, `last-label`, `page-field-label`, or the other attributes in the reference.

## Accessibility

- The root is a `nav` landmark named “Result pages” by default. If a page has several lists, provide a distinct `aria-label` for each.
- Arrows are icon buttons or links with accessible names and tooltips. In `numbers` mode, the current page has `aria-current="page"`.
- The number field is labeled “Page:” and navigates on `Enter`. The field and arrows are ordinary `Tab` stops.
- A disabled boundary button stays in place and exposes its disabled state. A disabled link loses its URL and gains `aria-disabled`.
- In `arrows` mode the position is a live region. A screen reader announces the new page. If newly loaded records appear elsewhere on the page, announce them in a `role="status"` region.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `appearance` | string | `field` | `field`, `numbers`, `arrows`, `cursor`, `more` | Use `field` for a compact page field in a table, `numbers` for up to seven positions (five below the sm breakpoint) with links when `href` is set, `arrows` for an unknown page count, `cursor` for a cursor-based list, or `more` for a load button with a count and progress bar. Boundary buttons stay visible to preserve row width. Omitting the attribute retains the legacy footer until 2027-01-01: range, page size selector, page field, separate Load more row, and progress bar. New lists assemble these parts themselves. |
| `middle` | boolean | true | — | Show page navigation and collection summary. |
| `main-class` | string | empty | — | Framework utility classes for the navigation section. |
| `page-label` | string | — | — | Accessible prefix for a numbered page action. Empty: the text of the page's language ("Page" in English). |
| `previous-label` | string | — | — | Accessible name of the previous-page action. Empty: the text of the page's language ("Previous page" in English). |
| `next-label` | string | — | — | Accessible name of the next-page action. Empty: the text of the page's language ("Next page" in English). |
| `last-label` | string | — | — | Visible label of the compatible last-page action. Empty: the text of the page's language ("Last" in English). |
| `show-more-text` | string | — | — | Label of the compatible show-more action. Empty: the text of the page's language ("Show more" in English). |
| `total` | integer | `10` | 0 or greater | Non-negative total item count. |
| `page-size` | integer | `10` | 1 or greater | Positive number of items per page. |
| `page-size-label` | string | — | — | Visible and accessible label of the page-size selector. Empty: the text of the page's language ("Per page:" in English). |
| `count-known` | boolean | true | — | Whether the number of records is known. A host that does not count every answer sets it false, and the view offers the number instead of showing it. |
| `total-exact` | boolean | true | — | false when total is an estimate: the row reads “~N”, the last page and the page count are not offered as exact, and the count link asks for the number (vocabulary 1.1.5 total-exact; gate 29) |
| `can-count` | boolean | false | — | Whether the host can count on request. Without it the view offers nothing and asks for nothing. |
| `counting` | boolean | false | — | A count is on its way; the view shows a short wait in place of the number. |
| `has-next` | boolean | false | — | Whether a further page exists. It is what moves forward and Show more when no total was sent. |
| `loading` | boolean | false | — | First page on its way: pagination renders no pages, because it does not know them and a guess (“1 2” from the default total) would show a page that does not exist, and it sets `aria-busy`. With its own source, it shows a loading indicator; when it follows another element, that element shows it. Any value clears the error (`load-failed`); an sf.data source (`data-sf-source` or `data-sf-for`) sets it itself and clears it with the first page. |
| `show-count-label` | string | — | — | Text of the control that asks the host for the number. Empty: the text of the page's language ("Show the number" in English). |
| `counting-label` | string | — | — | Accessible name of the short wait shown while the count is on its way. Empty: the text of the page's language ("Counting" in English). |
| `first-label` | string | — | — | Accessible name and tooltip of the control that goes to the first page. Empty: the text of the page's language ("First" in English). |
| `page-field-label` | string | — | — | Label of the field that takes a page number. Empty: the text of the page's language ("Page:" in English). |
| `show-more-busy` | boolean | false | — | Mark the Show more control as working while the host fetches the next portion; it is disabled and shows a loader. |
| `shown-label` | string | — | — | Status below the load button. Use `{shown}` for the visible count and `{total}` for the total. Defaults to localized “Showing {shown} of {total}.” A polite status region announces it after each batch loads. |
| `load` | string | `button` | `button`, `auto` | With `button`, press “Show 20 more” to request the next batch. With `auto`, scrolling the button into view also requests a batch, for example in side panels and pickers. It never fires just because the page loaded. Both modes retain the button for keyboard users and browsers without IntersectionObserver. Both emit `sf-pagination-load-more`. |
| `size` | string | `1` | `1/2`, `1` | The step of the size ladder its fields, buttons, labels and page numbers take: 1, or the dense 1/2 of an admin. |
| `href` | string | empty | — | The address of a page as a template, {page} for its number and {page-size} for the page size (“?page={page}”). Set, the arrows are links with rel prev/next and a page typed in the field is opened by its address; a listener that cancels sf-pagination-change takes the move in place and the link is not followed. Empty: the arrows are buttons. |
| `page-param` | string | empty | — | The name of the address's query parameter that holds the page (“page”). Set, the page is read from the address when the element is placed and on Back and Forward (reported as sf-pagination-change), and a move writes it as a new history entry; page 1 is the address without it. Empty: the address is not touched. |
| `page-in-title` | boolean | false | — | Add the page number to the document title, as in “News — Page 3.” Page 1 and removing the element restore the original title. Enable this on only one pagination component per document. |
| `current` | integer | `1` | 1 or greater | the page being read, from 1 (vocabulary 1.1.5 page) |
| `aria-label` | string | empty | — | Accessible name of the navigation landmark. Empty: the text of the page's language ("Result pages" in English). |

#### Shared by all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Template name. |
| `root-class` | string | empty | — | Classes added to the root element the component draws. |
| `root-style` | string | empty | — | Inline style declarations set on the root element the component draws, custom properties included. |

Each attribute has a corresponding camelCase property on the element. For example, `icon-start` becomes `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `goToPage(args: object\|number)` | object | Moves to a page: the number is parsed as an integer and clamped to 1..pageCount when the count is known (only to at least 1 when it is not). Emits sf-pagination-change when the page actually changes; does nothing when the total is a known zero. |
| `showMore()` | object | Emits sf-pagination-load-more with the current paging and the given item; performs no request and changes no state. |
| `loadFailed(args: object)` | object | The first read failed and there is nothing to show: pagination renders no pages and clears loading. With its own source, it shows the error and, if the source is unavailable, “Retry”. The element it follows shows its own error and its own “Retry”. A page written by the host (a change of `total`, `has-next`, `count-known`, `current`, or `page-size`) or the `loading` setting clears it. An sf.data source (`data-sf-source` or `data-sf-for`) calls it itself. |
| `getTopSection()` | object or null | Returns the top section (`.sf-pagination-top`), or null if absent. |
| `getMainSection()` | object or null | Returns the main section (`.sf-pagination-main`), or null if absent. |
| `getBottomSection()` | object or null | Returns the bottom section (`.sf-pagination-bottom`), or null if absent. |
| `setPageSize(size: number\|string)` | object | Sets a positive page size, keeps the current page within the new page count and emits sf-pagination-size-change. A non-positive, non-numeric or unchanged size is ignored. |
| `setAction(action: string)` | object | Selects a batch action by value (an empty value clears the choice) and emits sf-pagination-action-change when it differs from the current one. |
| `setActionForAll(value: boolean)` | object | Sets whether the batch action applies to every record under the filter and emits sf-pagination-action-for-all-change. Turning it on also requests the count (sf-pagination-count with reason action-for-all) when the count is not yet known. |
| `setState(nextState: object)` | object | Writes each key as its kebab-case attribute: false, null, undefined or an empty string removes the attribute, true sets it empty, anything else is stringified. |
| `onPageChange(handler: function, options?: object\|boolean)` | object | Adds a listener for sf-pagination-change; the handler is called with (current, detail, event). Ignores a non-function handler. |
| `onShowMore(handler: function, options?: object\|boolean)` | object | Adds a listener for sf-pagination-load-more; the handler is called with (detail, event). Ignores a non-function handler. |

### Events

Events fire on the element and bubble. Event names use the [shared vocabulary](/en/guide/smart-components/names/). For base element events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-pagination-retry` | empty object | “Retry” in the error of pagination's own source (`load-failed error`; vocabulary §5, `retry`): pagination shows a loading indicator, and the host repeats the same request (an sf.data source does this itself). Canceling the event keeps the error. Pagination that follows another element (`data-sf-for`) leaves the error and its “Retry” to that element and sends nothing. |
| `sf-pagination-change` | `{ previous: number, current: number, total: number, pageCount: number\|null, pageSize: number }` | — |
| `sf-pagination-count` | `{ reason: "total" \| "last-page" \| "action-for-all", current: number, pageSize: number }` | — |
| `sf-pagination-load-more` | `{ direction: any, current: number, total: number, pageSize: number, pageCount: number\|null, hasNext: boolean }` | — |

### About the component

| | |
|:---|:---|
| Tag | `<sf-pagination>`, contract `smart.pagination` version `1.11.0` |
| Distribution | Framework release `ui-87018fb0417e` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. May change in future releases. Documented and tested in its own scenario, with product verification pending. |
| Before the code loads | The server reserves space with a block skeleton (`data-sf-skeleton="block"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Navigation landmark. Supply a label or `aria-label`. Navigate with `Tab`. |
| Source | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/pagination` |
| Class rule | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-pagination` |

## See also

- [Class-based pagination](/en/components/navigation/pagination/) provides the same layout in static markup.
- [Dropdown](/en/smart/navigation/dropdown/) uses the same selection pattern as the page size control.
- Recipe: [List footer](/en/recipes/find/list-bottom/)
