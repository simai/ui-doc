---
title: "Design tokens"
description: "Use named CSS variables to control how framework components and utilities look across themes."
---

# Design tokens

Design tokens supply the styling values used by framework components and utilities. Change a shared token to update the interface without editing individual components.

## What is a design token?

A **design token** is a named styling value expressed as a CSS custom property with the prefix `--sf-`. Examples include `--sf-primary`, `--sf-surface-page`, `--sf-space-2`, and `--sf-focus--width`.

A token names the value a design calls for. A button can request the primary accent, `--sf-primary`, without specifying a color such as `#005bbe`. The theme and project palette determine the actual color.

Tokens provide three benefits:

- **Shared updates.** Change a token to update every component that uses it.
- **Meaningful names.** A name such as `--sf-on-error-container` tells you where to use the color before you look up its value.
- **Reusable themes.** Keep the markup and token names the same across themes. Only the values change.

## Two sources of values

Numeric design values come from two sources:

1. **Color primitives** define palette tones and their translucent variants, such as `--sf-neutral-50` and `--sf-primary-50--alfa-12`.
2. **The size scale** defines dimension steps and the single-pixel value. See [Base unit and primitive scale](/en/guide/size-and-type/scales/#base-unit-and-primitive-scale) and [Proportional steps](/en/guide/size-and-type/scales/#proportional-steps).

Roles, component tokens, and utility tokens reference these sources. Replacing a palette or scale therefore affects every part that uses it.

Literals are allowed in these cases:

- A fallback inside `var()`, such as `var(--sf-black, #000)`. The literal is used only when the variable is unavailable.
- Zero, which has the same meaning on every scale.
- The `1000px` pill radius, intentionally large enough to produce fully rounded ends.

The `token-derivation` contract rejects tokens that define their own color or length outside the primitives and allowed exceptions.

## Three levels: primitive, role, and component token

Each level references the one before it.

| Level | What it holds | Example | Theme-dependent? |
|:---|:---|:---|:---|
| Primitive | A specific color or dimension | `--sf-primary-40`, `--sf-neutral-50--alfa-80` | No |
| Role (semantic token) | The purpose of a color or dimension | `--sf-primary`, `--sf-on-surface`, `--sf-outline` | Yes |
| Component token | A property of one component part | `--sf-button--background-color`, `--sf-icon--color` | Through its role |

A filled button in the primary accent uses all three levels:

```css
/* Primitive: defined on :root */
--sf-primary-40: #005bbe;

/* Role: both theme values are defined on the theme class */
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));

/* Component token: button styles */
.sf-button.sf-button--default.sf-button--primary {
  --sf-button--background-color: var(--sf-primary);
}
```

The component references a role, and the role references primitives. Change the level that owns the decision:

- **Primitives** define the colors themselves. Change these to update the brand palette.
- **Roles** define purpose and theme behavior. Change a role to adjust a rule, for example to make field borders less prominent.
- **Component tokens** let variants and states adjust the appearance of individual parts internally. They are outside the project customization interface.

**Which level should a project use?**

- Use **roles** in the interface and in project styles.
- Reference a primitive directly when configuring a theme or deliberately selecting a color that must stay fixed across themes.
- Customize the design using shared tokens. For deeper changes to a smart component, use its template. See [Changing the design](/en/guide/colour/themes/#changing-the-design).

## Naming conventions

A token's name tells you how to interpret it.

**Prefix.** Framework tokens start with `--sf-`. Give project tokens their own prefix, such as `--project-…`, so they remain distinct when the framework is updated.

**Single hyphens** join words within a name, as in `--sf-surface-container` and `--sf-on-primary-container`.

**Double hyphens** separate an owner from its property or variation.

| Name | Owner | Property |
|:---|:---|:---|
| `--sf-focus--color` | Focus ring | Color |
| `--sf-primary-50--alfa-12` | Tone 50 in the primary palette | 12% opacity |
| `--sf-button--background-color` | Button | Background color |
| `--sf-input-field--border-color` | Field part of an input | Border color |

**Numbers identify scale steps.** For colors, the number gives a palette tone (`-40`) or an opacity percentage (`--alfa-12`). For dimensions, it identifies a size step, as in `--sf-space-2` or `--sf-radius-1\/2`. Escape the slash when referencing a fractional step: `var(--sf-space-1\/2)`. Without the backslash the browser drops the invalid declaration.

**Role modifiers** recur across color families:

| Name fragment | Meaning | Example |
|:---|:---|:---|
| `on-` | Content such as text or icons on the role's background | `--sf-on-primary` |
| `-container` | Subtle fill in the role's hue for a small area | `--sf-error-container` |
| `-hover`, `-active` | The same role on hover or press | `--sf-primary-hover` |
| `-state-…` | Translucent state layer over a surface: `-hover`, `-select`, or `-active` | `--sf-primary-state-select` |
| `-strong` | Stronger veil in the role's hue | `--sf-primary-container-strong` |
| `-variant` | Lower-contrast version of a role | `--sf-on-surface-variant`, `--sf-outline-variant` |
| `surface-<level>` | Background for a specific location: `page`, `area`, `card`, `raised`, `popup`, or `popup-nested`. See [Surfaces](/en/guide/colour/surfaces/). | `--sf-surface-card` |
| `-inverse` | A pair that reverses light and dark | `--sf-surface-inverse` |
| `-fixed` | Value that stays the same across themes | `--sf-on-surface-fixed` |
| `-outline` | Border in the role's hue | `--sf-error-outline` |
| `-disabled` | Disabled element | `--sf-surface-disabled`, `--sf-on-surface-disabled` |

Translucent primitive names use the spelling `alfa`, as in `--sf-primary-50--alfa-12`. The [neutral alpha values](/en/guide/colour/transparency/#neutral-alpha-values) use `--sf-alpha-*`.

## Where tokens are declared

Core ships its tokens in `core.css`. Color primitives and roles, scale steps, shadows, and opacity values are in `sf.base`. Internal viewport variables are in `sf.tokens`. The base sizing units (`--sf-px`, `--sf-a0` through `--sf-i9`) and `z-index` steps are on `:root` outside a layer. See [Cascade layers](/en/guide/colour/cascade-layers/).

- **Color primitives** are declared once on `:root`, independently of the theme.
- **Color roles** are declared on the [theme classes](/en/guide/colour/themes/#themes), `.theme-light` and `.theme-dark`.
- **Component tokens** are declared in the component's own styles on its root selector or one of its parts.

**Color roles are available only where a theme class applies.** Normally Core sets the class on `<html>` (see [How a page selects its theme](/en/guide/colour/themes/#how-a-page-selects-its-theme)). If the Core script is absent or disabled, set a theme class in the markup. Otherwise color roles are undefined and components lose their colors.

The [All variables](/en/guide/colour/all-tokens/) reference is generated from built Core files and lists their defaults. The palette, size, and opacity primitives have separate references. For an exact release value, inspect `distr/core/css/core.css` in that distribution. Desktop values for responsive tokens are inside the desktop media query.

## Icon sizes

The scale for an icon depends on where it appears.

A **standalone icon**, such as a status symbol, marker, or decoration, uses `--sf-icon-size-*`. These sizes stay fixed across viewport widths.

| Token | Size | Token | Size |
|:---|---:|:---|---:|
| `--sf-icon-size-1/4` | 10 px | `--sf-icon-size-2` | 20 px |
| `--sf-icon-size-1/3` | 12 px | `--sf-icon-size-3` | 24 px |
| `--sf-icon-size-1/2` | 14 px | `--sf-icon-size-4` | 28 px |
| `--sf-icon-size-1` | 16 px | `--sf-icon-size-5` | 32 px |
| | | `--sf-icon-size-6` | 36 px |
| | | `--sf-icon-size-7` | 40 px |

An **icon inside a control**, such as a button, field, tag, or list item, follows the control's line height. Both the icon box and the glyph match that height, so the icon fits within one line without enlarging it. This example shows the rule for a size `1` button:

```css
.sf-button.sf-button--size-1 .sf-icon {
  --sf-icon--font-size: var(--sf-text-height-1);
  --sf-icon--height: var(--sf-text-height-1);
  --sf-icon--width: var(--sf-text-height-1);
}
```

At step `1` on a wide screen the standalone icon happens to match the font size. Text uses [responsive sizing](/en/guide/size-and-type/adaptive-sizing/), while the standalone icon scale stays fixed. On a narrow screen, step `1` text is 14 px with a 20 px line height, while `--sf-icon-size-1` remains 16 px. An icon inside a control follows line height so it shrinks with the text.

| Step `1` | Wide screen | Narrow screen |
|:---|---:|---:|
| Font size | 16 px | 14 px |
| Line height and icon inside a control | 24 px | 20 px |
| Standalone icon (`--sf-icon-size-1`) | 16 px | 16 px |

For icon colors, see [Three icon color roles](/en/guide/colour/colour-roles/#three-icon-color-roles).

## Other Core tokens

Core also defines the following families. Look up their defaults in [All variables](/en/guide/colour/all-tokens/).

- **Container widths:** `--sf-container-1--size-max` through `--sf-container-8--size-max`, from 60 to 112 rem. These apply from the `lg` breakpoint.
- **Element opacity:** `--sf-opacity-10` through `--sf-opacity-90`, from 10% to 90% in increments of 10.
- **Stacking order:** `--sf-z-index--1` (`-1`), `--sf-z-index-0` (`0`), and `--sf-z-index-1` through `--sf-z-index-9` (`10` through `90` in increments of `10`).

The `z-index` steps define relative order. Give them project-specific roles where useful, for example `--project-layer-modal: var(--sf-z-index-8)`.

## Use tokens in a project

**Choose a role for the intended purpose.** This note uses shared tokens for its background, text, and border:

```css
.project-note {
  background: var(--sf-surface-container);
  color: var(--sf-on-surface);
  border: var(--sf-px) solid var(--sf-outline-variant);
}
```

The note works in both themes and on different backgrounds without extra rules.

**Give project roles descriptive names and reference framework values:**

```css
:root {
  --project-card-radius: var(--sf-radius--surface);
  --project-card-gap: var(--sf-space-3);
}
```

The project name explains the purpose in your interface. Referencing a framework token keeps the value consistent when the framework is customized.

**Use existing steps.** For a new color, first look for a role with the right meaning. For opacity, use a step on the [transparency scale](/en/guide/colour/transparency/). Arbitrary values lack a semantic name and fail the token contracts.

**Where to override values:**

- Set primitives and sizing roles on `:root`.
- Set color roles on the theme classes. See [Custom project themes](/en/guide/colour/themes/#custom-project-themes).

Load project CSS after `core.css` and follow the [cascade layer order](/en/guide/colour/cascade-layers/) so the overrides take precedence. See [Changing the design](/en/guide/colour/themes/#changing-the-design) for which tokens to change.

## See also

- [Cascade layers](/en/guide/colour/cascade-layers/) — where tokens sit in the cascade.
- [All variables](/en/guide/colour/all-tokens/) — Core variables and defaults.
- [Color primitives and palettes](/en/guide/colour/palettes/) and [Color roles](/en/guide/colour/colour-roles/) — the color system.
- [Base unit and primitive scale](/en/guide/size-and-type/scales/#base-unit-and-primitive-scale) and [Proportional steps](/en/guide/size-and-type/scales/#proportional-steps) — sizing scales.
- [Checks](/en/guide/colour/themes/#checks) — token contracts.
- [Changing the design](/en/guide/colour/themes/#changing-the-design) — project customization.
