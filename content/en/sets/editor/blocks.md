---
title: "Custom blocks"
description: "Use the block authoring kit to generate and validate custom node types for pages and layouts alongside built-in SIMAI Framework types."
---

# Custom blocks: create a block

A block is an item an author inserts in the page editor, such as a heading, card, column layout, or table. Developers can extend SIMAI Framework with custom blocks. They appear alongside built-in blocks in the editor catalog and can have their own variants, parameters, and data.

Here, a **block** is a custom Composition node type created with the block authoring kit. It can appear on a page (the `structured-content` profile) or in a layout (the `ui-layout` profile) alongside SIMAI Framework types. The same `SF.Composition.render` call renders it, and the same editors can edit it. A [Recipe block](/en/guide/layouts/building/block/) is a template assembled from existing nodes and has no manifest of its own.

Custom blocks use existing SIMAI Framework formats:

- A **type manifest** (`simai.composition.type-manifest`, schema version 1) specifies the name, data, parameters, slots, renderer, and assets. See [Type manifest](/en/guide/layouts/reference/type-manifest/).
- An **editor manifest** (`simai.composition.editor-manifest`, schema version 1) describes the parameter form fields.
- A **renderer** registered by the host converts a node to HTML.
- **Conformance cases** (`simai.composition.structured-content-conformance-case`, schema version 1) contain documents that use the block and their expected output.

The [`kits/block/` directory](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block) in the SIMAI Framework repository contains a starting template, a generator, and a checker to run against your block. The link points to the source for release `ui-1ed6b6c9a040`, used to build this documentation. These tools live outside the SIMAI Framework source directory (`src/`). They are excluded from distribution builds and do not change module versions.

Two examples use only the kit: `sample.quote` (a quotation with an author) and `sample.cards` (a data-backed block with catalog placement, variants, layout parameters, a named slot, and a host binding). The examples live in `src/core/kits/block/`. The `@simai-studio/ui` package ships them in full under `distr/core/kits/block/sample-quote/` and `distr/core/kits/block/sample-cards/`. The host can load them from a CDN, for example `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/kits/block/sample-quote/type.json`.

## Quick start

```bash
node kits/block/new.mjs acme.price-card ../acme-blocks/price-card
node kits/block/check.mjs ../acme-blocks/price-card --update
node kits/block/check.mjs ../acme-blocks/price-card
```

The first command generates a block from the template. Edit `type.json`, `editor.json`, `words.json`, `renderer.mjs`, `style.css`, and `cases/`. The second command records the block’s current output in the conformance cases. Review the diff. The third command checks the block.

By default, the checker uses `src/` in the same repository checkout. Use `--framework <folder>` to check against a different SIMAI Framework build, such as a released distribution (`--framework ../ui/distr`). Use `--json` to print the report as JSON.

## Block files

| File | Format | Contents |
|:---|:---|:---|
| `type.json` | `simai.composition.type-manifest` v1 | Name, version, category, mode, profiles, `data_schema`, `props_schema`, slots, renderer, and assets |
| `editor.json` | `simai.composition.editor-manifest` v1 | One field per parameter |
| `words.json` | `simai.composition.editor-words` v1 | Field labels by language |
| `renderer.mjs` | ES module | `export default ({node, slots, locale}) => html` |
| `style.css` | CSS | The block’s stylesheet, declared as one of its assets |
| `cases/*.json` | `simai.composition.structured-content-conformance-case` v1 | A document and its expected output |

## Namespaces

A type name has two or more lowercase segments, as in `<owner>.<name>`. The first segment identifies the owner:

- `content.*` identifies SIMAI Framework content types (see [Content types](/en/guide/layouts/content-and-data/content-types/)).
- `layout.*` identifies SIMAI Framework layout types.
- `smart.*` identifies SIMAI Framework smart components in Composition.
- `<product>.*` identifies all other types using the owning product’s name, as in `acme.price-card` and `sample.quote`.

The checker rejects Framework namespaces and names that already belong to a Framework type (`type_namespace_reserved`, `type_taken`). The namespace identifies the owner. The `category` (`content` or `layout`) and `profiles` determine where the block belongs. A content block declares `category: "content"`. Any content slot can accept it. Its `profiles` include `structured-content` and, if it also works in layouts, `ui-layout`.

## Data, parameters, and the form

