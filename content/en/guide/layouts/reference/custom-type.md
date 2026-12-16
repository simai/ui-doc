---
title: "Custom types"
description: "Define, register, and test a custom node type for a reusable structure that the built-in types cannot represent."
---

# Custom types

Use a custom type for a recurring structure that the built-in types cannot represent. To define one:

1. Identify what the element represents on the page and why the built-in types are insufficient.
2. Describe its data, settings, slots, presentation options, renderer, and assets in a type manifest.
3. Register the renderer under the declared name.
4. Add a valid fixture and an invalid one, for example with an unknown slot and an unsafe link. Confirm that validation rejects the invalid fixture.
5. Include the tested fixture directly in your documentation.

Keep the following ownership rules in mind:

- Define general-purpose types in the framework repository. Use a project-controlled extension for domain-specific types.
- Keep renderers and executable code outside the Document.

The [block authoring kit](/en/sets/editor/blocks/) provides a template, generator, and checks for custom types.

## Example: a product grid

The `project.product-grid` type declares an `items` slot, a `cards` preset, and a `project/product-grid` asset. Its [type manifest](/en/guide/layouts/reference/type-manifest/) uses `simai.composition.type-manifest`. A valid fixture verifies card order. Negative cases verify that an unknown slot and an unsafe link are rejected.

1. Define `project.product-grid` in the manifest.
2. Register its renderer under the same name.
3. Add a valid fixture containing two cards.
4. Add a fixture with an unknown slot and confirm that validation rejects it.
5. Include the tested example file in the documentation.

## Register a type

Register the type together with its renderer. `SF.Composition.extendRegistry(manifests, renderers)` creates a registry containing both your types and the built-in types, such as `layout.page`, `layout.columns`, and `content.paragraph`. The key in `renderers` must match `renderer.name` in the manifest.

```js
const registry = SF.Composition.extendRegistry(
  [productGridManifest],
  {
    'project.product-grid': ({node, slots}) =>
      `<div class="project-product-grid" data-sf-composition-id="${node.id}">${slots.items}</div>`,
  },
);

const {html, diagnostics} = await SF.Composition.render(compositionDocument, {registry});
```

The renderer receives an object with these fields:

- `node` is the validated node.
- `slots` contains rendered slot HTML. Read the combined string by slot name or the array at `slots.<name>List`.
- `manifest` is the type manifest.
- `context` is the context passed to `render()`.
- `resolvedBindings` contains the results from `resolveBinding`, keyed by the binding's `target` field.

The renderer returns an HTML string. Rendered slot HTML is already safe. Escape node data and settings in the renderer because the framework inserts its output as supplied. Add `data-sf-composition-id` if the node must be selectable in the editor. The example inserts `id` directly because its schema permits only Latin letters, digits, `.`, `_`, `:`, and `-`. Text data requires escaping. Document errors appear in `diagnostics`.

`SF.Composition.createRegistry(manifests, renderers)` treats the supplied list as the entire registry and excludes built-in types unless you provide them. This is useful for testing one type. The built-in manifests are available as `SF.Composition.BUILTIN_TYPE_MANIFESTS`.
