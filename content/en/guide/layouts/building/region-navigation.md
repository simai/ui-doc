---
title: "Page region navigation"
description: "SF.RegionNavigation replaces the content region when a user follows a link, preserves the page shell, and records the URL in browser history. If the response does not match the page, it falls back to a full load."
---

# Page region navigation

An application page often has a **shell** around its content, including a menu, profile controls, and a header. When a user follows a link within that shell, `SF.RegionNavigation` can keep the shell in place and replace just the content region. The object is available as soon as `core.js` executes. The page must enable it explicitly. The framework defines the contract, and the product's server supplies the region response.

## Enable navigation

Enable navigation once on the page. Specify the region, its element on the page, the request header, and the metadata that identifies the shell revision:

```html
<meta name="shop-shell-revision" content="2026-10-16.3">

<header>…menu and profile…</header>
<main id="shop-content">
  <h1>Orders</h1>
  …
</main>

<script>
  SF.RegionNavigation.enable({
    region: 'content',
    root: '#shop-content',
    header: 'X-Shop-Region',
    revisionMeta: 'shop-shell-revision',
    scope: '/admin'
  });
</script>
```

| Option | Purpose | Default |
|:---|:---|:---|
| `region` | Name of the requested region. The server echoes it in the response. | `content` |
| `root` | Selector for the region or the element itself | Required |
| `header` | Request header name. The header value is the region name. | Required |
| `revisionMeta` | Name of the `<meta>` element whose `content` holds the shell revision | Required |
| `scope` | Path prefix. Only URLs whose paths start with this prefix qualify. | `/` |
| `onFullLoad` | Function called with `(url, reason)` in place of a full page load | — |

Omitting `root`, `header`, or `revisionMeta` throws a `TypeError`. Calling `enable()` again replaces the previous settings. The product chooses its own header and metadata names.

## Which links qualify?

Navigation handles unmodified left clicks on `a[href]` links when all of the following hold:

- The URL has the same origin as the page.
- Its path is within `scope`.
- The link does not target an anchor on the current page.

The browser retains its default behavior for clicks with Ctrl, Cmd, Shift, or Alt, links with `download`, links with a `target` other than `_self`, and links inside an element marked `data-full-load`. Navigation also ignores clicks another handler has already canceled with `preventDefault()`.

```html
<a href="/admin/orders">Orders</a>            <!-- only the region changes -->
<a href="/admin/reports" data-full-load>Reports</a> <!-- load the full page -->
```

## Server request and response

Navigation sends a `GET` to the link URL with same-origin cookies and two headers: the configured `header` with the `region` value, and `Accept: application/json`. The server returns HTTP 200 with an `application/json` response:

```json
{
  "region": "content",
  "html": "<h1>Orders</h1><shop-order-list></shop-order-list>",
  "title": "Orders — Shop",
  "assets": [
    {"key": "shop.orders", "href": "/assets/orders.css", "kind": "css"},
    {"key": "shop.orders", "href": "/assets/orders.js", "kind": "javascript"}
  ],
  "shell_revision": "2026-10-16.3",
  "url": "/admin/orders?status=new"
}
```

| Field | Meaning |
|:---|:---|
| `region` | Region name. Must match the configured `region`. |
| `html` | Region markup as a string |
| `title` | Optional document title after navigation |
| `assets` | Optional list of region resources. Each has an `href`, a `kind` (`css` or `javascript`), and an optional `key` used for the `data-sf-asset` attribute. |
| `shell_revision` | Shell revision string. Must match the revision in the page's `<meta>` element. |
| `url` | URL to record in history. If omitted or on another origin, navigation uses the link URL. |

Without the region header, the same URL serves the ordinary HTML page. Since HTML and JSON share a URL, set `Vary` to the region header name so caches keep the responses separate. Preserve sign-in redirects. Navigation detects the redirect and performs a full page load.

## When navigation loads the full page

Navigation avoids displaying a partially replaced page. It falls back to a full load when:

- The response's shell revision differs from the page revision, indicating that the shell itself changed.
- The status is not 200, the request was redirected, or the content type is not `application/json`.
- The region name differs, `html` is not a string, `shell_revision` is missing, or `assets` is present but is not an array.
- The request fails or takes longer than 15 seconds.
- The page lacks the region element or revision `<meta>` element.

Before a full load, `document` receives `sf-region-fallback` with `detail: {url, reason}`. If `onFullLoad` is configured, navigation calls it instead and leaves the page in place.

## What happens during navigation

1. Navigation dispatches the cancelable `sf-region-navigate` event on `document` with `detail: {url, region}`. Call `preventDefault()` to cancel navigation.
2. It aborts any previous pending request and applies only the latest one.
3. After 150 ms without a response, the region receives `aria-busy` and a `data-sf-region-loading` skeleton. The shell stays in place.
4. Region stylesheets load before replacement so the new content appears with its styles.
5. Navigation records the URL in history and replaces the region content. It uses a View Transition if the browser supports it and the user has not requested reduced motion. Removed elements disconnect and release routes, listeners, and timers. The document title comes from `title`.
6. Region scripts load after replacement and initialize their elements in place.
7. The page scrolls to the top, and focus moves to the region's first `h1`. Navigation adds `tabindex="-1"` if the heading has no `tabindex`.
8. Navigation dispatches `sf-region-load` on `document` with `detail: {url, region, title}`.

## Assets load once

Navigation collects assets from the response's `assets` list and from `<link rel="stylesheet">` and `<script src>` elements in `html`. It extracts these elements from the markup and loads each URL once during the page's lifetime. Resources already on the page are reused. Two regions that need the same file share the same request. Inline `<script>` elements without `src` are removed without execution. Supply region scripts as files.

If a file fails to load, the region still appears. The component that needs the file reports its own state.

## Back and Forward

Navigation marks each history entry, including the initial one. Back and Forward request the region for the entry's URL and replace it through the same process. Back also restores the scroll position saved for that entry. Navigation manages scroll restoration with `history.scrollRestoration = 'manual'`.

## Control navigation from code

| Member | Behavior |
|:---|:---|
| `enable(options)` | Enables navigation and returns `true`. |
| `navigate(url)` | Navigates as if the user had followed a link. The promise resolves to `true` if the region was replaced or `false` if navigation was canceled or fell back to a full load. When navigation is disabled, it simply opens the URL. |
| `disable()` | Removes click and history handlers and aborts any pending request. |
| `enabled` | `true` while navigation is enabled. |

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-region-navigate` | `{url, region}` | Before the request. Cancelable. |
| `sf-region-load` | `{url, region, title}` | After the region is replaced, scripts have loaded, and the heading has focus. |
| `sf-region-fallback` | `{url, reason}` | Before a full page load. |

All three events fire on `document`.

## See also

- [Interface fragments](/en/guide/layouts/building/interface-fragments/) explains what a region contains and how fragments release resources.
- [Route value types](/en/guide/layouts/reference/value-types/) describes the `navigation` value type for region navigation.
- [How Loader works](/en/guide/connection/loader/) explains when each `SF.*` API becomes available.
- [Interface fragment standard](/en/guide/standards/map/#interface-fragment-simai-interface-fragment) lists the `region-navigation` and `full-load-fallback` requirements.
