---
title: "Component sets"
description: "Add smart components for a specific task, such as admin navigation, data views, chat, page editing, charts, or effects, with one line on a SIMAI Framework page."
---

# Component sets

The free SIMAI Framework includes general-purpose utilities, components, smart components, a basic list, and a basic table. **Component sets** extend the Framework for specific tasks such as building an admin interface, a task board, a chat, a page editor, or charts.

Sets require SIMAI Framework `5.20261103.2154` (`core.runtime` 1.25.0) or later. Each set release lists its own minimum core version in the catalog below. The legacy `pro` package remains available until 2027-03-01 for projects with a pinned release. See [Pro](/en/pro/).

## What is a set?

A set groups smart components for one task and releases them together:

- Each set has a short name, such as `effects` or `chat`.
- Sets reuse the components supplied by SIMAI Framework.
- Each set describes its own components. Adding one does not require a new Framework release.
- Each set is published on npm as `@simai-studio/<set>` with its own version.

Load SIMAI Framework and name the sets the page needs in one line:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view admin"></script>
```

The Loader fetches only the set components used on the page. See [Connect a set](/en/sets/connect/).

## What belongs in the Framework or a set?

- SIMAI Framework supplies general-purpose buttons, fields, menus, lists, forms, dialogs, tokens, and themes.
- A set builds on Framework components to serve a specific task.
- Sets can depend on other sets. For example, chat uses components from the `view` set to display conversations. Declare every required set on the page.

The basic list and table remain part of the free Framework. Use the `view` set when data needs sorting, filters, pagination, or a different presentation.

## Set catalog

This catalog shows the latest release of each set. It is generated from the `@simai-studio/sets` release catalog and the individual set manifests and is updated with them.

:::card
### Admin — `admin`

Build an admin interface with the `sf-admin-menu` navigation menu (site sections from the navigation port, search, object menu, editing mode, and settings), the `sf-admin-shell` page frame, the `sf-admin-notifications` notification list, and the `sf-admin-activity` background task indicator.

- Version: **1.2.3**, release `admin-dfdf718c8ae4` on November 27, 2026, built with SIMAI Framework `ui-4f5678e8c0ed` (core `>=1.67.0`)
- Components: `sf-admin-menu` 1.17.2, `sf-admin-shell` 1.0.1 (preview), `sf-admin-notifications` 1.0.0 (preview), `sf-admin-activity` 1.0.0 (preview)
- npm package: `@simai-studio/admin`, page declaration: `data-sf-sets="admin"`
- License: Pro. Free for small businesses and noncommercial use. Other users need a commercial SIMAI license.
- [Set documentation](/en/sets/admin/) · [Set website: admin.simai.io](https://admin.simai.io/)
:::

:::card
### Charts — `chart`

Display line, bar, pie, heatmap, funnel, gauge, scatter, box-and-whisker, radar, candlestick, waterfall, treemap, timeline, Sankey, and sunburst charts, as well as maps. Each chart includes tooltips, a keyboard-controlled cursor, a text description, and a data table.

- Version: **1.3.0**, release `chart-105ea59b8819` on November 22, 2026, built with SIMAI Framework `ui-078a4b4c6f6e` (core `>=1.38.0`)
- Components: `sf-chart-bar` 0.6.0 (preview), `sf-chart-box` 0.2.0 (preview), `sf-chart-candlestick` 0.1.1 (preview), `sf-chart-funnel` 0.1.1 (preview), `sf-chart-gauge` 0.1.1 (preview), `sf-chart-heatmap` 0.1.2 (preview), `sf-chart-line` 0.5.0 (preview), `sf-chart-map` 0.1.1 (preview), `sf-chart-metric` 1.0.0 (preview), `sf-chart-parts` 0.4.0 (preview), `sf-chart-pie` 0.4.0 (preview), `sf-chart-radar` 0.2.0 (preview), `sf-chart-sankey` 0.1.1 (preview), `sf-chart-scatter` 0.2.0 (preview), `sf-chart-sparkline` 0.2.1 (preview), `sf-chart-sunburst` 0.1.1 (preview), `sf-chart-timeline` 0.1.1 (preview), `sf-chart-treemap` 0.1.1 (preview), `sf-chart-waterfall` 0.2.0 (preview)
- npm package: `@simai-studio/chart`, page declaration: `data-sf-sets="chart"`
- License: Pro. Free for small businesses and noncommercial use. Other users need a commercial SIMAI license.
- [Set documentation](/en/sets/chart/)
:::

:::card
### Chat — `chat`

Add conversations to a page with `sf-chat-window` (thread list, conversation, composer, and people), `sf-chat-message`, the `sf-chat-composer` input, the `sf-chat-interlocutor` participant picker, and the `sf-chat-threads` conversation list.

- Version: **1.1.2**, release `chat-781e310b0302` on November 27, 2026, built with SIMAI Framework `ui-4f5678e8c0ed` (core `>=1.58.0`)
- Components: `sf-chat-window` 1.14.6, `sf-chat-message` 1.8.2, `sf-chat-composer` 1.3.1, `sf-chat-interlocutor` 1.0.9, `sf-chat-threads` 2.0.5
- npm package: `@simai-studio/chat`, page declaration: `data-sf-sets="chat"`
- License: Pro. Free for small businesses and noncommercial use. Other users need a commercial SIMAI license.
- Required set: `view` `>=1.3.0 <2.0.0`
- [Set documentation](/en/sets/chat/)
:::

:::card
### Page editor — `editor`

Edit layout and text in a single document with the `sf-editor` block editor. It supports editing at different nesting levels, a block catalog, settings, data binding, a block builder, and a page panel. The application supplies the page, blocks, theme, permissions, and data sources.

- Version: **1.6.3**, release `editor-bf638d73f3ea` on November 28, 2026, built with SIMAI Framework `ui-4f5678e8c0ed` (core `>=1.43.0`)
- Components: `sf-editor` 1.6.3
- npm package: `@simai-studio/editor`, page declaration: `data-sf-sets="editor"`
- License: Pro. Free for small businesses and noncommercial use. Other users need a commercial SIMAI license.
- [Set documentation](/en/sets/editor/)
:::

:::card
### Effects — `effects`

Add animated page backgrounds with the `sf-effect` element, its rendering engine, and the effects catalog.

- Version: **1.0.0**, release `effects-ad9823f83a56` on November 3, 2026, built with SIMAI Framework `ui-eea8c0a97cc7` (core `>=1.25.0`)
- Components: `sf-effect` (preview)
- npm package: `@simai-studio/effects`, page declaration: `data-sf-sets="effects"`
- License: Apache-2.0, the same license as SIMAI Framework
- [Set documentation](/en/sets/effects/) · [Set website: effects.simai.io](https://effects.simai.io/)
:::

:::card
### Mail — `mail`

Build an email editor with the `sf-mail-letters` message list, `sf-mail-library` block library, `sf-mail-structure` outline, `sf-mail-canvas` canvas, and `sf-mail-inspector` properties panel. The application supplies the messages, blocks, and storage.

- Version: **1.0.2**, release `mail-2cc3c5454ba2` on November 27, 2026, built with SIMAI Framework `ui-4f5678e8c0ed` (core `>=1.69.0`)
- Components: `sf-mail-library` 1.0.8, `sf-mail-letters` 1.1.3, `sf-mail-structure` 1.1.2, `sf-mail-canvas` 1.1.10, `sf-mail-inspector` 1.1.5
- npm package: `@simai-studio/mail`, page declaration: `data-sf-sets="mail"`
- License: Pro. Free for small businesses and noncommercial use. Other users need a commercial SIMAI license.
- [Set documentation](/en/sets/mail/)
:::

:::card
### Data views — `view`

Display application records with `sf-view`, the `sf-view-table` table (sorting, filters, and pagination), the `sf-view-properties` record details view, the `sf-view-flow` feed, the `sf-view-board` board, `sf-view-cards` cards, and the `sf-view-calendar` calendar.

- Version: **1.20.1**, release `view-576ff3348e33` on November 28, 2026, built with SIMAI Framework `ui-4f5678e8c0ed` (core `>=1.69.0`)
- Components: `sf-view` 1.41.1, `sf-view-table` 1.40.1, `sf-view-properties` 1.33.1, `sf-view-flow` 1.3.2 (preview), `sf-view-board` 1.5.2 (preview), `sf-view-cards` 1.5.4 (preview), `sf-view-calendar` 1.3.3 (preview)
- npm package: `@simai-studio/view`, page declaration: `data-sf-sets="view"`
- License: Pro. Free for small businesses and noncommercial use. Other users need a commercial SIMAI license.
- [Set documentation](/en/sets/view/)
:::

## Working with sets

- [Connect a set](/en/sets/connect/) — add a set to a page with one line.
- [Versions and compatibility](/en/sets/versions/) — find a set release that works with your Framework version.
- [License](/en/sets/licence/) — check which sets require a paid license.
- [Component names](/en/sets/names/) — see how sets avoid naming conflicts.
