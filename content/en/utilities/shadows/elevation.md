---
title: "Elevation"
description: "The elevation classes are being retired on 2027-01-01. Replace each with a surface background and its shadow."
---

# Elevation

SIMAI Framework is retiring `elevation-{n}` after **2027-01-01**. Replace each old class with the surface background and shadow for its level. For example, use `bg-surface-popup shadow-overlay` in place of `elevation-2` or `elevation-3`. Until that date, the old class renders the same result as the pair. Use the pair in new markup.

Elevation describes where an element sits: flat on the page, raised, overlay, or modal. The level’s surface also sets the secondary text color. Use a surface and shadow pair for panels, menus, modals, and other layers above the content.

## Example

### Surfaces

Each panel lists its class pair underneath. Switch the site theme: the shadow indicates elevation in the light theme, and progressively lighter surfaces indicate it in the dark theme.

:::example {id="utilities/shadows/elevation" label="Four surface roles"}
:::

### Shadow without a surface

Compare `shadow-overlay` on the page surface with `bg-surface-popup shadow-overlay`. The panels look similar in the light theme. In the dark theme the panel with only a shadow blends into the background.

:::example {id="utilities/shadows/elevation-compare" label="Shadow alone and shadow with a surface"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `elevation-1` | `background-color: var(--sf-surface-card); box-shadow: var(--sf-shadow-raised); --sf-on-surface-variant: var(--sf-on-surface-card-variant)` | — |
| `elevation-2` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-3` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-4` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-5` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-0` | `background-color: var(--sf-surface-page); box-shadow: var(--sf-shadow-flat)` | — |

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: none.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-surface-card` | `light-dark(var(--sf-surface-page), var(--sf-surface-2))` |
| `--sf-shadow-raised` | `0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-card-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-surface-popup` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-overlay` | `0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-popup-nested` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-modal` | `0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-nested-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-shadow-flat` | `none` |

## Usage

### Choosing a utility

| Level | Classes | Surface | Shadow | Use |
| :--- | :--- | :--- | :--- | :--- |
| Flat | `bg-surface-page shadow-flat` | `--sf-surface-page` | `--sf-shadow-flat` | Return an element to page level |
| Raised | `bg-surface-card shadow-raised` | `--sf-surface-card` | `--sf-shadow-raised` | Raised element in the flow |
| Overlay | `bg-surface-popup shadow-overlay` | `--sf-surface-popup` | `--sf-shadow-overlay` | Menu, dropdown, popover, or tooltip |
| Modal | `bg-surface-popup-nested shadow-modal` | `--sf-surface-popup-nested` | `--sf-shadow-modal` | Dialog or drawer above a scrim |

The surface sets `--sf-on-surface-variant` to keep secondary text readable on a raised panel. Inside a colored block, `bg-surface-*` restores theme roles for elements on that surface. The old `elevation-{n}` class did not restore them. For the level of each component, see [Surfaces and shadows](/en/guide/colour/elevation/#component-placement).

```html
<!-- before -->
<div class="elevation-2 radius-surface p-2">Menu</div>
<!-- after -->
<div class="bg-surface-popup shadow-overlay radius-surface p-2">Menu</div>
```

The old names work until 2027-01-01. The `elevation-{n}` classes render these pairs: `0` uses `bg-surface-page shadow-flat`, `1` uses `bg-surface-card shadow-raised`, `2` and `3` use `bg-surface-popup shadow-overlay`, and `4` and `5` use `bg-surface-popup-nested shadow-modal`. Use the pair in new markup. See the migration table in [How to update a project](/en/guide/connection/updating/#new-shadow-names). The changelog entry is `utility-c20-elevation-former`.

### Elevation in custom CSS

Use the surface and shadow together for each level. A shadow alone does not show elevation in the dark theme.

```css
.project-panel {
  background: var(--sf-surface-popup);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
  box-shadow: var(--sf-shadow-overlay);
}
```

### Theme customization

Customize the level variables or the two shadow colors without changing components. For example, remove the overlay shadow in the dark theme, where the surface already indicates the level:

```css
@layer project {
  .theme-dark {
    --sf-shadow-overlay: none;
  }
}
```

## Limitations

- The `elevation-{n}` classes are being retired after 2027-01-01 (`utility-c20-elevation-former`). The `sf-upgrade` tool identifies them and suggests the pair. Replace them manually because each replacement takes two classes.
- The pair sets `background-color` and `box-shadow`. Other background color or shadow classes on the same element compete with those declarations.

## See also

- [Box shadow](/en/utilities/shadows/element-shadow/)
- [Surfaces and shadows](/en/guide/colour/elevation/)
- [Background color](/en/utilities/background/background-color/)
- [Borders](/en/guide/size-and-type/borders-and-radii/#borders)
