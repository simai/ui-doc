---
title: "Smart components"
description: "Explore the SIMAI Framework smart component standard, its four-part interface, five-file component directory, initial views, element-declared ports, shared runtime, assemblies, server data, partner packages, localization, accessibility, and checks."
---

# Smart components

The SIMAI Framework smart component standard covers everything from a single switch to an entire admin screen. Use this guide to add components to pages, assemble screens, connect data, and write components.

> **Status.** This guide covers `simai.smart-component` 1.3.15, the `simai.smart-vocabulary` 1.1.5 vocabulary, and the version 1.4 component directory with five author-written files. Every SIMAI Framework smart component has a standard manifest, an initial view, and a version 1.4 directory. See [Comparison with the previous model](/en/guide/smart-components/comparison/) for how earlier concepts map to the current standard.

## The model at a glance

Every smart component exposes the same four-part interface:

:::diagram {engine=mermaid title="Smart component interface: settings and actions go in, values and events come out"}
flowchart LR
    settings["Settings"] --> box["Smart component: part or assembly"]
    actions["Actions"] --> box
    box --> values["Values"]
    box --> events["Events"]
:::

- **Settings** and **actions** are inputs. The page or parent assembly supplies settings and requests actions.
- **Values** and **events** are outputs. They describe what the component holds and what happened.
- These four lists make up the entire interface visible to the page, Studio, and AI tools.

