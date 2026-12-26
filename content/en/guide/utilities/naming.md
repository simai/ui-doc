---
title: "Utility names"
description: "Read a utility name to identify the property it changes, the value it sets, and when it applies."
---

# Utility names

Utility names follow a common pattern. Once you recognize its parts, you can read a class in markup and tell which property it changes and when it applies.

## Name structure

Only the property and value are required. Add the other parts as needed.

```text
[-][condition:][limit-]property[-parameter]-value
```

| Part | Example | Meaning |
|:---|:---|:---|
| Minus sign | `-m-2` | A negative value |
| Condition | `md:`, `hover:`, `cq-md:` | When the rule applies (see [Conditions](/en/guide/utilities/conditions/)) |
| Limit | `min-`, `max-` | Lower or upper bound on the property |
| Property | `p`, `w`, `bg`, `gap` | Which property changes |
| Parameter | `x`, `top`, `inline-start` | Axis, side, or corner |
| Value | `2`, `1/2`, `c4`, `primary` | The value to apply (see [Values](/en/guide/utilities/values/)) |

Here is how to read some common classes:

| Class | Meaning |
|:---|:---|
| `p-2` | Apply step `2` on the spacing scale as padding on all sides. |
| `md:p-x-4` | From `md` up, apply step `4` as padding on the inline axis. |
| `max-w-screen` | Limit the width to the viewport width. |
| `radius-top-inline-end-2` | Round the top corner at the inline end using step `2`. |
| `hover:bg-primary` | On hover, set the background to `primary`. |
| `-lg:m-2` | From `lg` up, apply a negative margin of step `2`. |

## Property names and abbreviations

Most utilities use a CSS property name or a recognizable part of it, as in `overflow-y-auto`, `opacity-5`, `rotate-45`, and `order-first`. Frequently used properties have shorter names:

| Name | Property | Example |
|:---|:---|:---|
| `m`, `p` | `margin`, `padding` | `m-auto`, `p-2` |
| `w`, `h` | `width`, `height` | `w-full`, `h-screen` |
| `bg` | Background | `bg-primary`, `bg-cover` |
| `color` | Text color | `color-on-surface` |
| `z` | `z-index` | `z-8`, `z--1` |
| `col`, `row` | Grid placement and gaps | `col-span-2`, `row-gap-1` |
| `items`, `self`, `content` | Flex and grid alignment | `items-cross-center` |

When the value uniquely identifies the property, the class uses just the value. Examples include display (`block`, `flex`, `grid`, `hidden`), positioning (`static`, `relative`, `absolute`, `sticky`, `fixed`), font family (`sans`, `serif`, `mono`), font weight or style (`bold`, `italic`), and text truncation (`truncate`).

Check exact names in the utility reference. Width has the abbreviation `w-`, but opacity always uses `opacity-`. There is no `o-` abbreviation.

## Parameters for axes, sides, and corners

A parameter follows the property name and identifies the part of the element the property affects.

**Axes.** `x` is horizontal and `y` is vertical, as in `overflow-x-auto`, `gap-y-2`, and `scale-x-2`. Flex and grid alignment use layout axes. The `main` axis follows the flow direction, and `cross` runs perpendicular to it. Examples include `items-cross-center` and `self-main-end`.

**Sides.** Vertical sides use physical names, `top` and `bottom`. Horizontal sides use **logical names**, `inline-start` and `inline-end`. The inline start is on the left in a left-to-right document and on the right in a right-to-left document.

```html
<p class="p-inline-start-2 m-bottom-1">…</p>
```

Horizontal sides and alignment use only logical names, as in `p-inline-start-*`, `m-inline-end-*`, `inline-start-0`, `text-start`, and `float-inline-start`. These utilities have no `left` or `right` forms. See [Theme and writing direction](/en/guide/utilities/conditions/#theme-and-writing-direction) for the rationale.

To set both sides of an axis, use `x` or `y` for padding (`p-x-2`, `p-y-2`) and `inline` or `block` for margins (`m-inline-auto`, `m-block-2`). Both use logical properties. For example, `p-x-2` sets `padding-inline-start` and `padding-inline-end`. There are no paired forms named `m-x-*` or `p-inline-*`.

**Corners.** Name the vertical side first, then the logical horizontal side, as in `radius-top-inline-start-2` and `radius-bottom-inline-end-1/2`. To round both corners along one side, name just that side, as in `radius-top-2` and `radius-inline-end-2`.

A parameter always has a value after it. In `p-top-2`, `top` is a parameter. In `bg-top` and `text-start`, the final word is the value.

## Limits with `min-` and `max-`

Place the limit **before** the property name, as in `min-w-0`, `min-w-fit`, `max-w-full`, `max-w-screen`, and `max-h-screen`.

```text
max-w-screen
│   │ └──── value
│   └────── property
└────────── limit
```

Position determines how to read `min`. In `w-min`, it is the value (minimum content width). In `min-w-0`, it sets a lower bound.

## Negative values

Place the minus sign **before the entire class**, including any condition, as in `-m-2`, `-m-top-1`, `-translate-x-1`, and `-lg:m-2`. Only properties such as margin, position, and translation support negative values. Padding cannot be negative.

In `z--1`, the minus sign belongs to the `z-index` value `-1`, so it follows the separator.

## Special characters in class names

Utility names can contain a colon (`md:p-2`) or a slash (`w-1/2`). Write these characters literally in the `class` attribute. Escape them in a CSS selector or a selector passed to `querySelector`, as in `.md\:p-2` and `.w-1\/2`.

**See also:** [Values](/en/guide/utilities/values/), [Conditions](/en/guide/utilities/conditions/), and [Theme and writing direction](/en/guide/utilities/conditions/#theme-and-writing-direction) for logical sides.
