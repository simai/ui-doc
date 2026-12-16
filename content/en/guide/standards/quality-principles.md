---
title: "Quality principles"
description: "Quality requirements for framework utilities, class-based components, smart components, and layouts."
---

# Quality principles

These principles apply to every part of SIMAI Framework, from utilities and class-based components to smart components and layouts. They complement the [standards](/en/guide/standards/map/), which cover composite components and the change lifecycle. Framework checks enforce the principles.

## Every rule has a check

A rule without a check can silently break the next time someone edits the code.

- Introduce each new rule with a test.
- If a defect passes the existing suite, define the rule it violates and add a check for it.

## Measure rendered geometry

The geometry standard prevents small discrepancies in size and alignment by design. All parts of a component share one size scale. Vertical padding makes room for the border, and related parts share alignment axes. See [Size scale](/en/guide/size-and-type/size-ladder/), [Control padding and shared alignment axes](/en/guide/size-and-type/spacing/#control-padding-and-shared-alignment-axes), and [Geometry standards and checks](/en/guide/size-and-type/geometry/#geometry-standards-and-checks) for the rules and formulas.

When checking geometry:

- **Use a contract test for the mechanism and a browser measurement for the result.** The test confirms that a CSS rule exists. The measurement confirms what a user actually sees.
- Measure every variant, size, and appearance at desktop and mobile widths, with zero tolerance.
- Before finishing a component change, compare its dimensions with the size scale and check the alignment of related parts against each other.

## Accessibility

- Use a solid 2 px focus ring with a 1 px offset. These dimensions stay fixed in pixels when the root font size changes. The gap keeps the ring visible even on a filled control of the same color. See [Focus](/en/guide/size-and-type/focus/).
- A control’s resting border has a contrast ratio of at least 3:1 against its surface (WCAG 1.4.11). Hover and focus strengthen the contrast.
- Each component has an accessible name. Widgets declare their supported keys. A dialog traps focus and returns it to the opener.

Contrast is calculated from primitive tokens and measured in both themes by browser probes. The probes read expected values from the tokens. Hard-coding a number could make a stale expectation reject a correct result.

## Use tokens throughout

Tokens define colors, sizes, spacing, and shadows.

- A component-specific value outside the token system will not follow theme or size changes.
- The `declared-tokens` check rejects references to undeclared tokens.
- Check the compiled stylesheets before declaring a token unused. Generated utilities can reference names that never appear in source files.

See [Design tokens](/en/guide/colour/design-tokens/) and [Contrast](/en/guide/colour/contrast/).

## Logical sides and writing direction

- Use logical sides and axes: `start`/`end` and `inline`/`block` in place of `left`/`right`.
- Share the same markup in both writing directions. RTL needs no duplicate content.
- Use CSS and the DOM to determine direction, preserving the order of the underlying data.
- Name component options `icon-start` and `icon-end`.

See [Text direction](/en/guide/size-and-type/directions/).

## Interface language

Component-provided text, including accessible names, default labels, hints, and messages, defaults to English and uses Russian on a Russian-language page. A shared helper determines the language. Text supplied by the application is displayed as supplied. See [Interface language](/en/guide/size-and-type/language/).

## Record the decision and its measurements

Once a visual issue has been fully investigated, record the decision, the before-and-after measurements, and the check that enforces it. This preserves the rationale and keeps an outdated measurement from becoming the test baseline.

## See also

- [Size scale](/en/guide/size-and-type/size-ladder/) and [Geometry standards and checks](/en/guide/size-and-type/geometry/#geometry-standards-and-checks) cover sizing and geometry.
- [Focus](/en/guide/size-and-type/focus/) through [Interface language](/en/guide/size-and-type/language/) covers focus, writing direction, and localization.
- [Design tokens](/en/guide/colour/design-tokens/) and [Contrast](/en/guide/colour/contrast/) cover token values and contrast.
- [How the framework checks itself](/en/guide/standards/framework-checks/) describes the checks behind these principles.
