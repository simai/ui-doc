---
title: "Smart components in a layout"
description: "A smart component can expose a node type for layouts through a declarative contract."
---

# Smart components in a layout

A smart component can become a node in a layout. Its contract determines which settings the node accepts and what the renderer emits.

## Smart components and composite components in a layout

Smart components expose layout node types through a declarative contract. For their behavior, events, states, and host ports, see [Assemblies](/en/guide/smart-components/assemblies/) and [Server data](/en/guide/smart-components/data/).

Before using a component from the catalog in a layout slot, check that it has a published, verified declarative contract.

## Declarative contract

A smart component must **publish a declarative contract** before you can insert it into a layout. Its manifest's `composition.declarative` section declares the type name, accepted settings, slots, renderer, and assets. The framework derives the composition type manifest from this section with `compositionTypeFromSmartManifest`.

Required fields are `standard`, `type`, `mode`, `profiles`, `props`, `slots`, `renderer`, and `assets`. Optional fields are `presentation`, `data`, `events`, `persistence`, and `host_port`. The host port connects the component to the application. See [Ports and test suites](/en/guide/standards/ports/).

The following rules apply:

- A node's `props` can contain only settings listed in `composition.declarative.props`. Each must also appear in the component manifest's `inputs` section. Any other setting produces `schema_additional_property`, even if the component accepts it in HTML.
- Use the type declared for the attribute in the manifest. For a string setting, write `"size": "1"`. The number `1` produces `schema_enum`. For booleans, use `true` or `false`.
- The component's data contracts describe application-supplied data such as table rows and columns. Pass these as data, outside the attribute list.
- Declare events explicitly using names from the manifest's `events` section.

In the framework distribution, the button publishes a declarative contract for `smart.button`. Product package components publish contracts in their own manifests. For example, the `pro` table exposes `smart.data-view` with `columns` and `rows` data. For the current list, check `composition.declarative` in the manifests at `distr/smart/<folder>/smart.manifest.json` in the `ui` distribution or `src/smart/<folder>/smart.manifest.json` in a package.

A `smart.button` node accepts `template`, `size`, `height`, `appearance`, `scheme`, `status`, `text-position`, `text`, `segment`, `icon`, `icon-start`, `icon-end`, `icon-position`, `spacing`, `radius`, `loading`, `disabled`, `native-type`, `form`, `name`, `value`, `href`, `target`, `rel`, `shortcut`, `shortcut-listen`, `expanded`, `pressed`, `text-pressed`, `theme-cycle`, and `aria-label`. Values match the [button attributes](/en/smart/actions/buttons/). Use `appearance` for button style. The older `type` name is invalid in a layout Document.

## How a smart node renders as HTML

The following example defines a button node:

```json
{
  "id": "contact",
  "type": "smart.button",
  "props": {"text": "Contact us", "native-type": "button"}
}
```

The `custom-element` renderer emits an `<sf-button>` tag with `native-type="button"` and the specified `text`. It escapes setting values before writing them as attributes. The `render()` result lists the declared `smart/button` asset and adds an entry to `hydration` identifying the node that needs to become interactive in the browser. Loader initializes it like any other smart component on the page.

To use `smart.button`, extend the built-in registry with its type. The distribution includes the button manifest alongside the component code. Use `extendRegistry` to combine it with the built-in types:

```js
const buttonManifest = await fetch(window.sfPath + 'smart/button/smart.manifest.json')
  .then((response) => response.json());
const registry = SF.Composition.extendRegistry([
  SF.Composition.compositionTypeFromSmartManifest(buttonManifest),
]);
const result = await SF.Composition.render(doc, { registry });
```

Here, the Document named `doc` contains a section with a heading and two columns. The first column contains a paragraph. The second contains the button node shown above.

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "locale": "ru",
  "root": {"id": "page", "type": "layout.page", "slots": {"default": [
    {"id": "intro", "type": "layout.section", "slots": {"default": [
      {"id": "title", "type": "content.heading",
       "data": {"level": 1, "content": [{"type": "text", "value": "About us"}]}},
      {"id": "grid", "type": "layout.columns", "props": {"columns": 2}, "slots": {"columns": [
        {"id": "col-left", "type": "content.paragraph",
         "data": {"content": [{"type": "text", "value": "We build interfaces."}]}},
        {"id": "contact", "type": "smart.button",
         "props": {"text": "Contact us", "native-type": "button"}}
      ]}}
    ]}}
  ]}}
}
```

For this Document, `result.html` contains:

```html
<main data-sf-composition-id="page"><section class="p-y-8" data-sf-composition-id="intro"><div class="container m-inline-auto" data-sf-composition-part="frame"><div class="gap-y-3" data-sf-composition-part="content"><h1 data-sf-composition-id="title">About us</h1><div class="sf-composition-columns grid gap-4 grid-col-2" data-sf-composition-id="grid" data-composition-columns="2"><div class="sf-composition-column"><p data-sf-composition-id="col-left">We build interfaces.</p></div><div class="sf-composition-column"><sf-button native-type="button" text="Contact us"></sf-button></div></div></div></div></section></main>
```

The renderer emits smart node attributes in alphabetical order because normalization sorts property keys. For example, `native-type` always precedes `text` regardless of their input order. An explicitly supplied property remains an attribute even if it matches the default.

`result.assets` is `["composition/layout", "smart/button"]`. The value of `result.hydration` is `[{"id": "contact", "type": "smart.button", "element": "sf-button"}]`.

After you insert `result.html` into the page, Loader finds `<sf-button>` and loads the button. The built-in types have no class-based button renderer, so a page containing this smart node needs Loader. To render a class-based button such as `<button class="sf-button …">`, supply a [custom type](/en/guide/layouts/reference/custom-type/) renderer. Code that needs the element definition can wait for `SF.whenDefined('sf-button')` or `customElements.whenDefined('sf-button')`. See [Loader events](/en/guide/connection/loader/#loader-events). The button uses the standard `click` event for both mouse and keyboard activation. You can delegate handling to a common parent.

`createRegistry(list)` uses the provided list as the entire registry. A registry containing only the button type will reject a Document with `layout.page` as `type_unknown`. To add a custom type while retaining the built-in types, use `extendRegistry`.

The Document contains no JavaScript handlers. The component signals actions through events, and the project decides how to respond. See [Smart components](/en/guide/smart-components/).

## See also

- [Assemblies](/en/guide/smart-components/assemblies/) and [Server data](/en/guide/smart-components/data/) cover composite components, routes, and host ports.
- [Built-in types](/en/guide/layouts/introduction/levels/#built-in-types) describes `layout.scope`.
- [Where to find the specification](/en/guide/layouts/reference/specification/) describes the Composition Routing package.
