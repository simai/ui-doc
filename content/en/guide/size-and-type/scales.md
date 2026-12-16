---
title: "Scales and the base unit"
description: "Choose dimensions from shared scales, convert between primitive steps and pixels, and read responsive step names."
---

# Scales and the base unit

Framework dimensions come from shared scales. This page introduces the base unit, the primitive scale, and the step names used across responsive scales.

## Choose values from scales

A scale is a shared set of permitted values. Scales give the interface a consistent rhythm and let a project adjust dimensions by changing one variable.

### Why use scales?

A small, ordered set of dimensions makes an interface easier to read. Scales provide:

- **Rhythm.** Spacing, heights, and font sizes follow the same grid.
- **Centralized changes.** Change a variable wherever many CSS declarations depend on the same dimension.
- **Responsive behavior.** A role changes value between mobile and desktop modes without requiring a media query in each component. See [Responsive sizing](/en/guide/size-and-type/adaptive-sizing/).

### Three levels of values

| Level | Meaning | Examples | When to use it |
|:---|:---|:---|:---|
| Primitives | Fixed steps on the base scale in `rem`, plus special values | `--sf-b6`, `--sf-c2`, `--sf-px` | An exact system dimension or a base for a project token |
| Responsive scales | Named steps with mobile and desktop values | `--sf-space-1`, `--sf-text--size-3`, `--sf-radius-2` | Interface and text spacing and sizing |
| Roles | Values named for their purpose | `--sf-content--space-block`, `--sf-heading-2--size`, `--sf-radius--surface`, `--sf-ui-1--control-height`, `--sf-focus--width` | Most application CSS |

A role references a scale step, which references a primitive. Changing the scale also changes the roles that depend on it.

### Order of preference

When choosing a value in project CSS, use this order:

1. A utility or role token that already serves the purpose.
2. A responsive scale step.
3. A primitive from `--sf-a0` through `--sf-i9` for an exact size.
4. A project token that references a framework token.

Rules:

- Avoid arbitrary numeric dimensions in application CSS.
- Pixel equivalents in reference tables help you read the scale. Use the tokens in your styles.
- Keep browser measurements in pixels. Popup coordinates, drag positions, and measured scrollbar widths describe actual geometry.

### Value types

Each value has a type. See [Values](/en/guide/utilities/values/) for how to write values in utility classes.

