---
title: "List footer"
description: "Show the record count, current position, page size, and a way to continue with page numbers, a page field, Next, or Show more."
---

# List footer

Below the list, show the total number of records, the user’s current position, and a way to continue. Match navigation to the list: a page number field for an admin table, linked page numbers for a catalog, or “Show more” for a feed.

## Example

Browse the store orders in the admin area. Use an arrow or enter a page number. Selecting “20 per page” changes the page size and returns to the first page. Switch views above the list to compare the catalog and feed footers.

:::example {id="recipes/list-bottom/overview" label="Orders" preview=sandbox log="sf-pagination-change sf-pagination-load-more sf-button-select change" log_console=true log_open=false}
:::

## When to use it

| List | Footer |
|:---|:---|
| Admin table or list with a known record count | One row: “41–60 of 240 · 20 per page ▾ · ‹ [3] of 12 ›” using `field` |
| Catalog or site search | Use `numbers` with server-provided `?page=` links that also work without scripts. Show up to seven positions, or five on phones. |
| Unknown page count | “Back / Next” with `arrows`, `count-known="false"`, and `has-next` |
| Server uses cursors and has no last page | “Start · Next” with `cursor` |
| Feed, messages, or comments | “Show more” with `more`, separate from arrows |
| Record card or article | Use the [adjacent document pager](/en/smart/navigation/pager/) with “‹ 3 of 240 ›” or “Previous / Next.” |

## States

:::example {id="recipes/list-bottom/states" label="Footer states" preview=sandbox}
:::

## On phones

Open the example at phone width. The admin footer wraps onto two lines: “1–20 of 340” and “20 per page” above centered page navigation. Catalog pagination shrinks to five positions, and “Show more” stays centered.

:::example {id="recipes/list-bottom/phone" label="List footer on a phone" preview=sandbox}
:::

## Density

Use compact density in the admin area with size 1/2 buttons and input and tighter button spacing. Use the regular size on a site.

:::example {id="recipes/list-bottom/density" label="Regular and compact density" preview=sandbox}
:::

## UI copy

- Write the range as “41–60 of 240” without a “Total” prefix.
- Prefix an estimate with a tilde, such as “approximately 12,000” shown as “∼12,000.” Offer “Show count” to get the exact number.
- Use “20 per page,” with menu options for 10, 20, 50, and 100.
- Explain what failed: “Couldn’t load 20 more messages,” with a Retry button.

## Components

| Part | Component | Configuration |
|:---|:---|:---|
| Range | Page text | “41–60 of 240” in muted text with tabular digits |
| Page size | [Button](/en/smart/actions/buttons/) | `appearance="ghost"`, `scheme="on-surface"`, and `menu`. On `sf-button-select`, return to the first page. |
| Page navigation | [Pagination](/en/smart/navigation/pagination/) | Set `appearance` for the list, with `total`, `page-size`, and `current`. An explicit `appearance` renders only the navigation. Place range and page size controls alongside it. |
| Show more | [Pagination](/en/smart/navigation/pagination/) | `appearance="more"`, `show-more-busy` while loading, and `sf-pagination-load-more` |
| Empty | [Empty state](/en/smart/feedback/empty-state/) | `kind="nothing-found"`. Omit the footer. |
| Phone layout | Page style | Center navigation on its own row with `flex-basis: 100%`. |

## Accessibility

Keyboard navigation:

1. After the last list row, Enter opens the “20 per page” menu. Use arrows and Enter to choose. Next come First, Previous, the page number field, Next, and Last.
2. Type a number in the page field and press Enter. An invalid number restores the current page.
3. After navigation, keep focus on the activated button. After Show more, move focus to the first new row.

| Element | Screen reader announcement | Source |
|:---|:---|:---|
| Page navigation | “Order pages” navigation | `aria-label` |
| Page number | “Page 5, current” | Pagination |
| Disabled Previous | “Previous page, unavailable” | Pagination |
| Size | “20 per page, menu” | Button with `menu` |

## Implementation guidelines

:::example {id="recipes/list-bottom/do-dont" label="Implementation guidelines" preview=sandbox}
:::

- **Disable unavailable arrows at the ends.** Keep them in place so the row stays the same width and touch targets remain stable.
- **Omit the footer for an empty list.** Use the empty state to explain what to do instead of showing “0 of 0” and disabled arrows.
- **Use links for catalog pages.** Search engines and users without scripts can follow `?page=`.

## Copy for AI

```html
<!-- SIMAI Framework recipe: List footer, release ui-1ed6b6c9a040.
Rules:
1. Choose sf-pagination appearance for the list: "field" for admin tables, "numbers" with server-provided ?page= links for catalogs, "arrows" with count-known="false" and has-next for unknown counts, "cursor" for cursor pagination, and "more" centered on its own row for feeds.
2. In the admin area, use one row: muted range text (“41–60 of 240”), an sf-button (“20 per page”) with appearance="ghost" scheme="on-surface" and menu, and sf-pagination at the far edge. An explicit appearance renders navigation only. Use gap-1/3.
3. On phones, place the range and page size above the centered navigation (flex-basis: 100%).
4. Changing page size returns to the first page. Disable boundary buttons and keep them visible.
5. For an empty list, render sf-empty-state and omit the footer. Set show-more-busy during loading. If loading fails, show the reason and Retry.
6. In the admin area, use data-sf-density="compact" and size="1/2". -->
<div class="list-foot" data-sf-density="compact">
  <span class="list-range">41–60 of 240</span>
  <sf-button class="list-size" size="1/2" appearance="ghost" scheme="on-surface" text="20 per page" icon-end="expand_more" menu='[{"id":"20","text":"20 per page"},{"id":"50","text":"50 per page"},{"id":"100","text":"100 per page"}]'></sf-button>
  <div class="list-nav"><sf-pagination appearance="field" size="1/2" total="240" page-size="20" current="3" aria-label="Order pages"></sf-pagination></div>
</div>
<style>
.list-foot { display: flex; flex-wrap: wrap; align-items: center; gap: var(--sf-space-1\/3); }
.list-range { color: var(--sf-on-surface-variant); font-variant-numeric: tabular-nums; white-space: nowrap; }
.list-nav { margin-inline-start: auto; }
@media (max-width: 37.5rem) {
  .list-foot .list-size > button { margin-inline-start: auto; }
  .list-foot .list-nav { flex-basis: 100%; display: flex; justify-content: center; margin-inline-start: 0; }
}
</style>
```

## Where it is used

| Product | Screen |
|:---|:---|
| Larena admin | Orders, pages, and users: page field or cursor |
| Larena and Bitrix sites and stores | Catalog and search: linked page numbers |
| SIMAI Pro mail and chat | Message list: Show more |

## Implementation notes

The [Data view table](/en/sets/view/table/) renders the range, page size, and navigation in one footer row. For a simple list, assemble the parts as shown here. Pagination handles only navigation.

## See also

- [Pagination](/en/smart/navigation/pagination/) — variants and settings
- [Adjacent document](/en/smart/navigation/pager/) — move between records or articles
- [Record list](/en/recipes/find/resource-list/) — the complete list screen
