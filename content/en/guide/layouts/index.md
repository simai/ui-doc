---
title: "Layouts and composition"
description: "Describe a page in JSON, validate it, build it on the server or in the browser, edit it visually, and publish the complete page."
---

# Layouts and composition

This part of the guide explains how to describe an **entire page** so you can store it, validate it, build it on the server or in the browser, edit it visually, and publish it without exposing a partially built page to visitors.

In SIMAI Framework, a **layout** is a JSON description of a page that the framework can validate. In code, the term **composition** covers layout functionality (`SF.Composition` and the `simai.composition.*` schemas).

Recipe has `experimental` status in the manifest lifecycle. The standard has been published. Its use in external projects is still awaiting acceptance.

The running example is an article with two possible headers. One Recipe provides a shared page template with places for the header and the article body. A setting selects the compact or expanded header. The project supplies the article text, and the framework assembles a single Document and renders it as HTML.

If you build pages, start with [What is a layout?](/en/guide/layouts/introduction/what-is-layout/) and read through [Slots and order](/en/guide/layouts/building/slots/). If you integrate layouts with a product and its data, continue from [Templates, inserts, and variants](/en/guide/layouts/building/recipe-templates-and-variants/) through [Content and data](/en/guide/layouts/content-and-data/). If you build page editors, see [Page editor](/en/guide/layouts/editor/). For details on individual topics, see [Reference](/en/guide/layouts/reference/). For worked examples, see [Layout examples](/en/guide/layouts/examples/).

## Related parts of the guide

These chapters describe features that layouts rely on.

- [What is a component?](/en/guide/components/what-is/) introduces components that can serve as layout types. [Assemblies](/en/guide/smart-components/assemblies/) and [Server data](/en/guide/smart-components/data/) cover smart components, composite components, routes, and host ports.
- [Interface fragments](/en/guide/layouts/building/interface-fragments/) and [Page region navigation](/en/guide/layouts/building/region-navigation/) explain how to assemble an application page from fragments and replace its content region without a full reload.
- [Layout utilities](/en/guide/utilities/layout/) describes how to lay out the resulting HTML.
- [Pin a release](/en/guide/connection/versions/) and [Update a project](/en/guide/connection/updating/) cover version pinning and upgrades.
- The [standards map](/en/guide/standards/map/#recipe-simai-composition-recipe) places Composition Recipe among the framework standards. See also [Framework checks](/en/guide/standards/framework-checks/) and [Working with AI](/en/guide/standards/ai/).

## In this part

- [Introduction to layouts](/en/guide/layouts/introduction/)
- [Building a layout](/en/guide/layouts/building/)
- [Content and data](/en/guide/layouts/content-and-data/)
- [Page editor](/en/guide/layouts/editor/)
- [Reference](/en/guide/layouts/reference/)
- [Layout examples](/en/guide/layouts/examples/)
