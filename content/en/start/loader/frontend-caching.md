---
title: "1.4 Client-side caching"
description: "How the legacy SFLoaderPlugin caches plugin lists and smart-component templates in localStorage and how to clear the cache."
---

# 1.4 Client-side caching

The legacy `SFLoaderPlugin` caches the list of loaded plugins and the templates for smart components in the browser's `localStorage`. On a return visit, it can reuse cached templates and skip requests for assets it already knows about.

## Cache keys

| Key | Contents |
| --- | --- |
| `SF_PLUGIN_LIST-<pageHash>` | Names of the JavaScript and CSS components successfully loaded for this page. |
| `SF_SMART_LIST-<pageHash>` | Serialized HTML templates for the page, when smart components use them. |
| `SF_MISSING_PLUGINS` | A temporary list of missing plugins and files. The loader uses it to avoid retrying unsuccessful requests. |

The loader normally derives the page identifier from the URL path:

```js
const pageHash = md5(window.location.pathname).slice(0, 16);
```

The hash distinguishes one page's cache from another's. It also appears in filenames such as `bundle-<pageHash>-<hash>.js`.

## What happens on a return visit

On the first visit, the loader requests the assets and stores the plugin list and any smart-component templates. On a return visit, it checks the entries for the current page hash. If they exist, it reuses the templates and skips requests for known plugin files. If the cache is missing, it fetches the data and stores it again.

## Compress and read a cached entry

Before storing plugin lists or smart-component templates, the loader serializes the data and compresses it with `LZString.compressToUTF16()`. The resulting string can be stored directly in `localStorage`. Compression reduces the space each entry uses within the browser's storage quota.

```js
const raw = JSON.stringify({ modal: true, core: true });
const compressed = LZString.compressToUTF16(raw);
localStorage.setItem('SF_PLUGIN_LIST-abc123', compressed);

// Read and decompress the same entry.
const data = JSON.parse(LZString.decompressFromUTF16(localStorage.getItem('SF_PLUGIN_LIST-abc123')));
```

## Clear the cache

Add `?loader_clear=Y` to the page URL or call the loader directly:

```js
SF.Loader.clearCache();
```
