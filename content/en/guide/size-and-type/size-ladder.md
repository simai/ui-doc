---
title: "The size scale"
description: "Use the shared component size steps from 1/3 to 3 to align buttons, fields, tags, and list rows."
---

# The size scale

Buttons, fields, tags, and list rows share a scale from `1/3` to `3`. At the same step they have the same height and matching dimensions for their parts, so they line up without adjustments.

**Form fields support three steps: `1/2`, `1`, and `2`.** A field renders `1/3` as `1/2` and `3` as `2`, with a console warning. Use the same supported size for a button next to a field. See [Form field sizes](#form-field-sizes).

## Rule

A component's `size` selects **a step on one scale**: `1/3`, `1/2`, `1`, `2`, or `3`. At a given step, buttons, fields, dropdowns, tags, and list rows use the same line height. For fields, this applies to the three supported steps. A size `1` field and button line up, and a size `1` list row has the same height as a size `1` control.

- Use the shared scale for every component.

## Calculate control height

Add the line height and the vertical padding on both sides:

```text
control height = line height + 2 × vertical padding
```

The border fits **inside** the resulting height. A control at step `S` uses the text line height from the same step. A size `1` button, for example, uses the line height of size `1` text.

| Step | Line height (mobile / desktop) | Control height (mobile / desktop) | Token |
|:---|---:|---:|:---|
| `1/3` | 16 / 16 | 24 / 28 | `--sf-ui-1/3--control-height` |
| `1/2` | 16 / 20 | 28 / 32 | `--sf-ui-1/2--control-height` |
| `1` | 20 / 24 | 36 / 40 | `--sf-ui-1--control-height` |
| `2` | 24 / 28 | 44 / 48 | `--sf-ui-2--control-height` |
| `3` | 24 / 36 | 52 / 56 | `--sf-ui-3--control-height` |

These values assume normal density and [default height](#height). The contract allows a height difference of at most 0.5 CSS pixels between controls at the same step and density. [Browser geometry checks](/en/guide/size-and-type/geometry/#geometry-standards-and-checks) use zero tolerance.

## Height

Size determines the dimensions of the content. The separate `height` setting controls the vertical space around it and accepts four values:

| `height` | Desktop height at size `1` |
|:---|---:|
| `low` | 32 px |
| `default` (default) | 40 px |
| `high` | 48 px |
| `highest` | 56 px |

Changing the height changes the vertical padding and therefore the overall height. Text and icons retain the dimensions selected by `size`.

- **Matching size and height settings produce controls of equal height.** They still line up.
- To enlarge the content as well, choose a larger size. Use `highest` only when you want the additional padding.

Use `height` on a single control. To make a whole region or application more compact, use [`data-sf-density="compact"`](/en/guide/size-and-type/density/) to move components down one step.

The [smart button](/en/smart/actions/buttons/#height) accepts the `height` attribute. The [class-based button](/en/components/actions/buttons/#height) uses `sf-button--height-low`, `sf-button--height-high`, or `sf-button--height-highest`.

## Component parts use the same step

The scale determines the dimensions of each part. For step `S`:

| Part | Size |
|:---|:---|
| Text line height `L` | `--sf-text--height-S` |
| Control height `H` | `--sf-ui-S--control-height` |
| Icon, avatar, color dot, checkbox, arrow, or checkmark | `L` |
| Flag (rectangular image) | `3/4 · L`, the optical size of an icon glyph |
| Gap between an image and its label | `--sf-ui-S--text-space-x` |
| Horizontal padding | `--sf-ui-S--space-x` |

At step `1` on desktop, the line and images are 24 px high inside a 40 px control.

- **Keep each part at its specified size.** If an image does not fit, check the padding. Shrinking the image could make the same icon 2 px smaller than its neighbor.

## Form field sizes

Text inputs, text areas, dropdowns, quantity fields, verification code fields, phone fields with country codes, file uploads, and date pickers support three steps: `1/2` (32 px), `1` (40 px), and `2` (48 px) on desktop. At `1/3`, there is insufficient room for tags, avatars, and clear buttons, and the targets fall below 24 px.

A field given `1/3` renders at `1/2`. A field given `3` renders at `2`. The component logs a warning once. Buttons, icon buttons, tags, badges, and list rows support the full scale because they also appear outside fields.

## See also

- [Control padding and shared alignment axes](/en/guide/size-and-type/spacing/#control-padding-and-shared-alignment-axes) — spacing and alignment inside controls.
- [Geometry standards and checks](/en/guide/size-and-type/geometry/#geometry-standards-and-checks) — geometry requirements and measurements.
- [What counts as a setting](/en/guide/components/settings/#behavior-html-attributes-and-component-specific-settings) — density classes.
- [One size scale for all components](/en/guide/components/settings/#one-size-scale-for-all-components) — how components use the scale.
- [Vertical sizing reference](/en/guide/size-and-type/vertical-sizing/) — control and line heights at every step and density.
- [Density](/en/guide/size-and-type/density/) — compact regions using `data-sf-density`.
