---
title: "Border color"
description: "Set an element’s border color with a theme role that adapts to light and dark themes."
---

# Border color

The `border-{color}` classes set `border-color` using theme color roles. Use `border-outline-variant` for subtle dividing borders, `border-outline` for input borders, and accent or status roles for selection, errors, and success.

## Example

### Roles

Each sample shows a border color role, with the class underneath. `border-4` sets the width.

:::example {id="utilities/border/border-color" label="Border color roles"}
:::

### Subtle and surface colors

`-container` and `-transparent-overlay` produce pale borders in their respective role colors. Surface colors match the page background and look like cutouts against a filled area.

:::example {id="utilities/border/border-color-soft" label="-container, -transparent-overlay, and surface colors"}
:::

### States

A prefix applies the color only in the corresponding state. Hover over the input, then click inside it. Press and hold the button.

:::example {id="utilities/border/border-color-states" label="hover:, focus:, and active:"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `border-{value}` | `border-color: var(--sf-{value})` | `transparent`, `current`, `outline` |
| `border-outline-variant` | `border-color: var(--sf-outline-variant)` | — |
| `border-surface-{value}` | `border-color: var(--sf-surface-{value})` | `page`, `area`, `veil`, `inverse` |
| `border-{value}-container` | `border-color: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-{value}-container-strong` | `border-color: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-on-surface` | `border-color: var(--sf-on-surface)` | — |
| `border-on-surface-variant` | `border-color: var(--sf-on-surface-variant)` | — |
| `border-{value}` | `border-color: var(--sf-{value}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

For legacy class names and their replacements, see [How to update a project](/en/guide/connection/updating/#previous-class-names).

The other classes listed in the `utility-c17-legacy-palette-classes` changelog entry are deprecated and work until 2027-01-01. For new markup, choose the role closest in tone, such as `border-on-surface` ([How to update a project](/en/guide/connection/updating/)).

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: none; states: `active:`, `focus:`, `hover:`. Example: `active:border-transparent`.

The class and variable lists come from the release CSS and are updated with each release.

## Variables

These classes read the following theme tokens. Changing a token affects every class, component, and theme that uses it. Set it in the project theme for consistent results. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-surface-veil` | `light-dark(var(--sf-black--alfa-8), var(--sf-white--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-hue-outline` | Set by the theme |

## Usage

### Choosing a utility

| Use case | Class |
| :--- | :--- |
| Subtle card border or divider | `border-outline-variant` |
| Input border or prominent outline | `border-outline` |
| Selected element or focus | `border-primary` |
| Error, warning, success, or information | `border-error`, `border-warning`, `border-success`, `border-info` |
| Border matching the text | `border-current` |
| Cutout around an avatar on a filled background | `border-surface-area`, `border-surface-page` |
| Invisible border that reserves space | `border-transparent` |

Color classes need a border with a width. Set it with a [border width](/en/utilities/border/border-width/) class. The core `border` class adds a 1px `outline-variant` border. A color class overrides its color.

```html
<div class="border border-primary radius-surface p-3">Selected plan</div>
<input class="border-1 border-outline hover:border-on-surface-variant focus:border-primary">
```

### A border that preserves layout

For a border that appears only in a particular state, give the element a transparent border first to keep its size stable.

```html
<button class="border-2 border-transparent hover:border-primary">Plan</button>
```

## Limitations

- This family supports the `hover:`, `focus:`, and `active:` state prefixes. It has no viewport width prefixes.
- Assistive technology cannot infer status from a border color. Associate an invalid field with the text of its error message.

## See also

- [Border width](/en/utilities/border/border-width/)
- [Border style](/en/utilities/border/border-style/)
- [Border radius](/en/utilities/border/border-radius/)
- [Borders](/en/guide/size-and-type/borders-and-radii/#borders)
