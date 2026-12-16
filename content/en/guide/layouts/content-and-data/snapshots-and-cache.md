---
title: "Snapshots and caching"
description: "Each build reads a consistent input snapshot and returns the dependencies the product needs for caching."
---

# Snapshots and caching

Each build starts with an input snapshot. It returns a dependency list that the product can use to maintain its cache.

## Input snapshot

Before building, the product checks permissions and supplies an **input snapshot** (`simai.composition.inputs`). Each entry includes the kind of input, its value, its fingerprint, and its provenance: site scope, owner, name, and revision.

The framework checks the kind, schema, scope, and provenance and recomputes the fingerprint. A matching fingerprint confirms that the value arrived unchanged. **The product verifies the source's authenticity and authorizes access.**

The following rules keep the snapshot consistent:

- The snapshot stays fixed for the entire build, so a page cannot mix an old template with newer content.
- Each input is read once. Subsequent references reuse the same value.
- **Access denial produces an `access_denied` error.** A default value can fill a missing input, but cannot mask an access denial or a corrupted source.

The framework obtains the site scope (`scope`) from the product's trusted context. The Recipe cannot set it.

## Dependency list and cache

Alongside the Document, the build returns a **dependency list** (`simai.composition.dependencies`) for caching. It records only what contributed to the result:

- Templates and fragments read, with their revisions and fingerprints.
- Inputs used, including whether each value was supplied or taken from a default.
- The fingerprint of the resolved Document.
- Execution fingerprints for the contract, type registry, and renderer.

For an article with a compact header, the result depends on the article template, the `header.compact` fragment, the `headerMode` setting, and the article text. The list omits `header.expanded`, so editing that fragment does not affect the page. Repeated references to an input within the build reuse the value already read.

Here is part of the dependency list for the compact header:

```json
{
  "references": [
    {"kind": "template", "ref": "article", "revision": "r1"},
    {"kind": "fragment", "ref": "header.compact", "revision": "r1"}
  ],
  "inputs": [
    {"name": "headerMode", "resolution": "provided"},
    {"name": "body", "resolution": "provided"}
  ]
}
```

The expected results in the [JSON fixture](/en/demos/guide/composition-recipe/header-switch.json) include the full list and its fingerprints.

When a default supplies a missing input, the dependency list still identifies the **missing source**. This lets the product detect when that source becomes available.

Include the Document fingerprint and execution fingerprints in the product's cache key. The framework reports dependencies. The product decides where to store cached results, how long to keep them, and when to make them active.
