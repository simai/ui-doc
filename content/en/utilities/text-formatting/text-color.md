---
title: "Text color"
description: "Sets the text color using a theme role that adapts to light and dark themes."
---

# Text color

The `color-*` classes set text colors through theme roles. Use `color-on-surface` for text on a surface, accent and status roles such as `color-primary` and `color-error` for emphasis, and the corresponding on-color for text on a fill. Roles adapt to light and dark themes. For individual shades outside the roles, use the [static palette](/en/guide/colour/palettes/#static-palette).

## Example

### Text on a surface

Compare three text levels on a regular surface, text on an inverse surface, and two fixed colors. Switch the site theme to see the role colors change while the `-fixed` colors stay the same.

:::example {id="utilities/text-formatting/text-color" label="Text roles on a surface"}
:::

### Accent and status

Accent and status roles on a regular surface.

:::example {id="utilities/text-formatting/text-color-accent" label="Accent and status roles"}
:::

### Text on a fill

The `color-on-*` role provides a readable text color on its matching `bg-*` fill.

:::example {id="utilities/text-formatting/text-color-on-fill" label="color-on-* on a fill"}
:::

### Text and icons on a container

On a `bg-*-container` background, use `color-on-*-container` for text and `color-on-*-container-graphic` for icons.

:::example {id="utilities/text-formatting/text-color-on-container" label="color-on-*-container and -graphic"}
:::

### States

A prefix applies the color only in that state. Hover over the first example, focus the second with Tab or a click, then press and hold the third.

:::example {id="utilities/text-formatting/text-color-states" label="hover:, focus:, and active:"}
:::

### Special values

`color-inherit` and `color-current` take the parent color when the element has a color of its own, as a button does. `color-transparent` makes text invisible.

:::example {id="utilities/text-formatting/text-color-keywords" label="color-inherit, color-current, color-transparent"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `color-{value}` | `color: var(--sf-{value})` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{value}` | `color: var(--sf-on-{value})` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-surface-{value}` | `color: var(--sf-on-surface-{value})` | `fixed`, `variant`, `inverse`, `disabled` |
| `color-on-surface-inverse-fixed` | `color: var(--sf-on-surface-inverse-fixed)` | — |
| `color-on-{value}-container` | `color: var(--sf-on-{value}-container)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{value}-container-graphic` | `color: var(--sf-on-{value}-container-graphic)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

For previous class names and their replacements, see [Updating a project](/en/guide/connection/updating/#previous-class-names).

Other classes listed in the `utility-c17-legacy-palette-classes` changelog entry are deprecated and remain available until 2027-01-01. In new markup, use the role closest in tone, such as `color-on-surface`. See [Updating a project](/en/guide/connection/updating/).

[Conditions](/en/guide/utilities/conditions/). Screen width prefixes are unavailable. State prefixes are `active:`, `focus:`, and `hover:`, as in `active:color-transparent`.

The classes and variables come from the release CSS and update with each release.

## Variables

These classes read theme tokens. Changing a token affects every class, component, and theme style that uses it. Set it in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-on-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-on-primary` | `light-dark(var(--sf-white), var(--sf-primary-20))` |
| `--sf-on-primary-container` | `light-dark(var(--sf-primary-10), var(--sf-primary-90))` |
| `--sf-on-primary-container-graphic` | `light-dark(var(--sf-primary-50), var(--sf-primary-70))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-on-secondary` | `light-dark(var(--sf-white), var(--sf-secondary-20))` |
| `--sf-on-secondary-container` | `light-dark(var(--sf-secondary-10), var(--sf-secondary-90))` |
| `--sf-on-secondary-container-graphic` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-70))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-on-tertiary` | `light-dark(var(--sf-white), var(--sf-tertiary-20))` |
| `--sf-on-tertiary-container` | `light-dark(var(--sf-tertiary-10), var(--sf-tertiary-90))` |
| `--sf-on-tertiary-container-graphic` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-70))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-on-error` | `light-dark(var(--sf-white), var(--sf-error-20))` |
| `--sf-on-error-container` | `light-dark(var(--sf-error-10), var(--sf-error-90))` |
| `--sf-on-error-container-graphic` | `light-dark(var(--sf-error-50), var(--sf-error-70))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-on-warning` | `light-dark(var(--sf-white), var(--sf-warning-20))` |
| `--sf-on-warning-container` | `light-dark(var(--sf-warning-10), var(--sf-warning-90))` |
| `--sf-on-warning-container-graphic` | `light-dark(var(--sf-warning-50), var(--sf-warning-70))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-on-success` | `light-dark(var(--sf-white), var(--sf-success-20))` |
| `--sf-on-success-container` | `light-dark(var(--sf-success-10), var(--sf-success-90))` |
| `--sf-on-success-container-graphic` | `light-dark(var(--sf-success-50), var(--sf-success-70))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-info` | `light-dark(var(--sf-white), var(--sf-info-20))` |
| `--sf-on-info-container` | `light-dark(var(--sf-info-10), var(--sf-info-90))` |
| `--sf-on-info-container-graphic` | `light-dark(var(--sf-info-50), var(--sf-info-70))` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-hue` | set by the theme |
| `--sf-on-hue` | set by the theme |
| `--sf-on-hue-container` | set by the theme |
| `--sf-on-hue-container-graphic` | set by the theme |

## Usage

### Text on a surface

Regular body text on a surface has three levels:

| Class | Purpose |
|:---|:---|
| `color-on-surface` | body text |
| `color-on-surface-variant` | supporting text, such as explanations, captions, and metadata |
| `color-on-surface-inverse` | text on an inverse surface (`bg-surface-inverse`) |

```html
<article class="bg-surface-page">
  <h2 class="color-on-surface">Heading and body text</h2>
  <p class="color-on-surface-variant">Supporting description or metadata</p>
