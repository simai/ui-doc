---
title: "Density"
description: "Compact density moves components down one size step, reducing control height, spacing, icons, and text together."
---

# Density

Density determines how much fits on a screen. In an admin interface, seeing more table rows, list items, and form fields at once helps people work. On a website or documentation page, comfortable reading takes priority. One setting makes an entire region compact by moving its components down one step on the [size scale](/en/guide/size-and-type/size-ladder/).

| Context | Density | Desktop body text |
|:---|:---|---:|
| Admin interfaces and work tools (Larena, Pro) | `compact` | 14 px |
| Documentation and websites | Normal | 16 px |

The product selects the density for its pages. The framework has no end-user density switch.

## Compact regions

`data-sf-density` accepts `compact` and `normal`. Omitting the attribute gives normal density.

Set the attribute on `<html>` for the whole application or on a container for a single region. A default size `1` button takes the dimensions of a size `1/2` button. Fields, icons, and text shrink together, including body text. For example, use `<html lang="en" data-sf-density="compact">` for a compact application.

:::example {id="guide/density/compact" label="Compact region" preview=inline}
:::

In a compact region each step supplies the value of the step below it. Components read the same tokens as usual. This works for both framework components and project components that use the shared scale.

Desktop values in pixels:

| Measurement | Step | Normal | `compact` |
|:---|:---|---:|---:|
| Control height | `3` / `2` / `1` / `1/2` / `1/3` | 56 / 48 / 40 / 32 / 28 | 48 / 40 / 32 / 28 / 24 |
| Font size / line height | `1` | 16 / 24 | 14 / 20 |
| Font size / line height | `1/2` | 14 / 20 | 12 / 16 |
| Icon | `--sf-icon-size-3` | 24 | 20 |
| Control side padding | `--sf-ui-1--space-x` | 16 | 14 |
| Spacing | `--sf-space-1/2` / `--sf-space-1` / `--sf-space-2` | 12 / 16 / 20 | 8 / 12 / 16 |

In compact regions, step `1/3` drops from 28 px to 24 px, the minimum control height. See the [Vertical sizing reference](/en/guide/size-and-type/vertical-sizing/) for the full table.

Use density to keep all parts in proportion. Changing the font size or `rem` separately, setting every component to `size="1/2"`, or choosing a font size by eye breaks that relationship.

## Desktop only

Compact density applies at viewport widths of 60rem (960 px) and above. On phones the scale is already compact: a size `1` control is 36 px tall and body text is 14 px. Shrinking a button further makes it harder to tap, so `compact` has no effect on narrow screens. Narrow the example above to phone width and the two columns will match.

## Explicit size takes precedence

A component's explicit `size` overrides the region's density.

Set `size` when the page requires specific dimensions. The component and its contents then use the normal scale even inside a compact region. For example, a button with `size="1"` is 40 px tall in both regions on desktop.

Sizes supplied internally by a component, such as those for a field's clear button, pagination buttons, or a submenu, follow the component's density.

To restore normal density for an entire region inside a compact parent, set `data-sf-density="normal"`. For example, an article in an admin interface can keep its normal text size.

:::example {id="guide/density/explicit-size" label="Explicit size takes precedence" preview=inline}
:::

## Width and density

On some components, `size` selects a width. For example, `size` on `sf-drawer` sets the drawer panel's width. The drawer still inherits compact density, and an explicit size step on a child component still takes precedence. A modal (`sf-modal`) has no size setting, so adding a `size` attribute also leaves its density unchanged.

## Popups

Menus, dropdown lists, dialogs, and drawers often render at the end of the page, outside their original region. They inherit density from the place that opened them. A compact button opens a compact menu, and a drawer opened from a compact region stays compact.

:::example {id="guide/density/popups" label="Popup density"}
:::

## See also

- [The size scale](/en/guide/size-and-type/size-ladder/) — steps and component dimensions at each step.
- [Vertical sizing reference](/en/guide/size-and-type/vertical-sizing/) — control and line heights for each step.
- [Responsive sizing](/en/guide/size-and-type/adaptive-sizing/) — how measurements change between mobile and desktop.
