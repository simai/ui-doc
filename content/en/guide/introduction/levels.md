---
title: "Framework layers"
description: "Choose the right framework layer for your task, from design tokens to page layouts."
---

# Framework layers

SIMAI Framework provides design tokens, utilities, components, smart components, and layouts. Each layer serves a different purpose. This page explains when to use each one.

## Framework layers

Each layer builds on the layers below it. You can use those lower layers directly wherever you need them.

| Layer | What it provides | Example | When to use it |
|:---|:---|:---|:---|
| Design tokens (Core) | Shared values for color, size, spacing, typography, and themes | `--sf-primary`, `--sf-space-1` | Everywhere. Tokens underpin all other layers. |
| Utilities | One CSS property per class | `p-4`, `gap-2`, `bg-surface-container` | Layout and individual style adjustments |
| Components | Reusable markup and styles for one interface element | `.sf-button` | An element needs consistent styling and no custom behavior |
| Smart components | A custom element with behavior, state, and events | `<sf-button>`, `<sf-tabs>` | An element handles input, state, events, or data |
| Composite smart components | Multiple smart components that coordinate their behavior | `<sf-input-date>` or a searchable, filterable data table | An entire interaction recurs |
| Layouts | A complete page represented as data you can validate | A JSON page document | You need to manage the structure of a page |

### Design tokens and Core

**Core** is required. It provides the base styles, design tokens, themes, cascade layer order, and the Loader.

A **design token** is a named CSS custom property with the prefix `--sf-`. Each token captures one design decision. There are two kinds:

- **Primitives** hold raw values such as palette steps (`--sf-primary-40`, `--sf-neutral-90`) and steps on the base size scale.
- **Roles** name values by their purpose in the interface: primary color (`--sf-primary`), text on a surface (`--sf-on-surface`), control outline (`--sf-outline`), or the first spacing step (`--sf-space-1`).

A role references a primitive. For example, Core defines the primary color as follows:

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
```

Light and dark themes can therefore give the same role different values. Use roles in your markup. Core selects the theme using `theme-light` or `theme-dark` on the `<html>` element and follows the system preference by default.

Framework styles use cascade layers in a fixed order: `sf.reset`, `sf.tokens`, `sf.base`, `sf.paint`, `sf.utilities`, `sf.components`, `sf.overrides`, and `sf.states`. Layer order determines precedence across layers before selector specificity comes into play. See [Tokens, color, and themes](/en/guide/colour/), including [Design tokens](/en/guide/colour/design-tokens/), [Cascade layers](/en/guide/colour/cascade-layers/), and [Themes](/en/guide/colour/themes/#themes). For customization, see [Changing the design](/en/guide/colour/themes/#changing-the-design). For sizing, see [The size scale](/en/guide/size-and-type/size-ladder/).

### Utilities

A **utility** is a short CSS class that sets one property, such as spacing, color, corner radius, alignment, or font size. It takes its value from a token: `gap-2` means `gap: var(--sf-space-2)` rather than a fixed 16 pixels.

```html
<div class="flex flex-col gap-2 p-4 bg-surface-page">
  <h1 class="text-2">Heading</h1>
  <p class="color-on-surface-variant">Page text.</p>
</div>
```

#### Example

Utilities alone control the spacing and arrangement of the items in this panel.

:::example {id="guide/utility-panel" label="Spacing and alignment"}
:::

Utility names omit the `sf-` prefix used by components. A utility can apply conditionally. For example, `md:gap-2` applies from a given viewport width upward. See [Utility names](/en/guide/utilities/naming/), [Conditions](/en/guide/utilities/conditions/), and [Layout](/en/guide/utilities/layout/).

### Components

A **component** provides reusable HTML structure, styling, and variants for an element such as a button, field, card, or set of tabs. Component classes start with `sf-`. Variant names use a double hyphen:

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">Save</span>
</button>
```

Your project supplies the markup. The framework supplies the styling and, where needed, simple behavior such as opening and closing. Components use the same tokens as utilities, so they follow the active theme and the shared size scale. Look up the exact class names, variants, and states on the component's reference page.

#### Example

:::example {id="components/buttons/basic" label="Class-based button"}
:::

