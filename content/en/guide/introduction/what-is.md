---
title: "What is SIMAI Framework?"
description: "Learn what SIMAI Framework provides, who it is for, and how it helps teams build consistent interfaces."
---

# What is SIMAI Framework?

SIMAI Framework brings together design tokens, utilities, components, smart components, and layouts for building user interfaces. This page explains how those pieces work together and when to use them.

## What is SIMAI Framework?

**SIMAI Framework** is a frontend framework for building consistent, responsive web interfaces. Its design tokens, CSS utilities, components, and smart components give projects a shared design vocabulary. Projects can also describe pages as data.

The framework ships prebuilt. Load one stylesheet and one script, then write markup using framework classes and tags. The Loader fetches the styles and scripts for the parts it finds on the page. There is no need to rebuild CSS for each installation.

Who uses it?

- **Frontend developers** build pages from existing classes and elements, reusing spacing, colors, and buttons across screens.
- **Backend and CMS developers** can update the interface independently of the server without editing every site's templates.
- **Designers** can use the same size scales, colors, and themes in designs and in code.
- **AI tools** can read a machine-readable description of each part to determine how to use it.

The framework works on static pages, in web applications, and inside a CMS. It relies only on HTML, CSS, and JavaScript in the browser.

## What does it provide?

Projects get a UI layer with consistent rules, a single distribution, and documentation for both people and tools. This provides four benefits:

1. **A consistent interface.** Utilities, components, smart components, and layouts share tokens, naming conventions, and settings. A button, a field, and a list of the same size align because their dimensions come from the same step on the [size scale](/en/guide/size-and-type/size-ladder/).
2. **Centralized delivery with pinned releases.** The distribution contains the implementation. Each project pins a specific [release](/en/guide/introduction/structure/#release). Updating that release updates every instance of a component. The changelog identifies changes that require project edits. See the [change lifecycle and compatibility](/en/guide/connection/change-lifecycle/) and [Update a project](/en/guide/connection/updating/#how-to-update-a-project).
3. **Clear project responsibilities.** The project specifies classes, tags, settings, and data. The framework defines how the interface looks and behaves. The project owns business rules, data, and permissions. See [The framework and your project](/en/guide/introduction/framework-and-project/).
4. **Machine-readable contracts.** Each smart component has a manifest, changes have a changelog, the distribution has a release record, and layouts have a JSON schema. People can follow the guide, while AI tools and automated checks can read the same rules in the contracts. See [Using AI tools](/en/guide/standards/ai/#working-with-ai).

## Example

Build a product card with tokens, utilities, and class-based components. Add a smart component if selecting a variant should update the price and availability. The project still fetches data and checks permissions.

:::internal_preview {size="tall" title="Product cards built with different framework layers"}
[Open the demo](/en/demos/guide/product-block/)
:::
