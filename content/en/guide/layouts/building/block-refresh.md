---
title: "Block refresh"
description: "SF.FragmentRefresh updates a chart, table, or counter through its own links and forms. The rest of the page stays in place, and links still work without JavaScript."
---

# Block refresh

A block on an application page often has its own controls, such as a week or month selector on a chart or a filter on a table. When the user follows one of these links, `SF.FragmentRefresh` can update just that block. The API ships with Core and implements the [interface fragment standard](/en/guide/layouts/building/interface-fragments/) (`simai.interface-fragment` 1.1.1, contract 1).

Declare the block in markup. No per-block application code is required. Use ordinary `<a href>` links and `<form method="get">` forms. Without JavaScript, they load the page with the requested URL parameters.

## Enable block refresh

Enable block refresh once in the page shell:

```html
<script>
  SF.FragmentRefresh.enable({scope: '/admin'});
</script>
```

| Option | Purpose | Default |
|:---|:---|:---|
| `scope` | Path prefix where block refresh applies | `/` |
| `onFullLoad` | Function called with `(url, reason)` in place of a full page load | — |
| `timeoutMs` | Response timeout in milliseconds | `10000` |

| Member | Behavior |
|:---|:---|
| `enable(options)` | Enables block refresh on the page. A subsequent call replaces the settings. |
| `disable()` | Disables block refresh and aborts pending requests. |
| `refresh(element, url, {history})` | Refreshes the block at the specified URL from a script. Use `push` (default), `replace`, or `none` for `history`. |
| `contract` | `1`, the contract version that Core supports. |
| `enabled` | `true` while block refresh is enabled. |

The object is available as soon as `core.js` executes, starting with `core.runtime` 1.69.0. Call `enable()` to activate it.

## Block markup

```html
<section data-sf-fragment="env.load-history"
         data-sf-fragment-keys="period scale"
         data-sf-fragment-mode="data"
         data-sf-fragment-contract="1">
  <nav aria-label="Period">
    <a href="?period=7d">Week</a>
    <a href="?period=30d">Month</a>
  </nav>
  <nav data-sf-fragment-history="replace" aria-label="Scale">
    <a href="?scale=linear">Linear</a>
    <a href="?scale=log">Logarithmic</a>
  </nav>
  <sf-chart-line data-sf-fragment-part="network"></sf-chart-line>
  <script type="application/json" data-sf-fragment-data>{"parts": {"network": {"data": []}}}</script>
</section>
```

| Attribute or element | Purpose |
|:---|:---|
| `data-sf-fragment` | Block name, unique on the page and containing a period, such as `env.load-history`. |
| `data-sf-fragment-keys` | Up to 16 space-separated URL parameter names owned by this block. |
| `data-sf-fragment-mode` | In `data` mode the server returns data for individual parts. In `html` mode it returns markup for the entire block. |
| `data-sf-fragment-contract` | Contract version, `1`. |
| `data-sf-fragment-reads` | Optional parameters owned by another block that this block depends on. |
| `data-sf-fragment-port` | Optional block data port in the form `<standard>@<major version>`. |
| `data-sf-fragment-part` | Identifies a part whose fields the server can update in `data` mode. |
| `<script type="application/json" data-sf-fragment-data>` | Initial block data in `data` mode, in the same format as the server response. |
| `data-sf-fragment-history="replace"` | Links in the group replace the current history entry. |
| `data-sf-fragment-sets` | Parameters set by a link or group when they cannot be inferred from the group's links. |
| `data-full-load` | Forces a link or form inside the block to load the full page. |

Each URL parameter has one owner. If two blocks declare the same parameter or block name, both revert to ordinary full-page links. Core logs a single console error and dispatches `sf-fragment-conflict` on the document.

## Which links qualify?

Core handles a block's link or `GET` form only when its URL shares the page's origin and path and differs only in parameters owned by blocks. The URL fragment is ignored for this comparison. Parameters that no block declares belong to the page. The browser or [region navigation](/en/guide/layouts/building/region-navigation/) handles changes to page parameters, other paths, `POST` forms, clicks with Ctrl, Cmd, Shift, or Alt, and links with `target`, `download`, or `data-full-load`.

## Server request and response

Core sends a `GET` to the link URL, preserving the current values of other blocks' parameters. It sends `X-SIMAI-Fragment: <block name>`, `X-SIMAI-Fragment-Mode: data` or `html`, and `X-SIMAI-Fragment-Contract: 1`. The server returns HTTP 200 without redirecting, echoes `X-SIMAI-Fragment` and `X-SIMAI-Fragment-Contract`, includes both request headers in `Vary`, and sets `Cache-Control: private, no-store`.

In `data` mode, return up to 256 KB of JSON:

```json
{
  "fragment": "env.load-history",
  "contract": 1,
  "state": "populated",
  "url": "/admin/servers/12?period=30d&scale=linear",
  "keys": {"period": "30d"},
  "parts": {"network": {"data": []}}
}
```

- `state` is `populated`, `empty`, or `no-access`. The block receives `data-sf-fragment-state`. Parts without their own state receive `data-state`.
- `url` and `keys` identify the URL the server applied. Core writes it to the address bar.
- `parts` contains only parts belonging to this block and their fields, which can be element properties or `data-*` attributes.

In `html` mode, return the entire outer element as a single root with the same block name.

Core validates the entire response before applying it in one step. It then records the URL in a new history entry, or replaces the current entry for a group marked `data-sf-fragment-history="replace"`. The scroll position stays unchanged, focus stays on the activated link, and `aria-current` moves to the links matching the applied values.

## Pending requests and errors

- Each block has one active request. A new request aborts its predecessor, and Core discards late responses.
- After 150 ms, a skeleton appears inside the block without changing its height.
- A network failure, timeout (10 seconds by default), or 5xx response shows an error state with a retry button inside the block (`sf-fragment-error`).
- Core falls back to a full page load for a 4xx response, redirect, missing or mismatched confirmation header, mismatched name, root, part, port, or contract, unexpected content type, or invalid JSON. It emits `sf-fragment-fallback` with the reason. The server can then show the appropriate sign-in, access-denied, or not-found page. The block is never partially updated.
- Contract 1 does not support timer-based refresh.

## Related blocks, Back, and Forward

When a block changes its parameters, it emits `sf-fragment-parameters`. Each block that lists those parameters in `data-sf-fragment-reads` refreshes through its own request. Only the owner records the URL, once.

Back and Forward refresh the affected blocks without reloading the page when two entries differ only in block parameters. Core marks its own history entries and leaves entries created by the product alone.

## Events

| Event | When it fires | `detail` |
|:---|:---|:---|
| `sf-fragment-refresh` | Before the request. Cancelable. | `{fragment, url, mode}` |
| `sf-fragment-load` | After the block renders. | `{fragment, url, mode, state}` |
| `sf-fragment-error` | An error state with a retry action appears. | `{fragment, url, reason}` |
| `sf-fragment-fallback` | The page falls back to a full load. | `{fragment, url, reason}` |
| `sf-fragment-parameters` | The block's parameters change. | `{type: 'parameters-changed', value, fragment}` |
| `sf-fragment-conflict` | Two blocks claim the same parameter or name. | `{kind, name, ids}` |

## See also

- [Page region navigation](/en/guide/layouts/building/region-navigation/) explains how to replace the entire content region.
- [Interface fragments](/en/guide/layouts/building/interface-fragments/) describes the standard that defines block refresh.
