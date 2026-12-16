---
title: "Layout levels"
description: "Learn how pages, sections, and components divide responsibility and which node types ship with SIMAI Framework."
---

# Layout levels

A layout organizes a page into levels of responsibility. Each node has a type that defines its role and how it renders.

## Three levels of responsibility

Read the layout from the top down.

| Level | Responsibility | Constraint |
|:---|:---|:---|
| **Page** | Defines the document boundary and its outer container | Cannot be nested inside another page |
| **Section** | Groups one meaningful part of the page, such as an introduction, benefits, results, or contact details | Does not load data or perform actions |
| **Component** | Represents an individual element inside a section, such as a button, card, or field | Does not control its siblings |

Choose a level according to what the part needs to do:

- Use a **section** to arrange adjacent elements and give them a shared theme.
- If a section about a single topic appears on several pages, save it as a **block**, a reusable Recipe template. See [Block](/en/guide/layouts/building/block/).
- For a repeatable UI element, use a **component** from the catalog.
- For an element with behavior and state, use a **smart component**. See [Smart components and composite components in a layout](/en/guide/layouts/building/smart-component/#declarative-contract).

Wrapping every paragraph in its own section adds unnecessary nesting.

For example, a catalog section can contain a heading and two columns, one for filters and one for product cards. The button that resets the filters is a component. This Document shows the structure:

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.en.json" lang="json" title="Catalog page, section, and columns"}
:::

## Node type

Every node has a **type**. Its contract declares the data and settings the node accepts, its slots, how it renders, and the resources it requires. Each [type manifest](/en/guide/layouts/reference/type-manifest/) defines one contract. Together the manifests form the **type registry**. The framework rejects unknown node types.

Type names combine a namespace and a name, as in `layout.section`, `content.paragraph`, `smart.button`, and `project.product-card`.

## Built-in types

The framework includes enough built-in types to build a page without defining custom types.

| Type | Purpose | Output |
|:---|:---|:---|
| `layout.page` | Document root with a `default` slot | `<main>` |
| `layout.section` | Semantic section with a `default` slot | `<section>` |
| `layout.columns` | Columns with a `columns` slot and a `columns` setting from 1 to 12 | Column grid |
| `layout.container` | Part of a section with its own width and a `default` slot | Container `<div>` |
| `layout.grid` | Block grid (its catalog name): equal cells with a `default` slot. Defaults to three columns on all screens and a gap of 5. A block that renders nothing gets no cell. | Grid `<div>` |
| `layout.spacer` | Vertical space with a `size` setting from 1 to 8 | Empty `<div>` |
| `layout.area` | Author-editable area within a layout | `<div>` |
| `content.heading` | Level 1–6 heading with structured text | `<h1>`–`<h6>` |
| `content.paragraph` | Paragraph with structured text | `<p>` |
| `layout.regions`, `layout.region` | Named [page regions](/en/guide/layouts/building/slots/#page-regions) | Landmarks such as `header`, `main`, and `aside` |
| `layout.scope` | Shared parent for [connecting components with routes](/en/guide/layouts/building/composite-smart-component/) | `<sf-composition-scope>` |
| `element.button`, `element.button-icon`, `element.badge`, `element.icon` | Button (a button-style link with `href`), icon button, badge, and icon | `<sf-button>`, `<sf-button-icon>`, `<sf-badge>`, `<sf-icon>` |
| `form.form`, `form.input`, `form.textarea`, `form.checkbox`, `form.switch`, `form.select`, `form.button-submit` | Form wrapping its blocks (`method` is `post` or `get`) and its fields. An unlabeled field gets a label from its name (`name`, `phone`, `email`, `message`) or the word “Field” in the document language. | `<form>`, `<sf-input>`, `<sf-input-textarea>`, `<sf-checkbox>`, `<sf-switch>`, `<sf-dropdown>`, and an `<sf-button>` that submits the form |

In the editor catalog, no two blocks share a name, and searching by name
inserts exactly that block: `layout.grid` is “Block grid”, `form.select` is
“Dropdown list”, and `form.textarea` is “Multiline field”.

The `accent` variant of `layout.section` sets the `accent` background with `bg-primary color-on-primary`. Text in the section uses `on-primary` roles.

See the type registry in the `ui` distribution (`distr/core/contracts/composition-types.v1.json`) for the full list of types and accepted values.

Every built-in node renders with a `data-sf-composition-id` attribute equal to its node ID. The editor uses this attribute to find the node on the [canvas](/en/guide/layouts/editor/overview/#canvas-and-overlay). A smart component renders as its component tag without this attribute. If a custom type must be selectable in the editor, its renderer must add the attribute.

The following built-in types accept these settings:

| Type | Node fields | `presentation` options |
|:---|:---|:---|
| `layout.page` | `default` slot | — |
| `layout.section` | `default` slot | Presets `surface`, `contrast` and modifiers `contained`, `spacious` |
| `layout.columns` | `props.columns` is an integer from 1 to 12. The `columns` slot accepts 1 to 12 children. | Modifiers `equal`, `responsive` |
| `content.heading` | `data.level` from 1 to 6, `data.content` for structured text, and `props.align` and `props.hidden` per breakpoint | — |
| `content.paragraph` | `data.content` for structured text and `props.align` and `props.hidden` per breakpoint | Modifiers `lead`, `muted` |

The `default` and `columns` slots accept nodes in the `layout`, `content`, and `smart` categories.

The built-in renderers produce the following output:

- `layout.columns` (1.1.0) uses SIMAI Framework grid utilities. It renders `<div class="sf-composition-columns grid gap-4 grid-col-N" data-composition-columns="N">` and wraps each child of the `columns` slot in `<div class="sf-composition-column">`. Each child is one column. You can set `columns` and `gap` per breakpoint: `"columns": {"xs": 1, "md": 2}` produces `grid-col-1 md:grid-col-2`. A single value such as `"columns": 2` applies on all screens, including phones. To group several nodes in a column, add one `layout.section` to the `columns` slot and put the nodes in its `default` slot. This section groups siblings. The renderer does not check the number of children against `columns`. With `columns: 2`, a third child becomes a third column without a diagnostic.
- The type manifest validates `presentation`. Section and column presets and modifiers do not appear in HTML. Paragraph modifiers emit utilities: `lead` produces `text-large color-on-surface-variant`, and `muted` produces `color-on-surface-variant`.
- `content.heading` and `content.paragraph` render `<h1>`–`<h6>` and `<p>`. Without settings, these elements have no classes and use the default text styles. The `align` setting emits `text-start`, `text-center`, or `text-end`. The `hidden` setting emits `hidden` or `block`. Both support breakpoints. For example, `"align": {"xs": "center", "md": "start"}` produces `text-center md:text-start`. See [Structured text](/en/guide/layouts/content-and-data/structured-text/) for rendering marks and links.
- With default settings, `layout.section` (1.2.0) outputs page spacing and a container: `<section class="p-y-8">` with `frame` and `content` parts. See [Section](/en/guide/layouts/building/section/).
- `layout.page` always emits `<main>`. If the host page already has a `<main>`, use `layout.section` or another type for the document root.
- For columns, `render()` lists `composition/layout` in `assets`. The page stylesheet supplies this resource. There is no separate file with that name in the distribution.

### Columns on narrow screens

Since `layout.columns` 1.1.0, framework utilities render the column grid without custom column CSS. A numeric `columns` value applies at all widths. To stack columns on phones, set the column count per breakpoint:

```text
"props": {"columns": {"xs": 1, "md": 3}, "gap": 4}
```

The grid uses the same [breakpoints as utilities](/en/guide/utilities/conditions/#viewport-breakpoints) and takes `gap` from the [spacing scale](/en/guide/size-and-type/spacing-scale/). The `equal` and `responsive` modifiers do not appear in HTML.
