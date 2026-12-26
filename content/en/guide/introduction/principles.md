---
title: "Principles"
description: "The principles behind the framework and the rest of this guide."
---

# Principles

These principles apply throughout the guide.

1. **One source of truth.** Make framework changes in the source files. Distributions are generated. The documentation, reference material, and machine-readable contracts derive from the same sources and are checked against them.
2. **Pinned releases.** Each project uses a specific framework release. Updating means choosing a new release explicitly.
3. **Predictable changes.** The framework gives advance notice before removing a public name. Every change that requires project edits has a changelog entry with a removal date and follows the [change lifecycle](/en/guide/connection/change-lifecycle/).
4. **One convention for each decision.** Controls share a size scale, setting names, color roles, and a single `change` event for value changes. A component that breaks a convention has a defect.
5. **Web standards.** The framework uses CSS custom properties, cascade layers, `light-dark()`, logical properties for left-to-right and right-to-left writing, custom HTML elements, and keyboard access. Projects can use it without npm or a bundler.
6. **Machine-readable contracts.** Smart components have manifests, changes have a changelog, the distribution has a release record, and layouts have a JSON schema. The guide describes the same behavior for people that contracts describe for AI tools and automated checks.
7. **An open foundation.** Core, the Loader, utilities, components, smart components, standards, and ports are available under Apache 2.0, including for commercial use. The license grants no rights to the names SIMAI or SIMAI Framework. Components in a [product component package](/en/guide/introduction/structure/#product-component-packages) use that product's license. Third-party code in the distribution retains its own licenses.
8. **Extend Core through packages.** Projects share one Core so they can receive updates centrally. Use the documented extension points for the Loader, the smart component base, and the language system:
   - Register a package with `SF.RuleLoader.registerPackage` and the `SF_BOOT_CONFIG.packages` declaration ([Component packages](/en/guide/connection/loader/#component-packages)).
   - Register a language with `SF.language.register` and `SF.language.registerAll` ([Register a language and select it explicitly](/en/guide/size-and-type/language/#register-a-language-and-select-it-explicitly)).
   - Select a theme ([How a page selects its theme](/en/guide/colour/themes/#how-a-page-selects-its-theme) and [Custom project themes](/en/guide/colour/themes/#custom-project-themes)).
   - Use the composition type registry ([Build and render API](/en/guide/layouts/reference/api/) and [Custom types](/en/guide/layouts/reference/custom-type/)).

   A component package groups its owner's smart components according to the `simai.component-package` standard. See [Product component packages](/en/guide/introduction/structure/#product-component-packages) and the [component package standard](/en/guide/standards/map/#component-package-simai-component-package). A package adds functionality while keeping the framework files and the framework code on the page intact. The public extension API carries a compatibility commitment. Changes follow the [change lifecycle](/en/guide/connection/change-lifecycle/) and appear in the changelog.
