---
title: "Flag"
description: "Display a country’s flag consistently across platforms using an image."
profile: reference
---

# Flag

:badge[sf-flag]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

A flag identifies a country in a phone field, country list, price, or address. Use an image for consistent rendering across platforms. The system font renders flag emoji, so their appearance varies or they may appear as two letters, as on Windows.

## Example

:::example {id="components/flag/overview" label="Country flags"}
:::

## Markup

The example above shows the minimal markup: an empty `<span class="sf-flag sf-flag--rect" data-country="ru">`.

- Set `data-country` to a two-letter ISO 3166-1 alpha-2 country code in either case. The script inserts the `<img>` image.
- Use `sf-flag--rect` or `sf-flag--circle` to select the asset and aspect ratio. The default is rectangular.
- Use `data-alt` to give the image a text alternative. Without it, the flag is decorative (see Accessibility).
- Use `data-lazy="false"` to load the file immediately. By default flags load as they approach the viewport so a long country list only requests nearby images.
- Set `data-flag-base` on the element or an ancestor to use a custom set. Match the Framework’s directory layout: `<base>/rect/<code>.svg`, `<base>/circle/<code>.svg`, and `<base>/index.json` listing codes for each shape. Without the attribute, the Framework runtime supplies the path.

## Variants

### Shape

`sf-flag--rect`, `sf-flag--circle` • [Reference](#classes)

Use `sf-flag--rect`, the default 28×20 rectangle, in fields, lists, and tables. Use the 24×24 circle `sf-flag--circle` alongside avatars. Circular flags have their own artwork: Nepal’s flag retains its shape and Singapore’s retains its crescent and stars. Select the shape through the class rather than `border-radius`. If the requested shape is missing for a code, the script uses the other shape and updates the class.

Each shape supports 247 codes. For 37 codes, the artwork comes from [flag-icons](https://github.com/lipis/flag-icons) under the MIT license, adapted to this set’s palette. Their circular versions are cropped from the rectangles. See the component’s `flags/index.json` for attribution.

:::example {id="components/flag/shapes" label="Rectangular and circular flags"}
:::

### Size

The public `--sf-flag-size` variable sets the height. The width follows the shape’s aspect ratio. By default a rectangular flag matches a size 1/2 text line (20 px, or 16 on phones and in compact regions). A circular flag matches a size 1 line (24 or 20 px). Choose a scale value such as `var(--sf-text-height-1)` and set the variable on the element or in your style layer. The legacy `--sf-flag--size` name is still supported.

:::example {id="components/flag/sizes" label="Flag sizes"}
:::

## States

### Without an image

Until a file loads or if no code is specified, the element reserves its dimensions with a neutral background to avoid layout shifts.

:::example {id="components/flag/state-empty" label="Flag without an image"}
:::

## Accessibility

- Without `data-alt`, the image has `aria-hidden="true"` and an empty `alt` so screen readers skip it. Use this when the country name or code appears alongside the image.
- Set `data-alt` to the country name only when the image conveys information on its own, for example next to a telephone calling code.
- Flags identify countries. One language can be used in several countries and one country can have several languages. Show the country name alongside a flag. In a language selector, show each language’s name in that language and apply `lang` to its label.
- Rounded corners and the thin border follow the theme. The `--sf-outline-variant` border keeps white flags visible on the page.

:::example {id="components/flag/accessibility" label="Flags with labels"}
:::

## JavaScript

The script initializes flags on page load and when new flags are inserted. The `SF.Flag` object becomes available with the component script, which the Loader loads when it finds `.sf-flag` on the page. The component emits no events.

- `SF.Flag.render(element)` redraws the flag. Call `render` after changing `data-country` or the shape because the script does not observe these changes.
- `SF.Flag.mount(element)` and `SF.Flag.mountAll(root)` initialize a flag or all flags inside `root`, respecting lazy loading.

`SF.flag` refers to the same object.

```js
const flag = document.querySelector('#phone-country');
flag.dataset.country = 'de';
SF.Flag.render(flag);
```

## Classes

| Item | Classes |
|:---|:---|
| Block | `sf-flag` |
| Modifiers | `sf-flag--circle`, `sf-flag--rect` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These variables are the component’s public styling interface. Renames and removals require advance notice in the change log, just like attribute changes. The Framework leaves them unset, so you can define them on the component (`.sf-flag`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence to keep those states visible.

| Variable | Description | Default |
|:---|:---|:---|
| `--sf-flag-size` | Flag height as a length from the scale (var(--sf-icon-size-3)). Width follows the aspect ratio. The default uses the artwork’s own height: 20 for a rectangle (28×20) and 24 for a circle. | `var(--sf-icon-size-2)` |
| `--sf-flag-radius` | Rectangle corner radius. A circle stays round when the variable is unset. | `var(--sf-radius--ui)` |
| `--sf-flag-outline-color` | Thin border that separates a white flag from a white page. | `var(--sf-outline-variant)` |
| `--sf-flag-outline-width` | Width of the border drawn inside the image edge. | `var(--sf-px)` |
| `--sf-flag-placeholder-color` | Placeholder fill while the flag image loads. | `var(--sf-surface-container)` |

```css
.sf-flag {
  --sf-flag-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change with any release, so leave them unset in project code. Defaults come from the base block rule (`.sf-flag`). Only modifiers set variables that have no default.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-flag--default-size` | Unset. Set by modifiers, for example `.sf-flag--circle`: `var(--sf-text-height-1)` | `--sf-flag--height` |
| `--sf-flag--height` | `var(--sf-flag-size, var(--sf-flag--size, var(--sf-flag--default-size, var(--sf-text-height-1/2))))` | `vertical-align`, `height`, `block-size`, `width`, `inline-size` |
| `--sf-flag--outline-color` | `var(--sf-flag-outline-color, var(--sf-outline-variant))` | `outline` |
| `--sf-flag--outline-width` | `var(--sf-flag-outline-width, var(--sf-px))` | `outline`, `outline-offset` |
| `--sf-flag--radius` | `var(--sf-flag-radius, var(--sf-radius--ui))` | `border-radius` |

## See also

- [Country calling code](/en/components/forms/country-code/)
