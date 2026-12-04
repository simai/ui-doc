---
title: "Link"
description: "Navigate to a page, section, or file with consistent link styling throughout the interface."
profile: reference
---

# Link

:badge[sf-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

A link leads to another page, a section of the current page, or a file. Use a [button](/en/components/actions/buttons/) to perform an action on the current page, such as saving, submitting, or opening a dialog.

## Example

:::example {id="components/link/overview" label="Inline link"}
:::

## Markup

The example above shows the minimum markup: a native `<a>` with the `sf-link` class, a real destination in `href`, and a label in `sf-link-content`.

- The `sf-link` block is an inline flex container. You can use it in a paragraph, and long labels wrap inside it.
- Put the label in `sf-link-content`.
- Place an icon (`<i class="sf-icon sf-link-icon" aria-hidden="true">`) before or after the label. Its height matches the link’s line height.
- The browser handles navigation without a link script.

## Variants

### Icon

An icon indicates the direction or type of navigation. Place a back arrow before the label and a forward arrow after it. The icon sits 4 px from the text and matches its line height: 24 px alongside 16/24 text and 20 px alongside 14/20 text. Always include a text label.

:::example {id="components/link/icon" label="Icons before and after the label"}
:::

### In text and navigation

Links in paragraphs are always underlined. The underline uses 48% of the link color at rest and the full color on hover or press. In navigation, menus, and tables (`<nav>`, `<menu>`, `role="navigation"`, `role="menu"`, `<table>`, and similar roles), the item label gains an underline on hover or keyboard focus.

:::example {id="components/link/places" label="Links in text and navigation"}
:::

### New tab

For a link with `target="_blank"`, the Framework adds an `arrow_outward` icon after the last word. The icon matches the font size (16 px for 16 px text), sits 4 px away, and stays with that word when the line wraps. Screen readers announce “(opens in a new tab)” in the page language. The Framework supplies both the announcement and the icon and removes the indicator if the link stops opening a new tab.

The Framework also monitors links added or changed later. Call `SF.newTabLink.refresh(root)` to update indicators under `root` immediately. Use `SF.newTabLink.opensNewTab(link)` to check whether the Framework treats a link as opening a new tab. Components manage their own new-tab indicators.

:::example {id="components/link/new-tab" label="Link that opens in a new tab"}
:::

### On a colored background

On a filled background such as `bg-primary`, the link inherits the surrounding text color. Its underline distinguishes it from the text.

:::example {id="components/link/on-color" label="Link on a filled background"}
:::

## States

The component applies `--sf-link-hover` on hover and `--sf-link-active` on press, with a full-color underline in both states. Visited links look like ordinary links by default. To enable a separate visited color, `--sf-link-visited`, set `data-sf-visited="on"` on a page region or on `<html>`.

### Disabled

If the destination is temporarily unavailable, remove `href` and add `aria-disabled="true"`. The link loses its underline and takes on the disabled text color. Without `href`, the `<a>` element cannot receive focus or navigate, and screen readers announce it as unavailable. The `disabled` class alone changes only the appearance. Explain nearby why the destination is unavailable.

:::example {id="components/link/disabled" label="Disabled"}
:::

### Focus

When the user tabs to a link, `:focus-visible` adds a 2 px focus ring in the focus color, with a 2 px offset and a 4 px corner radius. The example uses the `focus-visible` class, which the component styles like the pseudo-class.

:::example {id="components/link/state-focus" label="Focused link"}
:::

## Accessibility

- Name the destination in the label, such as “Pricing details.” Labels like “Here” and “Learn more” lack context when a screen reader announces links as a list.
- Hide decorative icons using `aria-hidden="true"`.
- The Framework marks links that open a new tab with an icon and a hidden screen reader announcement. Use the [file download component](/en/components/actions/download-file/) to identify a download.
- Enter activates the link. The component supplies the focus ring.
- Keep links in paragraphs underlined so users can distinguish them without relying on color.

## Classes

| Element | Classes |
|:---|:---|
| Block | `sf-link` |
| Parts | `sf-link-content`, `sf-link-icon`, `sf-link__content`, `sf-link__icon` |
| Modifiers | `sf-link--navigation` |

The class and variable lists come from the release stylesheet and are updated with each release.

## Variables

The component reads these internal variables, and modifiers set their values. Their names and behavior can change. Use shared tokens to style a project and the template to customize a smart component in depth (see [Component variables](/en/guide/components/what-is/#component-variables)). Defaults come from the base rule (`.sf-link`). Only modifiers set variables without defaults.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-link--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-link--color` | `var(--sf-place--ink, var(--sf-link))` | `color` |
| `--sf-link--gap` | `var(--sf-gap--icon-inline, var(--sf-space-1/4))` | `gap`, `margin-inline-start` |
| `--sf-link--text-decoration` | `underline` | `text-decoration-line` |
| `--sf-link-icon--size` | Unset. Set by modifiers such as `.sf-link :where(.sf-link__icon, .sf-link-icon)`: `1em` | `height`, `block-size`, `width`, `inline-size` |

## See also

- [Buttons](/en/components/actions/buttons/)
