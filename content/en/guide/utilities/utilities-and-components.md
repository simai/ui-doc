---
title: "Utilities and components"
description: "Choose utilities, component settings, or project CSS to style and arrange elements."
---

# Utilities and components

This page explains how utilities interact with component styles and summarizes the rules for reviewing markup.

## When to use utilities and components

Utilities and components work together. Which one to use depends on the property you need to change, how often the pattern occurs, and whether it needs behavior.

### Component geometry and color in the cascade

The Framework declares its cascade layers in this order: `sf.reset, sf.tokens, sf.base, sf.paint, sf.utilities, sf.components, sf.overrides, sf.states`. Component geometry belongs to `sf.components`, which comes after `sf.utilities` and takes precedence regardless of selector specificity. Component fills, edges, and colors belong to `sf.paint`, before utilities. See [Cascade layers](/en/guide/colour/cascade-layers/).

**Color utilities can recolor a component. Component rules take precedence for geometry.** For example, `sf-card bg-success-container` gives a card a green background. If `sf-button` sets its own padding, adding `p-4` to the button has no effect. To change the component’s appearance, use its settings (`size`, `appearance`, `scheme`) or shared tokens. Increasing selector specificity will not change the layer order. See [Changing the design](/en/guide/colour/themes/#changing-the-design).

A label with `sr-only` stays visually hidden inside `sf-button`. Its `position: absolute !important` declaration takes precedence over the ordinary `position: relative` declaration in `.sf-button > *`. The label still names the button for screen readers. If the button has no text label, give it an accessible name with `aria-label`.

Use utilities for properties the component leaves to the layout, such as margins, width, grid placement, or visibility at different viewport widths.

```html
<button type="submit" class="sf-button sf-button--default sf-button--primary sf-button--size-1 m-top-2 w-full md:w-fit">
  <span class="sf-button-text-container">Submit</span>
</button>
```

### Choosing utilities or a component

Use utilities when:

- You need to arrange elements, set gaps, or align items.
- A style occurs once or twice and has no recurring markup.
- An existing block needs to fit a particular location.

Use a component when:

- The same markup and classes recur throughout the project. Each copy would need a separate edit when the design changes.
- The element has variants such as `size`, `appearance`, or `status` that need to change together.
- You need a state or transition utilities cannot express, such as hover on wide screens only, styling a part based on its parent’s state, or animating an opening panel.
- You need interactive behavior. In this case, use a [smart component](/en/guide/smart-components/).

If the same string of ten utilities occurs in three places, consider extracting a component.

### Project CSS

When a utility cannot express the value you need, write a project rule using the same tokens. First look for a semantic token with the right purpose, then a scale primitive such as `--sf-c2`, then a project token that references a system token. Avoid arbitrary pixel values. See [Order of preference](/en/guide/size-and-type/scales/#order-of-preference).

Put the rule in your project’s own cascade layer (see [Override framework values](/en/guide/colour/cascade-layers/#override-framework-values)). To customize Framework components, use shared tokens instead of adding rules on top of their classes. See [Changing the design](/en/guide/colour/themes/#changing-the-design).

**See also:** [Cascade layers](/en/guide/colour/cascade-layers/), [Component settings](/en/guide/components/settings/), [Project components and utilities](/en/guide/components/examples-and-project/), and [Smart components](/en/guide/smart-components/).

## Markup checklist

Use these rules when reviewing markup:

1. Each utility sets one property. Combine utilities to style an element.
2. Utility names have no prefix. Component classes use `sf-`.
3. Read the name from left to right: condition, limit, property, parameter, value. A minus sign precedes the entire class.
4. For spacing and gaps, use the steps `0`, `1/4`, `1/3`, `1/2`, and `1` through `8`. Reserve absolute values `a0` through `i9` for fixed dimensions.
5. Choose color roles for UI elements. Use the palette for decoration.
6. Use logical sides and alignment: `inline-start`, `inline-end`, `start`, and `end`.
7. Start with unconditional styles, then add changes for wider screens. Use breakpoints to change structure. The size scale handles adaptive sizing.
8. Use `focus-visible:` for focus indicators. The `focus:` condition also matches pointer focus.
9. When a block appears in regions of different widths, use `cq-*` to adapt it to its container.
10. Arrange component parts in markup. Specify flex layout, column direction, and alignment where needed.
11. A color utility can recolor a component. Use component settings and theme tokens to change component geometry.
12. Look up class names in the reference before using them.

## See also

- Utilities expose the tokens and scales from [Tokens, color, and themes](/en/guide/colour/) and [Size, spacing, type, and shape](/en/guide/size-and-type/) directly in markup. For the underlying values, see [Design tokens](/en/guide/colour/design-tokens/), [Proportional steps](/en/guide/size-and-type/scales/#proportional-steps), and [Spacing scale](/en/guide/size-and-type/spacing/#spacing-scale).
- For Loader, the distribution, and pinned asset plans, see [How Loader works](/en/guide/connection/loader/).
- For component classes, modifiers, and settings, see [Component anatomy](/en/guide/components/what-is/#anatomy-root-parts-modifiers-and-states) and [Component settings](/en/guide/components/settings/).
- Layout utilities are the building blocks for [Layouts and composition](/en/guide/layouts/).
- For layout checks and quality rules, see [Framework quality principles](/en/guide/standards/quality-principles/) and [How the Framework checks itself](/en/guide/standards/framework-checks/).
