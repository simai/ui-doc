---
title: "Loading and the shared runtime"
description: "Learn how smart components share runtime modules, check ABI compatibility, load elements with declared ports first, and wait for styles before rendering."
---

# Loading and the shared runtime

This page explains which code smart components share, how Loader determines the order of element definitions, and which browsers SIMAI Framework supports. For the appearance of a component before its code loads, see [First paint and lazy loading](/en/guide/smart-components/first-paint/).

## One shared runtime per page

A page with smart elements runs **one copy** of their common code. Each smart component bundle (`distr/smart/<folder>/js/<folder>.min.js`) contains its own element, and each product package bundles its own elements. Lit, the smart element base, and the element layer come from the page’s **shared runtime**, `distr/core/js/smart-base.min.js`, alongside `core.min.js`.

:::diagram {engine=mermaid title="Component bundles and product packages request modules from the page’s shared runtime"}
flowchart TB
    core["core.min.js — Core and Loader"]
    runtime["smart-base.min.js — shared runtime: Lit, base, element layer"]
    button["sf-button bundle — button element"]
    tree["sf-tree bundle — tree element"]
    pro["pro package from ui-pro — package elements"]
    core -->|loads| runtime
    button -->|requests modules| runtime
    tree -->|requests modules| runtime
    pro -->|requests modules| runtime
:::

The page loads the element layer once. Bundling it separately with each component would add about 26 KB of minified code per bundle, more than half the size of an average bundle.

**Runtime modules.** Each release lists its modules in `core/contracts/shared-runtime.v1.json`:

| Modules | Purpose |
|:---|:---|
| `lit` and its directives (`ref`, `keyed`, `repeat`, `unsafe-html`, and others) | Templates |
| `smart-base` | Base implementation for smart elements |
| `element-manifest`, `aliases`, `alias-table`, `deprecations`, `instance-path` | Manifest-based elements, aliases for previous names, and instance paths |
| `host-port`, `page-actions`, `layer-stack`, `open-surface-mark` | Host port, `data-sf-action` buttons, and shared layer stack |
| `page-language`, `position`, `control-spacing` | Page language, positioning, and control spacing |

A bundle requests a module from the page through `SF.runtimeModule(id, abi)` and waits for it. Core runs some modules itself, including aliases, deprecations, page language, the layer stack, and positioning. It supplies **its own instances** to bundles, so Core and all smart elements share the same state. A test, probe, or standalone page can also load `smart-base.js` without Core. The runtime supplies its own copies of these modules in that case. In both cases, their state lives on `SF`.

**Manifest fields included in a bundle.** An element imports its `component.json` and uses it to build the element. In the 1.4 file format, the manifest also holds data for build tools, the registry, and documentation. The bundle includes only the top-level keys the runtime reads: `id`, `tag`, `version`, `kind`, `settings`, `values`, `events`, `actions`, `form`, `presentation`, `host-states`, `port`, `layer`, `implements`, `traits`, `words`, and `css-variables`. At nesting depths of two or more, the build strips descriptive fields such as `description`, `summary`, and `examples`. If runtime code starts reading another manifest key, add it to this list. The contract check detects reads of unlisted keys and fails.

## Runtime ABI

The runtime ABI is the versioned contract for its modules. Its current version is 1. Each bundle requests modules using the ABI it was built against. An ABI mismatch logs a console error and rejects the element definition, preventing a package built for a different release from receiving `undefined`.

| Change | ABI impact |
|:---|:---|
| Add a module or an export | Keep the current ABI. |
| Remove or rename a module or export, or change the meaning of an export | Increment the ABI, update the contract, and rebuild each package for the new release. |

A runtime module exports only `const`, `function`, and `class`. Bundles receive a frozen copy of the module namespace, so a later reassignment of an `export let` binding would leave the bundle with its initial value. The contract check rejects `export let`, `export var`, and `export *` in these modules.

Product packages use the page’s runtime. See [Packages use the shared runtime](/en/guide/smart-components/packages/#packages-use-the-shared-runtime).

## Load order

- **Fetch the runtime early.** Core starts fetching `smart-base.min.js` as soon as it finds an undefined `sf-` element. It executes the runtime when Loader queues the first smart element. A page can fetch it earlier with `<link rel="modulepreload">`. If the page includes the runtime script directly, Loader waits for that copy.
- **Prioritize the element that declares a port.** Loader requests that element’s rule, its nested parts, and their dependencies first. The base defines those elements in a separate batch before the other definitions for that frame. Core sends the first request to the port even earlier, before any component code runs. See [Port declared on an element](/en/guide/smart-components/data/#port-declared-on-an-element).
- **Render after the styles apply.** The component waits for its own stylesheet, the stylesheets of its dependencies, and the utility stylesheets its templates use. This check is internal to Loader. A stylesheet already linked in `<head>` counts immediately. Lazy dependencies do not delay rendering. Until then, the initial view stays on screen, avoiding a flash of unstyled text. Post-render work runs once styles are in place (`data-sf-style-ready`).
- **Avoid long tasks after page load.** Loader keeps its main-thread tasks within 50 ms. It looks up utility rules by class, traverses newly added markup in slices of at most 16 ms with `scheduler.yield`, and defines ready components in one batch per frame, inserting their stylesheets together.

## Browsers

SIMAI Framework targets **modern browsers**. It does not specify minimum browser versions.

- Components rely on web platform features available across Chromium, Gecko, and WebKit.
- A feature available in only one engine can provide an enhancement while components continue to work without it. Scoped custom element registries for two major versions of one package are one example.

## See also

- [First paint and lazy loading](/en/guide/smart-components/first-paint/) covers reserving space before code loads, snapshots, and skeletons.
- [Server data](/en/guide/smart-components/data/) describes element-declared ports and background revalidation.
- [Partner and project packages](/en/guide/smart-components/packages/) explains how packages use the shared runtime.
- [Checks](/en/guide/smart-components/quality/) describes check 38 in the admin test environment.
