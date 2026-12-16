---
title: "Icons"
description: "Display a Material Symbols glyph with a size, weight, and color from the Framework scales."
profile: reference
---

# Icons

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.2]{variant=outline scheme=on-surface size=1/2}

An icon helps users recognize an action or section, such as a trash can for Delete or a gear for Settings. Place it beside a label or in a button with a familiar symbol. Use a [featured icon](/en/components/content/featured-icon/) to add a colored background.

## Example

:::example {id="components/icons/overview" label="Icon meaning"}
:::

## Markup

The example above shows the minimal markup: `<i class="sf-icon" aria-hidden="true">favorite</i>` is an element with class `sf-icon` containing a symbol name.

- Use a name from the Material Symbols catalog, written in Latin letters with `_`, such as `arrow_upward` or `check_circle`.
- Without a size class, the icon uses size `3`. Inside buttons, fields, and other components, the component sets the icon size.
- The icon inherits its text color (`currentColor`). Apply a color utility to the icon or its parent to change it.
- The Framework icon loader adds `sf-icon-loaded` when the font is ready. Until then the icon stays hidden to prevent its name from flashing on screen. Omit this class from hand-written markup.

## Variants

### Family

`sf-icon--rounded`, `sf-icon--sharp` • [Reference](#classes)

The default family is Outlined. Use `sf-icon--rounded` for Rounded, with rounded stroke ends, or `sf-icon--sharp` for Sharp, with sharp corners. Keep the same family throughout an interface.

:::example {id="components/icons/families" label="Icon families"}
:::

### Weight

`sf-icon--weight-thin` • [Reference](#classes)

Use `sf-icon--weight-thin`, `-extra-light`, `-light`, `-regular` (default), `-medium`, `-semi-bold`, or `-bold` to set stroke weight. Choose a weight close to that of the adjacent text.

:::example {id="components/icons/weights" label="Icon weights"}
:::

### Fill

`sf-icon--filled` • [Reference](#classes)

Use `sf-icon--filled` for a filled symbol. A filled icon can indicate a selected state alongside an unselected outline, such as a saved favorite.

:::example {id="components/icons/fill" label="Outlined and filled icons"}
:::

### Size

Without a size class, an icon matches a size 1 button icon: 24 px, or 20 on phones. Classes `sf-icon--size-1/4` through `sf-icon--size-7` use the legacy icon scale. Sizes `1` through `4` match button sizes 1/3, 1/2, 1, and 2 (16, 20, 24, and 28 px on desktop). Other sizes drop one step on phones. This numbering remains the default until 2027-01-01.

:::example {id="components/icons/sizes" label="Legacy icon sizes"}
:::

The new icon sizes follow the control size scale. Set `data-sf-icon-scale="ladder"` on a region or on `<html>`. Classes `sf-icon--size-1/3`, `1/2`, `1`, `2`, and `3` give 16, 20, 24, 28, and 36 px. Phones and compact regions drop each size by one step (12, 16, 20, 24, and 28), keeping every step distinct. The optical size follows the icon size.

:::example {id="components/icons/ladder" label="Size scale"}
:::

An inline icon sits at the center of the line without increasing its height. The gap between an icon and its label is 12 px (`gap-1/2`), or 8 px on phones and in compact regions. Inside running text, the gap between an icon and a word is 4 px.

### Color

Use color utilities: `color-on-surface` for primary text, `color-on-surface-variant` for secondary text, `color-primary` for an accent, and `color-success`, `color-warning`, and `color-error` for statuses.

:::example {id="components/icons/color" label="Icon colors"}
:::

### Rotation

`sf-icon--rotate-315` • [Reference](#classes)

`sf-icon--rotate-45` through `sf-icon--rotate-315` rotate the symbol around its center in 45° increments, so one arrow can point in any direction.

:::example {id="components/icons/rotation" label="Icon rotations"}
:::

## Accessibility

- Hide an icon next to text with `aria-hidden="true"`.
- Give a meaningful icon without a label `role="img"` and a short `aria-label`. Hide an icon inside a button and give the button the accessible name.
- Communicate status with adjacent text or an accessible name as well as icon color.
- On right-to-left pages, the Framework mirrors directional symbols such as arrows, chevrons, Send, and Undo. Override this behavior with `data-mirror="off"`, `"on"`, or `"auto"` on the icon.
- In dark themes icons use slightly thinner strokes (GRAD axis −25) to compensate for light strokes appearing heavier against a dark background.

## JavaScript

The Loader finds icons on the page and requests a font containing only the required symbols from the icon service. Each request returns one font covering every icon found so far. An icon that arrives with later data, such as a tree node icon or server-provided menu item, requires another request. Declare anticipated icons in advance to include them in the first request.

```html
<script>
  window.SF_BOOT_CONFIG = {
    icons: {preload: ['article', 'library_books', {icon: 'star', filled: true}]},
  };
</script>
```

Each entry is an icon name or a `{icon, weight, filled, grade, opticalSize, type}` object. Components that discover icons at runtime pass the same kinds of entries to `SF.Loader.preloadIcons([...])`.

While the font loads, the page root has `data-sf-icons="subset-pending"` and icons stay hidden. The Loader manages both this attribute and `sf-icon-loaded`. Do not set them manually.

### Without the icon service

The icon service speeds up loading. To use an alternative configuration, set one of the following options before `core.js` so the Loader reads it at startup.

```html
<script>
  window.sfPath = '/fw/';
  window.SF_BOOT_CONFIG = {icons: {enabled: false}};
</script>
```

- `icons.enabled = false` disables subsetting and skips both the request and the wait for `subset-pending`. The icon stylesheet loads the full Material Symbols font bundled in `<sfPath>/component/icons/fonts/`. This configuration works offline. The full font is about 409 KB. An icon receives `sf-icon-loaded` and appears once the font loads, so ligature text such as `error` or `upload_file` never flashes. The same marking applies to icons added later and to `<sf-icon>`.
- `icons.subsetHost = 'https://icons.example.com'` uses the same mechanism with your own subsetting service.
- `icons.fallbackFonts = {outlined, rounded, sharp}` (or `icons.fallbackFontUrl` for a single font) sets the location of full fonts stored outside `<sfPath>/component/icons/fonts/`.
- `icons.staticSubset = {icons: [...], weights, fill, grade, optical_size, type}` supplies a build-time icon list. The Loader makes one request for exactly those icons without scanning the page. This option still requires access to the service.

The distribution contains the fonts referenced by the local paths: `component/icons/fonts/MaterialSymbols-Outlined.woff2` and two OTF files for `rounded` and `sharp`.

## Classes

| Item | Classes |
|:---|:---|
| Block | `sf-icon` |
| Parts | `sf-icon-bold`, `sf-icon-extra-light`, `sf-icon-filled`, `sf-icon-light`, `sf-icon-loaded`, `sf-icon-medium`, `sf-icon-regular`, `sf-icon-rounded`, `sf-icon-semi-bold`, `sf-icon-shape`, `sf-icon-solid`, `sf-icon-thin` |
| Modifiers | `sf-icon--filled`, `sf-icon--rotate-135`, `sf-icon--rotate-180`, `sf-icon--rotate-225`, `sf-icon--rotate-270`, `sf-icon--rotate-315`, `sf-icon--rotate-90`, `sf-icon--rounded`, `sf-icon--sharp`, `sf-icon--weight-bold`, `sf-icon--weight-extra-light`, `sf-icon--weight-light`, `sf-icon--weight-medium`, `sf-icon--weight-regular`, `sf-icon--weight-semi-bold`, `sf-icon--weight-thin` |
| Sizes | `sf-icon--size-1`, `sf-icon--size-1/2`, `sf-icon--size-1/3`, `sf-icon--size-1/4`, `sf-icon--size-2`, `sf-icon--size-3`, `sf-icon--size-4`, `sf-icon--size-5`, `sf-icon--size-6`, `sf-icon--size-7` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These variables are the component’s public styling interface. Renames and removals require advance notice in the change log, just like attribute changes. The Framework leaves them unset, so you can define them on the component (`.sf-icon`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence to keep those states visible.

| Variable | Description | Default |
|:---|:---|:---|
| `--sf-icon-color` | Symbol color unless the surrounding component supplies its own. Buttons, fields, and menus set colors for their icons. Otherwise, `currentColor` applies. | `currentColor` |
| `--sf-icon-glyph-size` | Font size, width, and height of the symbol. | `var(--sf-icon-size-3)`, depending on the size |
| `--sf-icon-weight` | Font weight axis (wght), from 100 to 700. | `var(--sf-weight--regular)`, depending on weight |
| `--sf-icon-fill` | Font fill axis (FILL): 0 for outline, 1 for solid. | `0`, depending on filled |
| `--sf-icon-line-height` | Inline block for the symbol. | `1` |

```css
.sf-icon {
  --sf-icon-color: currentColor;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change with any release, so leave them unset in project code. Defaults come from the base block rule (`.sf-icon`). Only modifiers set variables that have no default.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-icon--fill` | `0` | `font-variation-settings` |
| `--sf-icon--font-family` | Unset. Set by modifiers, for example `:root[data-sf-icons=subset-pending] .sf-icon`: `"Material Symbols Outlined Subset"` | `font-family` |
| `--sf-icon--font-size` | Unset. Set by modifiers, for example `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `font-size`, `width`, `inline-size` |
| `--sf-icon--grade` | Unset. Set by modifiers, for example `.theme-dark`: `-25` | `font-variation-settings` |
| `--sf-icon--height` | Unset. Set by modifiers, for example `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `height`, `vertical-align` |
| `--sf-icon--ladder-1` | Unset. Set by modifiers, for example `[data-sf-icon-scale=ladder]`: `var(--sf-c0)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-2` | Unset. Set by modifiers, for example `[data-sf-icon-scale=ladder]`: `var(--sf-c2)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-3` | Unset. Set by modifiers, for example `[data-sf-icon-scale=ladder]`: `var(--sf-c4)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--line-height` | `1` | `line-height` |
| `--sf-icon--optical-size` | Unset. Set by modifiers, for example `.sf-icon--size-1/4`: `20` | `font-variation-settings` |
| `--sf-icon--text-middle` | Unset. Set by modifiers, for example `:where(:has(> .sf-icon))`: `var(--sf-text--middle)` | `vertical-align` |
| `--sf-icon--weight` | Unset. Set by modifiers, for example `.sf-icon--weight-thin`: `var(--sf-weight--thin)` | `font-weight` |
| `--sf-icon--width` | Unset. Set by modifiers, for example `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `width` |

## See also

- [Featured icon](/en/components/content/featured-icon/)
- [Icon buttons](/en/components/actions/icon-buttons/)
- [Icons smart component](/en/smart/content/icons/)
