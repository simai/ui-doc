---
title: "Reference link"
description: "Show a link with a path, source, or other brief explanation."
profile: reference
---

# Reference link

:badge[sf-reference-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.3]{variant=outline scheme=on-surface size=1/2}

A reference link combines a link with a short explanation, such as a path, source, or record ID. The entire card is clickable. Use a regular [link](/en/components/navigation/link/) for inline text without an explanation.

## Example

:::example {id="components/reference-link/overview" label="Reference link with a path"}
:::

## Markup

The example above shows the minimal markup: inside `sf-reference-link`, place `sf-reference-link__main` containing an `sf-reference-link__icon` icon and `sf-reference-link__link` link, followed by the path or record number in `sf-reference-link__meta`. The legacy part names `sf-reference-link-left` and `sf-reference-link-text` also work.

- Use a native `<a href>`. Its click target extends across the entire card.
- The icon and explanation are optional. Mark a decorative icon with `aria-hidden="true"`.
- The component has no JavaScript of its own.

## Variants

### Size

`sf-reference-link--size-1/2` • [Reference](#classes)

Without a size class, the card fits a column. The path or record number aligns beneath the name in a single line of muted size 1/2 text. Long names wrap to two lines and end in an ellipsis. Use `sf-reference-link--size-1/2`, `--size-1`, or `--size-2` to put the link and explanation on one line with padding and typography matching fields of that size.

:::example {id="components/reference-link/sizes" label="Reference link sizes"}
:::

### Match the text line

`sf-reference-link--line-1/2` • [Reference](#classes)

Use `sf-reference-link--line-1/2`, `--line-1`, or `--line-2` to remove padding and keep the link on one line at the corresponding text line height, for example in text or a list.

:::example {id="components/reference-link/line" label="Match the text line"}
:::

### Borderless

`sf-reference-link--plain` • [Reference](#classes)

`sf-reference-link--plain` removes the border, background, and padding and fits the link to its text. Use it inside a record field or table cell that already has a frame. A second border could look like a separate control. Omit the arrow icon in this context.

:::example {id="components/reference-link/plain" label="Framed and borderless links"}
:::

### In running text

`sf-reference-link--inline` • [Reference](#classes)

Apply `sf-reference-link--inline` to the `<span>` root to place the link inside a sentence. It flows and wraps with the surrounding text, uses the same size, and has no border or padding. Place the icon and the first word of the name together in `sf-reference-link__start` with no space between them so the icon never sits alone at the end of a line. The inline name `sf-reference-link__label` is always underlined, and the number `sf-reference-link__number` uses muted text without wrapping. In a card or row the underline appears only on hover or keyboard focus. An inline link uses its visited color only inside `data-sf-visited="on"`.

:::example {id="components/reference-link/inline" label="Inline reference link"}
:::

## States

The card handles hover and pressed states by changing its background and border colors.

### Deleted or access denied

`sf-reference-link--gone` • [Reference](#classes)

If the record was deleted or the user lacks access, omit the link. Apply `sf-reference-link--gone` to the root, use `link_off` for the icon, and give the reason in `sf-reference-link__reason` after the name, such as “Deleted” or “Access denied.” Use a muted color for text and icon.

:::example {id="components/reference-link/gone" label="Deleted and inaccessible records"}
:::

### Disabled

Use `disabled` or `aria-disabled="true"` to mute the card. Replace `<a>` with a noninteractive element without `href`. The class alone does not prevent navigation.

:::example {id="components/reference-link/state-disabled" label="Disabled"}
:::

### Focus

When users tab to the link, the focus ring surrounds the whole card. The example applies `focus-visible` to the link, which the CSS handles like `:focus-visible`.

:::example {id="components/reference-link/state-focus" label="Focused reference link"}
:::

## Accessibility

- Write link text that describes the destination. A path in the explanation cannot replace an accessible name.
- For a new-tab link, add `rel="noopener"`, place `<i class="sf-reference-link__tab sf-icon" aria-hidden="true">arrow_outward</i>` after the text, and add the visually hidden `sf-reference-link__tab-words` text “(opens in a new tab)” for screen readers. The smart component adds this automatically.
- Omit `href` from a disabled link so it receives no focus.
- In high-contrast mode the focus ring uses the system highlight color.

## Classes

| Item | Classes |
|:---|:---|
| Block | `sf-reference-link` |
| Parts | `sf-reference-link-left`, `sf-reference-link-text`, `sf-reference-link__copy`, `sf-reference-link__icon`, `sf-reference-link__label`, `sf-reference-link__link`, `sf-reference-link__main`, `sf-reference-link__meta`, `sf-reference-link__number`, `sf-reference-link__reason`, `sf-reference-link__start`, `sf-reference-link__tab`, `sf-reference-link__tab-words` |
| Modifiers | `sf-reference-link--copy`, `sf-reference-link--gone`, `sf-reference-link--inline`, `sf-reference-link--line-1`, `sf-reference-link--line-1/2`, `sf-reference-link--line-2`, `sf-reference-link--plain` |
| Sizes | `sf-reference-link--size-1`, `sf-reference-link--size-1/2`, `sf-reference-link--size-2` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These variables are the component’s public styling interface. Renames and removals require advance notice in the change log, just like attribute changes. The Framework leaves them unset, so you can define them on the component (`.sf-reference-link`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence to keep those states visible.

| Variable | Description | Default |
|:---|:---|:---|
| `--sf-reference-link-background-color` | Resting card fill. Hover, pressed, and disabled states have their own fills. | `transparent` |
| `--sf-reference-link-border-color` | Resting card border. Hover and disabled states have their own borders. | `var(--sf-outline-variant)` |
| `--sf-reference-link-radius` | Card corner radius. | `var(--sf-radius--ui)` |
| `--sf-reference-link-link-color` | Link color. | `var(--sf-link)` |
| `--sf-reference-link-padding-inline` | Padding at the start and end of the card. Omitted for `plain`. | `var(--sf-space-1)`, depending on size, line mode, and appearance |
| `--sf-reference-link-padding-block` | Padding above and below the card content. Omitted for `plain`. | `var(--sf-space-1)`, depending on size, line mode, and appearance |
| `--sf-reference-link-gap` | Gap between the link and the following text. | `var(--sf-space-1)`, depending on size and line mode |

```css
.sf-reference-link {
  --sf-reference-link-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change with any release, so leave them unset in project code. Defaults come from the base block rule (`.sf-reference-link`). Only modifiers set variables that have no default.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-reference-link--accent` | `var(--sf-primary)` | `color` |
| `--sf-reference-link--background-color` | `var(--sf-reference-link-background-color, transparent)` | `background-color` |
| `--sf-reference-link--border-color` | `var(--sf-reference-link-border-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-reference-link--font-size` | Unset. Set by modifiers, for example `.sf-reference-link.sf-reference-link--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-reference-link--gap` | `var(--sf-space-1)` | `gap`, `padding-inline-end` |
| `--sf-reference-link--line-height` | Unset. Set by modifiers, for example `.sf-reference-link.sf-reference-link--size-1/2`: `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size`, `width`, `inline-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-inline-start` |
| `--sf-reference-link--link` | `var(--sf-link)` | `color` |
| `--sf-reference-link--main-gap` | Unset. Set by modifiers, for example `.sf-reference-link.sf-reference-link--line-1/2`: `var(--sf-space-1/4)` | `gap`, `padding-inline-start` |
| `--sf-reference-link--padding-block` | `calc((var(--sf-ui-3--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-px))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-reference-link--padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-end`, `inset-inline-end` |

## See also

- [Link](/en/components/navigation/link/)
- [Reference link smart component](/en/smart/content/reference-link/)
