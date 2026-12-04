---
title: "Color roles"
description: "Color roles identify what a color is used for and map it to a palette tone in each theme."
---

# Color roles

Color roles specify what a color does and select a palette tone for each theme. Components can use the same role in light and dark themes.

## What is a color role?

A **color role** is a token named for its purpose, such as the primary accent, an area background, text on an error background, or a border.

Components and utilities use roles for color. A button requests `--sf-primary` and the theme supplies the tone.

Hover, selection, and pressed states have dedicated roles, including `-hover`, `-active`, and `-state-*`. Apply them with a standard CSS property or utility.

## Roles, on-colors, and containers

Each accent or status color has a **family of roles**. The same pattern applies to `primary`, `secondary`, `tertiary`, `success`, `warning`, `error`, and `info`. The table shows the `primary` family.

| Role | Purpose | Light theme | Dark theme |
|:---|:---|:---|:---|
| `--sf-primary` | Solid accent fill, text, and icons | Tone 40 | Tone 80 |
| `--sf-primary-hover` / `-active` | Accent on hover / press | 35 / 30 | 85 / 90 |
| `--sf-on-primary` | Text and icons on `--sf-primary` | White | Tone 20 |
| `--sf-primary-container` | Subtle accent background | Tone 50 at 12% | Tone 50 at 24% |
| `--sf-primary-container-hover` / `-active` | Container on hover / press | 16% / 20% | 28% / 32% |
| `--sf-on-primary-container` | Text and icons on the container | Tone 10 | Tone 90 |
| `--sf-on-primary-container-graphic` | Large graphics on the container | Tone 50 | Tone 60 |
| `--sf-primary-state-hover` / `-select` / `-active` | State layer over any surface | Tone 50 at 4 / 8 / 12% | Tone 90 at 4 / 8 / 12% |
| `--sf-primary-container-strong` | Stronger accent overlay | Tone 50 at 24% | Tone 90 at 24% |
| `--sf-primary-outline` | Accent border | Tone 50 | Tone 60 |

Use the role families as follows:

- **Pair the background and its content.** Use `--sf-on-primary` on `--sf-primary` and `--sf-on-primary-container` on `--sf-primary-container`. Each pair maintains contrast in both themes. A mismatched pair such as `--sf-on-surface` on `--sf-primary` may pass in only one theme.
- **Choose the emphasis.** Use a solid accent fill for the main action on a screen. Use a container for a tonal button, status badge, or selected row.
- **Containers are translucent.** Tone 50 blends with the surface underneath, so the container remains visible on a white page, a gray background, or a raised panel. See [Opacity](/en/guide/colour/transparency/).
- **The dark theme selects its own tones.** The solid accent gets lighter (tone 80) and the text on it gets darker (tone 20). This pairing keeps the text legible.

Buttons use the roles as follows:

| Button style | Background | Text and icon |
|:---|:---|:---|
| Filled (`default`) | `--sf-primary` | `--sf-on-primary` |
| Tonal (`tonal`) | `--sf-primary-container` | `--sf-on-primary-container` |
| Outlined (`outline`), `ghost` | Transparent | `--sf-primary` |
| Disabled filled or tonal | `--sf-surface-disabled` | `--sf-on-surface-disabled` |

The component's `scheme` setting selects the role family. For example, `scheme="primary"` uses the primary family and `scheme="on-surface"` uses neutral content colors. See [Component settings](/en/guide/components/settings/).

The swatches below use variables from the current release. Switch between light and dark themes in the documentation settings to see each background and its text change together.