| Type | Examples | Source |
|:---|:---|:---|
| Dimensions | `0`, `px`, `a4`, `c2` | [Primitive scale](#base-unit-and-primitive-scale) |
| Proportional steps | `1/4`, `1/3`, `1/2`, `1` through `12` | [Responsive scales](#proportional-steps) |
| Percentages and fractions | `25`, `50`, `full` | Proportions of width or height |
| Colors | `primary`, `surface-container` | [Color roles](/en/guide/colour/colour-roles/) |
| Direction and alignment | `inline-start`, `start`, `center` | [Logical sides](/en/guide/size-and-type/directions/) |

### See also

- [Base unit and primitive scale](#base-unit-and-primitive-scale) — primitive steps.
- [Responsive sizing](/en/guide/size-and-type/adaptive-sizing/) — mobile and desktop sizes.
- [Values](/en/guide/utilities/values/) — writing values in classes.

## Base unit and primitive scale

The primitive scale is a fixed sequence of values in `rem` underlying the other scales. Use it to select precise system dimensions or convert a design measurement to the corresponding step.

### Why rem?

Framework sizes use `rem`, which is relative to the browser's root font size. The framework preserves that root size on both mobile and desktop. If someone increases the browser font size, text, buttons, spacing, and corners grow together.

The tables in this section assume `1rem = 16px`. With a different root font size the pixel equivalents change, but the scale stays the same.

Set the page's body font size on `body` or the application's outer container. Leave `html` at the browser's root font size.

### Letters and digits

A primitive name combines a letter and a digit, such as `a4`, `b6`, or `d2`. The letter selects a group with a specific starting value and increment. The digit selects a step within that group. There are nine groups of ten steps each.

| Group | Start | Increment | Last step |
|:---|---:|---:|---:|
| A | 0 px | 1 px | a9 = 9 px |
| B | 10 px | 1 px | b9 = 19 px |
| C | 20 px | 2 px | c9 = 38 px |
| D | 40 px | 4 px | d9 = 76 px |
| E | 80 px | 8 px | e9 = 152 px |
| F | 160 px | 16 px | f9 = 304 px |
| G | 320 px | 32 px | g9 = 608 px |
| H | 640 px | 64 px | h9 = 1216 px |
| I | 1280 px | 128 px | i9 = 2432 px |

From B onward, each successive group doubles both the starting value and the increment. Group A covers 0 through 9 pixels in single-pixel steps.

This keeps the scale's relative precision consistent. Small sizes need single-pixel increments, while larger sizes can be tens of pixels apart. A one- or two-pixel difference at a large size does not warrant a separate step.

All 90 primitives are listed below. Pixel equivalents assume `1rem = 16px`.

| Token | rem | px | Token | rem | px | Token | rem | px |
|:---|---:|---:|:---|---:|---:|:---|---:|---:|
| `--sf-a0` | 0 | 0 | `--sf-b0` | 0.625 | 10 | `--sf-c0` | 1.25 | 20 |
| `--sf-a1` | 0.0625 | 1 | `--sf-b1` | 0.6875 | 11 | `--sf-c1` | 1.375 | 22 |
| `--sf-a2` | 0.125 | 2 | `--sf-b2` | 0.75 | 12 | `--sf-c2` | 1.5 | 24 |
| `--sf-a3` | 0.1875 | 3 | `--sf-b3` | 0.8125 | 13 | `--sf-c3` | 1.625 | 26 |
| `--sf-a4` | 0.25 | 4 | `--sf-b4` | 0.875 | 14 | `--sf-c4` | 1.75 | 28 |
| `--sf-a5` | 0.3125 | 5 | `--sf-b5` | 0.9375 | 15 | `--sf-c5` | 1.875 | 30 |
| `--sf-a6` | 0.375 | 6 | `--sf-b6` | 1 | 16 | `--sf-c6` | 2 | 32 |
| `--sf-a7` | 0.4375 | 7 | `--sf-b7` | 1.0625 | 17 | `--sf-c7` | 2.125 | 34 |
| `--sf-a8` | 0.5 | 8 | `--sf-b8` | 1.125 | 18 | `--sf-c8` | 2.25 | 36 |
| `--sf-a9` | 0.5625 | 9 | `--sf-b9` | 1.1875 | 19 | `--sf-c9` | 2.375 | 38 |

| Token | rem | px | Token | rem | px | Token | rem | px |
|:---|---:|---:|:---|---:|---:|:---|---:|---:|
| `--sf-d0` | 2.5 | 40 | `--sf-e0` | 5 | 80 | `--sf-f0` | 10 | 160 |
| `--sf-d1` | 2.75 | 44 | `--sf-e1` | 5.5 | 88 | `--sf-f1` | 11 | 176 |
| `--sf-d2` | 3 | 48 | `--sf-e2` | 6 | 96 | `--sf-f2` | 12 | 192 |
| `--sf-d3` | 3.25 | 52 | `--sf-e3` | 6.5 | 104 | `--sf-f3` | 13 | 208 |
| `--sf-d4` | 3.5 | 56 | `--sf-e4` | 7 | 112 | `--sf-f4` | 14 | 224 |
| `--sf-d5` | 3.75 | 60 | `--sf-e5` | 7.5 | 120 | `--sf-f5` | 15 | 240 |
| `--sf-d6` | 4 | 64 | `--sf-e6` | 8 | 128 | `--sf-f6` | 16 | 256 |
| `--sf-d7` | 4.25 | 68 | `--sf-e7` | 8.5 | 136 | `--sf-f7` | 17 | 272 |
| `--sf-d8` | 4.5 | 72 | `--sf-e8` | 9 | 144 | `--sf-f8` | 18 | 288 |
| `--sf-d9` | 4.75 | 76 | `--sf-e9` | 9.5 | 152 | `--sf-f9` | 19 | 304 |

| Token | rem | px | Token | rem | px | Token | rem | px |
|:---|---:|---:|:---|---:|---:|:---|---:|---:|
| `--sf-g0` | 20 | 320 | `--sf-h0` | 40 | 640 | `--sf-i0` | 80 | 1280 |
| `--sf-g1` | 22 | 352 | `--sf-h1` | 44 | 704 | `--sf-i1` | 88 | 1408 |
| `--sf-g2` | 24 | 384 | `--sf-h2` | 48 | 768 | `--sf-i2` | 96 | 1536 |
| `--sf-g3` | 26 | 416 | `--sf-h3` | 52 | 832 | `--sf-i3` | 104 | 1664 |
| `--sf-g4` | 28 | 448 | `--sf-h4` | 56 | 896 | `--sf-i4` | 112 | 1792 |
| `--sf-g5` | 30 | 480 | `--sf-h5` | 60 | 960 | `--sf-i5` | 120 | 1920 |
| `--sf-g6` | 32 | 512 | `--sf-h6` | 64 | 1024 | `--sf-i6` | 128 | 2048 |
| `--sf-g7` | 34 | 544 | `--sf-h7` | 68 | 1088 | `--sf-i7` | 136 | 2176 |
| `--sf-g8` | 36 | 576 | `--sf-h8` | 72 | 1152 | `--sf-i8` | 144 | 2304 |
| `--sf-g9` | 38 | 608 | `--sf-h9` | 76 | 1216 | `--sf-i9` | 152 | 2432 |

Use primitives in your project's CSS as follows:

```css
.project-card {
    inline-size: var(--sf-f0); /* 160 px */
    padding: var(--sf-c2);     /* 24 px */
    gap: var(--sf-b2);         /* 12 px */
}
```

When a value has a recurring purpose in the interface, give it a descriptive project role and reference the primitive from that variable.

### Convert between steps and pixels

To convert a step to pixels, add the group's starting value to its increment multiplied by the digit:

```text
pixels = group start + step × digit

c8 = 20 + 2 × 8 = 36 px
d6 = 40 + 4 × 6 = 64 px
f2 = 160 + 16 × 2 = 192 px
```

To convert pixels to a step:

1. Find the group with the largest starting value that does not exceed your measurement.
2. Subtract the starting value.
3. Divide the remainder by the group's increment to get the digit.

```text
48 px → group D (40): 48 − 40 = 8, 8 ÷ 4 = 2 → d2
16 px → group B (10): 16 − 10 = 6, 6 ÷ 1 = 6 → b6
```

If the result is not an integer, use the nearest step. Introducing a new exception generally costs more than a two-pixel difference.

**Mental calculation.** Starting with B, the group starting values are 10, 20, 40, 80, 160, 320, 640, and 1280. The corresponding increments are 1, 2, 4, 8, 16, 32, 64, and 128. The letter selects both numbers.

### Special values

- `--sf-0` is zero.
- `--sf-auto` is `auto`.
- `--sf-px` is exactly one CSS pixel. Use it for hairline borders, dividers, outlines, and focus rings. The primitive `--sf-a1` is in `rem` and grows with the font size. A hairline should stay thin.

### Layout dimensions

These three values size regions on a page with panels. The page constrains the resulting dimensions to the available space.

| Variable | Value | Purpose |
|:---|:---|:---|
| `--sf-layout-reading-width` | `var(--sf-h2)`, 48rem | Reading column for a conversation or article between panels |
| `--sf-layout-floating-panel-width` | `g2 + b6`, 25rem | Width of a panel floating over a page corner, such as a chat window or help panel |
| `--sf-layout-floating-panel-height` | `h0 + d0`, 42.5rem | Height of the floating panel |

The reading width is a single scale step. The floating panel dimensions each add two steps. When a component set needs a floating panel, use these dimensions rather than rounding to the nearest step.

```css
.conversation {
  inline-size: 100%;
  max-inline-size: var(--sf-layout-reading-width);
  margin-inline: auto;
}

.chat-window {
  position: fixed;
  inset-block-end: var(--sf-space-2);
  inset-inline-end: var(--sf-space-2);
  inline-size: min(var(--sf-layout-floating-panel-width), 100vi - 2 * var(--sf-space-2));
  block-size: min(var(--sf-layout-floating-panel-height), 100vb - 2 * var(--sf-space-2));
}
```

A panel pinned next to a reading column usually needs its own breakpoint for pinning. See [Pinned drawer](/en/smart/overlays/drawer/#docked-drawer).

### Multiples of four

The final height of a visible button, field, list row, or text line is a multiple of `0.25rem`, equivalent to 4 px when `1rem = 16px`. Individual parts can have intermediate values. All control heights and body text line heights follow this rule. Heading line heights include exceptions at 18 and 26 px. See [The size scale](/en/guide/size-and-type/size-ladder/) and [Typography](/en/guide/size-and-type/typography/).

### See also

- [Proportional steps](#proportional-steps) — step names in responsive scales.
- [Width](/en/guide/size-and-type/borders-and-radii/#width) — hairline borders using `--sf-px`.
- [All variables](/en/guide/colour/all-tokens/) — roles and responsive steps built on primitives.

## Proportional steps

Responsive scales share a naming scheme, so the name tells you the relative size of a step without a lookup table.

On most responsive framework scales, `1` is the normal step, fractions are smaller, and higher whole numbers are larger.

```text
… 1/4  1/3  1/2  [1]  2  3  4 …
          smaller    default    larger
```

Read `1/2` as “smaller than normal” and `3` as “noticeably larger.” Component sizes use these steps to distinguish them from [viewport breakpoint prefixes](/en/guide/utilities/conditions/#viewport-breakpoints) such as `sm` and `lg`.

A step has the **same relative purpose** across families, but its pixel value depends on the family. For example, `--sf-space-1` (12/16 px), `--sf-text--size-1` (14/16 px), and `--sf-radius-1` (8 px) are all normal for their families. Related scales are linked explicitly: a size `1` control derives its height from size `1` text line height ([The size scale](/en/guide/size-and-type/size-ladder/)), and a step `3` block pairs its corner radius with step `3` padding ([Corner radii](/en/guide/size-and-type/borders-and-radii/#corner-radii)).

### See also

- [Responsive sizing](/en/guide/size-and-type/adaptive-sizing/) — mobile and desktop values for each step.
- [The size scale](/en/guide/size-and-type/size-ladder/) — sizes shared across components.
- [Viewport breakpoints](/en/guide/utilities/conditions/#viewport-breakpoints) — viewport width prefixes.