</article>
```

`color-on-surface-fixed` and `color-on-surface-inverse-fixed` stay the same when the theme changes. Use them on a background that also stays the same, such as a photo.

### Accent and status colors

`color-primary`, `color-secondary`, and `color-tertiary` apply accent roles. `color-success`, `color-warning`, and `color-error` apply status roles. `color-on-surface-disabled` colors text in a disabled element. Use `color-info` for informational messages.

Pair the text role with its background. Use `color-on-primary` on `bg-primary` and `color-on-primary-container` on `bg-primary-container`. This also works when a child element carries `color-on-primary`. On a strong `bg-<role>` fill, it takes the foreground color for that fill. Inline `code` on a colored badge automatically derives its text and background colors from the badge. Use the `-graphic` variant for icons and graphics on a container and the plain variant for text.

```html
<div class="bg-error-container p-2">
  <i class="sf-icon color-on-error-container-graphic" aria-hidden="true">error</i>
  <span class="color-on-error-container">Could not save</span>
</div>
```

### States

`hover:`, `focus:`, and `active:` change the color on hover, focus, and press. `focus:` applies whenever the element has focus, including after a click.

```html
<a class="color-on-surface hover:color-primary" href="/en/">Documentation</a>
```

## Limitations

- `color-secondary` is an accent role. Use `color-on-surface-variant` for supporting text.
- `--sf-surface-disabled` is an almost transparent fill color for a disabled element. Text using it is illegible. The disabled text color is `color-on-surface-disabled`.
- There is no built-in class for `--sf-on-surface-muted`. It is more subdued than `--sf-on-surface-variant`. To use this level, define a project class and check its contrast in both themes:

  ```css
  .color-on-surface-muted {
    color: var(--sf-on-surface-muted);
  }
  ```

- This family has no screen width prefixes. Text color stays the same across widths.
- Pair color with text or an icon to convey errors and success.

## See also

- [Color roles](/en/guide/colour/colour-roles/)
- [Colors and themes](/en/guide/colour/palettes/)
- [Background color](/en/utilities/background/background-color/)
