---
title: "Geometry standards and checks"
description: "Measure components in the browser to verify size steps, padding, and alignment across related elements."
---

# Geometry standards and checks

The geometry standard defines sizes and alignment in terms you can measure. This page explains the rules, how to verify them, and how they relate to the framework scales.

## Geometry standards and checks

The standard brings the requirements in this section together and verifies them with browser measurements. It addresses small differences in dimensions and alignment that can make a product look inconsistent.

### Why measure geometry?

An image that is 2 px smaller than its neighbor or a label that sits 3 px off its axis can look wrong even when the cause is hard to identify. Apply the geometry rules and check their results whenever a component changes.

There are four requirements:

1. **Use one scale.** Each size step fixes the dimensions of the [component's parts](/en/guide/size-and-type/size-ladder/#component-parts-use-the-same-step).
2. **Allow for the border in the padding.** Vertical padding = (H − L) / 2 − border width. See [Control padding and shared alignment axes](/en/guide/size-and-type/spacing/#control-padding-and-shared-alignment-axes).
3. **Align related parts on shared axes.** Check a field and its list, a label and its control, or a row and its heading. See [Control padding and shared alignment axes](/en/guide/size-and-type/spacing/#control-padding-and-shared-alignment-axes).
4. **Measure the rendered result.**

### Measure what the browser renders

Even when a CSS rule is correct, a neighboring style, font, or border can shift the result. Use both checks:

- A **contract test** verifies the rule that produces the geometry.
- A **browser measurement** opens a test page and measures the rendered elements for every kind, size, and appearance at **both desktop and mobile widths**, with zero tolerance. Wait for fonts to load and transitions to finish before measuring.

Compare a dropdown field with its list, different field types in the same column, buttons and tags beside a field, and checkboxes, radio buttons, and switches beside a field. Also check tabs and pagination, list rows, and menu items.

- A component change is complete once its dimensions match the scale and its related parts align with each other.

### Make arithmetic independent of how values are written

If a rule calculates with a project-supplied variable, it must handle the permitted representations of that value. Subtracting a unitless `0` from a length invalidates the entire `calc()` expression, so the browser drops the declaration.

- Write a zero length as `calc(var(--sf-px) * 0)`.
- If a variable accepts a bare `0`, register it as a length with `@property` and `syntax: '<length>'`.

### When changing a component

1. List the parts at each size and compare their dimensions with the scale.
2. Verify that vertical padding allows for the border and the overall height equals `H`.
3. Identify related pairs, such as a field and its list, a label and control, or a button and panel. Measure their shared axes at desktop and mobile widths.
4. Cover the sizing rule with a contract test and add or extend a browser measurement.

### See also

- [The size scale](/en/guide/size-and-type/size-ladder/) — component size steps.
- [Control padding and shared alignment axes](/en/guide/size-and-type/spacing/#control-padding-and-shared-alignment-axes) — alignment within and between controls.
- [What the checks cover](#what-the-checks-cover) — tests for these rules.

## How the measurements fit together

Values in this section depend on one another. Following those dependencies shows what will change when you adjust one value.

The chain starts with a primitive in rem. A responsive step supplies font size and line height, spacing, or corner radius. Line height determines control height and part sizes. Block padding and corner radius together determine the nesting rule:

```text
primitive (rem)
  └─ responsive scale step (mobile. / desktop.)
       ├─ font size and line height → text roles
       │     └─ line height S → control height S → control part sizes
       ├─ spacing → flow spacing roles
       │     └─ block padding N ─┐
       └─ radius N ─────────────┴→ nesting rule
```

In practice:

- Changing the font size at step `1` changes the corresponding control heights, icons, and padding together, preserving alignment.
- Changing the spacing scale updates both text flow and nested blocks.
- Changing a focus, border, or radius role reaches every component that uses it.

### What the checks cover

| Rule | Check in the framework source |
|:---|:---|
| Vertical sizing contract and generated variables | `adaptive-sizing:check`, `test:adaptive-sizing`, `adaptive-sizing-contract` |
| Text roles and headings in Core and utilities | `typography-54-contract` |
| Labels keep their size as viewport width increases | `label-role` |
| Flow spacing matches the documentation | `ui-doc-content-spacing-sync`, `test:public-docs` |
| Three field sizes | `field-sizes` |
| Two icon scales | `icon-size-rule` |
| Distinct radius roles are used | `radius-roles` |
| Border roles and control boundary contrast | `border-roles`, `control-boundary` (contract and browser) |
| Elevation pairs a surface with a shadow | `elevation-shadow` |
| Focus ring and its contrast | `focus-ring-mechanism`, `focus-ring-contrast` (browser) |
| Logical sides | `ltr-rtl-source-contract`, `logical-icon-aliases` |
| Page language | `page-language` (contract and browser) |
| Geometry matches the scale | `*-composition` browser measurements |

### See also

- [Vertical sizing contract](/en/guide/size-and-type/adaptive-sizing/#vertical-sizing-contract) — the source of vertical measurements.
- [Geometry standards and checks](#geometry-standards-and-checks) — the geometry requirements.
- [Change lifecycle and compatibility](/en/guide/connection/change-lifecycle/) — name compatibility across updates.
