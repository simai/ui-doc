---
title: "Content blocks"
description: "Use the structured-content profile for articles and other authored pages. Learn which blocks it supports, how they render, and where to place the page in a layout."
---

# Content blocks

Articles, instructions, and news items use the same Document v1 schema as layouts, with the `structured-content` profile. They use the same IDs, validation, canonical form, and fingerprinting rules. Each new block type entered the framework type registry at version 1.0.0. The Recipe contract and its fingerprint remain unchanged.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "guide",
  "profile": "structured-content",
  "root": {
    "id": "root",
    "type": "content.document",
    "data": {"title": "Getting started"},
    "slots": {"default": [
      {"id": "a", "type": "content.alert", "props": {"status": "warning"},
       "data": {"title": [{"type": "text", "value": "Before you begin"}]},
       "slots": {"default": [{"id": "a1", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "Save your work."}]}}]}}
    ]}
  }
}
```

A block specifies its content in `data` and its settings in `props`. Write a setting only when its value differs from the default. A block uses the corresponding SIMAI Framework component's setting names where available and Docara names elsewhere.

Use the [page editor](/en/sets/editor/editor/) to author these pages.

## Block types

| Type | Content (`data`) | Settings (`props`) | Slots | Output |
|:---|:---|:---|:---|:---|
| `content.document` | `title` | | `default` | `article` with an `h1` title |
| `content.paragraph`, `content.heading` | `content` (text), plus `level` (1–6) for a heading | | | `p`, `h1`–`h6` |
| `content.list` | | `ordered`, `start` | `items`: `content.list-item` | `ul` or `ol` |
| `content.list-item` | `content` (text) | | `default`: nested blocks | `li` |
| `content.quote` | | | `default` | `blockquote` |
| `content.code` | `code` | `lang`, `title`, `numbers` | | `highlight` component |
| `content.divider` | | | | [Divider](/en/components/content/content-divider/) component |
| `content.table` | `rows` (cells contain text), `caption` | `header` (row, column, both, none), `align` (start, center, end, per column), `widths` (relative weight of each column, for page output) | | `table-frame` utility |
| `content.figure` | `src`, `alt`, `width`, `height`, `caption` | `ratio` (auto, 1/1, 4/3, 3/2, 16/9, 21/9, 3/4), `fit` (cover, contain) | | [Figure](/en/components/content/figure/) component |
| `content.file` | `href`, `label`, `mime`, `size` (bytes), `value` (storage key) | | | [`sf-file-download`](/en/smart/actions/download-file/) row with a file type icon, name, and size; nothing without a URL and a name |
| `content.alert` | `title` (text) | `status` (neutral, info, success, warning, error), `appearance` (default, outlined, flat) | `default` | `sf-alert` classes |
| `content.details` | `summary` (text) | `open`, `layout` (surface, lines) | `default` | `details`, expandable without JavaScript |
| `content.tabs` | `label` | | `tabs`: `content.tab` | `tabs` component |
| `content.tab` | `label` | | `default` | Tab panel |
| `content.steps` | | `current`, `layout` (timeline, list) | `steps`: `content.step` | [Procedure](/en/components/content/procedure/) component |
| `content.step` | `title` (text) | | `default` | Procedure step |
| `content.grid` | | `columns` (1–4), `gap` (0–4) | `default` | `grid` utilities with one column on phones; a block that renders nothing gets no cell |
| `content.card` | `title` (text), `action_icon`, `action_label`, `action_href`. The header shows the title and a trailing icon button when all three action fields are present. | `variant` (default, plain) | `default` | [Card](/en/components/content/card/) component |
| `content.media` | `src`, `alt`, `width`, `height` | `side` (left, right), `ratio` | `default` | `grid` utilities and the `figure` component |
| `content.html` | `markup` | | | html@1 subset |
| `content.diagram` | `source` | `engine` (mermaid), `title` | | Host-registered renderer |
| `content.math` | `source` (TeX) | `label` | | Host-registered renderer |
| `content.outlet` | | | | Insertion point for a page in a layout |

Text fields (`content`, `title`, `summary`, `caption`, and table cells) use [structured text](/en/guide/layouts/content-and-data/structured-text/). Every link and image URL follows the Document's URL rules. Invalid URLs produce `unsafe_url`.

A block without data shows nothing. A file with no URL and no name is not
rendered on the page, just like an empty paragraph: it takes no space, does not
become a grid cell, and does not shift the spacing of its neighbors. The storage
reference (`media:<id>`) is never shown in place of the name. In the editor, such
a file remains a row with an icon and an empty name so that it is clear what to
fill in. Grids (`content.grid` and `layout.grid`) give no cell to a block that
renders nothing.

## Rules beyond the type schema

- Place `content.list-item`, `content.tab`, and `content.step` only inside their respective parents. An invalid parent produces `content_parent_invalid`.
- A layout can contain at most one `content.outlet`. A duplicate produces `outlet_duplicate`. Only layouts can use this type.
- Use `content.html` explicitly for existing markup. At render time, the shared html@1 sanitizer used by `sf-input-rich` permits `p h2 h3 h4 strong em a[href] ul ol li blockquote br` and only the safe `href` attribute. Store the HTML in `markup`. The key `html` is forbidden throughout a Document. The converter creates this block only at the author's explicit request.

## Renderer conformance tests

The framework implementation (`SF.Composition.validate` and `SF.Composition.render`) is the reference. To check a renderer in another language, such as a server-side implementation, run the cases in `contracts/conformance/structured-content/` from `simai/ui-source`. Each case supplies an input Document, expected HTML and diagnostics, and a rule for comparing HTML. Passing the suite confirms that the renderer produces equivalent pages for the test cases.

## Diagrams and math

The framework does not bundle a diagram engine or math typesetter. The host registers renderers for `content.diagram` and `content.math` and loads their files. The result's `assets` list includes `composition/diagram` and `composition/math`, respectively.

```js
const registry = SF.Composition.extendRegistry([], {
  'content.diagram': ({ node }) => drawDiagram(node.data.source, node.props),
  'content.math': ({ node }) => typeset(node.data.source, node.props),
});
const { html } = await SF.Composition.render(document, { registry });
```

Without a registered renderer, `render` reports `renderer_unavailable` and leaves the block empty.

## A page inside a layout

A `layout.region` contains blocks that belong to the layout. Use `content.outlet` to insert an externally supplied page. One layout can serve many pages, and authors can edit a page without changing the layout.

```js
const { html } = await SF.Composition.render(layout, { content: pageDocument });
```

The page Document must use the `structured-content` profile. Any other profile produces `outlet_content_invalid`. The same registry validates and renders the page. Page diagnostics appear under `$.content`, and its assets are added to the layout's assets. An invalid page leaves the outlet empty.

## Settings in the editor

Each type with settings has an editor manifest with one field per setting. Each field defines `key`, `choices`, `default`, and a visibility condition, and uses a published field type: choice, integer, text, or switch. The content editor builds the block's settings form from this manifest.

For `content.table`, `align` and `widths` are set per column: in the manifest
these fields have `each: "column"`, and the editor edits them directly in the
table. A single value instead of a list (`"align": "center"`, `"widths": 40`)
is read as that value for every column, and validation does not rewrite the
document itself. The image and file URL fields are marked
`property.format: "media"`: the editor can offer an upload there, and a
regular URL remains valid. See
[Editor manifest](/en/sets/editor/blocks/#editor-manifest) for details.