:::example {label="Color pairs"}
```html
<div class="sf-doc-color-role-grid">
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-primary); --sf-doc-role-color: var(--sf-on-primary)">
        <strong>Primary</strong>
        <code>--sf-primary / --sf-on-primary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-secondary); --sf-doc-role-color: var(--sf-on-secondary)">
        <strong>Secondary</strong>
        <code>--sf-secondary / --sf-on-secondary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-tertiary); --sf-doc-role-color: var(--sf-on-tertiary)">
        <strong>Tertiary</strong>
        <code>--sf-tertiary / --sf-on-tertiary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-info); --sf-doc-role-color: var(--sf-on-info)">
        <strong>Info</strong>
        <code>--sf-info / --sf-on-info</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-success); --sf-doc-role-color: var(--sf-on-success)">
        <strong>Success</strong>
        <code>--sf-success / --sf-on-success</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-warning); --sf-doc-role-color: var(--sf-on-warning)">
        <strong>Warning</strong>
        <code>--sf-warning / --sf-on-warning</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-error); --sf-doc-role-color: var(--sf-on-error)">
        <strong>Error</strong>
        <code>--sf-error / --sf-on-error</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-page); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Surface 0</strong>
        <code>--sf-surface-page / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-container); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Surface Container</strong>
        <code>--sf-surface-container / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-inverse); --sf-doc-role-color: var(--sf-on-surface-inverse)">
        <strong>Surface Inverse</strong>
        <code>--sf-surface-inverse / --sf-on-surface-inverse</code>
    </div>
</div>
```
```css
.sf-doc-color-role-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  gap: 1rem;
}

.sf-doc-color-role {
  display: grid;
  gap: .5rem;
  padding: 1.25rem;
  border-radius: 1rem;
  color: var(--sf-doc-role-color);
  background: var(--sf-doc-role-background);
}

.sf-doc-color-role code {
  color: inherit;
  overflow-wrap: anywhere;
}
```
:::

## Accent roles

- **Primary** marks the most important action or a selected state. Limit primary accents to one or two per screen so they stand out.
- **Secondary** is a quieter relative of primary for repeated elements such as menu items, tabs, and buttons in lists.
- **Tertiary** contrasts with primary. Use it to distinguish an item while keeping the main action prominent. Visited links and code backgrounds also use tertiary.

Together, the three accents distinguish the main action (primary), frequent actions (secondary), and special cases (tertiary).

The illustration shows where primary and its foreground, on-primary, appear in an interface.