A node is an invocation. Its `data` holds the content and its `props` hold the parameters.

```json
{"id": "q", "type": "sample.quote", "data": {"author": "Ada Lovelace"}, "props": {"align": "center"},
 "slots": {"default": [{"id": "q1", "type": "content.paragraph", "data": {"content": [{"type": "text", "value": "..."}]}}]}}
```

Both `data_schema` and `props_schema` are closed objects (`type: "object"`, `additionalProperties: false`). The Composition validator reads only these keywords: `type`, `const`, `enum`, `oneOf`, `minLength`, `maxLength`, `pattern`, `minimum`, `maximum`, `minItems`, `maxItems`, `uniqueItems`, `items`, `required`, `properties`, and `additionalProperties: false`. It also accepts `title`, `description`, and `default` as annotations. It would silently skip other keywords such as `format`, `$ref`, and `anyOf`, allowing documents through that the author intended to reject. The kit therefore rejects unsupported keywords (`schema_keyword_unsupported`). Keys forbidden throughout the document format, such as `html`, `script`, `class`, `token`, and `password`, are also forbidden in a block (`schema_key_forbidden`).

Omit a parameter when it equals its default. Declare the default on its editor manifest field, and have the renderer use that value when the key is absent.

### Editor manifest

Provide a field for each parameter and each scalar data key the node requires. A form built from the editor manifest alone must be able to create a complete block. Otherwise the checker reports `form_required_field_missing`.

```json
{"key": "align", "plane": "props", "target": "align", "property": {"type": "string", "version": 2},
 "constraints": {"min_length": 1, "max_length": 16}, "group": "basic", "visibility": "visible",
 "choices": ["start", "center"], "default": "start",
 "label_key": "sample.quote.align", "help_key": "sample.quote.align_help",
 "capability_hints": ["composition.props.align"], "permission_hints": ["composition.node.update"], "owner": "sample/quote"}
```

`type_version` binds the field list to one exact type version. The property identity (`property`) and presence of `choices` select a published field view:

| View | `property` | `choices` | Control |
|:---|:---|:---|:---|
| Choice | `string` 1 or 2 | Required | Selection list |
| Integer | `integer` 1 | None. Requires `min` and `max`. | Number field |
| Text | `string` 2 | None. Requires `max_length` (up to 2000). | Text field |
| Switch | `boolean` 1 | None | Switch. Omit `false` when writing the value. |

Two optional field keys:

- `property.format: "media"`: the field holds a URL that the host can fill from
  its storage; an upload produces a `media:<id>` reference. A regular URL in such a
  field is also valid. This is how `src` on `content.figure` and `content.media` and
  `href` on `content.file` are declared.
- `each: "column"`: a value per table column: an array with one entry per
  column of the block's table field, each entry of the field's kind. Only
  choice and integer fields can do this (otherwise `editor_each_kind`), and the table field must
  be a sibling, not the field itself (`editor_each_no_table`). Such a field
  is edited together with the table and has no fallback form field. A single value
  instead of an array is accepted and read as that value for every column.

Set `owner` to the block’s owner (`<product>/<name>`). Built-in fields belong to `simai/framework`. An incorrect owner produces `editor_owner_foreign`. Store labels in `words.json`. For each language, supply `label_key`, `help_key`, and `<label_key>.<choice>` for each choice. The host registers them like any component’s localized strings:

```js
SF.language.register('sample.quote', 'ru', words.words.ru);
```

For each block node in the conformance cases, the checker builds its form using `projectEditorFields` and then `renderFieldFallback` for each field. It tries every value the form offers in the document: each choice, both switch positions, and the minimum and maximum integers. The document must remain valid after every substitution (`form_value_breaks_document`). This catches choices that the type schema disallows.

## Registering the renderer

`renderer: {"kind": "registered", "name": "sample.quote"}` specifies a host-provided renderer. The host adds the type alongside the built-ins and registers a function under that name:

```js
import type from './sample-quote/type.json' with {type: 'json'};
import drawQuote from './sample-quote/renderer.mjs';

const registry = SF.Composition.extendRegistry([type], {[type.renderer.name]: drawQuote});
const {html, assets, diagnostics} = await SF.Composition.render(document, {registry});
```

