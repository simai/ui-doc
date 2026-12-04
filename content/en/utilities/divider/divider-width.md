---
title: "Divider width"
description: "Draw lines between adjacent items in a list or row and set their width."
---

# Divider width

Apply `divider-y-{n}` or `divider-x-{n}` to a container to draw lines between adjacent children. Use `divider-y-*` between items in a column and `divider-x-*` between items in a row. In lists, menus, or button groups, this saves adding borders to individual items.

## Example

### Between items in a column

Each list shows its container’s width class underneath. The `divider-outline` class sets the color.

:::example {id="utilities/divider/divider-width" label="divider-y-1 … divider-y-4"}
:::

### Between items in a row

:::example {id="utilities/divider/divider-width-x" label="divider-x-1 … divider-x-4"}
:::

### Reverse order

In a container with reversed order (`flex-col-reverse`), the line appears on the wrong side, leaving an extra line above the top item. Use `divider-y-reverse` to move the lines to the opposite side.

:::example {id="utilities/divider/divider-width-reverse" label="divider-y-reverse"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `divide-x-1` (`.divide-x-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--border) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-1` (`.divide-y-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--border) * var(--sf-divide-y-reverse))` | — |
| `divide-x-2` (`.divide-x-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--indicator) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-2` (`.divide-y-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--indicator) * var(--sf-divide-y-reverse))` | — |
| `divide-x-3` (`.divide-x-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a4) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a4) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-3` (`.divide-y-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a4) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a4) * var(--sf-divide-y-reverse))` | — |
| `divide-x-4` (`.divide-x-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a8) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a8) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-4` (`.divide-y-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a8) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a8) * var(--sf-divide-y-reverse))` | — |
| `divide-x-0` (`.divide-x-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-0) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-0) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-0` (`.divide-y-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-0) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-0) * var(--sf-divide-y-reverse))` | — |
| `divide-y-reverse` (`.divide-y-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse: 1` | — |
| `divide-x-reverse` (`.divide-x-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse: 1` | — |

For legacy class names and their replacements, see [How to update a project](/en/guide/connection/updating/#previous-class-names).

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: none.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a4` | `0.25rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-0` | `0` |

## Usage

### Scale

| Class | Width at `1rem = 16px` |
| :--- | :--- |
| `divider-y-1`, `divider-x-1` | 1px |
| `divider-y-2`, `divider-x-2` | 2px |
| `divider-y-3`, `divider-x-3` | 4px |
| `divider-y-4`, `divider-x-4` | 8px |

### Line placement

Each visible child after the first gets a border at the top for `divider-y-*` or at the inline start for `divider-x-*`. Children with the `hidden` attribute are skipped. Use `divider-y-reverse` or `divider-x-reverse` to place the border at the bottom or inline end, respectively.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">Profile</li>
  <li class="p-y-2">Notifications</li>
  <li class="p-y-2">Security</li>
</ul>
```

### Color and style

By default the line uses the text color. Use [divider color](/en/utilities/divider/divider-color/) classes for its color and [divider style](/en/utilities/divider/divider-style/) classes for its line style.

Each class also has a `divide-` alias. For example, `divide-y-1` is equivalent to `divider-y-1`. Use `divider-` in markup.

### Core divider and divider-none classes

Two classes turn dividers on or off without separate width and color classes. Like the scale classes, they go on the container and affect each visible child after the first.

| Class | CSS for items after the first |
| :--- | :--- |
| `divider` | `border: var(--sf-px) var(--sf-outline-variant) solid` |
| `divider-none` | `border-width: var(--sf-0)` |

`divider` draws a one-pixel line in the surface edge color. `divider-none` clears the item border widths, removing the dividers. These classes have no viewport or state prefixes.

```html
<ul class="flex flex-col divider">
  <li class="p-y-2">Profile</li>
  <li class="p-y-2">Notifications</li>
</ul>
```

## Limitations

- In this release, `divider-y-0` and `divider-x-0` draw a line at the browser’s medium width (about 3px) because the generated unitless value is invalid. Use `divider-none` to remove the lines.
- The core `divider` class draws a 1px border on every side of each item after the first. For a line only between items, use `divider-y-1` or `divider-x-1` with a color class.
- The divider counts toward the item’s size.
- This family has no breakpoint or state prefixes.

## See also

- [Divider color](/en/utilities/divider/divider-color/)
- [Divider style](/en/utilities/divider/divider-style/)
- [Divider opacity](/en/utilities/divider/divider-opacity/)
- [Border width](/en/utilities/border/border-width/)
