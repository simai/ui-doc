---
title: "Themes"
description: "Select light or dark mode, follow the system preference, and customize color roles in a project theme."
---

# Themes

Switch themes to change color role values while keeping the same markup. This page covers the built-in themes, the selection API, project customization, and the checks that keep themes consistent.

## Themes

A theme determines the values of color roles. The framework provides light and dark themes, and Core selects which one applies to the page.

### How a theme works

The `.theme-light` and `.theme-dark` classes select the CSS color scheme:

```css
.theme-light { color-scheme: light; }
.theme-dark  { color-scheme: dark; }
```

Each role has **one declaration** with the values for both themes side by side in `light-dark()`:

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
--sf-surface-page: light-dark(var(--sf-white), var(--sf-neutral-5));
```

With `color-scheme: light`, the browser uses the first value. With `dark`, it uses the second. Defining them together gives the role a value for both themes.

Scrollbars, native inputs, and checkboxes also follow `color-scheme`, so they match the framework theme.

### How a page selects its theme

Before the first render, Core selects a theme and sets the class on `<html>`:

1. If the `sf-theme` cookie holds an explicit preference of `light` or `dark`, use it.
2. Otherwise, follow the device's `prefers-color-scheme` setting and update the page whenever that setting changes.

The Loader manages selection. The example shows how to select dark mode, follow the system again, toggle the current theme, and listen for changes:

```js
SF.Loader.setTheme('dark');    // persist an explicit choice
SF.Loader.setTheme('system');  // follow the system again
SF.Loader.changeTheme();       // toggle between light and dark

window.addEventListener('sf-theme-change', (event) => {
  console.log(event.detail.theme, event.detail.preference);
});
```

The `detail` object on the `sf-theme-change` event contains:

| Field | Values | Meaning |
|:---|:---|:---|
| `theme` | `light`, `dark` | The theme currently displayed. |
| `preference` | `system`, `light`, `dark` | The user's choice. With `system`, there is no `sf-theme` cookie and the page follows the device. |

Core dispatches `sf-theme-change` once at startup with the initial values, then whenever the theme or preference changes. After startup, read both values from the Loader's read-only properties:

```js
SF.Loader.theme;            // 'light' or 'dark'
SF.Loader.themePreference;  // 'system', 'light', or 'dark'
```

Use a button with the `.sf-theme-button` class for a ready-made switch. To select a particular preference, set `data-theme` to `system`, `light`, or `dark`. The framework sets both `aria-pressed` and the visual `active` class:

- A button with `data-theme` is pressed when its value matches `preference`. The system button is pressed while there is no explicit choice.
- A button without `data-theme` toggles between light and dark. It is pressed when the page is dark.

Each button in a theme selection group is a separate toggle, so each uses `aria-pressed`.

To manage the theme in project code, disable automatic selection with `window.SF_BOOT_CONFIG = { theme: false }`. Include the theme class on `<html>` in the markup so the [color roles are declared](/en/guide/colour/design-tokens/#where-tokens-are-declared).

### A region with a different theme

Core's base `body` rule in `core.css` sets `--sf-surface-page` as the background and `--sf-on-surface` as the text color. A page with a theme on `<html>` already has its background. See [Layer contents](/en/guide/colour/cascade-layers/#layer-contents).

Apply a theme class to a region when, for example, a dark section appears on a light page. The class updates the roles and sets the region's text color to `--sf-on-surface`, so you can omit `color-on-surface`. **Set the region's background explicitly**:

```html
<section class="theme-dark bg-surface-page">
  Dark block on a light page
