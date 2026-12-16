---
title: "Borders, corner radii, and elevation"
description: "Choose border roles, match corner radii to padding, and pair surfaces with shadows at each elevation."
---

# Borders, corner radii, and elevation

Borders and corner radii define the shape of an element. Elevation shows where it sits relative to the page. This guide explains which scales and roles to use for each.

## Borders

A border can identify a control or mark the edge of a region. Its role determines its color. Its width also affects the space available inside a control.

### Two purposes of a border

Some lines help people **find a control**. Others **outline a region** or divide its contents. Choose the role that matches the purpose:

| What you are drawing | Role |
|:---|:---|
| Boundary of a field, outlined button, checkbox, radio button, or switch | `--sf-outline` |
| A solid line that helps someone locate an item, such as a scrollbar thumb or the outline of a tag, badge, or alert | `--sf-outline` |
| Edge of a panel, card, or table | `--sf-outline-variant` |
| Divider between table rows or list items | `--sf-outline-variant` |
| Border of a disabled control | `--sf-outline-disabled` |
| Error, success, or warning state | `--sf-error-outline` or the corresponding status role |

A control boundary maintains 3:1 contrast against its surface (WCAG 1.4.11). A region edge is subtler, and a disabled control has a deliberately less prominent border. Hover, pressed, and focus states change the border color. For role values, contrast, and theme behavior, see [Borders](/en/guide/colour/colour-roles/#borders) and [Contrast](/en/guide/colour/contrast/).

The utilities use the same color roles:

```html
<div class="border border-outline-variant radius-surface">…</div>
<input class="border border-outline radius-ui">
<ul class="divide-y-1 divide-outline-variant">…</ul>
```

By default, Core's `border` class draws a one-pixel region border using `--sf-outline-variant`. Region edges are more common than controls with their own outlines. Use `border-error` or another status class for a status color. Set horizontal divider thickness with `divide-y-1` and vertical divider thickness with `divide-x-1`. Set the color separately. See [Border width](/en/utilities/border/border-width/), [Border color](/en/utilities/border/border-color/), and [Dividers](/en/utilities/divider/).

### Width

For a hairline, use `--sf-px`, exactly one pixel. See [Special values](/en/guide/size-and-type/scales/#special-values).

- Use pixel-based border widths. A border defined in `rem` thickens when the root font size increases, while an adjacent pixel-based border stays the same width.

Use `border-0`, `border-1`, and the other width utilities to set an explicit thickness.

A control's border fits inside its [overall height](/en/guide/size-and-type/size-ladder/#calculate-control-height). Allow for it in the [vertical padding](/en/guide/size-and-type/spacing/#control-padding-and-shared-alignment-axes).

### See also

- [Borders](/en/guide/colour/colour-roles/#borders) and [Contrast](/en/guide/colour/contrast/) — border color and contrast across themes.
- [Special values](/en/guide/size-and-type/scales/#special-values) — the `--sf-px` value.
- [Control padding and shared alignment axes](/en/guide/size-and-type/spacing/#control-padding-and-shared-alignment-axes) — vertical padding and borders.

## Corner radii

Corners use a responsive radius scale and two roles, one for controls and one for surfaces. Matching a block's radius to its padding makes the nesting of one block inside another visible.

### Radius scale

The `--sf-radius-*` scale has these mobile and desktop values:

| Step | Mobile | Desktop |
|:---|---:|---:|
| `0` | 0 | 0 |
| `1/3` | 2 px | 2 px |
| `1/2` | 4 px | 4 px |
| `1` | 8 px | 8 px |
| `2` | 12 px | 16 px |
| `3` | 16 px | 24 px |
| `4` | 24 px | 32 px |

Circles and pills use two tokens with the same value, 1000 px:

- `--sf-radius-circle` is the scale value used by most components.
- `--sf-radius-rounded` supplies the value for the `radius-rounded` utility.

Override both when changing the pill shape throughout an interface.

### Two roles

Choose a role in application code:

- `--sf-radius--ui` applies to small controls such as fields, buttons, checkboxes, and tooltips. Its default is step `1/2`, or 4 px.
- `--sf-radius--surface` applies to larger blocks such as cards, panels, dialogs, menus, dropdowns, calendars, and alerts. Its default is step `1`, or 8 px.

Escape the slash in a fractional CSS variable name: `var(--sf-radius-1\/2)`. Omitting the backslash invalidates the declaration.

By default, a surface has twice the radius of a control. A smaller inner radius makes the nesting visible. Menus and dropdowns count as surfaces even when they float. A tooltip is treated as a label.

Use `radius-ui` or `radius-surface` to apply a role and `radius-N` for a particular step. See [Utility names](/en/guide/utilities/naming/).

**A role that references a scale step stays responsive.** The desktop media query updates step values on `:root`, where the role picks up the current value. For example, setting `--sf-radius--surface: var(--sf-radius-2)` gives surfaces a 12 px radius on narrow screens and 16 px on wide ones. A literal value such as `8px` stays fixed.

**Round parts keep their shape.** Badges, floating buttons, switch tracks and thumbs, and radio button circles use `--sf-radius-circle`. Changing `--sf-radius--ui` leaves those parts round.

**Some parts reference a scale step directly.** Changing a role does not affect these parts:

- The square appearance of `sf-featured-icon` uses step `1/2`, `1`, or `2` according to icon size.
- The `sf-quantity` buttons use step `1/2`.
- The `sf-slider-dots--framed` slider indicator frame uses step `3`.
- The `sf-input-color` swatches (`sf-color-chip` and `sf-color-preset`) use step `1`.
- The label, panel, and text action buttons in `sf-editor-overlay` and the `sf-editor-inline` panel use step `1`. The overlay's hover and selection outlines have square corners.

Overriding a scale step on `:root` affects every component that reads the step, including `radius-N` utilities.

### Nesting: match padding and corner radius

Choose a block's padding and radius **from the same step**: pair `p-3` with `radius-3`. Move down one step for each nested block.

| Level | Classes | Padding (mobile / desktop) | Radius (mobile / desktop) |
|:---|:---|---:|---:|
| Outermost | `p-4 radius-4` | 24 / 32 | 24 / 32 |
| | `p-3 radius-3` | 16 / 24 | 16 / 24 |
| | `p-2 radius-2` | 16 / 20 | 12 / 16 |
| Innermost | `p-1 radius-1` | 12 / 16 | 8 / 8 |

At each step, the radius is no greater than the padding. Content fits inside the corner without leaving a gap. Choosing `p-N radius-N` sets both values together.

Stop at `radius-1`, the default surface radius. Smaller radii belong to controls.

This example contains four nested levels and a button inside the innermost block:

:::example {id="guide/fundamentals/nesting" label="Nested blocks"}
:::

Choose the starting step based on the depth of the layout. A single card can use `p-2 radius-2`. Start higher if it contains another card so the inner card can use a smaller step.

- **Controls keep their own radius at every depth.** Fields, buttons, and checkboxes use `--sf-radius--ui`. Their dimensions come from the [control size scale](/en/guide/size-and-type/size-ladder/). In the example, the button keeps its usual radius even inside the innermost block.

### See also

- [Block padding](/en/guide/size-and-type/spacing/#block-padding) — spacing inside a block.
- [The size scale](/en/guide/size-and-type/size-ladder/) — dimensions for controls.
- [Utility names](/en/guide/utilities/naming/) — syntax for `radius-*` utilities.

## Elevation

Elevation shows that an element, such as a menu, dialog, or drawer, floats above the page. Choose the level according to where the element appears.

Use the surface and shadow for that level together. For an explanation of the pairing, dark-theme behavior, and component placement, see [Surfaces and shadows](/en/guide/colour/elevation/).

| Level | Shadow | Where to use it |
|:---|:---|:---|
| On the page | `--sf-shadow-flat` | An in-flow card or region with a border and no shadow |
| Raised | `--sf-shadow-raised` | A hovered card link, a header while scrolling, a handle, or a chip |
| Overlay | `--sf-shadow-overlay` | Menu, context menu, dropdown, calendar, tooltip, or notification |
| Modal | `--sf-shadow-modal` | Dialog or drawer above a backdrop |

```html
<div class="bg-surface-popup shadow-overlay radius-surface">Context menu</div>
```

A bordered card in the page flow needs only the region's surface and border.

### Common mistakes

- Using the region border role for a control boundary. It falls below the 3:1 contrast threshold.
- Applying the control border role to internal table dividers. A grid of equally prominent boxes obscures visual hierarchy.
- Using a raw palette value for the border. The role adapts to both themes.
- Adding elevation with a shadow alone or a hand-written shadow. Elevation can disappear in dark mode. Pair one of the four elevation shadows with its matching surface.
- Manually setting muted text color on a raised panel. Its surface background class already supplies the appropriate value.

### See also

- [Surfaces and shadows](/en/guide/colour/elevation/) — the four levels, their surfaces and shadows, and the `shadow-*` and `bg-surface-*` utilities.
- [Two purposes of a border](#two-purposes-of-a-border) — region edges.
