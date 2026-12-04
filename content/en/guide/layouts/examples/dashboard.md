---
title: "Dashboard"
description: "Design a dashboard as a tree of sections, columns, components, and smart components."
---

# Dashboard

For a metrics dashboard, account portal, or operator workspace, first identify the visible regions and the data flowing between them. Arrange the interface as a tree of sections, columns, components, and smart components, then add types with verified contracts.

Divide the dashboard into a summary section and a table section. The project supplies the metric cards in the summary. The table is a smart component with a [declarative contract](/en/guide/layouts/building/smart-component/#declarative-contract). To use the selection in one table as context for another, connect them through [`layout.scope`](/en/guide/layouts/building/composite-smart-component/). Use [page regions](/en/guide/layouts/building/slots/#page-regions) for the persistent header, navigation, and main content.

This structure keeps rendering, data retrieval, and access control from accumulating in a single component.

## Try it in the browser

Choose the composite interface in the example selector. Its two sections show static values for the summary and recent activity. Register separate types when adding a live table or metric cards. Until then, the Document provides a layout you can validate, and the project can connect data to nodes whose contracts have been verified.

:::internal_preview {size="tall" title="Live layout inspector"}
[Open the demo](/en/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.en.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.en.js" lang="javascript" title="index.js"}
:::
