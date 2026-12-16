---
title: "Spacing reference"
description: "Look up mobile and desktop values for every --sf-space-* step, in scale primitives and pixels."
---

# Spacing reference

The spacing scale is responsive. A step can have a smaller value on narrow screens than on wide ones. Each value comes from the [primitive size scale](/en/guide/size-and-type/scales/#base-unit-and-primitive-scale).

On desktop, step `1` and the default font size are both 16 px. On mobile, the spacing is 12 px and the default font size is 14 px. Smaller step names use fractions and larger ones use whole numbers.

## When to use it

Look up the distance a step produces or find the step that matches a measurement in a design.

## Example

`--sf-space-1` is 12 pixels on a narrow screen and 16 on a wide screen. These are steps `b2` and `b6` on the same primitive scale.

```css
.card {
    padding: var(--sf-space-1);
}
```

## Values

Pixel values assume `1rem = 16px`. The columns change at the `lg` breakpoint (60rem).

| Step | Below `lg` | | At or above `lg` | |
| :--- | :--- | ---: | :--- | ---: |
| `--sf-space-0` | `0` | 0px | `0` | 0px |
| `--sf-space-1/4` | `var(--sf-a4)` | 4px | `var(--sf-a4)` | 4px |
| `--sf-space-1/3` | `var(--sf-a8)` | 8px | `var(--sf-a8)` | 8px |
| `--sf-space-1/2` | `var(--sf-a8)` | 8px | `var(--sf-b2)` | 12px |
| `--sf-space-1` | `var(--sf-b2)` | 12px | `var(--sf-b6)` | 16px |
| `--sf-space-2` | `var(--sf-b6)` | 16px | `var(--sf-c0)` | 20px |
| `--sf-space-3` | `var(--sf-b6)` | 16px | `var(--sf-c2)` | 24px |
| `--sf-space-4` | `var(--sf-c2)` | 24px | `var(--sf-c6)` | 32px |
| `--sf-space-5` | `var(--sf-c6)` | 32px | `var(--sf-d0)` | 40px |
| `--sf-space-6` | `var(--sf-c6)` | 32px | `var(--sf-d2)` | 48px |
| `--sf-space-7` | `var(--sf-d0)` | 40px | `var(--sf-d6)` | 64px |
| `--sf-space-8` | `var(--sf-d2)` | 48px | `var(--sf-e0)` | 80px |

## Common mistakes

Use the step itself in your styles. Hard-coded pixel values stay fixed when the viewport changes. Adding a separate numeric scale also leaves your project with two spacing scales to keep in sync.
