---
title: "View preferences"
description: "Save a user’s column order and widths, sort order, page size, and other view preferences in the browser or in their account on the server."
---

# View preferences

SIMAI Framework uses one store, `SF.Preferences`, for changes users make to a **view**. Examples include reordering, resizing, hiding, or pinning columns, changing the sort order or page size, and resizing a panel. Without a server, preferences stay in the browser. A site with per-user settings, such as Larena, can also store them on the server and apply them before the first render. The first frame that displays data columns then uses the user’s layout.

## What counts as a view preference?

- **View preferences** include layout, order, size, visibility, sorting, density, and collapsed state. Store them in `SF.Preferences`.
- **Data and filter values** are stored separately. A saved set of filters is a named view that users can share.

## Key and value

Use a key of the form `<component>/<instance>`, such as `sf-table/cms.solutions` or `sf-resizer/menu`. The instance is a stable name for the collection, menu, or other item being displayed. Pass it through a component attribute, such as `preferences-key` on a table or `storage-key` on a [resizer](/en/smart/overlays/resizer/). Without a key, the component saves no preference. This keeps example tables in the documentation in their initial state.

The component owns the value, a plain JSON object. It reads only the fields it recognizes and leaves values from unsupported newer format versions intact. The component declares its key, format version, and fields in `persistence.view_preference` in the [manifest](/en/guide/smart-components/folder/). See [Value fields](#value-fields) for the list. The table and its enclosing data view both write fields under `sf-table/<instance>`. In an assembly, a key with `"persist": "local"` stores the user’s view (see [History and persistence](/en/guide/smart-components/assemblies/#history-and-persistence)).

## Value fields

These fields come from `persistence.view_preference` in the manifests for release `ui-87018fb0417e` and its packages. This reference is updated with the manifests.

### `<sf-resizer>`

The key is `sf-resizer/<storage-key>` and the format version is `v: 1`. A “Yes” in the first-render column means the server can include the field in the page’s `data-sf-preferences` block.

| Field | Type | Writer | First render | Meaning |
|:---|:---|:---|:---|:---|
| `width` | `integer` | `sf-resizer` | Yes | Panel width in CSS pixels after the user drags the handle. Clamped to `min` and `max` when applied. |
| `folded` | `boolean` | `sf-resizer` | No | Whether a `collapsible` panel is collapsed. The panel returns to `width` when expanded. |

### `<sf-view-table>`

The instance key is `sf-table/<preferences-key>`. The shared key is `sf-table/*`. The format version is `v: 1`. A “Yes” in the first-render column means the server can include the field in the page’s `data-sf-preferences` block.

| Field | Type | Writer | First render | Meaning |
|:---|:---|:---|:---|:---|
| `columnSettings` | `object` | `sf-view-table` | Yes | Column layout indexed by column key: `visible` (Boolean), `width` (CSS length), `order` (number), and `pinned` (`start` or `end`). These values override the application’s column settings. Unlisted columns keep the application’s settings. |
| `widths` | `object` | `sf-view-table` | Yes | Widths set by dragging, indexed by column key and stored as `"<N>px"`. With `remember-widths`, a table can save widths under its own key even without `preferences-key`. |
| `view` | `object` | `sf-view-table` | Yes | Table appearance: density (`normal` or `compact` for the entire list), stripes, lines, `singleLine`, and `stickyHead`. A `spacious` value saved before 1.30.0 is read as `normal`. Values under `sf-table/*` apply to all the user’s tables, with instance-specific values taking precedence. |
| `sort` | `array` | `sf-view` | Yes | The user’s sort order as `[{key, direction}]`. The enclosing data view writes and reads this field so its first request uses the saved order. |
| `pageSize` | `integer` | `sf-view` | Yes | The page size selected by the user. The data view writes and reads it so its first request asks for that many records. |

## Storage locations

| Location | When used | How it works |
|:---|:---|:---|
| Browser | Always | Stored in `localStorage` under `sf-pref:<key>`. Also serves as a first-render cache. |
| User account on the server | When the page connects a host store | Connect with `SF.Preferences.useHost(adapter)`. Values supplied by the host take precedence over browser values. |

The browser copy is shared by everyone who signs in to the site from that browser. On sites with per-user preferences, include every key the page reads in the server-rendered page. Use `null` when the user has no saved value (see [Connect a host store](#connect-a-host-store)). Otherwise, the page can display a previous user’s layout or restore an old browser copy after the user resets the view on another device.

Browser writes are immediate. Server writes have a 400 ms delay per key. When the user leaves the page, pending writes are sent immediately. Components also receive updated values when a preference changes in another tab.

The SIMAI Framework contract checks that components access storage through the preference API instead of using `localStorage` directly.

## Connect a host store

`SF.Preferences` is available as soon as `core.js` finishes executing. Connect the host store in an inline script immediately afterward, before Loader loads smart elements:

```js
SF.Preferences.useHost({
  save: (key, value) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {
    method: 'PUT', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(value), keepalive: true,
  }),
  remove: (key) => fetch(`/admin/preferences/${encodeURIComponent(key)}`, {method: 'DELETE', keepalive: true}),
  load: (keys) => fetch(`/admin/preferences?keys=${keys.map(encodeURIComponent).join(',')}`).then((r) => r.json()),
});
```

The adapter requires `save`. The `remove` and `load` methods are optional. `load(keys)` receives an array of keys and returns a promise for a `{key: value}` object. The example encodes each key with `encodeURIComponent` and joins the keys with commas in the URL. Return `null` for a key with no saved value for the current user. Omitting a key from the response preserves the browser copy. Use `keepalive: true` because pending writes are sent from the `pagehide` handler. Otherwise the browser may cancel them as the page closes.

`save` receives only a key and a value. The last write wins. If the promise returned by `save` or `remove` rejects, `SF.Preferences` logs a warning without retrying. If users edit their preferences on multiple devices and losing a write matters, implement conflict handling in the adapter. Keep the revision returned by the server and send it with the next write, for example in an `If-Match` header. If the server rejects the write, read the current value, merge the changes, and write again.

To apply a user’s layout even on their first visit from a new device, embed their preferences in the page. The component reads them before its first render:

```html
<script type="application/json" data-sf-preferences>
  {"sf-table/cms.solutions": {"v": 1, "sort": [{"key": "updated", "direction": "desc"}], "pageSize": 50,
   "columnSettings": {"code": {"order": 10, "visible": true, "pinned": false, "width": "120px"}}},
   "sf-tabs/vm-record": null}
</script>
```

Include every key the page reads. If the user has no value for a key, include it with `null`, as with `sf-tabs/vm-record` above. This clears the browser copy, including layouts saved by a previous user or reset on another device.

Place the block anywhere in the page before components are connected. It is read once, on the first preference lookup.

In JavaScript, `SF.Preferences.preload(values)` does the same thing. Values that differ from the browser copy replace it, and subscribers receive the update. The table applies the new layout over the columns supplied by the host. Any column missing from the preference returns to its host settings.

## Read and write preferences

| Method | Behavior |
|:---|:---|
| `read(key)` | Immediately returns the host value if supplied, otherwise the browser value. |
| `readMerged(...keys)` | Merges values field by field, from general to specific. For example, `sf-table/*` supplies shared preferences underneath `sf-table/<instance>`. |
| `write(key, value)` | Saves the view. If the value already matches the stored value, skips both the write and the host request. |
| `remove(key)` | Resets the view by removing it from the browser and the server. |
| `subscribe(key, fn)` | Receives updates from another tab or the host, and receives `null` after `remove(key)` on the same page. Returns an unsubscribe function. |
| `load(keys)` | Requests keys the host has not supplied yet, for example when a component appears later. |
| `flush()` | Sends pending writes immediately and returns nothing. |

## Table layout preferences and the port layer

For `<sf-view>`, two places store column layout:

- **The preference** at `sf-table/<preferences-key>` holds the fields listed above. The view reads it before its first request, so the request includes the user’s sort order and page size, and the first frame with data columns uses the saved layout. Sort order and page size are stored only here.
- **The port’s personal layer** is `data.column_settings.layers.personal` in the application response. When columns change, the view sends the application a `settings.save_personal` intent with the layer revision. The application checks the revision when saving the layout.

A column change writes to both places. On screen, the table starts with `data.columns` from the application response, including order, widths, and visibility. It then applies the preference. The view uses the port layer’s revision for writes and does not apply the port layers to the table itself.

To restore a layout across devices, connect a host store and include the values in `data-sf-preferences`, or use the personal layer when building `data.columns`. The response must include the personal layer and its revision, or at least a `target` with the revision. Without it, the view does not send column-setting writes. See [Column templates and settings](/en/sets/view/table/#presets-and-column-settings).

## Precedence

For each field, later values override earlier ones:

1. The component default.
2. The host default for the instance, supplied in application data. For a data view, this is `data.columns` with its order, widths, and visibility.
3. The user’s shared table preferences (`sf-table/*`), including density, stripes, and wrapping.
4. The user’s preferences for this instance (`sf-table/<instance>`).

## Reset a view

Components that persist a view offer a reset alongside their settings. In table settings, **Reset** removes `columnSettings` and `widths` while keeping the sort order, page size, and `view`. In `<sf-view>`, it also writes an empty layout `{}` to the port’s personal layer using that layer’s revision. To reset a panel’s width, double-click the resize handle.

Calling `SF.Preferences.remove(key)` from the page removes the entire value from both the browser and the host. An open table immediately restores the application’s columns. The open data view retains its active sort order and page size until reload. To reset those immediately as well, a page-level **Reset table view** button performs all three steps:

```js
SF.Preferences.remove('sf-table/cms.solutions');
view.resetColumnSettings();
view.changeQuery({sort: [], per_page: 25, page: 1});
```

## Components that store view preferences

- The [resizer](/en/smart/overlays/resizer/) stores panel width under `sf-resizer/<storage-key>`.
- The [data view](/en/sets/view/table/) stores table layout, sort order, and page size under `sf-table/<preferences-key>`.
- The Larena [admin menu](/en/sets/admin/admin-menu/) stores its collapsed state and open section under `sf-admin-menu/main`. The port’s navigation column resizers store their widths under `sf-resizer/admin-nav-first` and `sf-resizer/admin-nav-second`.

[Tabs](/en/smart/navigation/tabs/) with `configurable` report the tab order and hidden tabs through `sf-tabs-settings-change`. The application saves them in its own store or calls `SF.Preferences.write('sf-tabs/<key>', {v: 1, order, hidden})`, then restores them with `setSettings()`. As with tables and panels, `v` is the value’s format version.

## See also

- [Assemblies](/en/guide/smart-components/assemblies/#history-and-persistence) describes the `persist` flag on assembly keys.
- [Server data](/en/guide/smart-components/data/) describes data supplied by the application.
- [Component interaction rules](/en/guide/standards/interaction-rules/) explains how components share user preferences through `SF.Preferences`.
