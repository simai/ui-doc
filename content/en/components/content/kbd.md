---
title: "Keyboard keys"
description: "Display a key or keyboard shortcut in instructions or tooltips."
profile: reference
---

# Keyboard keys

:badge[sf-kbd]{variant=outline scheme=on-surface size=1/2} :badge[1.7.1]{variant=outline scheme=on-surface size=1/2}

Show which key or combination to press using labels that look like keycaps, for example “Press `Ctrl` + `S`.” Use them in instructions, tooltips, and keyboard shortcut references.

## Example

:::example {id="components/kbd/overview" label="Key in running text"}
:::

## Markup

The example above shows the minimal markup: a semantic `<kbd>` element containing the key name. The component styles `<kbd>` without a class. Apply `sf-kbd` for the same appearance on another element.

- Put each key in a combination in its own `<kbd>`.
- For platform-dependent shortcuts, use one entry in `data-sf-shortcut` (`mod+k`). The component shows ⌘ on Mac and Ctrl elsewhere. Write individual key names as they appear on the keyboard, for example `Esc` and `Enter`.
- The Loader detects `<kbd>` on the page and loads the styles and script automatically.

## Variants

### Key combination

`sf-kbd--group` • [Reference](#classes)

There are three ways to write a combination. The simplest uses separate `<kbd>` elements with a “+” between them. To use the native HTML representation of combined keyboard input, nest the keys in `<kbd>`. The outer element drops its border and arranges the keys in a row with a small gap. Use `sf-kbd--group` for the same effect on an element without nested `<kbd>` elements.

:::example {id="components/kbd/group" label="Ways to write a key combination"}
:::

### Key combinations in text

`data-sf-shortcut`

In help text or a hint such as “Press … to search,” use the same syntax as the `shortcut` setting on buttons and fields. Put the shortcut in `data-sf-shortcut` on an empty `<kbd>`. The component renders the keys automatically: `mod` becomes ⌘ on Mac and Ctrl elsewhere. In text, the keys appear separately without “+.” Visually hidden key names in the page language (for example “Command K” and “Enter”) accompany the keycaps. Their visible labels are hidden from screen readers, so you can omit `aria-label`. The script loads only on pages containing such a `<kbd>`. The empty `<kbd>` stays hidden until populated.

:::example {id="components/kbd/shortcut" label="Shortcuts in text"}
:::

### Square key

`sf-kbd--square` • [Reference](#classes)

A single-character key, whether a letter, digit, or symbol such as `⌘`, is as wide as it is tall. Keys with words (`Esc`, `Enter`) fit the word. Give a symbol-only key a text name with `aria-label`.

:::example {id="components/kbd/square" label="Single-character keys and word keys"}
:::

### Contextual sizing

Keys take their size from their surroundings. In text, use one step below the text size. In a button or field, use one step below the control size. There is no separate size class.

| Context | Keycap / lettering |
|:---|:---|
| 16/24 text | 20 / 14 |
| 14/20 text | 16 / 12 |
| Size 1/3 and 1/2 buttons and fields | 16 / 12 |
| Size 1 buttons and fields | 20 / 14 |
| Size 2 buttons and fields | 24 / 16 |
| Size 3 buttons and fields | 28 / 20 |

The same rule applies on phones and at compact density using their respective scales. An inline key sits in the middle of the text line without making it taller.

:::example {id="components/kbd/sizes" label="Keys in three text sizes"}
:::

### In buttons and menus

`sf-kbd-join` • [Reference](#classes)

The appearance depends on the context.

| Context | Appearance | Appearance |
|:---|:---|:---|
| Page text | `key` | Keycap with a thin border and a defined bottom edge |
| Button or field | `cap` | Soft, borderless keycap tinted with the button’s text color, legible even on a filled button |
| Menu, select list, or tooltip | `plain` | Unboxed symbols in a muted color at the row label’s text size |

Override the contextual appearance with `appearance="key"`, `"cap"`, or `"plain"` on the key or group. The explicit appearance takes precedence.

In a button, place the shortcut after the label in the `sf-button-shortcut` part with `aria-hidden="true"`. The button exposes the shortcut via `aria-keyshortcuts`. Buttons show keycaps. Menus, select lists, and tooltips use unboxed symbols. The “+” sign belongs to `sf-kbd-join`: it is visible in menus and hidden between button keycaps.

:::example {id="components/kbd/places" label="Shortcut in a button and menu"}
:::

## Accessibility

- `<kbd>` identifies keyboard input to assistive technology. Applying `sf-kbd` to a different element supplies only the appearance.
- Screen readers may announce a symbol such as `⌘` or `⇧` inaccurately. Include the key name in words in instructions, for example by setting `aria-label="Command"` on the key element.
- Check that a documented shortcut works on the platform the instructions cover.
- In high-contrast mode the key border uses the system text color.

## Classes

| Item | Classes |
|:---|:---|
| Block | `sf-kbd` |
| Parts | `sf-kbd-join`, `sf-kbd-spoken` |
| Modifiers | `sf-kbd--group`, `sf-kbd--square` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These variables are the component’s public styling interface. Renames and removals require advance notice in the change log, just like attribute changes. The Framework leaves them unset, so you can define them on the component (`kbd`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence to keep those states visible.

| Variable | Description | Default |
|:---|:---|:---|
| `--sf-kbd-size` | Height and minimum width of the key, taken from the line height one step below its context. The context is the button or field size, a text class, or body text by default. | `var(--sf-text-height-1\/2)` |
| `--sf-kbd-padding-inline` | Horizontal padding around the lettering in a chip or keycap. | `var(--sf-space-1\/4)` |
| `--sf-kbd-gap` | Gap between keys in a combination rendered as chips or keycaps. | `var(--sf-space-1\/4)` |
| `--sf-kbd-font-size` | Key lettering size, one step below its context. The context is the button or field size, a text class, or body text by default. | `var(--sf-text-size-1\/2)` |
| `--sf-kbd-font-family` | Font for chips and keycaps. | `var(--sf-text--family)` |
| `--sf-kbd-radius` | Corner radius for chips and keycaps. | `var(--sf-radius--ui)` |
| `--sf-kbd-background-color` | Chip fill inside a button or field, blended with the surrounding text color. | `color-mix(in srgb, currentColor 8%, transparent)` |
| `--sf-kbd-color` | Key lettering inside a button or field uses the full surrounding text color for at least 4.5:1 contrast against the keycap in every `sf-button` variant. | `currentColor` |
| `--sf-kbd-border-color` | Keycap border and bottom edge in text. | `var(--sf-outline-variant)` |
| `--sf-kbd-plain-color` | Color of unboxed symbols in a menu or select list. | `var(--sf-on-surface-variant)` |

```css
kbd {
  --sf-kbd-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change with any release, so leave them unset in project code. Defaults come from the base block rule (`.sf-kbd`). Only modifiers set variables that have no default.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-kbd--inline-size` | Unset. Set by modifiers, for example `:where(kbd.sf-kbd--square, .sf-kbd.sf-kbd--square)`: `var(--sf-kbd--size)` | `width`, `inline-size` |
| `--sf-kbd--padding-inline` | Unset. Set by modifiers, for example `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))`: `var(--sf-kbd-padding-inline, var(--sf-space-1/4))` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-kbd--size` | Unset. Set by modifiers, for example `:where(kbd:not(.sf-kbd--group):not(:has(> kbd)), .sf-kbd:not(.sf-kbd--group))`: `var(--sf-kbd-size, var(--sf-kbd--step-size, var(--sf-text-height-1/2)))` | `margin`, `min-width`, `min-inline-size`, `height`, `block-size`, `--sf-kbd--inline-size` |
| `--sf-kbd--step-font-size` | Unset. Set by modifiers, for example `:where(button, [role=button], [role=combobox], [role=searchbox])`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-kbd--step-size` | Unset. Set by modifiers, for example `:where(button, [role=button], [role=combobox], [role=searchbox])`: `var(--sf-text-height-1/2)` | `--sf-kbd--size`, `line-height` |

## See also

- [Tooltips](/en/components/overlays-media/tooltip/)
