---
title: "Partner and project packages"
description: "Release smart components under a package prefix, declare the package in each manifest, and connect components to SIMAI assemblies through a versioned interface."
---

# Partner and project packages

SIMAI develops components in SIMAI Framework and its [component sets](/en/sets/). Partners and customer projects can release their own packages. This page covers package ownership, naming, integration with SIMAI assemblies, and validation.

## Who can release a package?

| Owner | Component release policy |
|:---|:---|
| SIMAI Framework | Releases shared components with the `sf-` prefix. |
| SIMAI component set (`view`, `chat`, `mail`, `editor`, `effects`, `chart`, `pro`) | Releases components from the families it owns, using `sf-`. |
| SIMAI product, such as Larena or a Bitrix solution | Components needed by the product are developed in a component set or in SIMAI Framework. |
| Partner or customer project | Releases a package under its own prefix. |

A package groups components that share a prefix and are versioned and released together. It depends on SIMAI Framework and its sets. SIMAI components have no dependencies on partner packages.

## Package prefixes

- Use the package prefix on every tag it defines, as in `acme-map` and `acme-route-list`.
- Choose a prefix other than `sf-`, `simai-`, or any word listed in `naming-words.json`.
- Follow the usual naming rules. Put the family first and the variant after it, use at most three words after the prefix, and declare the family in `family`. See [Names and shared vocabulary](/en/guide/smart-components/names/).
- Use the component tag when naming package events, as in `acme-map-pick`.

## The `package` manifest field

Each component manifest identifies the package it belongs to:

```json
{
  "id": "acme.map",
  "tag": "acme-map",
  "version": "1.4.0",
  "kind": "leaf",
  "family": "map",
  "package": {"name": "acme-widgets", "version": "1.2.0", "prefix": "acme"},
  "implements": ["acme-map-view@1"],
  "settings": {"points": {"type": "list", "of": {"id": "id", "title": "string"}}},
  "events": {"pick": {"carries": {"id": "id"}}}
}
```

A SIMAI component can omit `package`.

## Integrating through an interface

A SIMAI assembly accepts a package component through a versioned interface, `<name>@<major version>`. There are two ways to supply the component:

- With a **slot that declares `accepts`**, the page supplies it.
- With a **role that declares `accepts`**, the assembly supplies it. The role can also name a specific part and major version, for example `"part": "acme-map@1"`.

```json
"roles": {
  "map": {"accepts": "acme-map-view@1", "part": "acme-map@1",
          "bind": {"settings.points": "points"}}
},
"rules": [
  {"id": "r-pick", "on": "map.pick", "steps": [{"set": "chosen", "to": {"from": "id"}}]}
]
```

An interface defined by a package includes its prefix, as in `acme-map-view@1`. An interface published by SIMAI omits the prefix, as in `record-view@1`. A part that lacks the required interface or implements a different major version is refused. The reasons come from the same list used for slots, including `no-interface`, `other-interface`, and `major-mismatch`.

:::diagram {engine=mermaid title="A SIMAI assembly accepts the partner component through the acme-map-view@1 interface"}
flowchart LR
    subgraph pkg["acme-widgets package, prefix acme"]
        map["acme-map implements acme-map-view@1"]
    end
    subgraph asm["SIMAI assembly"]
        role["map role accepts acme-map-view@1"]
        points(["points"])
        chosen(["chosen"])
    end
    map -- "check implements" --> role
    points -- "settings.points" --> role
    role -- "map.pick event" --> chosen
:::

## A scoped registry for each major package version

- The runtime defines package tags in a **scoped custom element registry** for each major version. This lets two major versions of a package run on the same page.
- The browser parses static markup using the global registry, so each tag has one major version in the page’s first frame.
- In browsers without scoped registries, the page uses one major version of each tag. Scoped registries are a progressive enhancement, following the Framework policy for features with limited browser support. See [Browsers](/en/guide/smart-components/runtime/#browsers).

In the test environment, `acme-widgets` 1.2.0 and 2.0.0 ran on the same page in separate registries in Chromium 149. On a page that provided only `@2`, an assembly built for `@1` was rejected with `major-mismatch` and both version numbers.

## Packages use the shared runtime

Build a product package, such as `pro` from ui-pro or a project’s own components, against ui-source from its pinned SIMAI Framework release. The package runs on that release’s runtime. Its builds request Lit, the smart element base, and the element layer from the page through `SF.runtimeModule(id, abi)`.

- ui-builder keeps shared runtime modules out of the package bundle.
- The package receipt records the required ABI, modules, and names in `framework.runtime`. A receipt can be issued only if the target release has the matching ABI and all required modules and names.
- When one smart element needs another, request it by tag so Loader can define it from its own build. Importing the other element’s `index.js` would bundle a second copy.

See [Loading and the shared runtime](/en/guide/smart-components/runtime/) for the runtime’s structure and ABI.

## Package checks

Packages pass the same checks as SIMAI components, with one difference in name validation. The check reads the package prefix and its own name list in place of the `sf-` registry, and the manifest must declare `package`. See [Checks](/en/guide/smart-components/quality/).

## See also

- [Component directory and manifest](/en/guide/smart-components/folder/) explains where SIMAI components are developed and how the manifest is structured.
- [Slots](/en/guide/smart-components/slots/) describes `accepts` and refusal reasons.
- [Assemblies](/en/guide/smart-components/assemblies/) covers role fields, including `accepts` and a major version on `part`.
- [Loading and the shared runtime](/en/guide/smart-components/runtime/) describes the shared instance of smart element code on a page and its ABI.