See [Anatomy: root, parts, modifiers, and states](/en/guide/components/what-is/#anatomy-root-parts-modifiers-and-states) and [Shared component settings](/en/guide/components/settings/#shared-component-settings).

### Smart components

A **smart component** is a custom HTML element that loads automatically, reads its settings, manages its state, renders updates, and emits events when someone interacts with it.

```html
<sf-button text="Save" scheme="primary" size="1"></sf-button>
```

For example, a catalog filter displays the selected options and emits an event when the selection changes. The application receives the event, requests matching products, and passes the results back to the interface.

:::internal_preview {size="tall" title="Smart button"}
[Open the demo](/en/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.en.html" lang="html" title="index.html"}
:::

A class-based component defines the appearance. A smart component adds behavior and renders the same markup with the same component classes. That is why a smart button looks like its class-based counterpart.

Settings have consistent names across layers: `appearance` sets the visual treatment, `status` indicates what the element communicates, `kind` identifies its type, `size` selects a step on the scale, and `scheme` selects a semantic color. Each smart component has a **manifest**, a machine-readable file that describes its settings, events, states, and readiness. See [Smart components](/en/guide/smart-components/), [Component model](/en/guide/smart-components/model/), and [Component folder and manifest](/en/guide/smart-components/folder/).

### Composite smart components

A **composite smart component** coordinates several smart components for one user task. A data table can provide search, filters, sorting, and pagination as a single component. A date picker (`<sf-input-date>`) coordinates a field, buttons, and a calendar.

A product selector can bring together variants, price, availability, and a purchase button. Selecting a variant updates the other parts while keeping their styling and interactions consistent.

:::internal_preview {size="tall" title="Composite smart component"}
[Open the demo](/en/demos/guide/smart-composition/)
:::

:::code {src="../../../../examples/guide/smart-composition/index.en.html" lang="html" title="index.html"}
:::

:::code {src="../../../../examples/guide/smart-composition/index.en.js" lang="javascript" title="index.js"}
:::

The component keeps its parts in sync. Your project owns data, permissions, and decisions. For example, the component reports that someone wants to delete selected records. The application decides whether to delete them and returns the result. See [Assemblies](/en/guide/smart-components/assemblies/) and [Server data](/en/guide/smart-components/data/).

The framework includes general-purpose composite components. A product maintains and distributes its own specialized components, such as a record view for its admin interface, in a [product component package](/en/guide/introduction/structure/#product-component-packages). Such a component accesses application data through a [public framework port](/en/guide/smart-components/data/#port).

### Layouts and blocks

A **layout** describes a page as a JSON document that can be validated against the `simai.composition.document` schema. The document lists sections, columns, and components in page order. Core turns that tree into HTML through the `SF.Composition` browser API. The layout stores references to data. Your project manages the data, permissions, and operations.

Use HTML for an ordinary page. Add a layout when you need to save a page structure, exchange it between systems, edit it in a tool, or assemble it according to site settings. See [Layouts and composition](/en/guide/layouts/).

In a catalog layout, for example, the root node represents the page, a section contains the heading, and columns separate filters from product cards. A data reference tells the project which products to fetch. The document omits product records, permissions, and operations.

:::internal_preview {size="tall" title="Catalog built from a JSON layout"}
[Open the demo](/en/demos/guide/layout-inspector/)
:::

:::code {src="../../../../examples/guide/layout-inspector/assets/catalog.en.json" lang="json" title="Catalog layout JSON"}
:::

A **block** is a sample arrangement for a particular purpose, such as a hero section, a list of benefits, or a product listing. A project can save the arrangement and reuse it as a Recipe template. See [Templates, inserts, and variants](/en/guide/layouts/building/recipe-templates-and-variants/). A block uses the same sections, columns, components, and smart components as any layout. It has no separate framework type, layer, or schema.

The project-specific HTML block below combines a heading, description, price, and button without defining a new framework type.

:::internal_preview {size="tall" title="Product block"}
[Open the demo](/en/demos/guide/product-block/)
:::

:::code {src="../../../../examples/guide/product-block/index.en.html" lang="html" title="index.html"}
:::

### How the layers work together

Follow a button through the layers:

1. The `--sf-primary` token holds the primary color. Its value changes in dark mode.
2. Utilities and component styles read colors and spacing from tokens.
3. The `sf-button` class uses those styles to render a button.
4. The `<sf-button>` element renders the same markup with the `sf-button` class and adds loading and disabled states and events.
5. A composite component places these buttons in an action bar and connects them to row selection in a table.
6. The layout determines where the table appears on the page.

**A change in a lower layer carries through to the layers above it.** Updating a role changes the utilities, components, and smart components that depend on it, without requiring project edits.

## Choose a layer

**Use the simplest layer that handles the entire task without duplication.**

- To set a single property, such as spacing, color, or alignment, use a utility.
- To give a recurring element a consistent appearance, use a component.
- To handle input, state, events, or data, use a smart component.
- To reuse a whole interaction involving several elements, use a composite smart component.
- To store and assemble a page structure as data, use a layout.

A static label can remain plain markup. A single spacing adjustment, even inside a component, only needs a utility.
