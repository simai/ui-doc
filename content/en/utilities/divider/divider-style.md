---
title: "Divider style"
description: "Set the line style between adjacent children in a container to solid, dashed, dotted, or double."
---

# Divider style

Apply `divider-{style}` to a container to style the lines drawn by [divider width](/en/utilities/divider/divider-width/) classes. Use them for dashed, dotted, or double lines between items. Use `divider-none` to remove the lines.

## Example

Each list uses `divider-y-3 divider-outline` and shows its style class underneath.

:::example {id="utilities/divider/divider-style" label="Divider styles"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `divide-solid` (`.divide-solid > :not([hidden]) ~ :not([hidden])`) | `border-style: solid` | — |
| `divide-dashed` (`.divide-dashed > :not([hidden]) ~ :not([hidden])`) | `border-style: dashed` | — |
| `divide-dotted` (`.divide-dotted > :not([hidden]) ~ :not([hidden])`) | `border-style: dotted` | — |
| `divide-double` (`.divide-double > :not([hidden]) ~ :not([hidden])`) | `border-style: double` | — |
| `divide-none` (`.divide-none > :not([hidden]) ~ :not([hidden])`) | `border-style: none` | — |
| `divide-hidden` (`.divide-hidden > :not([hidden]) ~ :not([hidden])`) | `border-style: hidden !important` | — |

For legacy class names and their replacements, see [How to update a project](/en/guide/connection/updating/#previous-class-names).

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: none.

The class and variable lists come from the release CSS and are updated with each release.

## Usage

| Class | Line |
| :--- | :--- |
| `divider-solid` | Solid, the default |
| `divider-dashed` | Dashed |
| `divider-dotted` | Dotted |
| `divider-double` | Double line, visible from `divider-y-3` |
| `divider-none`, `divider-hidden` | No lines |

Use `divider-none` to remove lines, for example from a nested list that received divider classes from a shared template:

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant divider-none">…</ul>
```

Each class also has a `divide-` alias. Use `divider-` in markup.

## Limitations

- `divider-hidden` uses `!important` and overrides any other divider style.
- This family has no breakpoint or state prefixes.

## See also

- [Divider width](/en/utilities/divider/divider-width/)
- [Divider color](/en/utilities/divider/divider-color/)
- [Border style](/en/utilities/border/border-style/)
