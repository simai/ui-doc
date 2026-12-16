---
title: "Where to find the specification"
description: "Find the specifications for Composition Recipe, regions, routes, and editor fields, and use their fixtures to check your build."
---

# Where to find the specification

The guide explains how to use layouts. The framework's **specification packages** define their exact rules:

- **Recipe** (the `simai.composition-recipe` standard) includes the algorithm, schemas for Recipes, inputs, and dependencies, limits, test fixtures with expected results, and a lockfile containing fingerprints for all normative files.
- **Composition Regions**, **Composition Routing**, and **editor fields** have separate packages for regions, routes, and property fields. Composition Routing revision 1.1.0 uses unversioned value type names. It accepts the legacy versioned labels until December 1, 2026. See [Type name](/en/guide/layouts/reference/value-types/#type-name).

Find the packages in the `ui` distribution under `distr/core/contracts/composition-*` and in the AI documentation catalog under `/ai/standards/composition-recipe/<version>/`. The root index identifies the Recipe package by `urn:simai:framework:composition-recipe:specification`. The catalog provides reference material. The project retains control over data access and publication.

The documentation site hosts these Recipe files:

| File | What it specifies or verifies |
|:---|:---|
| [Algorithm](/ai/standards/composition-recipe/1.1.0/README.md) | The complete build algorithm. Start here. |
| [Recipe schema](/ai/standards/composition-recipe/1.1.0/recipe.schema.json) | The build plan |
| [Input schema](/ai/standards/composition-recipe/1.1.0/inputs.schema.json) | Snapshot of authorized project data and settings |
| [Contract lockfile](/ai/standards/composition-recipe/1.1.0/contract.lock.json) | Exact fingerprints of all normative files |
| [Header fixture](/ai/standards/composition-recipe/1.1.0/fixtures/header-switch.json) | Expected Document and dependency list for both header variants |
| [Format name fixture](/ai/standards/composition-recipe/1.1.0/fixtures/format-names.json) | Both forms of the format and canonicalization profile names, and the digest for the unversioned form |

Revision 1.1.0 accepts unversioned format names. The Recipe, template manifest, input, and dependency schemas accept both forms:

- The legacy `simai.composition.<name>.v1` identifier, with or without `"schema_version": 1`.
- The unversioned name `simai.composition.<name>`, which requires `"schema_version": 1`.

The canonicalization profile can be named `simai.recipe.canonical-json.v1` or `simai.recipe.canonical-json`. Both names identify the same algorithm and produce identical canonical bytes and digests. The builder accepts either name in `executionContract.canonicalization` and repeats it in the dependency list. If the name is omitted, it writes the legacy name. An unrecognized name produces `incompatible_profile`.

The Recipe's format determines the output format. A legacy Recipe produces the same Document bytes and digests as revision 1.0.1. The header fixture still uses that legacy form. An unversioned Recipe produces a Document (`simai.composition.document`) and dependency list (`simai.composition.dependencies`) with unversioned names. The changed `schema` field accounts for the different digest recorded in the format name fixture. Accordingly, `sf-upgrade` preserves stored Recipes, template manifests, and inputs. Their owner can migrate them when ready to adopt the new digests. Revision 1.1.0 retains the algorithm, limits, and value schemas from 1.0.1.

Use the fixtures to check a custom builder or verify that an AI tool uses valid fields, node types, and data access patterns. In the header fixture, the `headerMode` setting selects the template. Only the selected variant's source is read:

| `headerMode` | Selected template | Unused source |
|:---|:---|:---|
| `compact` | `header.compact` | `header.expanded` |
| `expanded` | `header.expanded` | `header.compact` |

Compare the Document and dependency list with the expected output before integrating the builder with a site. Consult the package when authoring a Recipe, writing a product adapter, or assigning work to an [AI tool](/en/guide/standards/ai/).

The [standards map](/en/guide/standards/map/#recipe-simai-composition-recipe) describes how Recipe fits among the framework standards and which requirements depend on it.
