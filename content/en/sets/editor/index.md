---
title: "Page editor"
description: "The editor set provides sf-editor, the unified page block editor for SIMAI Framework."
---

# Page editor

The `editor` set provides the `<sf-editor>` page block editor. Layout and text share one document. Click text to type or click beside it to select a block. The application saves the document. The editor also opens documents from the earlier single-flow [content editor](/en/pro/editor/editor-content/) without conversion.

## Setup

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="editor"></script>
```

## Pages

- [Page editor](/en/sets/editor/editor/) — edit text and layout in one document by moving between levels.
- [Custom blocks](/en/sets/editor/blocks/) — build a block for the editor catalog using the template, generator, and checks.

## Set release

These details come from the `@simai-studio/sets` release catalog and the set’s specification.

- Version **1.6.3**, release `editor-bf638d73f3ea`, November 28, 2026. Built on SIMAI Framework `ui-4f5678e8c0ed` (core `>=1.43.0`).
- Components: `sf-editor` 1.6.3.
- npm package: `@simai-studio/editor`. On the page, use `data-sf-sets="editor"`.
- License: Pro. Free for small businesses and noncommercial use. Other users need a commercial SIMAI license.
