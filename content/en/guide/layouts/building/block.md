---
title: "Block"
description: "A block is a reusable layout for a single purpose that a project stores as a Recipe template."
---

# Block

A **block** is a layout for a particular purpose, such as a hero section, a list of benefits, product results, or a filterable catalog. The project stores and reuses the block as a **Recipe template**. Parameters capture what varies from page to page, and insertion points accept page-specific content. See [Recipe terminology](/en/guide/layouts/building/recipe-templates-and-variants/#recipe-terminology).

A block has these properties:

- A block is a reusable arrangement of nodes. It has no framework type, layout level, schema, or manifest of its own.
- It can contain ordinary nodes such as `layout.section`, `layout.columns`, text nodes, components, and smart components.
- It stores a [reference to its data source](/en/guide/layouts/content-and-data/data-sources/#source-bindings). The source holds the data.
- After the build, the Document contains only the nodes that made up the block.

For example, a project can assemble a catalog from a section, columns for filters and product cards, and a reference to a product collection. Save the arrangement as a Recipe template and use it on the pages that need it. If a reusable element needs its own contract for data and rendering, define a [custom node type](/en/guide/layouts/reference/custom-type/).

Create a block when a section supports a self-contained task, has its own data, or recurs across pages. A section is sufficient when you only need a frame and spacing.

You can also build the same arrangement directly in project HTML with components and utilities. The [Product catalog](/en/guide/layouts/examples/catalog/) example shows a working catalog built from a section and columns.
