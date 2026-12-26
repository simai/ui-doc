---
title: "Content editor"
description: "The unified block editor sf-editor in the editor set replaces sf-editor-content from the pro package. Learn how to open an existing document with the new editor."
---

# Content editor

The `pro` package’s `<sf-editor-content>` edited a SIMAI page as a single flow of text. On 2026-11-03, SIMAI chose the [page editor](/en/sets/editor/editor/), `<sf-editor>` from the [`editor` set](/en/sets/editor/), as its replacement. This block editor handles both layout and text. It opens an existing Composition Document with the `structured-content` profile directly. To migrate, change the tag:

```html
<sf-editor id="page"></sf-editor>
<script>
  page.document = doc; // the same structured-content Document
  page.addEventListener('change', (event) => save(event.detail.document));
</script>
```

As before, the element leaves storage to the application. After every edit, it emits `change` with the updated document for the application to save.

`<sf-editor-content>` remains available until 2027-03-01 only in the `pro` package for projects with a pinned release (see [Pro](/en/pro/)). This site loads its examples from sets, so it has no live example of the legacy editor.

## See also

- [Page editor](/en/sets/editor/editor/) — an example and reference for `<sf-editor>`.
- [Custom blocks](/en/sets/editor/blocks/) — host-provided blocks in the editor catalog.
