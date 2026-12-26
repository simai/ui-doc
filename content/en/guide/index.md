---
title: "Guide"
description: "Get started with SIMAI Framework. Explore an example that combines the framework layers, find a guide for your task, and see what to read next."
---

# Guide

This guide explains how SIMAI Framework works, why it is organized into layers, and how to load and use those layers together. For complete lists of classes, tokens, and settings, use the reference sections.

## Example

This order card brings together the layers you will use throughout the guide.

:::example {id="guide/order-card" label="Order card"}
:::

Here is how the card works:

1. **Tokens and theme.** The card background, border, text color, and corner radius use the roles `--sf-surface-card`, `--sf-outline-variant`, `--sf-on-surface-variant`, and `--sf-radius--surface`, respectively. Switching to dark mode changes the role values while preserving the markup ([Tokens, color, and themes](/en/guide/colour/)).
2. **Utilities.** The classes `flex`, `flex-wrap`, `gap-1`, and `gap-2` control layout and spacing. Each class sets one property ([Utilities and layout](/en/guide/utilities/)).
3. **Class-based components.** The card uses `sf-card` on a standard `<article>`. The Submit button uses `sf-button` on a standard `<button>`. Both rely on native behavior ([Components](/en/guide/components/)).
4. **Smart components.** The Paid tag, comment field, and Edit order button use the custom elements `<sf-tag>`, `<sf-input>`, and `<sf-button>`. These elements manage state and emit events ([Smart components](/en/guide/smart-components/)).

The page loads only Core. The Loader finds the classes and tags on the page and loads the modules they need. To build a page from scratch, follow the [Quick start](/en/guide/introduction/quick-start/).

## Where to start

| Your task | Start here |
|:---|:---|
| Build your first page and load the framework from a CDN | [Quick start](/en/guide/introduction/quick-start/) |
| Set layout, spacing, color, and type with classes, without writing CSS | [Utilities and layout](/en/guide/utilities/) |
| Build an interface with buttons, fields, lists, and dialogs | [Components](/en/guide/components/) |
| Create a smart component with properties, templates, events, and a manifest | [Smart components](/en/guide/smart-components/) |
| Represent a page as data for a CMS or editor | [Layouts and composition](/en/guide/layouts/) |
| Update an existing project and migrate to canonical names | [Update a project](/en/guide/connection/updating/) |

## Guide map

Each section builds on the ones before it.

| Section | Topics |
|:---|:---|
| [Introduction](/en/guide/introduction/) | Framework layers, project responsibilities, and a quick start |
| [Setup and updates](/en/guide/connection/) | The Loader, packages, CDN and self-hosted files, release pinning, and the change lifecycle |
| [Tokens, color, and themes](/en/guide/colour/) | Primitives and roles, palettes, opacity, contrast, themes, and cascade layers |
| [Size, spacing, type, and shape](/en/guide/size-and-type/) | The size scale, spacing, typography, borders, corner radii, focus, and writing direction |
| [Utilities and layout](/en/guide/utilities/) | Utility syntax, values, conditions, and layout |
| [Components](/en/guide/components/) | Anatomy, settings, sizes, states, and form fields |
| [Smart components](/en/guide/smart-components/) | Custom elements, properties, templates, events, states, and manifests |
| [Component sets](/en/sets/) | Task-specific smart components, one-line setup, versions, and licensing |
| [Layouts and composition](/en/guide/layouts/) | Pages as data, page documents, blocks, data sources, and the editor |
| [Accessibility](/en/guide/accessibility/) | Built-in support, WCAG and applicable laws, an author checklist, display settings, and a sample accessibility statement |
| [Standards, quality, and AI](/en/guide/standards/) | Requirements, framework and project checks, and AI tools |
| [Glossary](/en/guide/glossary/) | Terms used in the guide |

## How to use these pages

- The guide explains how things work. The [Utilities](/en/utilities/), [Components](/en/components/), and [Smart components](/en/smart/) references list classes, tokens, settings, and events. The guide omits counts that change between releases.
- Each example starts with what it demonstrates and ends with what to look for. Code examples are complete and runnable.
- Terms are defined on first use and collected in the [glossary](/en/guide/glossary/). Rules use “must,” “must not,” and “recommended.” The guide uses canonical names. For deprecated names, see the [change lifecycle](/en/guide/connection/change-lifecycle/).

## Next steps

- [Quick start](/en/guide/introduction/quick-start/) — build your first page without a bundler.
- [Framework layers](/en/guide/introduction/levels/) — choose a layer for your task.
- [Component reference](/en/components/) — browse ready-to-use components.
- [Glossary](/en/guide/glossary/) — look up terms used in the guide.
