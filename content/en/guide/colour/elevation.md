---
title: "Surfaces and shadows"
description: "Pair each surface with the shadow for its elevation, from a card in the page flow to a modal dialog above a scrim."
---

# Surfaces and shadows

A shadow shows where an element sits relative to the page. It can lie in the page flow, rise slightly above it, float over content, or block interaction until dismissed. The framework pairs a surface and a shadow at each of these four levels. Components share these pairs across products and themes. See [Surfaces](/en/guide/colour/surfaces/) for backgrounds and the layers drawn over them.

## Four levels

| Level | Shadow | Surface | Examples |
|:---|:---|:---|:---|
| Flat | `--sf-shadow-flat`: no shadow. Use `--sf-outline-variant` for the edge. | `--sf-surface-page`, `--sf-surface-area`, `--sf-surface-card` | Page, region, or card at rest |
| Raised | `--sf-shadow-raised` | `--sf-surface-raised` | Hovered card link, site header with content scrolling beneath it, slider thumb, or selected segment |
| Overlay | `--sf-shadow-overlay` | `--sf-surface-popup` | Dropdown list, menu, context menu, popover, tooltip, calendar, or notification |
| Modal | `--sf-shadow-modal` | `--sf-surface-popup` | Dialog or drawer above a scrim |

Shadow offsets and blur radii use steps on the size scale:

| Shadow | Short (key) | Wide (ambient) |
|:---|:---|:---|
| `--sf-shadow-raised` | `0 1px 2px` | `0 2px 8px` |
| `--sf-shadow-overlay` | `0 2px 4px` | `0 8px 16px` |
| `--sf-shadow-modal` | `0 4px 8px` | `0 16px 32px` |

At higher levels, the shadow extends farther and becomes softer. The four levels are visually distinct. Finer increments would be difficult to tell apart.

## Two shadow colors

Each shadow has two layers, each with its own black value from the [opacity scale](/en/guide/colour/transparency/):

| Color | Light theme | Dark theme | Effect |
|:---|:---|:---|:---|
| `--sf-shadow-key-color` | Black at 16% | Black at 28% | A short, dark edge directly beneath the element |
| `--sf-shadow-ambient-color` | Black at 8% | None | A wide, soft shadow around the element |

The dark theme omits the ambient shadow because it would disappear against the near-black page. Instead, the card, raised, and overlay surfaces become successively lighter. Always use **both the shadow and the surface for the level**.

Shadows are neutral. A colored glow can read as focus or status. Use a [focus ring](/en/utilities/outline/ring/) for focus and the element's own color for status.

## Scrim

While a modal dialog or drawer is open, the page behind it is unavailable. The `--sf-scrim-color` backdrop communicates this using black at 64% opacity in both themes. The scrim separates the modal from the page, so the dialog can use the standard `--sf-shadow-modal` shadow.

## Component placement

| Level | Components |
|:---|:---|
| Flat | Card at rest, site header at the top of the page, and bottom admin menu bar separated by a line |
| Raised | Hovered card link or card button, site header during scrolling, selected segment, pagination bar, insert button in a sortable list, slider arrows and dots, range slider thumbs, and featured icon |
| Overlay | Tooltip, popover, dropdown, submenu, context menu, country code picker, calendar, notification, table of contents, help indicator, profile picker, search, searchable field, feed navigation, overlay editors, and range slider value |
| Modal | Dialog (`sf-modal`), drawer (`sf-drawer`), mobile site header panel, and composition editor drawer |

## Apply elevation

Set the level with one [shadow utility](/en/utilities/shadows/element-shadow/): `shadow-flat`, `shadow-raised`, `shadow-overlay`, or `shadow-modal`. The [drop shadow utilities](/en/utilities/shadows/drop-shadow/) use the same level names. A [background utility](/en/utilities/background/background-color/) such as `bg-surface-card`, `bg-surface-popup`, or `bg-surface-popup-nested` also supplies the secondary text color for that surface. Pair it with the shadow, for example `bg-surface-popup shadow-overlay`. The legacy [`elevation-N` classes](/en/utilities/shadows/elevation/) work until January 1, 2027.

In project CSS, use a surface and shadow from the same level:

```css
.project-popup {
  background: var(--sf-surface-popup);
  box-shadow: var(--sf-shadow-overlay);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
}

.project-tile:hover {
  background: var(--sf-surface-raised);
  box-shadow: var(--sf-shadow-raised);
}
```

Rules:

- Use one of the four shadow roles. Avoid custom `rgb()` values, `color-mix`, or offsets in components.
- A card in the page flow uses `--sf-outline-variant` to mark its edge. A card link gains its shadow on hover.
- Open modal dialogs and drawers above a scrim.

## Customize shadows in a theme

Override the two shadow colors on the theme classes to change shadows without editing components. This example softens the key shadow in the light theme:

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-key-color: light-dark(var(--sf-black--alfa-12), var(--sf-black--alfa-28));
  }
}
```

You can also replace a level's entire shadow definition. All components using that level pick up the change:

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-overlay: 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-key-color);
  }
}
```

## See also

- [Surfaces](/en/guide/colour/surfaces/) — five surface placements, overlays, selection, and status.
- [Surfaces and their content](/en/guide/colour/colour-roles/#surfaces-and-their-content) — surface roles.
- [Contrast of neutral roles](/en/guide/colour/contrast/#contrast-of-neutral-roles) — secondary text on raised surfaces.
- [Elevation](/en/guide/size-and-type/borders-and-radii/#elevation) — choosing a level for an element.
- [Element shadow](/en/utilities/shadows/element-shadow/) and [Background color](/en/utilities/background/background-color/) — the utility references. See [Elevation](/en/utilities/shadows/elevation/) for legacy classes.
- [Custom project themes](/en/guide/colour/themes/#custom-project-themes) — overriding theme shadows.