Components target modern browsers. They rely on features available in all major browser engines and use engine-specific capabilities only as enhancements. For the browser policy, see [Browsers](/en/guide/smart-components/runtime/#browsers). The standard does not specify minimum browser versions.

Internally, a component can be a **part**, implemented directly in code, or an **assembly**, composed of parts and described by three concepts:

| Concept | Meaning |
|:---|:---|
| **Parts** | Components assigned to roles such as search, list, or source |
| **Data** | Named assembly values, each with one owner |
| **Rules** | When → Only if → Do |

Parts read and write data. Rules handle events, so parts can work together without calling each other directly. An assembly exposes the same interface as a part and can itself be nested in a larger assembly.

## Where to start

| Task | Pages |
|:---|:---|
| Add a component to a page | [Component model](/en/guide/smart-components/model/), [On the page](/en/guide/smart-components/page/), [Slots](/en/guide/smart-components/slots/) |
| Build a screen from components | [Assemblies](/en/guide/smart-components/assemblies/), [Rules](/en/guide/smart-components/rules/), [Server data](/en/guide/smart-components/data/), [View preferences](/en/guide/smart-components/view-preferences/) |
| Display and edit record properties | [Fields by property type](/en/guide/smart-components/field-renderers/), [Property type gallery](/en/guide/smart-components/property-types/) |
| Write a component | [Component directory and manifest](/en/guide/smart-components/folder/), [Loading and the shared runtime](/en/guide/smart-components/runtime/), [Markup and templates](/en/guide/smart-components/markup/), [Checks](/en/guide/smart-components/quality/), [Rules for authors](/en/guide/smart-components/authors/) |
| Work in Studio or with AI | [Studio](/en/guide/smart-components/studio/), [AI tools](/en/guide/smart-components/ai/) |
| Release partner or project components | [Partner and project packages](/en/guide/smart-components/packages/), [Checks](/en/guide/smart-components/quality/) |

## Pages in this section

- [Component model](/en/guide/smart-components/model/) covers the four interface members, types, values, actions and outcomes, side effects, and interface versioning.
- [On the page](/en/guide/smart-components/page/) covers element events and actions, `data-sf-action` buttons, and requests that can be declined.
- [Component directory and manifest](/en/guide/smart-components/folder/) shows where to develop a component, which five files to write, and which files the build generates. It also covers reserved names, the full manifest, saved views, contract fingerprints, and examples.
- [Markup and templates](/en/guide/smart-components/markup/) covers HTML templates, state from markup, static markup, and hydration.
- [Assemblies](/en/guide/smart-components/assemblies/) covers single-owner data, derived keys, roles and bindings, showing and hiding parts, per-record roles, layouts, the interface, the frame, and instance scope.
- [First paint and lazy loading](/en/guide/smart-components/first-paint/) covers build-time snapshots of initial views, skeletons from snapshots or actual rows, and reserving space before code runs. It explains hydration, the three phases of an assembly’s first paint without layout shifts, and how to start parts immediately, when shown, or when opened.
- [Loading and the shared runtime](/en/guide/smart-components/runtime/) covers the page’s shared smart element runtime, its ABI, loading order, and browser support.
- [Rules](/en/guide/smart-components/rules/) covers triggers, supported steps, reads and conditions, waiting for the host, fallback branches, concurrent runs, and loop prevention.
- [Server data](/en/guide/smart-components/data/) covers ports, declaring a port on an element, the first response and background revalidation, sources, host responses, the seven data states, changes, and streams.
- [View preferences](/en/guide/smart-components/view-preferences/) covers how to store a user’s visual changes, including the preference key, value fields, `SF.Preferences`, host storage, and reset.
- [Slots](/en/guide/smart-components/slots/) covers page content inside a component, slots with an interface, and per-record slots.
- [Form fields](/en/guide/smart-components/forms/) covers form values, reset, validation, using an assembly as a form, and inherited values.
- [Fields by property type](/en/guide/smart-components/field-renderers/) describes `SF.fieldRenderers`, which displays a record property in a view, editor, or cell according to its type.
- [Property type gallery](/en/guide/smart-components/property-types/) shows each property type in view and edit modes.
- [Entries: Rows and nodes](/en/guide/smart-components/entries/) covers record state, selection, records in cells, and windowing for large lists.
- [Windows and panels](/en/guide/smart-components/layers/) covers the shared layer stack, focus, reasons for closing, and prompting the user.
- [Appearance](/en/guide/smart-components/look/) explains when to use a setting, a template, or a new component, and which CSS variables are public at each level.
- [Language](/en/guide/smart-components/language/) covers language files, looking up strings by key in a rule, labels for fixed lists, language precedence, and plurals.
- [Accessibility](/en/guide/smart-components/accessibility/) covers accessible names, keys and their actions, and assembly announcements.
- [Names and shared vocabulary](/en/guide/smart-components/names/) covers tag names, verbs, data terms, and aliases for older names.
- [Partner and project packages](/en/guide/smart-components/packages/) covers package prefixes, access through the public interface, and an element registry for each major package version.
- [Checks](/en/guide/smart-components/quality/) covers build checks, the admin test environment used before release, quality profiles, CI checks, and the debug log.
- [Rules for authors](/en/guide/smart-components/authors/) explains when to regenerate files after a contract change, retake a snapshot after a visual change, and bump the version after changing files.
- [Studio](/en/guide/smart-components/studio/) shows how the assembly editor presents the model and preserves it when opening and saving.
- [AI tools](/en/guide/smart-components/ai/) describes the machine-readable summary, sample manifests, the parts catalog, and patching a manifest.
- [Comparison with the previous model](/en/guide/smart-components/comparison/) maps earlier concepts to their current equivalents.

## Sources

- Authoring standard: `simai.smart-component` 1.3.15. For the five-file directory standard (1.4), see `docs/developer/component-files-1.4-report.md` in `simai/ui-source`.
- Shared runtime and element-declared ports: see `docs/developer/shared-runtime.md` and `docs/developer/early-port.md` in `simai/ui-source`.
- Linkage records, inventories, and version checks: `simai.linkage` 1.0.0.
- Shared vocabulary: `simai.smart-vocabulary` 1.1.5.
- AI summary: `build-ai-summary.mjs` generates `simai.smart-component.ai.json` from the standard, vocabulary, sample manifests, and `parts-catalogue.json`, the interface catalog for the components in the distribution.

The English text of the standard is authoritative if descriptions differ.
