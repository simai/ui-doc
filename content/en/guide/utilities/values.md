---
title: "Values"
description: "The last part of a utility name specifies its value. Each property supports its own set of values."
---

# Values

The value is the last part of a utility name. Different properties support different families of values. For example, a number can represent a spacing step, a percentage, or an angle, depending on the property.

## UI spacing scale

The scale includes `0`, `1/4`, `1/3`, `1/2`, and `1` through `8`. Spacing and gap utilities (`p-`, `m-`, `gap-`, `space-x-`) accept steps on the semantic scale. Each step references a `--sf-space-*` token:

```css
.p-2 { padding: var(--sf-space-2); }
```

These values are **proportional**. Their position on the scale matters: `2` is larger than `1`, and `1/2` is smaller than `1`. Component sizes use the same scale. Fractional steps give you smaller gaps, and whole steps give you larger ones. See [Proportional steps](/en/guide/size-and-type/scales/#proportional-steps) and [Spacing scale](/en/guide/size-and-type/spacing/#spacing-scale).

Token values adapt to the device. On a narrow screen, `--sf-space-1` equals `--sf-b2`. At `lg` and above, it equals `--sf-b6`. The same `p-1` class therefore gives you more padding on larger screens. For typical UI spacing, the scale often handles the change without a width condition (see [Mobile and desktop modes](/en/guide/utilities/conditions/#mobile-and-desktop-modes)). The [spacing values table](/en/guide/size-and-type/spacing-scale/) lists each step on mobile and desktop.

Text sizes work the same way. The classes `text-1` through `text-12` and fractional classes `text-1/4` through `text-1/2` get their font size and line height from text tokens. See [Typography](/en/guide/size-and-type/typography/).

## Absolute values: `a0` through `i9`

For a specific size, use the base size scale. Each value combines a range letter and a digit, from `a0` through `i9`, and references a primitive from `--sf-a0` through `--sf-i9`, expressed in `rem`.

```html
<div class="w-c4 h-b8">…</div>
<div class="p-b4">…</div>
```

Sizing, spacing, positioning, and translation utilities accept absolute values, as in `p-a4`, `m-top-b2`, `top-c0`, and `translate-x-a8`. Use them for fixed dimensions such as an icon, an avatar, or a fixed-width column. For general UI spacing, prefer the [UI scale](#ui-spacing-scale), which adapts to the device.

The special value `px` gives you one CSS pixel for a hairline (`h-px`). Utilities accept no other pixel values. Pixel measurements in reference tables assume `1rem = 16px` and are provided for comparison.

## Fractions, percentages, and viewport sizes

Use a **fraction** to size an element relative to its parent, as in `w-1/2`, `w-2/3`, `w-3/4`, and `w-5/12`. Supported denominators are 2, 3, 4, 5, 6, and 12. Twelfths correspond to a 12-column grid. Use `full` for 100% (`w-full`, `h-full`).

Width also accepts **percentages** as integers from 1 to 99. For example, `w-23` sets `width: 23%`.

Use `screen` for a size relative to the viewport, as in `w-screen`, `h-screen`, `h-screen-1/2`, and `min-w-screen`.

## Named values and on/off pairs

Many properties accept named values such as `none`, `hidden`, `scroll`, `cover`, `contain`, and `subgrid`. Properties with two states use pairs such as `italic` and `italic-none`, `visible` and `invisible`, `grow` and `grow-none`, or `shrink` and `shrink-none`.

## Property-specific numbers

Some utilities accept a fixed set of numbers with meanings specific to the property:

- Rotation and skew use degrees. Examples include `rotate-45` (45°), `rotate-90`, and `skew-x-3`. The available angles are 0, 1, 2, 3, 5, 15, 45, 90, and 180 degrees. Skew goes up to 15 degrees.
- Opacity uses tenths. `opacity-5` is 0.5, and `opacity-full` is 1.
- Order uses a position from `order-1` through `order-12`, plus `order-first` and `order-last`.
- Stacking uses levels from `z-0` through `z-9`, plus `z--1` and `z-auto`.
- Aspect ratios specify width relative to height, as in `aspect-16x9` and `aspect-1x1`.

## Colors

A color utility takes a **color role**. Each role supplies the appropriate color for the light or dark theme. See [Color roles](/en/guide/colour/colour-roles/).

```html
<div class="bg-primary color-on-primary">…</div>
<div class="bg-surface-container border-1 border-outline-variant">…</div>
```

Choose a background role (`bg-primary`, `bg-surface-container`) and use its paired `on-` role for text (`color-on-primary`, `color-on-surface`). Use `border-outline` for control borders and `border-outline-variant` for region boundaries.

Special values include `inherit` for the parent’s color, `current` for the current text color (useful for borders and icons), and `transparent`.

Individual palette tones have no utility classes. Use roles for UI colors. If you need a tone outside the roles, use the [static palette](/en/guide/colour/palettes/#static-palette).

## Direction and alignment

Direction and alignment can appear as the value in a utility name:

| Value | Use |
|:---|:---|
| `row`, `col` | Flex direction, as in `flex-row` and `flex-col` |
| `x`, `y` | Axis for operations such as repetition, resizing, and scrolling: `bg-repeat-x`, `resize-y`, `snap-x` |
| `start`, `end`, `center` | Alignment along an axis, respecting the writing direction |
| `between`, `around`, `evenly` | Distribution of free space |
| `stretch`, `baseline` | Stretching or baseline alignment |
| `top`, `middle`, `bottom` | Vertical alignment within a line, as in `text-middle` |

`start` and `end` are logical values. In a right-to-left document, `text-start` aligns text to the right.

**See also:** [Color roles](/en/guide/colour/colour-roles/), [Proportional steps](/en/guide/size-and-type/scales/#proportional-steps), [Spacing scale](/en/guide/size-and-type/spacing/#spacing-scale), and [Typography](/en/guide/size-and-type/typography/) for text tokens.
