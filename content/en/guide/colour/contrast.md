---
title: "Contrast"
description: "Use measured contrast ratios to choose readable text, identifiable control boundaries, and visible focus indicators."
---

# Contrast

Contrast helps people read text and locate controls. The framework's contract tests check color pairs against measurable WCAG thresholds.

## Thresholds

| Element | Threshold | Basis |
|:---|:---|:---|
| Text intended for reading | 4.5:1 | WCAG 1.4.3 |
| Control boundary, meaningful icon, or focus indicator | 3:1 | WCAG 1.4.11 |
| Region edge or divider | No threshold | Decorative separation |
| Disabled element | No threshold | It should still be noticeable. See [Disabled state](/en/guide/colour/colour-roles/#disabled-state). |

## Contrast of neutral roles

These ratios are calculated from the primitive colors on the `--sf-surface-page` background:

| Role | Light | Dark | Purpose |
|:---|---:|---:|:---|
| `--sf-on-surface` | 17.2:1 | 14.7:1 | Primary text |
| `--sf-on-surface-variant` | 6.5:1 | 5.9:1 | Secondary text |
| `--sf-on-surface-muted` | 3.2:1 | 2.9:1 | Disabled and decorative content only |
| `--sf-outline` | 3.1:1 | 4.1:1 | Control boundary |
| `--sf-outline-variant` | 1.3:1 | 1.9:1 | Region edge |
| `--sf-outline-disabled` | 1.9:1 | 2.3:1 | Disabled boundary |

**Control boundaries stay close to the threshold.** A solid border at 4.5:1 or 6:1 looks heavy. A region edge at 1.3:1 makes a field difficult to locate, particularly on a touchscreen without hover feedback. The control border therefore uses 3.1:1 in the light theme and 4.1:1 in the dark theme.

**Secondary text on a raised panel follows its elevation.** In the dark theme, higher surfaces get lighter. A single secondary text value can fall below 4.5:1. Each elevation above the page has its own role: `--sf-on-surface-card-variant`, `--sf-on-surface-raised-variant`, `--sf-on-surface-popup-variant`, or `--sf-on-surface-popup-nested-variant`. Background classes such as `bg-surface-popup` apply the corresponding role automatically. See [Surfaces and shadows](/en/guide/colour/elevation/).

**Secondary text on a container also has its own role.** The translucent `--sf-surface-container` darkens its background in the light theme and lightens it in the dark theme. Using `--sf-on-surface-variant` on this container gives only 4:1 over the page and 3.5:1 over a region in the dark theme, or 4.3:1 over `--sf-surface-3` in the light theme. Use `--sf-on-surface-container-variant` (`neutral-35` in light mode and `neutral-85` in dark mode). It maintains at least 4.5:1 on containers over backgrounds from the page through `--sf-surface-3`:

| Surface below the container | Light | Dark |
|:---|---:|---:|
| Page (`--sf-surface-page`) | 6.4:1 | 8.6:1 |
| Region (`--sf-surface-area`) | 6.2:1 | 7.6:1 |
| `--sf-surface-2` (card in dark mode) | 5.7:1 | 6.6:1 |
| `--sf-surface-3` (raised surface in dark mode) | 5.1:1 | 5.7:1 |

Components with a container behind their content and the `bg-surface-container` utility automatically substitute the container role for `--sf-on-surface-variant`. Progress and slider tracks contain no text and keep the existing role. See [Surfaces and their content](/en/guide/colour/colour-roles/#surfaces-and-their-content).

## Check contrast

The following contract tests cover these thresholds:

- `control-boundary` calculates control border contrast from the primitives.
- `elevation-text` checks text contrast at each elevation and on `--sf-surface-container`.
- `muted-role` and `icon-colour-roles` keep low-contrast roles away from content that people need to read.

These tests live in the framework source. When customizing a project palette, check the same foreground and background pairs with a WCAG contrast checker. See [Contrast in a custom palette](/en/guide/colour/palettes/#contrast-in-a-custom-palette) for the required pairs and thresholds.

## See also

- [Borders](/en/guide/colour/colour-roles/#borders) — border roles.
- [Three families](/en/guide/colour/transparency/#three-families) — stroke opacity steps.
- [Surfaces and shadows](/en/guide/colour/elevation/) — elevation and secondary text.
- [Framework quality principles](/en/guide/standards/quality-principles/) and [Framework checks](/en/guide/standards/framework-checks/) — standards and tests.
