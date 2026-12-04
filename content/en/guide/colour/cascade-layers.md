---
title: "Cascade layers"
description: "Understand how framework layers and project styles determine which CSS declaration takes precedence."
---

# Cascade layers

Cascade layers establish precedence between framework and project styles. When declarations in different layers compete, their layer order can settle the result before selector specificity comes into play.

## How layers work

The framework declares styles and tokens in **named cascade layers** with `@layer`. Only `@font-face` and the base units of the sizing scale sit outside the layers (see [Where tokens are declared](/en/guide/colour/design-tokens/#where-tokens-are-declared)). The first rule in `core.css` establishes their order:

```css
@layer sf.reset, sf.tokens, sf.base, sf.paint, sf.utilities, sf.components, sf.overrides, sf.states;
```

**For normal declarations, a later layer wins over an earlier layer regardless of selector specificity.** Specificity resolves competing selectors within the same layer.

Without layers, a utility and a component could compete on selector specificity and file order. With layers, the framework sets their relative priority once.

## Layer contents

| Layer | Contents |
|:---|:---|
| `sf.reset` | Reserved for browser style normalization. Currently empty. |
| `sf.tokens` | Internal viewport variables. |
| `sf.base` | Primitives and roles for color, size, opacity, and shadows. Base styles for elements such as `body`, `input`, and `mark`, plus icon styling. |
| `sf.paint` | Component fills, borders, and colors. |
| `sf.utilities` | All utility classes. |
| `sf.components` | Component geometry and structure, including sizes, padding, and placement of parts. |
| `sf.overrides` | Adjustments a component makes to another component inside it. |
| `sf.states` | State-dependent values that take precedence over those adjustments. |

Look for color tokens in `sf.base`. The `sf.tokens` layer holds viewport variables.

The base `body` rule in `sf.base` supplies the page background (`--sf-surface-page`) and text color (`--sf-on-surface`). A page can use these defaults directly. A [region with a different theme](/en/guide/colour/themes/#a-region-with-a-different-theme) needs its own background and text color.

## Three effects of layer order

**Utilities can override a component's colors while preserving its geometry.** Fills, borders, and text colors are in `sf.paint`, before `sf.utilities`. For example, `sf-card bg-success-container` changes a card's fill, and `sf-button border-primary` changes a button's border color. Component geometry is in `sf.components`, after `sf.utilities`, so `p-4` does not change a button's built-in padding. To adjust colors or geometry across components, edit shared tokens such as color roles, palette primitives, and radii. See [Changing the design](/en/guide/colour/themes/#changing-the-design).

There are two exceptions. First, components can define modifiers with utility names. For example, the [button](/en/components/actions/buttons/) defines `.sf-button.radius-square`, `.sf-button.radius-rounded`, and `.sf-button.radius-default` in its own `sf.components` layer, so those modifiers apply. Each component reference lists the modifiers it supports.

Second, `!important` reverses layer precedence. A small group of framework utilities uses it to recolor a shadow in a specific state. Project utilities do not need it.

**Normal unlayered CSS takes precedence over normal layered CSS.** A project rule outside `@layer` can override any framework layer, including `sf.states`. The same behavior makes a stray unlayered framework rule difficult to override using layers. A contract test therefore checks that the icon color is declared inside `sf.base`.

**The first declaration fixes the order.** Reopening `@layer sf.components { … }` later in a stylesheet adds rules to the existing layer without moving it.

## Override framework values

Declare shared token overrides in a **project cascade layer** in a stylesheet loaded after `core.css`. A new layer introduced there follows all framework layers and takes precedence over normal declarations in `sf.base`, regardless of specificity. This example changes the radius for controls and surfaces:

```css
@layer project {
  :root {
    --sf-radius--ui: var(--sf-radius-1\/3);
    --sf-radius--surface: var(--sf-radius-1\/2);
  }
}
```

Use these rules:

- Override shared roles, primitives, or scale steps. See [Changing the design](/en/guide/colour/themes/#changing-the-design) for how to customize components through these values.
- Introduce the project layer after `core.css`. A layer first named before the framework layers has lower priority for normal declarations.
- An unlayered role or primitive override also takes precedence over `sf.base`. You can declare a [custom project theme](/en/guide/colour/themes/#custom-project-themes) without increasing selector specificity.
- Keep project rules in your own layer. The `sf.*` layers belong to the framework.

Package components, including those in `pro`, use the same framework layers: `sf.components`, plus `sf.overrides` and `sf.states` when needed. Their position in the cascade follows the same rules as built-in components.

## Find the winning rule

The published CSS contains nested `@supports`, `@layer`, and `:where()` rules. Inspect the element's computed styles in browser developer tools to see which declaration applies in the current context. For layout, see the [component layout check](/en/guide/utilities/layout/#arrange-component-parts-in-markup).

## See also

- [Where tokens are declared](/en/guide/colour/design-tokens/#where-tokens-are-declared) — token locations by layer.
- [Custom project themes](/en/guide/colour/themes/#custom-project-themes) — roles and primitives in project CSS.
- [Changing the design](/en/guide/colour/themes/#changing-the-design) — adjusting component appearance.
- [Colors](/en/guide/utilities/values/#colors) — color utilities.
- [Checks](/en/guide/colour/themes/#checks) — the `core-layer-order` contract.