`extendRegistry` retains the built-in SIMAI Framework types. `createRegistry(list)` treats the supplied list as the entire registry (see [Custom type](/en/guide/layouts/reference/custom-type/)). The same call works on the server. The renderer is an ordinary module, and the Composition runtime runs in Node (`core/js/composition/index.mjs` in the released distribution).

The renderer receives `{node, slots, locale, context, manifest, resolvedBindings}` and returns a string or a promise that resolves to a string:

- `node` is the validated node as stored in the document. Treat it as read-only. The checker detects changes after each call (`renderer_mutates_node`).
- `slots.<name>` holds the HTML produced by each child’s renderer for the entire slot. `slots.<name>List` contains a separate string per child. Include every slot declared in the type in the HTML (`renderer_slot_dropped`).
- `locale` is the document language (default `en`).
- Put `data-sf-composition-id="<node id>"` on the outer element exactly once (`renderer_node_id_missing`). Layout editors, the text editor, and drag-and-drop controls use it to find the node on the rendered page.

An unregistered type produces no output in its position, and `render` reports `renderer_unavailable` at `node:<id>`. The checker tests this first, so it catches a name already handled by a Framework renderer (`renderer_name_taken`). For a web component block, declare `"kind": "custom-element"` and put its tag in `name`. The renderer emits that element with parameters as attributes and includes it in the `hydration` list returned by `render`. The host loads the element’s script as an asset.

## Slots and inline text formatting

Declare what a slot accepts and its bounds (see [Slots and order](/en/guide/layouts/building/slots/)):

```json
"slots": {"default": {"min": 1, "max": 20, "types": ["content.paragraph"]}}
```

`types` lists accepted types. `categories` (`content`, `layout`, `smart`) accepts entire categories. The validator rejects children outside those types or categories (`slot_child_type_forbidden`, `slot_child_category_forbidden`) and child counts outside `min` and `max` (`slot_cardinality`). Leaf blocks declare no slots.

Store formatted text and links in a slot containing `content.paragraph` or another content type. The built-in SIMAI Framework text model handles text runs with `strong`, `em`, or `code`, links on runs, and inline components (see [Structured text](/en/guide/layouts/content-and-data/structured-text/)). The document’s URL policy applies to each link, the paragraph renderer escapes it, and editors use each paragraph’s `data-sf-composition-id` for inline editing. The `sample.quote` example stores the quotation this way and keeps the author in plain data.

If a block needs inline text in its own data, it can reuse the `content.paragraph` inline text schema (`BUILTIN_TYPE_MANIFESTS.find(({type}) => type === 'content.paragraph').data_schema.properties.content`). The validator applies the URL policy to Framework types by name, so the renderer for a product type must validate its own data, including links and URLs. The kit checks every inline text field and every string field whose schema permits it by inserting a `javascript:` link. It rejects output that renders that link.

## Assets and safe previews

`assets` identifies resources the rendered block needs in addition to HTML. Name Framework resources as the built-in types do (`component/alerts`, `utility/table-frame`). Name the block’s stylesheet in its own namespace (`sample/quote`). `render` returns the assets for the entire document, and the host loads each resource in the list. A page without a quotation does not load the quotation styles. The block’s stylesheet uses public SIMAI Framework variables (`--sf-primary`, `--sf-on-surface`, `--sf-space-*`) to follow the theme, including dark mode.

Renderer HTML appears both in the editor preview and on the reader’s page. Make the output safe on its own:

- Escape each value (`& < > " '`).
- Check every URL against the document’s URL policy: relative URLs, fragments, `http:`, `https:`, `mailto:`, and `tel:`.
- Exclude `script`, `style`, `iframe`, `object`, `embed`, `form`, `base`, `meta`, `link`, and `template` elements, `on*` attributes, and `style` attributes that load or execute anything.

Implement behavior such as a carousel or counter in a custom element whose code the host loads as an asset. The checker inspects every conformance case’s output and exercises each text, URL, and inline content field with hostile values (`output_element_forbidden`, `output_event_handler`, `output_unsafe_url`, `output_unsafe_style`).

## Versions

`version` in `type.json` is the block version. `type_version` in `editor.json` must match it exactly (`editor_type_registration_mismatch`). A document names the type without a version. Every saved document containing the block must remain valid and render the same way with subsequent versions under that name. Use the same versioning rules as the conformance kit (see [Versions and fingerprints](/en/guide/layouts/reference/versions/)):

