---
title: "Product catalog"
description: "Build a catalog from built-in layout types and a reference to an external dataset."
---

# Product catalog

This example combines built-in types with an external data reference. **No custom catalog type is required.** The layout contains:

- A section with a heading and an introductory paragraph.
- Two columns, one for filters and one for product cards.
- A binding from the section to revision `42` of the `products` dataset owned by `project/catalog`.

The demo shows the structure and its data reference without making a network request. The project retrieves the products and checks permissions. If the project saves this catalog as a reusable [block](/en/guide/layouts/building/block/) in a Recipe template, the resulting Document retains the same external reference.

Use this pattern to integrate a catalog with a CMS or an application. You can define the interface structure independently of how the project retrieves its products.

## Try it in the browser

Choose the catalog in the example selector. The first column marks the space for filters and the second marks the space for cards. The inspector shows the two-column layout and its data reference without loading products. Compare the `bindings` field in the Document with its counterpart in the report.

:::internal_preview {size="tall" title="Live layout inspector"}
[Open the demo](/en/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.en.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.en.js" lang="javascript" title="index.js"}
:::
