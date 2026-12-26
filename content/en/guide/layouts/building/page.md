---
title: "Page"
description: "Use layout.page as the root of a document that describes a full screen or a standalone page."
---

# Page

`layout.page` is the page root type for an interface document. Every document has exactly one root. Use a page for a full screen or standalone content published at its own URL. For a fragment that goes inside an existing page, use a section or a [block](/en/guide/layouts/building/block/).

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": []}
  }
}
```

The `ui-layout` value of `profile` identifies the document as an interface. The `default` array holds the elements in display order. A built-in page renders as `<main>`. If the host page already contains a `<main>`, use a section as the document root.

The built-in page has a single slot, `default`. A Recipe template can declare insertion points such as `header` and `main`. The build places their contents in the `default` slot as ordinary children in the specified order.
