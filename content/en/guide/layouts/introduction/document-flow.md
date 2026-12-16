---
title: "How the build works"
description: "The build resolves a Recipe and a data snapshot into a Document, then renders the Document as HTML."
---

# How the build works

The build resolves a Recipe and a data snapshot into a Document, then renders the Document as HTML. Each step determines whether the page can proceed to publication.

## From Recipe to HTML

Every build follows the same sequence:

```text
Recipe + snapshot of settings and content
              ↓ SF.Composition.resolveRecipe()
     Document + dependency list
              ↓ SF.Composition.render()
        HTML + resources + hydration metadata
```

1. **Resolve the Recipe.** The framework reads the Recipe, receives the permitted settings and content from the product, and expands only the selected templates and variants.
2. **Validate and normalize.** The framework validates the resulting tree as a Document, converts it to canonical form, and computes its fingerprint.
3. **Render.** A renderer is a type-specific function that produces markup. Rendering converts the Document to HTML and lists the required assets.

## All or nothing

An error at any step stops the entire build. Both `document` and the dependency list are `null`, and diagnostics explain the failure. There is no partial Document to publish. Denied access to text, a template revision mismatch, a reference cycle, or an exceeded limit all fail the build.

The same rules apply to previews, publication, and rebuilds after a template or content change. You can trace the result to its inputs, and an incomplete page never becomes active.

## The renderer uses resolved data

Once the Document exists, the renderer **uses the variants and data already in it**. This makes the result reproducible: a given Document produces the same HTML on the server and in the browser.

## When a product generates the Recipe

A product can generate its own Recipe. For example, a static site generator reads Markdown and settings inherited from the site, section, and page, generates a Recipe, and passes it to the framework builder. The product's renderers turn the resulting Document into static HTML.

```text
Markdown + site settings
             ↓ product adapter
           Recipe
             ↓ resolveRecipe()
          Document
             ↓ product renderers
       static HTML
```

The product reads source files and resolves inherited settings. The shared standard defines how to build and validate the tree. The page report includes fingerprints for both the Recipe and the Document so you can trace the output to its inputs.

A server-side product can use the composition module directly from the `ui` distribution. The ESM modules ship alongside Core in `distr/core/js/composition/`. In the browser, `SF.Composition` is available as soon as Core executes (`core.min.js` or the readable `core.js`). You can use it before [Loader events](/en/guide/connection/loader/#loader-events) fire.

On the server or in a Node.js build, import the module from the distribution. The named exports from `index.mjs` match the members of `SF.Composition`, including `resolveRecipe`, `validate`, `normalize`, `render`, `extendRegistry`, `createRegistry`, `BUILTIN_TYPE_MANIFESTS`, and `compositionTypeFromSmartManifest`. The default export is the `Composition` object:

```js
import { readFile } from 'node:fs/promises';
import { render, extendRegistry, compositionTypeFromSmartManifest } from './ui/distr/core/js/composition/index.mjs';

// The smart component type comes from the manifest in the same distribution.
const button = JSON.parse(await readFile('./ui/distr/smart/button/smart.manifest.json', 'utf8'));
const doc = JSON.parse(documentJson); // simai.composition.document document
const result = await render(doc, { registry: extendRegistry([compositionTypeFromSmartManifest(button)]) });
```

If the Document contains a smart component node, include Core and Loader on the rendered page. The renderer emits the component tag, and Loader loads the component. See [Smart components in a layout](/en/guide/layouts/building/smart-component/).

The module requires only the globals `crypto.subtle`, `TextEncoder`, and `URL`, all available in Node.js 20 and later. It has no dependency on browser objects such as `window` or `document`. The framework runs its checks on Node.js 20. Browsers expose `crypto.subtle` only in a secure context (HTTPS or `localhost`). Without it, `render()` throws `composition_crypto_unavailable`.

## See also

- [Templates, inserts, and variants](/en/guide/layouts/building/recipe-templates-and-variants/) covers Recipe expansion.
- [Content and data](/en/guide/layouts/content-and-data/) describes inputs, snapshots, and the dependency list.
- [Build and render API](/en/guide/layouts/reference/api/) documents the operations, their arguments, and their results.
