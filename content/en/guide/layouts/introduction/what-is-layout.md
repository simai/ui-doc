---
title: "What is a layout?"
description: "A layout describes the structure of a page independently of its HTML."
---

# What is a layout?

A layout describes the structure of a page independently of its HTML. The server, browser, editor, and AI tools can all read and validate the same page description.

## Definition

A **layout** describes a page in JSON, including its parts, their nesting, and their order. A resolved layout is a `simai.composition.document` with `"schema_version": 1`. The framework also accepts the older `simai.composition.document.v1` identifier, which appears, for example, in documents built from the earlier recipe format. See [Names and versions](/en/guide/standards/map/#names-and-versions). The document stores element types, settings, and content. The framework validates it and renders safe HTML.

**The same document represents the same page everywhere.** The server, browser, editor, documentation generator, and AI tools follow the same rules. A given document produces the same normalized form and SHA-256 fingerprint in Node.js, in the browser, and in PHP validation. You can cache, compare, and reproduce the result.

## What layouts make possible

- **Generate markup from structure.** Store the page structure as source data and generate HTML at the end of the build.
- **Build pages in a CMS.** A page editor can rearrange sections and edit text directly.
- **Provide variants of a page.** For example, a site setting can select a compact or expanded header. The builder expands only the selected branch.
- **Validate before display.** Catch an unknown type, an invalid slot, an unsafe link, or a size limit violation before a visitor sees the page.
- **Generate and validate with AI.** The schema declares every field and rejects invented ones.

## Example: a catalog

A catalog page can contain a section with a heading, an introductory paragraph, and columns for filters and products. The JSON specifies what to display. The framework validates and renders it. The project loads the products and determines what the visitor may access.

:::internal_preview {size="tall" title="A catalog built from a JSON layout"}
[Open the demo](/en/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.en.json" lang="json" title="Catalog document"}
:::

## What a layout excludes

A layout specifies **what to display**. It excludes:

- HTML, JavaScript, PHP, SQL, queries, and expressions.
- Arbitrary CSS classes. Only registered presentation options are available.
- Secrets, including passwords, tokens, cookies, and authorization headers.
- Access control decisions and business rules.

Validation rejects keys such as `html`, `script`, `class`, `query`, `sql`, `token`, and `password` anywhere in the document with the code `executable_or_secret_field_forbidden`.

## When to use a layout

For a static page, you can write HTML directly with [utilities](/en/guide/utilities/what-is/) and [components](/en/guide/components/what-is/). A layout becomes useful when you need to store page structure separately, exchange it between systems, assemble a page from settings, edit it visually, or generate it with AI.

## How the framework uses the term “layout”

In [Layout utilities](/en/guide/utilities/layout/), layout refers to CSS positioning with utilities such as `grid` and `flex`. In this part of the guide, a layout is a composition document. It describes the page tree. Layout utilities arrange the elements in the resulting HTML.

## See also

- [Recipe, Document, and HTML](/en/guide/layouts/introduction/recipe-document-html/) describes the three representations of a page.
- [Layout utilities](/en/guide/utilities/layout/) covers CSS layout.
- [What is a component?](/en/guide/components/what-is/) introduces components.
