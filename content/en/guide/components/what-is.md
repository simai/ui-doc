---
title: "What is a component?"
description: "A component provides a reusable UI element with a consistent HTML structure and styling that follows the theme."
---

# What is a component?

This page explains what a component is, how it loads, how to identify its parts in markup, and how its styles work.

## What is a component?

A component gives you a ready-to-use UI element that follows the theme. You can reuse it across pages. This section describes where components fit among the Framework layers.

A **component** is a reusable UI element with a consistent HTML structure and built-in styling. Buttons, text inputs, checkboxes, alerts, and tabs are all examples. The component defines what the element looks like and which parts it contains.

Components draw on the building blocks introduced earlier in the guide:

- **Tokens** supply colors, sizes, corner radii, shadows, and durations. See [Tokens, color, and themes](/en/guide/colour/) and [Size, spacing, type, and shape](/en/guide/size-and-type/).
- **Utilities** arrange the parts. See [Arrange component parts in markup](/en/guide/utilities/layout/#arrange-component-parts-in-markup).
- **Component CSS** maps tokens to parts and defines variants and states.
- **JavaScript** handles tasks that need a script, such as associating a label with a field, applying an input mask, or restoring the initial appearance after a form reset.

Components read the same tokens as the rest of the page, so they adapt when the theme or language changes.

| Layer | What it provides | Example |
|:---|:---|:---|
| Utility | A single property | `gap-2`, `flex`, `shadow-raised` |
| Component | Structure and styling for an entire element | `.sf-button`, `.sf-input` |
| Smart component | Behavior, state, and events built on the same classes | `<sf-button>` |

Data and application decisions stay with their respective owners. The native `<input>` holds the field value, the browser submits the form, and the project handles server requests.

**See also:** [Arrange component parts in markup](/en/guide/utilities/layout/#arrange-component-parts-in-markup) for layout and [Smart components](/en/guide/smart-components/) for behavior built on the same classes.

## How a component loads

Add the component’s **root class to the markup**. [Loader](/en/guide/connection/loader/) scans the page and loads the corresponding CSS and JavaScript automatically. Each component has a matching rule. For example, `sf-button` in a `class` attribute loads the button, and `sf-input` loads the input field.

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">Save changes</span>
</button>
```

Loader also processes markup added later, including markup received from the server.

A standard component’s JavaScript finds its own elements, including newly inserted ones, and initializes each element once. For example, a form field assigns the control an ID and associates its label and hint with it. See [Form fields](/en/guide/components/form-fields/).

**See also:** [How Loader works](/en/guide/connection/loader/) and [How utilities load](/en/guide/utilities/loading/).

## Anatomy: Root, parts, modifiers, and states

Every component follows the same naming pattern. A class name tells you whether it identifies the root, a part, a variant, or a state.

| Role | Pattern | Example |
|:---|:---|:---|
| Root | `sf-<component>` | `sf-button`, `sf-input`, `sf-checkbox` |
| Part | `sf-<component>-<part>` | `sf-button-text-container`, `sf-input-field`, `sf-checkbox-box` |
| Modifier | `sf-<component>--<value>` | `sf-button--outline`, `sf-button--primary`, `sf-input--filled` |
| Size modifier | `sf-<component>--size-<step>` | `sf-button--size-1`, `sf-input--size-1/2` |
| State | Short unprefixed class or native state | `error`, `active`, `loading`, `disabled`, `:disabled` |
| Shared class | No component-specific prefix | `sf-icon`, `radius-rounded` |

Loader recognizes the root class. Part names add a single hyphen to it, as in `sf-input-label`, `sf-input-text`, `sf-input-field`, and `sf-input-hint-text-wrap`. Modifiers use two hyphens and select a variant. State classes use separate short words because states such as error or pressed have the same meaning across components.

Here is a complete field:

```html
<label class="sf-input sf-input--size-1 sf-input--bordered flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">Work email</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <i class="sf-icon" aria-hidden="true">mail</i>
    <input type="email" name="email" autocomplete="email" placeholder="name@example.com">
  </span>
  <span class="sf-input-hint-text-wrap">Used only for notifications</span>
</label>
```

The `sf-input` root has two modifiers, one for size and one for appearance. Its parts are `sf-input-label`, `sf-input-text`, `sf-input-field`, and `sf-input-hint-text-wrap`. The markup also includes a shared `sf-icon` and the utilities `flex`, `flex-col`, `items-cross-center`, and `transition`.

**Utilities in component markup are part of its structure.** Utilities set the direction and alignment of the parts. Keep those classes when copying a reference example so the layout carries over.

For the complete list of parts and modifiers, see **Public classes** on the component’s reference page (`/en/components/…`).

**See also:** [Utility definition](/en/guide/utilities/what-is/#definition), [Component settings](/en/guide/components/settings/#shared-component-settings), and [States](/en/guide/components/states/).

## How a component is built

Variants and states change the component’s appearance through variables. The following sections describe those variables, the cascade layers that apply them, and the component’s source directory.

### Component variables

Each part reads **its own variable** for properties such as color and padding. Variants and states change the variable’s value:

```css
.sf-button {
  background-color: var(--sf-button--background-color);
}
.sf-button.sf-button--default.sf-button--primary {
  --sf-button--background-color: var(--sf-primary);
}
```

The variable name identifies the part, as in `--sf-button--background-color`, `--sf-input-field--border-color`, or `--sf-checkbox-box--border-color`. Its value comes from a token, such as a color role (`--sf-primary`, `--sf-outline`, `--sf-surface-page`), an opacity step, or a size step. This lets variants, states, and themes adjust a single variable without competing declarations for the CSS property.

There are two kinds of component variables:

- **Public variables** are the settings the component exposes for colors, borders, corner radii, and spacing. A single hyphen follows the block name, as in `--sf-badge-color` and `--sf-button-radius`. Their names are stable. Renaming or removing one requires advance notice in the change log. The Framework leaves these variables unset, so you can set them on the component or an ancestor. They affect its resting appearance. Hover, focus, disabled, and error styles still take effect on top.
- **Internal variables** have two hyphens after the block name, as in `--sf-button--background-color`. Modifiers set their values and the component parts read them. Their names and structure can change in any release. Use the public variables in project CSS.

```css
/* Buttons in pricing cards — with a larger corner radius */
.pricing-card .sf-button {
  --sf-button-radius: var(--sf-radius-circle);
}
```

On each component’s reference page, **Variables → Configuration** lists its public variables, if any. **Internals** describes the internal variables. To change the appearance of an entire project, use shared tokens. For deeper changes to a smart component, use its template. See [Changing the design](/en/guide/colour/themes/#changing-the-design).

### Cascade layers

The Framework declares its layers in this order: `sf.reset`, `sf.tokens`, `sf.base`, `sf.paint`, `sf.utilities`, `sf.components`, `sf.overrides`, and `sf.states`. Fills, edges, and colors belong to `sf.paint`, before utilities, so color utilities can recolor a component. Geometry belongs to `sf.components`, after utilities. Hover, focus, pressed, and disabled styles belong to `sf.states`. This last layer preserves the visible state even when a variant uses a more specific selector. See [Cascade layers](/en/guide/colour/cascade-layers/).

### Component source directory

If you read Framework source code or write a component for it, look in `src/component/<name>/`:

| File or directory | Purpose |
|:---|:---|
| `index.js` | Entry point that imports styles and the component script. |
| `rule.js` | Loader rule that identifies the class used to load the component. |
| `scss/` | Styles. `index.scss` imports the `_css__…` files and any `_var__…` files. |
| `js/` | Component script, if needed. |
| `json/<root>.utility.json` | Optional list of layout utilities applied to the parts. One example is `buttons/json/button.utility.json`. |
| `docs/docs.md` | Optional developer notes covering markup, public configuration options, and states. |

The published `ui` distribution is built from these sources. Make changes in the source files. See [Source and built files](/en/guide/connection/delivery/#source-and-built-files).

**See also:** [Cascade layers](/en/guide/colour/cascade-layers/) and [Source and built files](/en/guide/connection/delivery/#source-and-built-files).
