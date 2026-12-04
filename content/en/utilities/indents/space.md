---
title: "Space between siblings"
description: "These deprecated spacing classes remain available until 2027-01-01. Use gap utilities in new markup."
---

# Space between siblings

SIMAI Framework is retiring `space-x-*` and `space-y-*` (C212 (4)). They retain their existing behavior until 2027-01-01. The Loader records their first use on a page in `SF.deprecations`. Avoid them in new markup.

Set `gap-x-N` or `gap-y-N` on the parent flex or grid container to space its children. The `space-x-reverse` and `space-y-reverse` classes retire at the same time. See [Gaps between items](/en/utilities/grid-and-flexbox-utilities/gap/).

## Classes

| Class | CSS | Values |
|:---|:---|:---|

See [Previous class names](/en/guide/connection/updating/#previous-class-names) for former names and their replacements.

Supported [conditions](/en/guide/utilities/conditions/) are viewport prefixes `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`, as in `sm:space-x-0`. This family has no state variants.

The classes and variables come from the release CSS and are updated with it.

## Variables

These classes read theme tokens. Changing a token affects every class, component, and theme that uses it. Set overrides in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; from lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; from lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; from lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); from lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); from lg: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); from lg: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); from lg: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); from lg: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); from lg: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); from lg: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); from lg: var(--sf-e0)` |

Escape slashes in CSS variable names, as in `var(--sf-space-1\/4)`.
