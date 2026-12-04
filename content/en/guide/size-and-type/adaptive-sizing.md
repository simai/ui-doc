---
title: "Responsive sizing"
description: "Use mobile and desktop token values to size controls without component-specific media queries."
---

# Responsive sizing

A responsive size has two values, one for mobile and one for desktop. The token switches automatically, so each component can use a single sizing rule.

## Two modes

The framework has **mobile** and **desktop** modes. The viewport breakpoint is `60rem`, the same as the [`lg` prefix](/en/guide/utilities/conditions/#viewport-breakpoints). Sizes switch once at this breakpoint, with no intermediate values.

Each responsive step stores a mobile and a desktop value. The component reads the role variable:

```css
.project-control {
    min-block-size: var(--sf-ui-1--control-height);
}
```

When the mode changes, the token changes value and the component rule stays the same.

- Avoid component-specific sizing rules in `@media`. A separate breakpoint can put the component out of alignment with its neighbors.

## What changes

| Family | Step | Mobile | Desktop |
|:---|:---|---:|---:|
| Font size | `--sf-text--size-1` | 14 px | 16 px |
| Line height | `--sf-text--height-1` | 20 px | 24 px |
| Spacing | `--sf-space-1` | 12 px | 16 px |
| Spacing | `--sf-space-4` | 24 px | 32 px |
| Control height | `--sf-ui-1--control-height` | 36 px | 40 px |
| Corner radius | `--sf-radius-3` | 16 px | 24 px |

Small steps often have the same value in both modes: `--sf-space-1/4` is 4 px and `--sf-text--size-1/3` is 12 px. Larger steps tend to differ more. A heading can shrink on a phone, while a control label may already be at the smallest legible size.

See the [Vertical sizing reference](/en/guide/size-and-type/vertical-sizing/) for every mobile and desktop pair, and the [Spacing reference](/en/guide/size-and-type/spacing-scale/) for spacing steps.

## Vertical sizing contract

The machine-readable `simai.vertical-sizing` contract defines text, spacing, and control height values in `src/core/contracts/adaptive-sizing.v1.json` in the framework source. The build generates variables from this file. The `npm run adaptive-sizing:check` check verifies that they match the contract.

- Make changes in the contract. The build overwrites manual edits to generated files.

The contract covers:

- The root font size: the browser's `rem` stays the same in both modes.
- The viewport breakpoint.
- Font size and line height.
- Control height and vertical padding.
- Vertical spacing and rhythm.

The following measurements can vary between components:

- Indentation of nested menu levels.
- Horizontal padding.
- Container width and page margins.

These measurements also come from scales. Where a precise match is required, as with a field and its dropdown list, the [geometry standard](/en/guide/size-and-type/geometry/#geometry-standards-and-checks) defines it.

## Two icon scales

The size of an icon depends on where it appears:

- A **standalone icon** uses the fixed `--sf-icon-size-*` scale. Its size stays the same in both modes.
- An **icon inside a control** uses the [control's line height](/en/guide/size-and-type/size-ladder/#component-parts-use-the-same-step), so it shrinks along with the text on narrow screens. See [Icon sizes](/en/guide/colour/design-tokens/#icon-sizes) for the rule and an example.

The fixed icon scale matches desktop font sizes. For example, both `--sf-icon-size-1` and `--sf-text--size-1` are 16 px. Inside a control, the icon matches the line height, making it larger than a standalone icon at the same step. At size `1` on desktop, the icon inside the control is 24 px.

## See also

- [The size scale](/en/guide/size-and-type/size-ladder/) — control height at each step.
- [Geometry standards and checks](/en/guide/size-and-type/geometry/#geometry-standards-and-checks) — geometry requirements.
- [Viewport breakpoints](/en/guide/utilities/conditions/#viewport-breakpoints) — viewport width prefixes.
- [Vertical sizing reference](/en/guide/size-and-type/vertical-sizing/) — mobile and desktop values for every step.
