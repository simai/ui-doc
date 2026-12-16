---
title: "Surfaces"
description: "Choose backgrounds for pages, regions, cards, popups, and tooltips. Apply translucent layers for controls, interaction, selection, and status."
---

# Surfaces

Choose a background according to where the element appears: on the page, beside the main content, on a card, or in a popup. Each surface role adapts to light and dark modes and to the theme color. Control fills, hover highlights, disabled states, and modal backdrops are translucent so they can sit over different surfaces.

Use two rules:

- **Give the surface an opaque background** using one of the five placement roles.
- **Use a translucent layer over the surface**, with a step from the [opacity scale](/en/guide/colour/transparency/).

Framework components use these roles for their backgrounds. Use them for project components as well: the placement determines the background, text color, and shadow.

## Five surface placements

| Placement | Role | Utility | Examples | Shadow |
|:---|:---|:---|:---|:---|
| Page | `--sf-surface-page` | `bg-surface-page` | Main content, workspace, drawer content column | None |
| Region | `--sf-surface-area` | `bg-surface-area` | Sidebar, list beside a workspace, navigation rail, footer | None. Use a line at the edge. |
| Card | `--sf-surface-card` | `bg-surface-card` | Card, tile, or panel in the page flow | A border at rest. Use `--sf-shadow-raised` on hover for an interactive card. |
| Popup | `--sf-surface-popup` | `bg-surface-popup` | Menu, dropdown, popover, calendar, notification, dialog, or overlaid drawer | `--sf-shadow-overlay`, or `--sf-shadow-modal` for a modal |
| Inverse | `--sf-surface-inverse` | `bg-surface-inverse` | Short tooltip or dark chip on a light page | None |

Use `--sf-on-surface` for primary text and `--sf-on-surface-variant` for secondary text. Use `--sf-on-surface-inverse` on an inverse surface.

Two variants refine these placements. **Raised** (`--sf-surface-raised`) is for a hovered card, selected segment, or slider thumb. **Nested popup** (`--sf-surface-popup-nested`) is for a submenu opened from another menu. In dark mode each level above the page is lighter than the one below it. In light mode these surfaces match the page, with shadows and borders distinguishing the levels.

Compare the five placements in both themes: a region containing a section list, a page with a card, a menu, and a tooltip.

:::example {id="guide/colour/surfaces-places" label="Five surface placements"}
:::

In light mode the page, card, and popup are all white. Their `--sf-outline-variant` edges and shadows distinguish them. In dark mode shadows are less visible, so a lighter background indicates a higher level. Use **both the background and the shadow for that level**. See [Surfaces and shadows](/en/guide/colour/elevation/).

### Common mistakes

- Using a palette step such as `--sf-surface-2` through `--sf-surface-5` or `--sf-neutral-95` directly. A step carries no placement information and can give the wrong result in another theme.
- Giving a card nested inside a card another fill. Use a `--sf-outline-variant` edge and let the parent's background show through.
- Using a popup surface for a short tooltip. Use an inverse surface. If the content includes buttons or links, use a popover.

## Translucent layers over a surface

A translucent layer lets the underlying color show through. The same role can therefore work on a page, a card, or a popup menu.

| Layer | Opacity steps | Roles | Examples |
|:---|:---|:---|:---|
| Control fill | 16 / 20 / 24 | `--sf-surface-container`, `-hover`, `-active` | Filled field, neutral tonal button, tag |
| State layer | 4 / 8 / 12 | `--sf-surface-state-hover`, `-select`, `-active` | Hover, selection within a set, or press on an unfilled item such as a menu item or table row |
| Disabled | 12 for the fill, 80 / 48 for text | `--sf-surface-disabled`, `--sf-on-surface-disabled` | Disabled control fill and text |
| Scrim | 64 | `--sf-scrim-color` | Page behind a modal dialog or drawer |
| Glass over media | 48 / 64 / 80 | `--sf-surface-media`, `-hover`, `-active`. Class: `sf-surface-media`. | Captions and buttons over images or video |

A state layer can sit on a control fill. For example, a filled menu item gains a hover layer when the pointer moves over it. For secondary text on a fill or under a state layer, use `--sf-on-surface-container-variant`. Ordinary `--sf-on-surface-variant` on a dark card under a layer can fall below 4.5:1. See [Contrast](/en/guide/colour/contrast/).

