---
title: "Examples and project components"
description: "Each component example shows the rendered result and public code for one use case."
---

# Examples and project components

Use this page to bring a reference example into your project and decide when a group of utilities warrants a project component.

## Using the examples

Each example on a component page shows how one use case looks and which public code produces it. The HTML and JavaScript tabs correspond to the rendered example.

To use an example in your project:

1. Open the component’s reference page (`/en/components/…`).
2. Inspect the result in the **Example** tab.
3. Copy the code from the **HTML** or **JavaScript** tab.
4. Replace the sample text and data with your own.
5. Test keyboard interaction, focus, a narrow viewport, and both themes with the Framework version pinned in your project.

When copying markup:

- **Use the documented public classes and attributes.** The wrappers around the example belong to the documentation site and can change.
- **Keep the utilities on the component parts.** They are part of the [component structure](/en/guide/components/what-is/#anatomy-root-parts-modifiers-and-states).
- **Include all the parts.** Omitting one can affect appearance or accessibility. Without `sf-input-field`, a field loses its border and focus ring. Without `sf-input-text`, its accessible name includes all the text in the wrapper, including the hint and the asterisk.
- **Check compatibility with your project.** The example runs against the version shown on the documentation site. Test it with the version your project uses.

**See also:** [Component anatomy](/en/guide/components/what-is/#anatomy-root-parts-modifiers-and-states) and [Component accessibility](/en/guide/components/surfaces-and-accessibility/#component-accessibility).

## Project components and utilities

A repeated fragment can often stay in markup. Use these guidelines to decide when to create a component and how to style it.

**Use utilities** for layout or a one-off adjustment, such as arranging standard parts in a card, spacing fields, or aligning a row. You can also use a utility for an individual component’s margin, layout width, or grid placement.

**Create a project component** when:

- The same structure appears in several places.
- Its variants or states need to look consistent.
- A long list of utilities on an element gets copied in full.

**Check the Framework first.** If a similar component exists, use its modifiers. If other projects also need a missing variant, propose adding it to the Framework instead of overriding its classes locally.

When writing a project component:

- **Use a project prefix.** Framework components and component packages use `sf-`. Give project components their own prefix, just as you would for project-specific smart tags.
- **Follow the same naming pattern.** Start with the root name, add parts with a single hyphen and modifiers with two hyphens, and use short words for states.
- **Use tokens.** Choose color roles such as `--sf-primary`, `--sf-outline`, and `--sf-surface-page`, size scale steps for dimensions, and logical properties for sides.
- **Keep nested components intact.** A button inside a project card still uses `.sf-button` and its modifiers. Let the button’s own rules style it.
- **Follow the [state conventions](/en/guide/components/states/).** Use native attributes, show a focus ring, suppress interactions when disabled, and provide an error message.
- **Use a surface and shadow pair for elevation.** Use `--sf-outline` for control borders.
- **Measure the result.** Compare the height with a field and a button at the same size step. Test both themes at mobile and desktop widths.

Use modifiers, shared classes (`spacing-*`, `radius-*`), and shared tokens to change the appearance of a Framework component. For deeper changes to a smart component, use its external template. See [Changing the design](/en/guide/colour/themes/#changing-the-design).

**See also:** [When to use utilities and components](/en/guide/utilities/utilities-and-components/#when-to-use-utilities-and-components), [States](/en/guide/components/states/), and [Surfaces, elevation, and borders](/en/guide/components/surfaces-and-accessibility/#surfaces-elevation-and-borders).

## See also

- To customize the design, see [Changing the design](/en/guide/colour/themes/#changing-the-design).
- For tokens, color roles, and themes, see [Design tokens](/en/guide/colour/design-tokens/), [Color roles](/en/guide/colour/colour-roles/), and [Themes](/en/guide/colour/themes/#themes). For sizes, spacing, and focus, see [The size scale](/en/guide/size-and-type/size-ladder/), [Spacing](/en/guide/size-and-type/spacing/), and [Focus](/en/guide/size-and-type/focus/).
- For utilities that arrange component parts or apply to the component itself, see [Layout](/en/guide/utilities/layout/) and [When to use utilities and components](/en/guide/utilities/utilities-and-components/#when-to-use-utilities-and-components).
- For loading and distribution, see [How Loader works](/en/guide/connection/loader/). For compatibility and upgrades, see [Change lifecycle](/en/guide/connection/change-lifecycle/).
- For behavior, events, and state built on the same CSS classes, see [Smart components](/en/guide/smart-components/).
- For assembling pages and blocks from components, see [Layouts and composition](/en/guide/layouts/) and [Building a layout](/en/guide/layouts/building/).
- For checks that cover control borders, elevation pairs, geometry, and focus, see [Framework quality principles](/en/guide/standards/quality-principles/) and [How the Framework checks itself](/en/guide/standards/framework-checks/).
