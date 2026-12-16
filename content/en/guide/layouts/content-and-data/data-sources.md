---
title: "Inputs and data sources"
description: "A Recipe declares inputs and bindings to sources. The product retrieves the data from its database or API."
---

# Inputs and data sources

A Recipe declares the inputs it needs. In the resolved Document, a node can retain a binding that identifies where its data came from.

## Recipe inputs

A Recipe **declares** inputs and leaves database and API access to the product. There are three input kinds:

- `parameter` is a simple value with no external source.
- `setting` is a site, section, or page setting.
- `content` supplies content.

Every input declares a value schema. Settings and content also declare `expectedOrigin` with the expected owner, name, and, when needed, revision.

```json
"body": {
  "kind": "content",
  "schema": {"type": "array"},
  "expectedOrigin": {"owner": "example/content", "ref": "article.demo", "revision": "108"}
}
```

An input's default must be a literal value.

Use inputs for text, cards, or settings supplied by a database, project API, or CMS. The project checks access and passes the framework a trusted [input snapshot](/en/guide/layouts/content-and-data/snapshots-and-cache/#input-snapshot). Keep tokens, SQL, private URLs, and queries out of the Recipe.

## Source bindings

A node with externally supplied content stores a **binding** in `bindings`. In the Recipe, write the short form `{input, target}`. In the resolved Document it expands into a full provenance record:

```json
"bindings": [{"owner": "project/catalog", "ref": "products", "target": "items", "revision": "42"}]
```

The binding identifies the dataset behind the node: its `owner`, its name (`ref`), the node field (`target`), and the revision. A binding neither loads data nor grants access. The `normalize()` function collects the Document's bindings into a dependency list.

The project supplies a value only after checking access. The framework verifies its scope, provenance, revision, and fingerprint. Access denial fails the build without producing a partial Document.
