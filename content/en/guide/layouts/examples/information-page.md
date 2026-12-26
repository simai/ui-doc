---
title: "Informational page"
description: "Build a minimal Document with one page, one section, a heading, and a paragraph."
---

# Informational page

A minimal Document contains one page with one section that holds a heading and a paragraph. The tree is `layout.page → layout.section → content.heading, content.paragraph`. It needs no external data.

Use this structure for an About page, terms of service, or a short explanation. Start with the example, add one section at a time, and validate the Document after each addition.

## Try it in the browser

Choose the informational page in the example selector. After validation, the inspector displays the Document fingerprint and an HTML preview. Edit the company heading in the JSON above the preview, then run validation again to see your change. Expand the rendered HTML below the preview to inspect the markup.

:::internal_preview {size="tall" title="Live layout inspector"}
[Open the demo](/en/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.en.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.en.js" lang="javascript" title="index.js"}
:::
