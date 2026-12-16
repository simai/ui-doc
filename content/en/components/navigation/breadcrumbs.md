---
title: "Breadcrumbs"
description: "Show the current page’s location in the site hierarchy and link to its parent sections."
profile: reference
---

# Breadcrumbs

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.3.7]{variant=outline scheme=on-surface size=1/2}

Breadcrumbs trace the path from the home page to the current page and let users jump to any parent level. They supplement the [menu](/en/components/navigation/menu/) by showing the site hierarchy independently of the user’s browsing history.

## Example

:::example {id="components/breadcrumbs/overview" label="Path to the current page"}
:::

## Markup

The example above shows the minimum markup. For the list form, see [List](#list). The parts are:

1. A `<nav class="sf-breadcrumbs flex items-cross-center">` root with an `aria-label`. The block has no CSS `display` value. The `flex` utility supplies the layout, and the block handles wrapping and spacing.
2. Each `sf-breadcrumbs-item` must be a direct child of the root for the script to collapse it. Use `<a>` with `sf-breadcrumbs-item--link` for ancestors and a `<span>` with `aria-current="page"` for the current page.
3. Each item contains an `sf-breadcrumbs-item-container` with the label and icon. The `flex items-cross-center` utilities align them in a row.
4. Between items, use an `sf-breadcrumbs-item--separator` with a `chevron_right` icon and `aria-hidden="true"`.

## Variants

### List

The standard markup is a list, `nav.sf-breadcrumbs > ol > li`, with one `li` per breadcrumb. Place the separator before the label inside each `li` except the first. A screen reader can then announce “list, 3 items.” The styles and script also support the flat markup shown above. Wrap each label in a `<span>` inside `sf-breadcrumbs-item-container`. The script wraps bare text automatically. The list needs no layout utilities.

:::example {id="components/breadcrumbs/list" label="Path as a list"}
:::

### Above the page heading

Above the page heading, show only parent levels. The heading already names the current page.

:::example {id="components/breadcrumbs/above-heading" label="Parent levels above the heading"}
:::

### Item appearance

`sf-breadcrumbs-item--link` • [reference](#classes)

Links (`sf-breadcrumbs-item--link`) use muted gray text and switch to the primary text color on hover. Use an item without the modifier for a level that has no page of its own. It appears as plain muted text. The current page, marked with `aria-current="page"`, uses the primary text color and medium weight. The `sf-breadcrumbs-item--separator` appears between items, never at the start of a line, and mirrors in right-to-left layouts.

:::example {id="components/breadcrumbs/items" label="Item appearance"}
:::

### Icon

Place the icon before the label inside `sf-breadcrumbs-item-container`. Its height matches the item’s line height. A home link that shows only the `home` icon requires an `aria-label`.

:::example {id="components/breadcrumbs/icon" label="Icon"}
:::

### Long paths

At any width, the path occupies one line and collapses only when space runs out. The middle items collapse into an ellipsis button first, followed by the first breadcrumb. The parent and current page remain visible, with at least two items behind the ellipsis. If fewer than three letters of a label would remain visible, the parent also collapses. A path that fits stays intact even on a phone.

Set `data-max-items="4"` to limit the item count. By default there is no limit. Use `data-expand-label` to name the ellipsis button (the default means “Show hidden breadcrumbs”). Pressing the button opens a menu of hidden items. The Framework loads the [context menu](/en/components/navigation/context-menu/) the first time the path collapses. On a page without either the Loader or the menu, the path expands in place and focus moves to the first revealed breadcrumb.

:::example {id="components/breadcrumbs/long-path" label="Collapsed middle of the path"}
:::

### Long labels

The current page takes the remaining width and wraps at word boundaries. Ancestors shrink and truncate with an ellipsis. A tooltip shows the full ancestor label. On screens narrower than 60rem, the path stays on one line. If collapsing items still leaves too little room, the longer of the two remaining labels truncates first.

:::example {id="components/breadcrumbs/long-labels" label="Long labels"}
:::

## States

On hover or press, the component gives the link and its icon the primary text color, `--sf-on-surface`.

### Focus

When a user tabs to a link, `:focus-visible` adds a focus ring. The example uses the `focus-visible` class, which the component styles like the pseudo-class.

:::example {id="components/breadcrumbs/state-focus" label="Focused link"}
:::

## Accessibility

- Use a `<nav>` root with a localized `aria-label`, such as “Breadcrumbs,” to include it among the page landmarks.
- Use native links for ancestors. Mark the current page with `aria-current="page"` on plain text.
- Give icon-only links an `aria-label`. Hide decorative icons and separators with `aria-hidden="true"`.
- The ellipsis is a native `<button>` with `aria-expanded="false"`. Set its name in the page language with `data-expand-label`.
- Tab follows the path order. The component supplies the focus ring.

## JavaScript

The component script loads automatically and handles every `.sf-breadcrumbs` instance, including those added later. It collapses long paths and recalculates when items are added or removed or when `data-max-items` or `data-expand-label` changes. These changes collapse an expanded path again.

Pressing the ellipsis dispatches a bubbling, cancelable `sf-breadcrumb-click` event on the root. Its `detail` contains `root`, `index` (`'ellipsis'`), `items` (breadcrumbs excluding separators), `originalEvent`, and `item` with `label`, `ellipsis: true`, and `hiddenItems` (the hidden breadcrumbs). Call `preventDefault()` to keep the path collapsed, for example to show hidden levels in a custom menu.

:::example {id="components/breadcrumbs/hidden-items" label="Hidden levels" preview=sandbox log="sf-breadcrumb-click" log_open=true}
:::

## Classes

| Element | Classes |
|:---|:---|
| Block | `sf-breadcrumbs` |
| Parts | `sf-breadcrumbs-item`, `sf-breadcrumbs-item--link`, `sf-breadcrumbs-item--separator`, `sf-breadcrumbs-item-container` |

The class and variable lists come from the release stylesheet and are updated with each release.

## Variables

### Customization

These public variables have stable names. Renaming or removing one requires advance notice in the change log, just as for an attribute. The Framework leaves them unset, so you can set them on the component (`.sf-breadcrumbs`) or any ancestor. They control the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so those states remain visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-breadcrumbs-gap` | Spacing between breadcrumbs and separators. | `var(--sf-space-1/3)` |
| `--sf-breadcrumbs-color` | Color of a breadcrumb that is neither a link nor the current page. | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-color` | Resting color of a breadcrumb link (gray). | `var(--sf-on-surface-variant)` |
| `--sf-breadcrumbs-link-hover-color` | Breadcrumb link color on hover or press. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-current-color` | Color of the current page breadcrumb. | `var(--sf-on-surface)` |
| `--sf-breadcrumbs-separator-color` | Color of the separator icon. | `var(--sf-on-surface-variant)` |

```css
.sf-breadcrumbs {
  --sf-breadcrumbs-gap: var(--sf-space-1/3);
}
```

### Implementation

The remaining variables are internal. Modifiers set them and component parts read them. Avoid setting them in project styles because their names and behavior can change in any release. Defaults come from the base rule (`.sf-breadcrumbs`). Only modifiers set variables without defaults.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-breadcrumbs--target` | `var(--sf-ui-1/3--control-height)` | `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-height` | `var(--sf-text-height-1)` | `--sf-breadcrumbs-item-container--line-height`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-breadcrumbs--text-size` | `var(--sf-text-size-1)` | `--sf-breadcrumbs-item-container--font-size` |
| `--sf-breadcrumbs-item--background-color` | Unset. Set by modifiers such as `.sf-breadcrumbs-item`: `transparent` | `background-color` |
| `--sf-breadcrumbs-item--box-shadow` | Unset. Set by modifiers such as `.sf-breadcrumbs-item`: `none` | `box-shadow` |
| `--sf-breadcrumbs-item-container--background-color` | Unset. Set by modifiers such as `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `transparent` | `background-color` |
| `--sf-breadcrumbs-item-container--color` | Unset. Set by modifiers such as `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs-color, var(--sf-on-surface-variant))` | `color` |
| `--sf-breadcrumbs-item-container--font-family` | Unset. Set by modifiers such as `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-text--family)` | `font-family` |
| `--sf-breadcrumbs-item-container--font-size` | Unset. Set by modifiers such as `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs--text-size, var(--sf-text-size-1/2))` | `font-size` |
| `--sf-breadcrumbs-item-container--font-weight` | Unset. Set by modifiers such as `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-breadcrumbs-item-container--gap` | Unset. Set by modifiers such as `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-space-1/4)` | `gap` |
| `--sf-breadcrumbs-item-container--line-height` | Unset. Set by modifiers such as `.sf-breadcrumbs-item .sf-breadcrumbs-item-container`: `var(--sf-breadcrumbs--text-height, var(--sf-text-height-1/2))` | `line-height` |

## See also

- [Menu](/en/components/navigation/menu/)
- [Link](/en/components/navigation/link/)
- [Breadcrumbs smart component](/en/smart/navigation/breadcrumbs/)