</section>
```

Without a local background, the page shows through translucent elements such as filled fields, code blocks, and tonal buttons. Light text from the dark theme would then sit on the light page.

For one element that needs a contrasting treatment in both themes, use the inverse pair `--sf-surface-inverse` and `--sf-on-surface-inverse`. Use the `-fixed` roles for colors that must stay fixed.

### Custom project themes

The [brand color field](/en/smart/forms/color/#brand-color) builds a theme from one brand color. It produces a CSS rule for your project layer with palette tones and their translucent variants. To create a custom theme, override primitives or roles in a [project cascade layer](/en/guide/colour/cascade-layers/#override-framework-values) loaded after `core.css`. Keep the compiled Core files intact. The following example shows three ways to customize the theme:

```css
@layer project {
  /* Custom palette: roles inherit it through primitive tokens. */
  :root {
    --sf-primary-40: #123456;
    --sf-primary-80: #9ab0c8;
  }

  /* Custom role for both themes. */
  .theme-light,
  .theme-dark {
    --sf-link: light-dark(#0057b8, #7fb3ff);
  }

  /* Or for one theme only. */
  .theme-dark {
    --sf-link: #7fb3ff;
  }
}
```

Rules:

- **Set primitives on `:root`.** The browser resolves `var()` before selecting a side of `light-dark()`, so both themes pick up the new tone.
- **Set color roles on the theme classes.** A nested theme region declares roles again on its own element, overriding an inherited value from `:root`.
- Customize surfaces, shadows, and boundaries through roles such as `--sf-surface-popup`, `--sf-shadow-key-color`, `--sf-shadow-overlay`, and `--sf-outline`.

### Additional themes

To add a muted, high-contrast, or tinted theme alongside light and dark, define a project class that sets `color-scheme`. Override primitives or roles for that class.

### See also

- [Where tokens are declared](/en/guide/colour/design-tokens/#where-tokens-are-declared) — where color roles take effect.
- [Override framework values](/en/guide/colour/cascade-layers/#override-framework-values) — why project CSS takes precedence.
- [Replace a palette](/en/guide/colour/palettes/#replace-a-palette) — define new brand tones.
- [Checks](#checks) — the `theme-owner` contract.
- [Changing the design](#changing-the-design) — customize component appearance.
- [Theme switcher](/en/components/tools/theme/) — the `.sf-theme-button` reference.

## How components and utilities use themes

Tokens, colors, and themes are shared across framework layers. Utilities, components, and smart components all read the same roles, so changing the theme updates them together.

### Framework layers and roles

**Utilities** expose roles as classes. For example, `color-primary` sets `color: var(--sf-primary)`, `bg-surface-container` applies a container fill, `border-outline` applies a control boundary, and `hover:bg-primary` sets a hover background. The classes pick up new values when the theme changes. See [Colors](/en/guide/utilities/values/#colors) and the utility reference.

**Components** reference roles through their own tokens. The `scheme` setting selects a role family, `status` selects a status family, and `appearance` selects a treatment within that family, such as a solid fill, container fill, or outline. The same appearance works across schemes and updates when the theme changes. See [Component structure](/en/guide/components/what-is/#how-a-component-is-built) and [Shared component settings](/en/guide/components/settings/#shared-component-settings).

**Smart components** render the same component classes and use the same tokens. See [Smart components](/en/guide/smart-components/).

**Cascade layers** determine precedence. For normal declarations, component geometry takes precedence over utilities, states take precedence over component overrides, and unlayered project rules take precedence over layered rules. See [Cascade layers](/en/guide/colour/cascade-layers/).

### How the pieces fit together

```text
palette (primitives, :root)
   └─ roles (theme classes, light-dark)
        ├─ component tokens → components and smart components
        └─ color, background, border, and height utilities
```

Choose the change according to its scope:

- For a brand change, update the palette.
- For a change in how a color is used, update the role.
- To change the structure of one smart component, supply a [project template](/en/guide/smart-components/markup/).

These changes use supported customization points and leave the component's implementation and internal variables alone. See [Changing the design](#changing-the-design).

### See also

- [Colors](/en/guide/utilities/values/#colors) — color utilities.
- [Component structure](/en/guide/components/what-is/#how-a-component-is-built) and [Shared component settings](/en/guide/components/settings/#shared-component-settings) — components and their options.
- [Smart components](/en/guide/smart-components/) — smart components and their templates.

## Checks

Contract tests in the framework source verify the color system. Projects can use the same requirements when customizing it.

| Contract | What it checks |
|:---|:---|
| `token-derivation` | Numeric design values originate in color primitives and the size scale. |
| `declared-tokens` | Every token read by compiled styles has a declaration. |
| `core-layer-order` | The cascade layer order appears first and is declared once. |
| `alpha-scale` | Opacity uses scale steps, each primitive is used, and its name matches its opacity. |
| `control-boundary`, `border-roles` | The control boundary uses `--sf-outline` with 3:1 contrast, and a disabled boundary is less prominent than an active one. |
| `disable-role` | Disabled roles have the expected values. |
| `muted-role` | Low-contrast roles are kept away from text intended for reading. |
| `icon-colour-roles` | Icons use one of three roles, and their color rule is inside a cascade layer. |
| `elevation-shadow`, `elevation-text` | Elevation pairs a surface with a shadow, and secondary text passes contrast checks at every level. |
| `theme-owner` | Theme selection, persistence, and the `sf-theme-change` event. |

### See also

- [Framework quality principles](/en/guide/standards/quality-principles/) and [Framework checks](/en/guide/standards/framework-checks/) — standards and tests.
- [Contrast](/en/guide/colour/contrast/) — contrast thresholds.
- [One scale](/en/guide/colour/transparency/#one-scale) — the opacity scale.

## Changing the design

A project can customize the framework at three levels. Choose the one that matches the scope of the change.

### Three levels of customization

| Level | What changes | How | Reference |
|:---|:---|:---|:---|
| Shared tokens | Appearance across components | Set shared radii, color roles, palette primitives, size steps, or typography. | [Palettes](/en/guide/colour/palettes/), [Color roles](/en/guide/colour/colour-roles/), [Project themes](#custom-project-themes), [The size scale](/en/guide/size-and-type/size-ladder/), [Typography](/en/guide/size-and-type/typography/), [Corner radii](/en/guide/size-and-type/borders-and-radii/#corner-radii) |
| Public component variables | Colors, borders, radii, or padding on one component | Use stable names with a single hyphen after the block name, such as `--sf-button-radius`. | [Component variables](/en/guide/components/what-is/#component-variables) and the customization variables listed in the component reference |
| Smart component template | Structure and styling of one smart component | Supply an external project template that preserves component behavior. | [Markup and templates](/en/guide/smart-components/markup/) |
| Internal component variables | Reserved for the implementation | Names such as `--sf-button--…` connect parts of a component internally. | [Component variables](/en/guide/components/what-is/#component-variables) |

### Shared tokens

Components read the same shared tokens, so changing a value updates their appearance consistently. This example reduces corner radii and changes the font throughout the interface using a [project layer](/en/guide/colour/cascade-layers/#override-framework-values):

```css
@layer project {
  :root {
    --sf-radius--ui: var(--sf-radius-1\/3);
    --sf-radius--surface: var(--sf-radius-1\/2);
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
  }
}
```

The radii reference scale steps. Similarly, change brand colors by [replacing palette tones](/en/guide/colour/palettes/#replace-a-palette) or overriding roles on [theme classes](#custom-project-themes).

### Smart component templates

If shared tokens cannot express the structure you need, load an external template. The component keeps its behavior, events, and state. The template changes the markup and its styles:

```html
<script>window.SF_SMART_TEMPLATE_PATH = '/assets/project/smart-templates';</script>
<sf-button template="compact"></sf-button>
```

The template is in `/assets/project/smart-templates/button/compact/index.js`, with `index.css` alongside it. See the [template module contract](/en/guide/smart-components/markup/#the-default-template-defines-the-markup).

### Rules

- Use shared tokens for design changes, choosing values from the scales and palette.
- Change a smart component's structure with an [external template](/en/guide/smart-components/markup/).
- Customize a single component through documented public variables such as `--sf-button-radius` or `--sf-badge-color`, where available.
- Leave internal component variables such as `--sf-button--…` and `--sf-input-field--…` to the component. Their names and structure can change. Shared [theme tokens](/en/guide/colour/all-tokens/) such as `--sf-focus--width` and `--sf-radius--ui` remain project customization points even though they contain double hyphens.
- Make changes in project styles. Avoid editing compiled files or increasing selector specificity to override component rules.
- If a missing variant would serve several projects, raise it as a framework requirement. See [Project component or utilities](/en/guide/components/examples-and-project/#project-components-and-utilities).

### See also

- [Override framework values](/en/guide/colour/cascade-layers/#override-framework-values) — the project layer.
- [Replace a palette](/en/guide/colour/palettes/#replace-a-palette) and [Custom project themes](#custom-project-themes) — project palettes and themes.
- [The size scale](/en/guide/size-and-type/size-ladder/), [Typography](/en/guide/size-and-type/typography/), and [Corner radii](/en/guide/size-and-type/borders-and-radii/#corner-radii) — shared dimensions and type.
- [Markup and templates](/en/guide/smart-components/markup/) — smart component templates.
