---
title: "Admin menu"
description: "Build admin navigation from the application’s navigation port, including a section rail, section column, search, favorites, notifications, and profile."
---

# Admin menu

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.18.0]{variant=outline scheme=on-surface size=1/2}

The admin menu provides navigation for an admin interface: a section rail, the open section’s column, search, favorites, a notification bell, and a profile. The application decides what to show and which operations to allow. The menu requests and renders that information. Use it in an admin interface or another application with side navigation. The [page header](/en/smart/composite/page-header/) displays the page title, record count, and page actions.

**Part of the `admin` set.** The [`admin` set](/en/sets/admin/) ships from the `simai/ui-admin` repository under the [Pro license](/en/sets/licence/), separately from the SIMAI Framework release. See the [set documentation](https://admin.simai.io/ru/components/admin-menu/) for full details of the menu, admin shell, and notifications.

## Example

Select a section on the rail, open search with the magnifying glass or `Cmd+K` / `Ctrl+K`, favorite a row with its star, switch servers using the square at the top, or open the profile at the bottom. The log below the example shows what the menu requested from the application.

:::example {id="smart-components/admin-menu/overview" label="Menu connected to a port" log="sf-admin-menu-navigate sf-admin-menu-query sf-admin-menu-toggle sf-admin-menu-open sf-admin-menu-save sf-admin-menu-read sf-admin-menu-sign-out sf-admin-menu-column-change"}
:::

An in-memory demonstration host answers the examples’ requests. A production page gets responses from its own server.

## Usage

### Load the set

The element loads when the page declares the `admin` set on the core script:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="admin"></script>
```

To pin a version, append it to the name: `data-sf-sets="admin@1.2.2"`. To use a custom build URL, set `SF_BOOT_CONFIG.packages.admin` before loading the core script. See [Load a set](/en/sets/connect/).

### Navigation port

The port object has `port`, `version`, and `capabilities` fields and a `raise(intent, payload)` method that returns the application’s response. Connect it with `connectPort(port)`. The menu accepts `simai.admin-navigation-port` versions `1.0.0` through `1.2.0` and rejects other ports. Until a port connects, it shows a navigation placeholder.

`capabilities` lists the features the application supports. The menu displays controls only for supported capabilities.

| Capability | What appears | Intents |
|:---|:---|:---|
| — | Menu and navigation through its rows | `navigation.load`, `item.open` |
| `site-switch` | Site selector when more than one site is available | `site.switch`, `sites.search` |
| `search` | [`sf-search`](/en/smart/composite/search/) dialog launched with `Cmd+K` or `Ctrl+K` for sections, records, and commands. Application groups serve as filters. Includes recent queries and [`sf-kbd`](/en/components/content/kbd/) keycaps. | `search.query`, `search.choose` |
| `favourites` | Stars on rows and a favorites section | `favourite.toggle` |
| `menu-profiles` | Menu profiles and customization mode | `view.profile`, `view.create`, `view.rename`, `view.delete`, `view.save`, `view.reset` |
| `notifications` | Notification bell with unread count | `notifications.load`, `notifications.read` |
| `preferences` | Personal theme and language preferences. Theme appears as an [`sf-settings`](/en/smart/navigation/settings/) row in the profile menu. | `preference.theme`, `preference.language` |
| `sign-out` | Sign out in the profile menu | `session.sign-out` |

An intent response is an object whose `answer` field is `applied`, `refused`, or `unavailable`. The menu treats an exception from `raise` as `unavailable`. An `applied` response to `navigation.load` includes the entire menu: `revision`, `current`, `items`, `favourites`, `profiles`, `rights`, and `person`. For an open object, it also includes that object’s `context` menu. Each entry in `items` has `{key, kind, level, label, icon, href, children}`. Supported `kind` values are `root`, `section`, `page`, `divider`, `heading`, and `link`. Use `level="install"` for rows shared by all sites. Row counts represent unread or pending items only. The [page header](/en/smart/composite/page-header/) displays the record count.

The menu delegates navigation to the page. It raises `item.open` and, after an `applied` response, emits `sf-admin-menu-navigate` with `{key, href}`. Applications with their own router navigate on this event. A page with unsaved changes can cancel it with `preventDefault` to keep the current row, screen, and focus. Each intent also emits an event named for its verb, such as `sf-admin-menu-open`, `-toggle`, `-save`, or `-query` (see the reference below). These events let the page observe user requests. Only the port answers them.

If favorites or sections change outside the menu, for example through a star in the page header, call `refresh()` to request `navigation.load` again.

```js
const menu = document.querySelector('sf-admin-menu');
await customElements.whenDefined('sf-admin-menu');
menu.connectPort({
  port: 'simai.admin-navigation-port',
  version: '1.0.0',
  capabilities: ['search', 'favourites', 'preferences'],
  raise: (intent, payload) => api.adminNavigation(intent, payload),
});

document.addEventListener('sf-admin-menu-navigate', (event) => {
  if (event.detail.href) router.push(event.detail.href);
});
```

### Object menu

When a server, site, or other object is open, the application returns its menu in `context`. The second column displays that menu in place of the section.

:::example {id="smart-components/admin-menu/object" label="Menu for the open server"}
:::

### First response in the page

The server can embed the first `navigation.load` response as `first-answer` in a `data-sf-settings` block. The menu renders sections immediately without a placeholder, and the port responds afterward. The example below runs without a port.

:::example {id="smart-components/admin-menu/first-answer" label="Menu from the first response"}
:::

While awaiting a response on wide screens, the placeholder reserves the number of columns specified by `expected-columns`: `1` with no open section or `2` with an open section. The correct count prevents the menu width from changing when the response arrives.

### Section column

Users can hide or show the section column directly or press `Ctrl/Cmd+B`. The [personal view](/en/guide/smart-components/view-preferences/) saves this choice under `sf-admin-menu/main`. The page can call `showColumn()`, `hideColumn()`, and `toggleColumn()`. The `sf-admin-menu-column-change` event reports the result in `{open}`.

On narrow screens the menu stays collapsed until the page sets `open`, for example in response to its own menu button.

## Accessibility

- The menu is a `navigation` landmark. Give it an `aria-label` in the page language, such as “Administration sections.” The default is in English.
- Rows are links and buttons in the regular `Tab` order. `Enter` and `Space` open a row or section.
- Context menus focus the first available item on opening. `Escape` restores focus to the button that opened the menu.
- `Cmd+K` or `Ctrl+K` (`search-shortcut`) opens search over the page. `Escape` dismisses search, the site selector, and the profile menu in sequence.
- Done, `Escape`, and Finish customization exit customization mode and return focus to the button that opened it.

## API reference

This reference is generated from the component manifest in `admin` release `admin-5e9efe2d552a` on Framework release `ui-22467e65a6a9`. It updates with each release. To correct a description, edit the manifest.

Each attribute has a matching camelCase property. For example, `search-placeholder` maps to `searchPlaceholder`. The property for `template` is `templateName`.

| | |
|:---|:---|
| Tag | `<sf-admin-menu>` |
| Purpose | Admin navigation through the application’s navigation port: icon rail, section column, search, favorites, notifications, and customization mode. |
| Contract | `smart.admin-menu`, version `1.18.0` |
| Distribution | `admin` package (`SF_BOOT_CONFIG.packages.admin`) |
| [Lifecycle](/en/guide/smart-components/quality/#component-readiness) | Experimental. The API may change between releases. |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | `host-required` |
| Placeholder before code loads | The server sets `data-sf-skeleton="menu"`. The component has no separate skeleton for loading data. See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |

### Attributes

- `template` — `string`, default `default`, supported value `default`. Rendering template name. `default` uses the built-in template.
- `root-class` — `string`, empty by default. Custom CSS classes for the rendered element.
- `root-style` — `string`, empty by default. Custom styles for the rendered element, such as `max-width: 20rem`.
- `search-shortcut` — `string`, default `mod+k`. Opens search from anywhere on the page. Set an empty value to disable the shortcut.
- `current` — `string`, empty by default. Key of the current page’s row. When empty, the menu uses the row matching the page URL.
- `expected-columns` — `integer`, default `2`, range 1–2. Placeholder columns on wide screens before the application responds. Use `1` with no open section, as on a dashboard, and `2` with an open section. Matching the final layout keeps the menu width stable. This value does not limit the final column count.
- `open` — `boolean`, default `false`. The page sets this when it uses its own menu button. On phones the menu stays hidden while `false` (`data-open`). When omitted outside an `sf-admin-shell`, the menu provides its own Menu button and drawer. Inside an `sf-admin-shell`, the shell’s top bar button opens it.
- `first-level` — `string`, default `overlay`. Values: `expanded`, `overlay`, `rail`. On desktop, `overlay` shows an icon rail. Hover for 300 ms or move focus into the rail to expand the first level above the content. It closes 150 ms after the pointer leaves. `expanded` shows names and icons in the normal flow. `rail` shows only icons, with the name and count in a tooltip. A user’s Menu appearance preference takes precedence, stored under `sf-admin-menu/main` in `SF.Preferences` as `firstLevel`. On tablets with `adapt="auto"`, `expanded` resolves to `overlay` (R10). Phones use a drawer (R11). With touch input, `overlay` behaves as `rail` (R14). Reflected in `data-first-level` (`expanded`, `overlay`, `rail`, or `drawer`) and `data-resolved`.
- `panels` — `string`, default `two`. Values: `one`, `two`. `two` displays the first level beside the section column. `one` displays both levels in one panel. The `branches` setting determines how root rows open. The column toggle becomes a pin that switches between the expanded and collapsed views. This preference is stored per user under `sf-admin-menu/main` as `collapsed`. Reflected in `data-panels`.
- `branches` — `string`, default `inline`. Values: `inline`, `flyout`, `drill`. Applies to the one-panel layout. `inline` opens root rows in place. `flyout` opens a panel beside the root in the icon rail (R7). Expanded and overlay views open branches in place (R8). `drill` enters the selected root and provides a Back row. On phones, `flyout` resolves to `drill` (R12). Two-panel layouts ignore this setting. Reflected in `data-branches`.
- `side` — `string`, default `start`. Values: `start`, `end`. The logical edge of the page where the menu sits, mirrored in right-to-left layouts. Overlays and flyouts open away from this edge, and phone drawers slide in from it. With `side="end"`, `sf-admin-shell` places the menu at the end of its row. Reflected in `data-side`.
- `adapt` — `string`, default `auto`. Values: `auto`, `none`. `auto` shows `expanded` as `overlay` on tablets from 44rem to 72rem, freeing space for the content (R10). `none` keeps the configured view until phone width. Both modes use a drawer on phones.
- `aria-label` — `string`, default `Admin menu`, minimum length 1.
- `first-answer` — `object`. First application response to `navigation.load`, embedded in the page as JSON in `data-sf-settings`. The menu renders it immediately without a placeholder, then receives the port response.

### Layout document properties

A `smart.admin-menu` node in a [layout document](/en/guide/layouts/building/smart-component/) (`simai.composition.document.v1`) accepts:

- Properties: `template`, `search-shortcut`, `current`, `expected-columns`, `open`, `first-level`, `panels`, `branches`, `side`, `adapt`, and `aria-label`.

Use the same values and types as the corresponding attributes. Write string values as strings (for example `"size": "1"`). A number such as `1` triggers a `schema_enum` or `schema_type` diagnostic. Use `true` or `false` for booleans.

### Methods

- `refresh()` returns `object`. Reload the menu from the application after an external change, such as marking a favorite in the page header. Has no effect before the port connects.
- `toggle(args: object)` returns `object`. Add a row to the user’s favorites or remove it (`favourite.toggle`). Rejects the request without a port.
- `showColumn()` returns `object`. Show the section column again, with the current object’s menu or the section containing the page. If there is nothing to show, the column stays closed. The page’s Show column button calls this method.
- `hideColumn()` returns `object`. Hide the section column without reserving empty space. The icon rail stays visible.
- `toggleColumn()` returns `object`. Toggle section column visibility, like Ctrl/Cmd+B.
- `setHostPort(host: object)` returns `object`. Connect the application answering through `simai.admin-navigation-port`. The menu replaces its placeholder with navigation from the response.
- `connectPort(port: object)` returns `object`. The base SIMAI Framework action `connect-port {port}` supplies the navigation port, stored as `sfPort`. Returns an outcome, including `refused other-port` for a different port or `port-unsupported` for an unsupported version. `setHostPort` provides the same integration.

### Events

All events fire on the element and bubble. See [Names and shared vocabulary](/en/guide/smart-components/names/) for the verbs used in event names and the [base interface](/en/guide/smart-components/model/#base-interface) for inherited events.

- `sf-admin-menu-query` — `detail`: `{ kind: "site" | "search", query: string, requestId?: string, intent?: string, payload?: object }`. Requests a site or search query.
- `sf-admin-menu-reset` — `detail`: `{ kind: any, id?: any, intent?: string, payload?: object }`. kind view.
- `sf-admin-menu-navigate` — `detail`: `{ id: any, key: string, href: string|null, region?: boolean }`. The application applied `item.open`, making this the page’s row. An application with its own router navigates on this event. The page can call `preventDefault` when it has unsaved changes. The current row, screen, and focus then stay in place and the object menu link does not open. If navigation is approved later, the page navigates and identifies the row through `current`. Otherwise the row becomes current when the event completes without cancellation.
- `sf-admin-menu-refresh` — `detail`: `{ kind: string, intent: string, payload: object, reason?: string|null, site?: any }`. Requests `navigation.load` or `notifications.load` from the application.
- `sf-admin-menu-open` — `detail`: `{ kind: string, intent: string, payload: object, id: any, href?: string|null, group?: string|null }`. Requests `item.open`, `site.switch`, `view.profile`, or `search.choose`.
- `sf-admin-menu-toggle` — `detail`: `{ kind: string, intent: string, payload: object, id: any, on: boolean, layer?: "overlay" | "drawer" | "flyout" | "inline", open?: boolean, source?: "user" | "method" | "adapt" }`. Requests `favourite.toggle` with `kind: "favourite"`. When a view layer opens or closes, the event reports `kind: "layer"`, the `layer`, whether it is `open`, the `source`, and the root `id` for a flyout or inline branch. For overlays and drawers, `id` is `null`.
- `sf-admin-menu-save` — `detail`: `{ kind: string, intent: string, payload: object, values?: object, id?: any, revision?: number|null }`. Requests a preference save or `view.save`.
- `sf-admin-menu-create` — `detail`: `{ kind: string, intent: string, payload: object }`. Requests `view.create`.
- `sf-admin-menu-rename` — `detail`: `{ kind: string, intent: string, payload: object, id: any, title: string }`. Requests `view.rename`.
- `sf-admin-menu-delete` — `detail`: `{ kind: string, intent: string, payload: object, ids: array }`. Requests `view.delete`.
- `sf-admin-menu-read` — `detail`: `{ kind: string, intent: string, payload: object, ids: array }`. Requests `notifications.read`. `ids` lists the keys of read items (empty for all). `payload` contains the port’s `{keys, all}`.
- `sf-admin-menu-sign-out` — `detail`: `{ kind: string, intent: string, payload: object }`. Requests `session.sign-out`.
- `sf-admin-menu-column-change` — `detail`: `{ open: boolean }`. The user or page showed or hid the section column. `open` reports its visibility. The preference is saved per user (`SF.Preferences`, `sf-admin-menu/main`, `second`).
- `sf-admin-menu-layout` — `detail`: `{ firstLevel: "expanded" | "overlay" | "rail" | "drawer", branches: "inline" | "flyout" | "drill" | "column", panels: "one" | "two", side: "start" | "end", collapsed: boolean, resolved: array, source: "user" | "adapt" | "method" }`. The menu’s rendered layout changed. `resolved` lists the IDs of the rules that changed the configured values. `source` is `user` for the profile menu’s Menu appearance control, Cmd/Ctrl+B, or the pin; `adapt` for a width or input change; and `method` when the page changes the drawer through `open`. The event is not emitted on initial render.
- `sf-host-port-request` — `detail`: `{ component: object, context: object }`. Requests the application port from the page on connection. Supplying `simai.admin-navigation-port` displays the menu. Without a response, the placeholder remains until a port connects. The earlier integration passes the port through `connectPort({port})`. The event is emitted until 2026-12-01.

### Accessibility

- Role: `navigation`.
- An accessible name is required.
- Keys: `Tab`, `Enter`, `Space`, `Escape`.
- Focus: Context menus focus their first available item after rendering. Escape returns focus to the trigger. Tab and Shift+Tab close the menu and continue from the trigger. Focus outside the menu is unaffected. Done, Escape, and Finish customization exit customization mode and restore focus to its trigger.

### Minimal markup

```html
<sf-admin-menu aria-label="Admin menu" expected-columns="2"></sf-admin-menu>
```

### Source

- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu`
- `simai/ui-admin@5e9efe2d552a3e0ffd692814881143fc8066a95b:package/src/smart/admin-menu/rule.js#name=cl-admin-menu`

## See also

- [Page header](/en/smart/composite/page-header/) for the header beside the menu.
- [Property view](/en/sets/view/properties/) for a record card from the `view` set.
- [Admin](/en/sets/admin/) for the set’s components, release, and setup.
- [Admin set documentation](https://admin.simai.io/) for the admin shell, notifications, and menu.
- [Admin Menu](/en/components/internal/admin-menu/) for the SIMAI Framework classes underlying the menu.