:::example {id="guide/colour/surfaces-layers" label="State layers on three surfaces"}
:::

The same steps apply across placements and themes. The underlying neutral changes from gray in the light theme to near-white in the dark theme. This keeps rows similarly understated on a page, a card, and a menu.

### Scrims and glass

A modal dialog or drawer prevents interaction with the page behind it. Cover that page with the **scrim**, `--sf-scrim-color`, black at 64% opacity in both themes. The utility is `bg-scrim`. Place the dialog above the scrim on a popup surface with `--sf-shadow-modal`.

For captions and buttons over a photograph, use **glass**. The `sf-surface-media` class provides a blurred black background at 48% opacity, white text, and its own state layers. The photograph stays the same across themes, so the glass does too.

:::example {id="guide/colour/surfaces-scrim-glass" label="Scrims and glass"}
:::

Use the same scrim for dialogs, drawers, the mobile header menu, and search dialogs. The lightweight `--sf-surface-veil` (8%) is for dimming content and is unsuitable as a modal backdrop.

## Selected and current items

Use **`--sf-primary-container`** with `--sf-on-primary-container` text to mark the current section in a list, selected menu item, pill tab, selected chip, or selected calendar day. The role follows the theme color and stays visible across page, region, card, and popup surfaces. Compare the first example above.

The quieter `--sf-surface-state-select` (8%) marks items a user has picked within a set, such as a checked row or an item being dragged. The distinction between a selected fill and a hover fill is less pronounced in dark mode. Give the current navigation item a second cue such as bold text, a bar, or a checkmark.

## Status and accent colors

The seven roles `primary`, `secondary`, `tertiary`, `info`, `success`, `warning`, and `error` share the same pattern:

| Intensity | Background | Text | Border | States |
|:---|:---|:---|:---|:---|
| Subtle | `--sf-{role}-container` (plus `-hover`, `-active`) | `--sf-on-{role}-container` | `--sf-{role}-outline` | `--sf-{role}-state-hover`, `-select`, `-active` |
| Strong | `--sf-{role}` (plus `-hover`, `-active`) | `--sf-on-{role}` | — | — |

A subtle colored background is also a surface. Controls on it use its color family: `--sf-{role}-outline` for the border, `--sf-on-{role}-container` for text, and `--sf-{role}-state-hover` for hover. A neutral gray border can lose contrast on a tinted container. The role-specific border preserves it.

:::example {id="guide/colour/surfaces-colour" label="Status and accent colors"}
:::

## Match cutouts to their surface

Some details look like cutouts because they use the color beneath them. Examples include the ring around a badge or online indicator, the gap between overlapping avatars, the space around a switch thumb, and the background of a table frame. These parts read **`--sf-surface-place`**, which defaults to the page. The utilities `bg-surface-page`, `bg-surface-area`, `bg-surface-card`, `bg-surface-popup`, and `bg-surface-popup-nested` each set this variable, as do `bg-{role}`, `bg-{role}-container`, and the framework's popup components.

This example draws three overlapping circles with a `3px solid var(--sf-surface-place)` border. On each surface the border matches the background, creating a gap between circles.

:::example {id="guide/colour/surfaces-place-cutout" label="Cutouts match the surrounding surface"}
:::

A project component that sets its own background also declares its surface color:

```css
.project-panel {
  background-color: var(--sf-surface-card);
  --sf-surface-place: var(--sf-surface-card);
}
```

## Component backgrounds

Components follow the same rule as pages: choose an opaque surface for the placement, then apply translucent layers over it. This lets the same field, tag, or button work in a sidebar, on a page or card, and inside a popup without extra configuration.

