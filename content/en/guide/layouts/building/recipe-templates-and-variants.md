---
title: "Templates, inserts, and variants"
description: "A Recipe assembles a page from reusable templates and fragments and selects variants according to settings."
---

# Templates, inserts, and variants

A Recipe assembles a page from reusable templates and fragments. Settings determine which variants to include. The following rules govern insertion points, branch selection, and references.

## Recipe terminology

A Recipe (`simai.composition.recipe`) uses five concepts.

| Term | Meaning |
|:---|:---|
| **Template** (`template`) | Shared structure for a page or section, with parameters and named insertion points |
| **Fragment** (`fragment`) | Reusable part **without** parameters or insertion points |
| **Insertion point** (`insertSlot`) | Location in a template where the caller can supply content |
| **Selection** (`select`) | Choice of a single branch based on a setting |
| **Input** (`input`) | Declared external value, such as a parameter, site setting, or content |

If a reusable part accepts parameters or children, define it as a template, whatever the library calls it. Passing parameters to a fragment reference is an error. This gives each source type one form to validate.

## Recipe entries

Each entry in a Recipe tree has an `id` and exactly one of the following:

- `node` describes an ordinary node in the resulting Document.
- `ref` references a template or fragment.
- `select` chooses a branch.

Inside a node's slot, you can also use `insertSlot` for a template [insertion point](#recipe-terminology). It cannot be the root of a Recipe.

Each value inside a node has one wrapper: `literal` for JSON used as written, `input` for a declared Recipe input, or `parameter` for a parameter of the nearest enclosing template call. The builder neither coerces types nor evaluates expressions.

## Example: an article with two headers

The article template declares the `header` and `main` insertion points. The Recipe passes a choice between a compact and an expanded header to `header`, and the article text to `main`:

```json
"slots": {
  "header": [{
    "id": "header-choice",
    "select": {
      "value": {"input": "headerMode"},
      "cases": {
        "compact": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.compact", "policy": "pinned", "revision": "r1"}},
        "expanded": {"id": "chosen-header", "ref": {"kind": "fragment", "owner": "example/library",
                    "ref": "header.expanded", "policy": "pinned", "revision": "r1"}}
      }
    }
  }],
  "main": [{
    "id": "body",
    "node": {
      "type": "content.paragraph",
      "data": {"content": {"input": "body"}},
      "bindings": [{"input": "body", "target": "content"}]
    }
  }]
}
```

With `headerMode = expanded`, the Document contains a page, a section with the expanded heading and an extra line of header text, and a paragraph with the article body. With `compact`, the extra line is absent. The Document contains **only the selected branch**.

The [JSON fixture](/en/demos/guide/composition-recipe/header-switch.json) includes the complete Recipe, source records, and expected output for both modes. Try the [article with two headers](/en/guide/layouts/introduction/recipe-document-html/#example-an-article-with-two-headers) to see it work.

## Insertion rules

- Supplying a slot **replaces** the template's default content.
- Omitting a slot **uses** the default content.
- Passing an empty array (`[]`) **clears** the insertion point.
- Supplying a slot that the template never uses is an error. This prevents the build from silently discarding the author's content.
- The builder checks slot constraints after expansion and checks them again against the final type manifest.

## Selection rules

- A selection value must be a string from a predefined set. A Recipe cannot contain JavaScript conditions.
- If the input is missing, the builder uses its default value if available, then falls back to the explicit `missingCase` branch.
- An unknown value, access denial, or source error fails the build.
- **The builder checks every branch's syntax and reads sources only for the selected branch.** Editing an unused header therefore does not trigger a page rebuild.

## Pinned references and references that follow publication

Each template or fragment reference specifies an owner, a name, and a policy:

- `pinned` (recommended) selects the exact revision in `revision`. A mismatch produces `revision_mismatch`.
- `follow-published` follows the published revision through `pointer`. Choosing this policy explicitly adds a separate entry to the dependency list.

The `policy` field is required. Validation rejects a reference that omits it.

A reference that leads back to itself, directly or indirectly, produces `reference_cycle` with the full chain of calls.

## Stable IDs

Every Document node receives an ID derived from its build path. The ID consists of `n-` and a SHA-256 hash of the Recipe ID and the sequence of node, reference, selection, slot, and insertion steps.

- Reordering siblings **preserves** their IDs.
- Moving a node to a different location **changes** its ID.
- The source revision is excluded from the ID, so updating a template preserves references to its nodes.

## Using a Recipe as page content

A Recipe can supply the content of an ordinary documentation page. In Docara, the page's Markdown file only needs the title and the path to the JSON description:

```markdown
---
title: Product catalog
composition_recipe: composition/catalog/descriptor.json
---
```

At build time, Docara renders HTML with the composition module from the pinned framework distribution. It then adds the documentation shell, including the menu, theme, search, and navigation. The build can run directly from the distribution.

## See also

- [How the build works](/en/guide/layouts/introduction/document-flow/) follows the build from Recipe to HTML.
- [Inputs and data sources](/en/guide/layouts/content-and-data/data-sources/) describes Recipe inputs.
- [Snapshots and caching](/en/guide/layouts/content-and-data/snapshots-and-cache/) covers the dependency list.
- [Diagnostics](/en/guide/layouts/reference/diagnostics/) explains build diagnostics.
