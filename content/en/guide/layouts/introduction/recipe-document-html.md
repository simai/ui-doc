---
title: "Recipe, Document, and HTML"
description: "A page has three representations: its build instructions, the resolved tree, and the rendered markup."
---

# Recipe, Document, and HTML

A page has three representations: its build instructions, the resolved tree, and the rendered markup. What you need to store depends on how the page is authored.

## Why three representations?

Each representation serves a different purpose.

| Representation | Contents | Used by |
|:---|:---|:---|
| **Recipe** | Build instructions, including templates, insertion points, variants, and references to settings and content | Author, editor, product |
| **Document** | Validated tree with resolved variants, populated data, and stable node IDs | Framework, cache, publishing system |
| **HTML** | Rendered markup | Browser |

The **Recipe specifies how to build the page, the Document holds the result, and HTML displays it**.

Choose the source representation according to the page's needs:

- Use a Recipe when the page has variants.
- If the page has no variants, you can store a Document directly.
- Keep HTML as output. It cannot serve as the source description.

A product can generate a Recipe from its own files. For example, a static site generator can store Markdown and settings, then turn them into a Recipe during the build. Authors edit the source files. Each build regenerates the Document and HTML without creating additional copies to maintain by hand.

## Example: an article with two headers

The article Recipe uses a shared template, selects a header from a setting, and inserts the article body. The `headerMode` setting accepts `compact` or `expanded`. Both variants draw the same body text from a single source.

```json
"select": {
  "value": {"input": "headerMode"},
  "cases": {
    "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
    "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                 "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
  }
}
```

The resolved Document contains the selected header and the article text. With `expanded`, the page contains a section with the expanded header and an extra line of explanation, followed by the common body paragraph. With `compact`, the explanatory line is absent. The Document contains the result of the choice. Both variants render as ordinary articles in the browser.

Switch the header setting in the live example, then open the resolved Document or the rendered HTML to compare all three representations with the same data.

:::internal_preview {size="tall" title="Article header setting"}
[Open the live example](/en/demos/guide/composition-recipe/)
:::

:::code {src="../../../../../examples/guide/composition-recipe/index.en.js" lang="javascript" title="index.js"}
:::

The [JSON fixture](/en/demos/guide/composition-recipe/header-switch.json) includes the complete Recipe, sources, both sets of settings, and expected Documents. A developer or AI tool can reproduce the build and compare the output. The project supplies data and source references. The framework builds the tree and renders HTML.

## The layout Document

A Document uses the `simai.composition.document` format. Every tree has the same outer structure:

| Field | Meaning |
|:---|:---|
| `schema` | Format name, `simai.composition.document`, as in the example below. The version goes in `schema_version`. A versioned format name is also accepted. See [Names and versions](/en/guide/standards/map/#names-and-versions). |
| `schema_version` | Format version, `1` |
| `id` | Document identifier |
| `profile` | `ui-layout` for an interface or `structured-content` for standalone structured content |
| `locale` | Optional document language |
| `root` | The single root node |
| `extensions` | Optional namespaced extensions |

Each node has the fields `id`, `type`, `data`, `props`, `slots`, `presentation`, `bindings`, and `extensions`. Validation rejects unknown fields.

- `type` identifies a registered [node type](/en/guide/layouts/introduction/levels/#node-type).
- `data` holds content, such as heading text.
- `props` holds structural settings, such as the number of columns.
- `slots` provides named locations for child nodes. See [Slots and order](/en/guide/layouts/building/slots/).
- `presentation` selects from the allowed `view`, `preset`, and `modifiers` options.
- `bindings` connects a field to an external data source. See [Source bindings](/en/guide/layouts/content-and-data/data-sources/#source-bindings).

The following example describes a minimal informational page:

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "ru",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": [
      {"id": "intro", "type": "layout.section", "slots": {"default": [
        {"id": "title", "type": "content.heading",
         "data": {"level": 1, "content": [{"type": "text", "value": "About us"}]}}
      ]}}
    ]}
  }
}
```

Every `id` in a Document must be unique. A Document can contain up to 1 MiB of UTF-8 text, 32 levels of nesting, 2,000 nodes, and 500 children per slot. Check these fields and limits when building a generator, storing a layout, or diagnosing a top-level error.

The layout inspector includes this minimal informational page:

:::code {src="../../../../../examples/guide/layout-inspector/assets/information.en.json" lang="json" title="Minimal informational page"}
:::

**Extensions.** An extension key has the form `namespace:name`. A processor preserves an unknown optional extension without executing it. If an extension has `required: true` and the processor has not declared support for it, processing stops.

The catalog fixture combines structured text with a link, an external data binding, section presentation, and a namespaced extension in a single Document. The documentation checks its copy byte for byte against the framework fixture at `tests/fixtures/composition/catalog-page.json`.

## See also

- [How the build works](/en/guide/layouts/introduction/document-flow/) follows a Recipe through to the Document and HTML.
- [Layout levels](/en/guide/layouts/introduction/levels/) describes node types.
- [Versions and fingerprints](/en/guide/layouts/reference/versions/) covers versioning and fingerprinting.