| Component or state | Background | Details |
|:---|:---|:---|
| Outlined field, dropdown trigger, text area | Transparent | The outline defines the shape, and the placement supplies the background. |
| Filled field | `--sf-surface-container`, or `--sf-surface-container-hover` on hover | The translucent fill adapts to the surface. |
| Segmented control track, progress track, skeleton | Container fill | Adapts to the surface. |
| Selected segment indicator | Raised surface with a shadow in light mode, `--sf-surface-container-active` over the track in dark mode | The indicator stays lighter than the track. |
| Tag, tonal button, badge | Container fill, or a subtle status fill for a status variant | — |
| Selected pill tab, pressed button, selected list item | `--sf-primary-container` | Shared selection role. |
| Current navigation menu item | Stronger `--sf-primary-container-active` and a semibold label | Distinct from both the panel and hover state. |
| Hovered menu or list row | `--sf-surface-state-select` | Visible on every surface and quieter than selection. |
| Table row stripe or hover | `--sf-surface-state-hover`. A checked row uses `--sf-surface-state-select`. | — |
| Checkbox, switch, or radio button box | `--sf-surface-place` | The cutout matches its background. |
| Code, accordion, neutral message, inset within a card | Container fill | One role for inset content. |
| Card | Card surface. Inside a card or dialog, use only a `--sf-outline-variant` edge. | Nesting needs no additional background. |
| Open list, menu, popover, notification, dialog | `--sf-surface-popup` | — |
| List or menu opened from a dialog or menu | `--sf-surface-popup-nested` | Lighter than its parent in dark mode. |
| Short tooltip | `--sf-surface-inverse` | — |
| Disabled element | `--sf-surface-disabled` | — |

### Insets inside cards

A total, group of related fields, or set of conditions can share an inset within a card. Use `--sf-surface-container` with `--sf-radius--ui`. The subtle neutral tint distinguishes the inset from the card in either theme. Use outlined fields within it so their boundaries remain visible. A solid region fill can disappear in a sidebar or look like a deep recess on a dark card.

### On a colored surface

A subtle colored background such as `bg-primary-container` adapts container fills and state layers to its own hue. A filled field, tag, or segmented track appears in the same hue at higher opacity. A strong colored background such as a `bg-primary` header also adapts the neutral and accent roles. Filled buttons, checked boxes, and active switches use the surface's foreground color, producing, for example, a white button on a blue header. An opaque card, menu, or notification inside the colored area restores the usual theme text color.

### Density

Compact density changes dimensions. Component background colors stay the same at normal and compact density.

## Choose a background

1. **Main content:** use `--sf-surface-page`.
2. **Column beside the content**, such as a list, navigation area, or rail: use `--sf-surface-area` with a `--sf-outline-variant` divider.
3. **Independent block in the page flow:** use `--sf-surface-card` with a `--sf-outline-variant` edge. Add a shadow for a hovered card link.
4. **Temporary popup:** use `--sf-surface-popup` with `--sf-shadow-overlay`. For a modal dialog or drawer, use `--sf-shadow-modal` and the `--sf-scrim-color` backdrop.
5. **Short tooltip:** use `--sf-surface-inverse`.
6. **Control or pointer feedback:** use a translucent control fill, state layer, or disabled role over the surface.
7. **Selected or current item:** use `--sf-primary-container`.
8. **Status message:** use a subtle `--sf-{role}-container` background with controls in the same role's color family.

If none of these placements fits, request a placement from the framework team before introducing a new shade.

## Names

Background roles use the pattern **role, variant, state**. Names describe purpose rather than a numbered scale step.

| Part | Examples |
|:---|:---|
| Placement role | `--sf-surface-page`, `--sf-surface-card`, `--sf-surface-popup` |
| Variant | `--sf-surface-popup-nested`, `--sf-on-surface-card-variant`, `--sf-primary-container-strong` |
| State | `--sf-surface-state-hover`, `--sf-surface-container-active`, `--sf-surface-disabled` |
| Border in the role's hue | `--sf-primary-outline`, `--sf-error-outline` |

Legacy names, including numbered levels such as `surface-0`, elevation classes, `-transparent-*` suffixes, `outline-{role}`, and `disable`, remain aliases until January 1, 2027. Replace `elevation-N` with a surface and shadow class pair. See [New shadow names](/en/guide/connection/updating/#new-shadow-names) and the changelog-derived [legacy variable names](/en/guide/connection/updating/#previous-variable-names).

## See also

- [Surfaces and shadows](/en/guide/colour/elevation/) — shadows by placement and modal scrims.
- [Transparency](/en/guide/colour/transparency/) — opacity steps and the three families.
- [Color roles](/en/guide/colour/colour-roles/) — available roles and their purposes.
- [Contrast](/en/guide/colour/contrast/) — thresholds and measurements for secondary text.
- [Background color](/en/utilities/background/background-color/) — the `bg-*` utility reference.