![Main button, selected tab, and the user's own chat message in the primary color](/en/guide/colour/assets/role-primary-usage.png){ratio=auto fit=contain}

## Status roles

- **Info** conveys information.
- **Success** indicates a successful result.
- **Warning** calls attention to a condition that needs review.
- **Error** indicates an error or a destructive action.

Status roles follow the same [family structure as accents](#roles-on-colors-and-containers). They correspond to the `status` values `info`, `success`, `warning`, and `error` in [component settings](/en/guide/components/settings/). The `neutral` status uses `--sf-neutral`, `--sf-on-neutral`, and `--sf-neutral-container`.

The [brand color](/en/smart/forms/color/#brand-color) changes the accent and neutral palettes. Status palettes use fixed hues. For example, `info` uses blue (`--sf-blue-50`), so information messages stay blue with any brand color.

A status conveys meaning. Apply the error role consistently to the border, message text, and icon so all three appear red. The framework contract checks for error icons that incorrectly use neutral gray.

These illustrations show the solid status color, its container, and its border in context.

![Error message, delete button, and error banner](/en/guide/colour/assets/role-error-usage.png){ratio=auto fit=contain}

![Discount label, warning banner, and battery indicator](/en/guide/colour/assets/role-warning-usage.png){ratio=auto fit=contain}

![Online status, payment confirmation, and success notification](/en/guide/colour/assets/role-success-usage.png){ratio=auto fit=contain}

## Surfaces and their content

A **surface** is a neutral background for a page, region, or panel. See [Surfaces](/en/guide/colour/surfaces/) for guidance on choosing a background.

| Role | Purpose |
|:---|:---|
| `--sf-surface-page`, `--sf-surface-area` | Page and adjacent area. The page is white in the light theme and uses the darkest tone in the dark theme. |
| `--sf-surface-card`, `--sf-surface-raised`, `--sf-surface-popup`, `--sf-surface-popup-nested` | Card, raised surface, popup, and nested popup. These match the page in the light theme and get progressively lighter in the dark theme. |
| `--sf-surface-2` … `--sf-surface-5` | Neutral steps used to build dark-theme surfaces. Components use the named surfaces. |
| `--sf-surface-container` (plus `-hover`, `-active`) | Translucent neutral background for a filled field or a neutral tonal button |
| `--sf-surface-inverse` | Inverse surface for tooltips and toasts. Dark in the light theme and light in the dark theme. |
| `--sf-surface-veil` | Light overlay of black or white at 8%. Use `--sf-scrim-color` behind a dialog or sheet. |
| `--sf-on-surface` | Primary text and icons |
| `--sf-on-surface-hover` / `-active` | Primary text on hover / press |
| `--sf-on-surface-variant` | Secondary text and utility icons |
| `--sf-on-surface-container-variant` | Secondary text on `--sf-surface-container`. Components with this background apply it automatically. |
| `--sf-on-surface-muted` | Lowest emphasis, reserved for disabled or decorative elements |
| `--sf-on-surface-inverse` | Text on the inverse surface |

Roles ending in `-fixed` (`--sf-on-surface-fixed`, `--sf-surface-inverse-fixed`, and `--sf-on-surface-inverse-fixed`) keep the same value in both themes. Use them for elements that intentionally retain their appearance.

**Surface levels serve two purposes.**

A *screen region* is fixed when you build the layout. **The closer the region is to the page's main content, the closer its surface should be to the page surface.**

| Region | Surface |
|:---|:---|
| Workspace | `--sf-surface-page` |
| Supporting panel, such as a list or sidebar | `--sf-surface-area` |
| Application chrome, such as an icon bar or navigation rail | `--sf-surface-area` with an `--sf-outline-variant` divider |

Within a region, a card uses `--sf-surface-card` and an `--sf-outline-variant` border. Give a nested card only a border, so secondary text retains sufficient contrast at any depth.

The example shows three regions, cards on the page, and a menu above them.

:::example {id="guide/fundamentals/surfaces" label="Surfaces in a layout"}
:::

In the dark theme, the page uses the darkest tone. The adjacent area is one step lighter, and surfaces above the page get lighter with elevation.

*Elevation* changes with state, for example when a menu or dialog opens. Each level pairs a [surface with a shadow](/en/guide/colour/elevation/). The dark theme uses `--sf-surface-2` through `--sf-surface-5` to build these surfaces. Assign named surfaces to screen regions.

![Page background, product card, keyboard, and results list showing surface roles](/en/guide/colour/assets/role-surface-usage.png){ratio=auto fit=contain}

**Three levels of text emphasis.** Use `on-surface` for primary content, `variant` for supporting information, and `muted` for disabled or purely decorative content. At about 3.2:1 in the light theme and 2.9:1 in the dark theme, `muted` has insufficient contrast for meaningful text or graphics. The contract checks that labels, hints, placeholders, and icons avoid it. The text color utilities are `color-on-surface` and `color-on-surface-variant`. See [Text color](/en/utilities/text-formatting/text-color/).

**Secondary text on a container.** In the dark theme, the translucent `--sf-surface-container` is lighter than the surface beneath it, so ordinary secondary text falls below 4.5:1. Use `--sf-on-surface-container-variant`. Tags, initial avatars, notifications, accordions, inputs, keycaps, toasts, and other components with this background set the role automatically. Inside them, `var(--sf-on-surface-variant)` already resolves to the correct value. The `bg-surface-container` utility sets the role in the same way as `bg-surface-card` and `bg-surface-popup`. In custom CSS, override the role as you would on a raised surface:

```css
.project-chip {
  background: var(--sf-surface-container);
  --sf-on-surface-variant: var(--sf-on-surface-container-variant);
}
```

### Paper and well

Use these roles to display a document inside the interface, such as an email, a page, or a print layout.

| Role | Light theme | Dark theme | Purpose |
|:---|:---|:---|:---|
| `--sf-paper` | White | White | Sheet on which the document appears |
| `--sf-on-paper` | `neutral-10` | `neutral-10` | Text on the sheet that is external to the document |
| `--sf-surface-well` | `neutral-95` | `neutral-5` | Recessed area around a canvas or sheet |
| `--sf-paper-primary` | `primary-40` | `primary-40` | Selection outline and other editor annotations on the sheet |
| `--sf-paper-outline` | `neutral-50` | `neutral-50` | Hover outline on the sheet |
| `--sf-paper-hover` | `primary-50` at 4% | `primary-50` at 4% | Highlight on the block under the pointer |
| `--sf-paper-select` | `primary-50` at 8% | `primary-50` at 8% | Highlight on the selected block |

**Paper keeps its color across themes.** Document colors are designed for white paper, so the sheet stays white and text stays dark. The `--sf-on-paper` and `--sf-paper` pair gives 17.2:1 in both themes. Keep interface controls on UI surfaces and use `--sf-on-surface` for interface text.

**The well appears recessed.** In the light theme, it sits one level below `--sf-surface-area`, and `--sf-shadow-raised` separates the white sheet from it. In the dark theme, the well uses the darkest tone, so the sheet stands out on its own. Text in the well, such as a preview width label, uses `--sf-on-surface` and `--sf-on-surface-variant`.

```html
<div style="background: var(--sf-surface-well); padding: var(--sf-space-3)">
  <iframe title="Email preview" style="background: var(--sf-paper); box-shadow: var(--sf-shadow-raised)"></iframe>
</div>
```

**Editor annotations on paper use light-theme colors.** A selection border, hover outline, or highlight needs to remain visible on the white sheet even when the editor uses the dark theme. Four `--sf-paper-*` annotation roles keep their light-theme values. On paper, `--sf-paper-primary` gives 6.5:1 and `--sf-paper-outline` exceeds 3:1. These roles work anywhere, including a host-page layer above an `iframe`. Within the sheet, `class="theme-light"` sets every role to its light-theme value, including control roles.

```js
// The host page overlay highlights the selected block on the canvas.
mark.style.outline = '2px solid var(--sf-paper-primary)';
mark.style.background = 'var(--sf-paper-select)';
```

## Interactive roles

Choose a state role according to whether the element has its own fill.

**For a filled element**, change the fill tone from `--sf-primary` to `--sf-primary-hover` on hover and `--sf-primary-active` on press. For a container, use `--sf-primary-container`, `--sf-primary-container-hover`, and `--sf-primary-container-active`.

**For an element without a fill**, such as a menu item, table row, or outlined button, place a translucent state layer over its surface.

| Role | State |
|:---|:---|
| `--sf-{role}-state-hover` | Hover |
| `--sf-{role}-state-select` | Marked item in a set, such as a checked row or an item being dragged |
| `--sf-{role}-state-active` | Pressed |

The translucent layer works on any underlying surface. For neutral elements, use `--sf-surface-state-*`. Selected and current items such as menu items, pill tabs, and chips use `--sf-primary-container` with `--sf-on-primary-container` text across components. See [Selected and current items](/en/guide/colour/surfaces/#selected-and-current-items).

## Borders

Neutral borders have **two distinct roles**.

- **`--sf-outline`** marks a control the user needs to **locate**, such as an input, text area, select, checkbox, radio button, switch, or outlined button. It must maintain a **3:1** contrast ratio against its surface. See [Contrast](/en/guide/colour/contrast/).
- **`--sf-outline-variant`** outlines a **region** or divides its contents, as in a panel, card, table, or row. Its subtle contrast (about 1.3:1 and 1.9:1) is sufficient for dividing space but too low for a control boundary.

Control borders communicate state through color. Hover uses `--sf-primary`, focus uses the `--sf-focus` ring, errors use `--sf-error`, and disabled borders use `--sf-outline-disabled`. See [Focus](/en/guide/size-and-type/focus/). The following example shows the input field rules:

```css
--sf-input-field--border-color: var(--sf-outline);          /* at rest */
--sf-input-field--border-color: var(--sf-primary);          /* hover */
--sf-input-field--border-color: var(--sf-error);            /* error */
--sf-input-field--border-color: var(--sf-outline-disabled);  /* disabled */
```

Colored borders such as `--sf-primary-outline` and `--sf-error-outline` follow the `--sf-{role}-outline` pattern. They use tone 50 in the light theme and 60 in the dark theme.

Filled controls such as tonal buttons and filled inputs use the fill, persistent label, and state to identify the control. They have no border.

Control borders meet the 3:1 threshold with 3.1:1 in the light theme and 4.1:1 in the dark theme. To increase contrast for all controls, set the shared role in your project CSS:

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-outline: light-dark(var(--sf-neutral-50), var(--sf-neutral-60));
  }
}
```

## Disabled state

| Role | Purpose |
|:---|:---|
| `--sf-surface-disabled` | Disabled element fill |
| `--sf-on-surface-disabled` | Disabled text and icon |
| `--sf-outline-disabled` | Disabled border |

When a control becomes disabled, replace any fill (`primary`, `primary-container`) with `surface-disabled`, any foreground (`on-primary`, `on-primary-container`) with `on-surface-disabled`, and any border with `outline-disabled`.

Apply these rules:

1. **Disabled takes precedence over checked or on.** A checked checkbox, selected radio button, or switch in the on position normally uses primary. Apply the disabled colors when the user can no longer change the value, so a locked control is visibly distinct from an interactive one.
2. **Use `--sf-surface-disabled` for the fill.** Its 12% opacity is sufficient for the background but too low for text. Use `--sf-on-surface-disabled` for the label and symbol.
3. **Keep the disabled border visible.** Reduce its emphasis while preserving the shape of the control.

![Unavailable catalog button, disabled cart row, and inactive form button](/en/guide/colour/assets/role-disable-usage.png){ratio=auto fit=contain}

WCAG exempts disabled controls from contrast requirements. The framework keeps disabled labels readable at about 3.1:1 in the light theme and 4.1:1 in the dark theme. This also keeps the check mark visible in a locked checkbox so users can read its value.

## Utility color roles

- **Link** uses `--sf-link` with `-hover`, `-active`, and `-visited` states. Links use primary tones and visited links use tertiary.
- **Focus** uses `--sf-focus` for the focus ring. The ring follows the primary palette, using `--sf-primary-50` in the light theme and `--sf-primary-90` in the dark theme. It uses a solid color to maintain the required 3:1 contrast. See [Focus](/en/guide/size-and-type/focus/) for ring width, offset, and drawing rules.
- **Mark** uses `--sf-mark` to highlight a text fragment, such as a search match or annotation. It uses translucent yellow at 24% opacity, with tone 50 in the light theme and tone 90 in the dark theme.
- **Code** uses `--sf-code`, a translucent tertiary tone, for the background of a code fragment.

![Focus ring on a form field and highlighted search matches in text and results](/en/guide/colour/assets/role-focus-mark-usage.png){ratio=auto fit=contain}

## Three icon color roles

An icon and its adjacent text are read together. Match the icon's emphasis to the text with one of these roles:

| Role | When to use it |
|:---|:---|
| `--sf-on-surface` | The icon conveys meaning alongside text in a heading, menu item, or action button. |
| `--sf-on-surface-variant` | The icon supports a utility action, such as dragging, closing, opening settings, showing a hint, or sorting a column. |
| `--sf-on-surface-disabled` | The element is disabled. |

Inside a colored control, use the control's text color for its icon, such as `--sf-on-primary` in a filled button or `--sf-error` in a field with an error. For an accent or status icon outside a control, use the solid accent or status role, such as `--sf-primary` or `--sf-error`.

Avoid the following roles for meaningful icons:

- `--sf-on-surface-muted` has too little contrast for meaningful graphics.
- `--sf-outline`, `--sf-outline-variant`, and `--sf-outline-disabled` define borders. Using them for icons would change the icons whenever a theme adjusts its borders.

By default an icon inherits `currentColor`, the surrounding text color. In project markup, apply a color utility to the icon or an ancestor:

```html
<div class="my-card-actions color-on-surface-variant">…</div>
```

The icon rule lives in `sf.base`, so `color-*` utilities can override it directly on the icon. Components pass icon color through the internal `--sf-icon--color` variable. Use the public utilities in project styles.

### Brand marks and inline SVG

For a single-color logo or brand mark in a header, apply `fill-*` and `stroke-*` utilities directly to the `<svg>` or its parts. For example, use `fill-primary` for an accent mark and `fill-on-surface` for a neutral one. The mark then follows the theme. See [Fill color](/en/utilities/svg/svg-fill-color/).

```html
<a href="/" aria-label="Home">
  <svg class="svg-3 fill-primary" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

Alternatively, set `fill="currentColor"` or `stroke="currentColor"` in the SVG and apply a `color-*` utility to the mark or its enclosing link. The mark inherits the text color.

Keep a multicolor logo's brand colors and check its contrast on the surface in both themes. Use the [brand fill utilities](/en/utilities/svg/svg-fill-brand/) for social media logos.

## See also

- [Opacity](/en/guide/colour/transparency/) lists opacity steps for roles.
- [All variables](/en/guide/colour/all-tokens/) lists role values in both themes.
- [Contrast](/en/guide/colour/contrast/) covers role contrast.
- [Focus](/en/guide/size-and-type/focus/) describes the focus ring.
- [Component settings](/en/guide/components/settings/) documents `scheme` and `status`.
