---
title: "Build and render API"
description: "Use SF.Composition in the browser or import the ESM module from the ui distribution."
---

# Build and render API

In the browser, use `SF.Composition`. On the server, import `distr/core/js/composition/index.mjs` from the `ui` distribution. The module provides named exports matching the members of `SF.Composition` and exports the object itself as the default. A server-side product can use the distribution directly.

| Operation | Purpose | Result |
|:---|:---|:---|
| `resolveRecipe(recipe, context)` | Resolves a Recipe | Promise resolving to an object with `document`, `dependencyReceipt`, `trace`, and `diagnostics` |
| `validate(document, registry, options)` | Validates a Document synchronously | `valid` and `diagnostics` |
| `normalize(document, registry, options)` | Validates and produces the canonical form | Promise resolving to `document`, `digest`, `dependencies` (assets and bindings), and `diagnostics` |
| `render(document, context)` | Validates, normalizes, and renders a Document | Promise resolving to `html`, `assets`, `hydration`, `digest`, and `diagnostics` |
| `extendRegistry(manifests, renderers)` | Combines built-in and supplied types | Registry |
| `createRegistry(manifests, renderers)` | Builds a registry from the supplied manifests alone | Registry |
| `BUILTIN_TYPE_MANIFESTS` | Lists the built-in types | Built-in type manifests |
| `checkPortValue(type, value)` | Validates a [route value](/en/guide/layouts/reference/value-types/) | Returns a frozen copy or throws `TypeError`. |
| `VALUE_TYPES` | Lists all supported value types | Each entry has `summary`, `schema`, and `check`. |
| `checkFragmentDescriptor(descriptor)` | Validates an [interface fragment descriptor](/en/guide/layouts/building/interface-fragments/#validate-a-descriptor) | List of problems. An empty list indicates success. |
| `publishEffects(effects, {origin})` | Publishes effects from a port response through [page host](/en/guide/layouts/building/interface-fragments/#page-host) outputs on `<sf-page-host>` | `{published, refused}` |
| `compositionTypeFromSmartManifest(manifest)` | Derives a layout type manifest from a smart component's [declarative contract](/en/guide/layouts/building/smart-component/#declarative-contract) | Type manifest |

In the browser, the module automatically defines `sf-composition-scope`, `sf-page-host`, and `sf-fragment`. It also exports the registration functions `defineCompositionScope()`, `definePageHost()`, and `defineFragmentBoundary()`. Only the first is available on `SF.Composition`. Each accepts a custom element registry, defaults to `customElements`, and skips elements that are already defined.

The following example takes a Recipe through to HTML:

```js
const assembled = await SF.Composition.resolveRecipe(recipe, {
  trustedContext: {scope: 'example-site-17'}, // site region supplied by the product
  inputs,            // simai.composition.inputs snapshot
  ports,             // {readReference, readInput} reads sources; the product implements it
  registry,          // type registry, if custom types are defined
  executionContract  // {contractDigest, registryDigest, rendererDigest}
});
if (!assembled.document) return showDiagnostics(assembled.diagnostics);
const result = await SF.Composition.render(assembled.document, {registry});
```

When using these operations, keep the following in mind:

- `ports` supplies **source-reading ports**, which the product implements and uses to enforce access checks. Smart component host ports are separate, as are routing ports, supplied here as `compositionPorts`.
- Without a `registry`, validation recognizes only built-in types. For custom types or smart nodes, validate and render with a registry from `extendRegistry([...])`. A registry created with `createRegistry(list)` recognizes only the supplied list. Omitting the built-in types makes `layout.page` and other built-ins fail with `type_unknown`. The built-in manifests are available at `SF.Composition.BUILTIN_TYPE_MANIFESTS`. Calling `extendRegistry(list)` is equivalent to `createRegistry([...BUILTIN_TYPE_MANIFESTS, ...list])`.
- `render()` validates and normalizes the Document. An invalid Document produces empty `html` and an explanation in `diagnostics`. You can call `render()` directly.
- `render()` computes the `digest` with `crypto.subtle`. In a browser this requires a secure context such as HTTPS or `localhost`. Plain HTTP on another host produces `composition_crypto_unavailable`. If a node lacks a renderer, rendering skips it and reports `renderer_unavailable`. Publish only results with empty diagnostics.
- The `assets` result lists the HTML's dependencies, including `smart/<name>` for smart nodes and `composition/layout` for columns. Loader loads smart components from their tags. Without Loader, `smart/<name>` corresponds to `distr/smart/<name>/` in the distribution. The `composition/layout` dependency is supplied by grid utilities in `core.css` and has no separate distribution file. See [Built-in types](/en/guide/layouts/introduction/levels/#built-in-types).
- The product implements the `ports` used by `resolveRecipe()` to read inputs and exact template versions after checking access. The renderer reuses the resolved data.

## The `render()` context

Pass the following fields in the second argument to `render(document, context)`:

| Key | Meaning |
|:---|:---|
| `registry` | Type registry from `extendRegistry()` or `createRegistry()`. Defaults to the built-in types. |
| `options` | Validation and normalization options. Use `limits` to replace default limits, `supportedExtensions` to declare support for required extensions, and `ports` for `layout.scope` routing port manifests. Set `unknown` to `'refuse'` (default) to reject an unregistered node type with `type_unknown`, or `'placeholder'` for an editor canvas: `type_unknown` becomes a warning and a `.sf-composition-unknown` placeholder displays the type name without its data or regions. Set `embedded: true` when the host page already has a main landmark, for example on an editor canvas. In embedded mode, `layout.page` and the main `layout.region` render as ordinary elements with `data-sf-composition-landmark="main"`, leaving one `<main>` on the page. The default is `false`. A nonboolean `embedded` value is invalid. |
| `resolveBinding` | Optional `(binding, {document, node})` function. The renderer receives its result in `resolvedBindings`, keyed by the binding's `target`. |
| `resolveSource` | Optional `(src, {node})` function for hosts that store their own images. A `content.figure` or `content.media` node can hold a host reference such as `media:<id>`. The function resolves it to a URL at render time. The Document's URL rules apply and also allow same-origin `blob:` URLs. An invalid URL is omitted and produces `unsafe_url` in `diagnostics`. |
| `media` | Optional `(ref, {node, field})` function for media references from the document port. A `media:<id>` reference is valid in `src` on `content.figure` or `content.media`, or in `href` on `content.file`, even without the function. At render time, the returned URL must pass the same URL checks. If the function or URL is missing, the renderer emits a placeholder. An image keeps its aspect ratio (16:9 by default), and a file shows its name without a link; a file without a name is not rendered on the page at all (in the editor, it is a row with an empty name). The reference itself is never shown in place of the name. `diagnostics` includes `media_unresolved`, and rendering continues for the entire page. |

Smart nodes determine their language on the page, so the context does not need a page language. Both `validate(document, registry, options)` and `normalize(document, registry, options)` accept the same `registry` and `options`.

## Inserting `result.html` into a page

Built-in and smart node renderers escape text and attribute values. Validation rejects unsafe link URLs (`unsafe_url`) and forbidden fields such as `html` and `script` before rendering. You can insert `result.html` from these renderers as markup, for example with `innerHTML`. The output contains no scripts. Loader initializes the smart elements.

For a [custom type](/en/guide/layouts/reference/custom-type/), the project's renderer builds the HTML and must escape node data itself. The project also sets the page's Content Security Policy (CSP).