- **Patch** covers a renderer fix that preserves the HTML of every existing case, a new conformance case, or corrected strings.
- **Minor** covers an additional optional data key or parameter, a new choice, or an increased slot `max`. All previous cases must pass unchanged.
- **Major** covers changes that invalidate saved documents or change their output, such as removing or renaming a key, adding a required key, removing a choice, or changing the HTML of an existing case. To retain the name, the host must migrate its documents first. Otherwise, register a new type name and keep the original type registered while documents still use it.

The checker reports a difference as `case_html_mismatch`. If the renderer is wrong, fix it. If the change is intentional, update the cases with `--update` and bump the version.

## Unknown types remain opaque

A host handles an unknown type as follows:

- `validate` reports `type_unknown` at the node and marks the document invalid. `render` produces no output, so users never see a partially rendered page.
- The earlier [content editor](/en/pro/editor/editor-content/) (`sf-editor-content`) displays a placeholder with the type name. It preserves the node’s data and slots byte for byte. Users can move or delete only the whole node. The text editor treats an unfamiliar inline element the same way.
- Validation alerts the host to the unknown type before data can be lost.

A document can therefore pass through a host where its block is unavailable and be saved without changing that block. The checker verifies that a host without the block rejects the entire example document (`unknown_not_refused`, `unknown_drawn`). An unknown type inside the block’s slot must likewise be rejected and preserved as received (`unknown_child_accepted`, `unknown_child_drawn`, `unknown_child_changed`). The renderer must leave every node byte-for-byte intact (`renderer_mutates_node`).

## Template and generator

`node kits/block/new.mjs <product>.<name> <folder>` copies `kits/block/template/` (the `product.block-name` block) to a new directory. It substitutes the block’s name wherever the files use it: type and renderer names, label keys, field owner and asset name (`<product>/<name>`), and class names. The generator rejects SIMAI Framework namespaces (`block_namespace_reserved`) and refuses to overwrite a nonempty directory (`block_folder_not_empty`). Edit the schemas, fields, strings, and HTML, write conformance cases, and run the checker until they pass.

## Checks

`node kits/block/check.mjs <block folder>` runs five groups of checks against the SIMAI Framework Composition runtime:

| Group | Checks |
|:---|:---|
| `manifest` | Validates `type.json` against the published schema, checks the namespace and closed schemas for supported keywords, validates `editor.json` with `validateEditorManifest`, and checks the field views. |
| `renderer` | Checks that `renderer.mjs` exports a function. The type produces no output before registration and renders the block with its `id` and slots after registration. |
| `form` | Checks that each required scalar has a field, the form builds for each example node, all offered values keep the document valid, and the localized strings are present. |
| `output` | Checks each case against the conformance kit rules for `valid`, HTML, diagnostics, and assets. Checks that each output and each hostile value renders safely. |
| `unknown` | Checks the opacity rules above. |

A group that cannot run reports `SKIP` with a reason, and the block fails the check. A `WARN` identifies something worth adding: a field for a parameter, a case that renders a choice, a missing string, or a case the block should reject.

```text
SIMAI Framework block check: sample.quote 1.1.0 (src/core/kits/block/sample-quote)
  PASS  manifest  the type and editor manifests are valid
  PASS  renderer  the renderer is registered and draws the block
  PASS  form      the parameter form builds from the editor manifest
  PASS  output    JSON to HTML gives the expected output, and the output is safe
  PASS  unknown   an unknown type stays safe, the block is kept byte for byte
BLOCK_CHECK_PASS sample.quote@1.1.0 groups=5 cases=7 warnings=0
```

The exit code is 0 if the block passes, 1 if it fails, or 2 if the check cannot run. The kit tests (`tests/block-author-kit.test.mjs`) run the checker on the example, the template, and deliberately broken copies of the example.

## See also

- [Custom type](/en/guide/layouts/reference/custom-type/) covers type and renderer registration.
- [Type manifest](/en/guide/layouts/reference/type-manifest/) describes the fields in `simai.composition.type-manifest`.
- [Diagnostics](/en/guide/layouts/reference/diagnostics/) explains document error codes.
- [Block authoring kit on GitHub](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block) contains the template, generator, and checker.
- [Example blocks on GitHub](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/src/core/kits/block) contains `sample.quote` and `sample.cards`.
