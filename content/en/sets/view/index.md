---
title: "Data views"
description: "The view set displays application records as a table, record card, board, card grid, or calendar through one data port."
---

# Data views

The `view` set displays application records such as orders, products, tasks, and users. The application owns the records, permissions, and persistence. Components request data through the `simai.dataview-port` port and display the response. The `layout` attribute on `<sf-view>` selects a table, board, card grid, or calendar for the same list.

| Task | Component |
|:---|:---|
| Search, filter, sort, and page through many server-side records | [`<sf-view>`](/en/sets/view/view/) with a [table](/en/sets/view/table/) inside |
| Group records by status and change their status by moving cards | [Board](/en/sets/view/board/), `layout="board"` |
| Display records with images in a grid | [Cards](/en/sets/view/cards/), `layout="cards"` |
| Display each record on its date | [Calendar](/en/sets/view/calendar/), `layout="calendar"` |
| View and edit a single record’s fields | [Record card](/en/sets/view/properties/) |

Free SIMAI Framework includes a [list](/en/smart/content/list/) and [tables built with utilities](/en/utilities/tables/) for simple displays without a port.

## Setup

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

The live examples in this section use the release listed under Set release, which also gives each component’s version.

## Pages

- [Data view](/en/sets/view/view/) — `<sf-view>`: access application records through a data port with search, filtering, sorting, paging, and display modes.
- [Table](/en/sets/view/table/) — `<sf-view-table>` inside `<sf-view>`: columns, rows, actions, selection, column settings, and paging.
- [Record card](/en/sets/view/properties/) — `<sf-view-properties>`: view one record’s fields by section and save edits against one revision.
- [Board](/en/sets/view/board/) — `<sf-view-board>`: group records by the values of one field. Moving a card changes the field.
- [Cards](/en/sets/view/cards/) — `<sf-view-cards>`: display records in a grid with a cover, title, and up to four fields per card.
- [Calendar](/en/sets/view/calendar/) — `<sf-view-calendar>`: display records by date in month, week, day, or list mode.

## Set release

Release details come from the `@simai-studio/sets` release catalog and set manifest.

- Version: **1.21.0**, release `view-b3726e054f88`, November 30, 2026. Built on SIMAI Framework `ui-23a7f858ed53` (core `>=1.69.0`).
- Components: `sf-view` 1.42.0, `sf-view-table` 1.41.0, `sf-view-properties` 1.33.2, `sf-view-flow` 1.3.2 (preview), `sf-view-board` 1.5.2 (preview), `sf-view-cards` 1.5.4 (preview), `sf-view-calendar` 1.3.3 (preview)
- npm package: `@simai-studio/view`. Declare `data-sf-sets="view"` on the page.
- License: Pro. Free for small businesses and noncommercial use. Other users need a commercial SIMAI license.
