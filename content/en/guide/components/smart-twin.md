---
title: "A component and its smart counterpart"
description: "Learn how a standard component and its smart counterpart share styles and when to use each one."
---

# A component and its smart counterpart

Many components have a smart counterpart with the same name, such as `.sf-button` and `<sf-button>`, or `.sf-input` and `<sf-input>`. Which one you use depends on who renders the markup and which behaviors you need.

A smart component renders **the same CSS classes** as its standard counterpart. For example, `<sf-button appearance="outline" scheme="primary" size="1">` renders a `<button class="sf-button sf-button--outline sf-button--primary sf-button--size-1">` inside the custom element. The smart button’s Loader rule declares the standard button as a dependency, so both use its styles.

In practice:

- A smart button and a button written directly in markup look the same and respond to the same theme changes.
- The settings are shared. The `sf-button--outline` modifier and the `appearance="outline"` attribute select the same appearance.
- A styling fix in the standard component applies to both.

| What you need | What to use |
|:---|:---|
| Styling for markup rendered by your server or project template | A standard component |
| State, events, data, or keyboard interaction beyond native behavior | A smart component |
| A form submitted by the browser | Standard fields, or smart fields when you need their additional behavior |

For implementation details, see [Smart components](/en/guide/smart-components/).

**See also:** [Shared component settings](/en/guide/components/settings/#shared-component-settings) and [Smart components](/en/guide/smart-components/).
