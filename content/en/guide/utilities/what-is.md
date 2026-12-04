---
title: "What is a utility?"
description: "Use utilities to style and arrange elements without writing custom CSS."
---

# What is a utility?

Utilities are the main way to style and arrange elements without writing custom CSS. This page explains what a utility does and when to use one.

## Definition

A **utility** is a CSS class that sets one property on an element, such as padding, width, background color, or the direction of a flex container.

```html
<div class="p-2 bg-surface-container radius-2">…</div>
```

This element uses three utilities. `p-2` sets its padding, `bg-surface-container` sets its background, and `radius-2` rounds its corners. All three styles come from the markup.

### Example

Utilities also control how child elements fit together. In this example, classes on a single element create a wrapping flex container and set the gap between items, padding, background, and corner radius.

:::example {id="guide/utility-panel" label="Spacing and layout"}
:::

**Component modifiers** serve a different purpose. A class such as `sf-menu--horizontal` selects a variant of a particular component. See [Component anatomy](/en/guide/components/what-is/#anatomy-root-parts-modifiers-and-states).

## Why use utilities?

- **Style elements in markup.** Combine existing classes without naming a new class, opening a stylesheet, or maintaining a growing CSS rule.
- **Use values from the design system.** Utilities read token values. For example, `p-2` uses `var(--sf-space-2)` and `bg-primary` uses `var(--sf-primary)`. The markup stays free of arbitrary numbers, and changing the theme or scale updates every element that uses it.
- **Keep responsive behavior alongside the base style.** A condition such as `md:flex-row` describes how the element behaves at another screen width.
- **Load only what the page uses.** Loader reads the classes on the page and loads the matching modules. See [How utilities load](/en/guide/utilities/loading/).

## Utility classes have no prefix

Framework component classes start with `sf-`, as in `sf-button` and `sf-menu`. Utility names such as `flex`, `p-2`, `hidden`, and `container` have no prefix. This keeps markup short on pages that use dozens of utilities.

Common names such as `hidden`, `container`, `table`, and `content` can collide with classes in your project or a third-party library. For example, an existing `.container` rule will conflict with the utility. Check for overlapping names when adding the Framework to an existing project.

**See also:** [Component anatomy](/en/guide/components/what-is/#anatomy-root-parts-modifiers-and-states) for component modifiers and [How utilities load](/en/guide/utilities/loading/) for module loading.
