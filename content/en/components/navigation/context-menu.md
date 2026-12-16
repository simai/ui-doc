---
title: "Context menu"
description: "Show a short list of actions next to the selected object."
profile: reference
---

# Context menu

:badge[sf-context-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.19.1]{variant=outline scheme=on-surface size=1/2}

A context menu shows a short list of actions for a selected table row, file, or card in a raised panel. Its width adjusts to fit the longest item. To select a form value, use a [dropdown](/en/components/navigation/dropdown/).

## Example

:::example {id="components/context-menu/overview" label="Action menu"}
:::

## Markup

The example above shows the minimum markup. Nest the `sf-context-menu-content` panel inside a `relative` wrapper within `sf-context-menu`.

- The `sf-context-menu` root supplies the shadow.
- Include the intermediate wrapper with the `relative` utility. The CSS uses it to constrain the panel size.
- Apply `flex flex-col` to `sf-context-menu-content`. The panel provides the background, corner radius, and scrolling when the items exceed the available height.
- Place `sf-context-menu-item` rows (buttons or links) directly inside `sf-context-menu-content`. See [Rows](#rows) for their markup. The menu also lays out direct `sf-button` children as rows, as in the example above. Item labels stay on one line.
- This component supplies the styling. The calling code or `<sf-menu-context>` smart component opens and positions the menu beside the object, handles Escape, and restores focus.

## Variants

### Rows

`sf-context-menu-item`, `sf-context-menu-heading`, `sf-context-menu-separator` • [reference](#classes)

Each `sf-context-menu-item` starts with an `sf-context-menu-item-lead` column for the `sf-context-menu-item-icon`. Place the `sf-context-menu-item-label` inside `sf-context-menu-item-text`. End the row with a value (`sf-context-menu-item-value`) or a keyboard shortcut ([keyboard keys](/en/components/content/kbd/), `sf-context-menu-item-shortcut`). Use `sf-context-menu-heading` for group headings, `sf-context-menu-separator` between groups, and `sf-context-menu-item--danger` for a destructive action. Icons and text sit 16 px from the panel edge (12 px at compact density and on phones). The row highlight starts 4 px from the edge. The `<sf-menu-context>` smart component generates the same markup.

:::example {id="components/context-menu/rows" label="Menu rows with a group and keyboard shortcuts"}
:::

### Density

Menu rows match the control height for their size: 32 px at regular density and 28 px at compact density (`data-sf-density="compact"` on a region or `<html>`). Each touch target is at least 44 px tall.

:::example {id="components/context-menu/density" label="Regular and compact density"}
:::

### Item size

Set the size on the buttons: `sf-button--size-1/2`, `sf-button--size-1`, or `sf-button--size-2`. The menu aligns labels with the text in a field of the same size when positioned below it. Use the same size for all items in a menu.

:::example {id="components/context-menu/sizes" label="Items in three sizes"}
:::

### Search

`sf-context-menu-content--search` • [reference](#classes)

For a searchable menu, add `sf-context-menu-content--search` to the panel. Put `sf-context-menu-search` with its `sf-context-menu-search-input` at the top, followed by `sf-context-menu-list` for the items and the “No results” message. Only the list scrolls, with its scrollbar below the fixed search field. Both menu sizes use 8 px (`--sf-space-1/3`) of spacing around the field, matching the panel padding. The list keeps the panel’s side and bottom padding so items align with those in a menu without search. The example uses an `h-f6` wrapper to set the height. A menu attached to a button is constrained by the viewport height.

:::example {id="components/context-menu/search" label="Searchable city menu"}
:::

## States

### Selected row

`sf-context-menu-item--chosen` • [reference](#classes)

In a single-select list, `sf-context-menu-item--chosen` marks the selected row with a soft `--sf-primary-container` fill (level 12 in the light theme, 24 in the dark theme). Selected and current states use the same role. Hover uses the next level. No trailing checkmark space is reserved, so `sf-context-menu-item-value` extends to the panel’s right padding. In a multiselect list, put the `sf-context-menu-item-check` on the left in `sf-context-menu-item-lead`. Include this column in every row to align the labels.

:::example {id="components/context-menu/chosen" label="Selected row"}
:::

## Accessibility

- Static `sf-context-menu` markup assigns no roles. Apply `role="menu"` only if you implement the complete menu keyboard interaction model.
- For a flat action list, use `<sf-menu-context>` with an `aria-label`. It assigns `menuitem` to direct buttons and links, keeps one item in the Tab order, and moves focus with Up, Down, Home, and End.
- The trigger button reports the menu state with `aria-expanded`. Return focus to it when the menu closes.
- The `sf-context-menu-item--chosen` fill provides only a visual cue. A selected row needs `aria-checked="true"` and the `menuitemradio` role. Use `menuitemcheckbox` for a checkbox row. `<sf-menu-context>` supplies these roles and keyboard controls.
- Keep the primary action available outside the context menu.

## Classes

| Element | Classes |
|:---|:---|
| Block | `sf-context-menu` |
| Parts | `sf-context-menu-back`, `sf-context-menu-body`, `sf-context-menu-body--scrollbar`, `sf-context-menu-choice`, `sf-context-menu-choice--band`, `sf-context-menu-choice--icons`, `sf-context-menu-choice-option`, `sf-context-menu-close`, `sf-context-menu-content`, `sf-context-menu-content--scrollbar`, `sf-context-menu-content--search`, `sf-context-menu-drill-head`, `sf-context-menu-footer`, `sf-context-menu-frame`, `sf-context-menu-group`, `sf-context-menu-head`, `sf-context-menu-header`, `sf-context-menu-header-avatar`, `sf-context-menu-header-caption`, `sf-context-menu-header-name`, `sf-context-menu-header-text`, `sf-context-menu-heading`, `sf-context-menu-item`, `sf-context-menu-item--chosen`, `sf-context-menu-item--current`, `sf-context-menu-item--danger`, `sf-context-menu-item--disabled`, `sf-context-menu-item--switch`, `sf-context-menu-item-avatar`, `sf-context-menu-item-caption`, `sf-context-menu-item-check`, `sf-context-menu-item-chevron`, `sf-context-menu-item-icon`, `sf-context-menu-item-label`, `sf-context-menu-item-lead`, `sf-context-menu-item-swatch`, `sf-context-menu-item-switch`, `sf-context-menu-item-switch-thumb`, `sf-context-menu-item-text`, `sf-context-menu-item-under`, `sf-context-menu-item-value`, `sf-context-menu-level-title`, `sf-context-menu-list`, `sf-context-menu-list--scrollbar`, `sf-context-menu-meter`, `sf-context-menu-meter-head`, `sf-context-menu-meter-name`, `sf-context-menu-meter-value`, `sf-context-menu-note`, `sf-context-menu-point`, `sf-context-menu-range`, `sf-context-menu-range-input`, `sf-context-menu-range-value`, `sf-context-menu-row`, `sf-context-menu-row-text`, `sf-context-menu-search`, `sf-context-menu-search-icon`, `sf-context-menu-search-input`, `sf-context-menu-separator`, `sf-context-menu-tabs`, `sf-context-menu-tile`, `sf-context-menu-tile--on`, `sf-context-menu-tile-icon`, `sf-context-menu-tile-name`, `sf-context-menu-tile-value`, `sf-context-menu-tiles`, `sf-context-menu-tiles--1`, `sf-context-menu-tiles--2`, `sf-context-menu-tooltip`, `sf-context-menu-top`, `sf-context-menu-value-row` |
| Modifiers | `sf-context-menu--drill`, `sf-context-menu--entries`, `sf-context-menu--open`, `sf-context-menu--panel` |
| Sizes | `sf-context-menu--size-1` |

The class and variable lists come from the release stylesheet and are updated with each release.

## Variables

### Customization

These public variables have stable names. Renaming or removing one requires advance notice in the change log, just as for an attribute. The Framework leaves them unset, so you can set them on the component (`.sf-context-menu`) or any ancestor. They control the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so those states remain visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-context-menu-background-color` | Menu fill, including the fixed footer. | `var(--sf-surface-popup)` |
| `--sf-context-menu-color` | Resting row label color. Current, destructive, and disabled rows have their own colors. | `var(--sf-on-surface)` |
| `--sf-context-menu-border-color` | Color of the thin menu border. | `var(--sf-outline-variant)` |
| `--sf-context-menu-border-width` | Menu border width. | `var(--sf-px)` |
| `--sf-context-menu-radius` | Corner radius of the menu and its shadow. | `var(--sf-radius--surface)` |
| `--sf-context-menu-padding-inline` | Gap between the side edges and the row highlight. Also aligns the search header text and sets the gaps on either side of the scrollbar thumb. | `var(--sf-space-1/4)` |
| `--sf-context-menu-padding-block` | Gap above the first row highlight and below the last. The search header adds this padding above and below a row-height field. | `var(--sf-space-1/4)` |
| `--sf-context-menu-row-radius` | Corner radius of hovered, selected, or current row highlights. Defaults to the control radius. | `var(--sf-radius--ui)` |
| `--sf-context-menu-gap` | Space between rows. | `var(--sf-px)` |
| `--sf-context-menu-inline-size` | Fixed panel width in drill-down menus (`submenu="drill"`), including settings panels. Long words and values do not expand the panel. Defaults to `--sf-popup-menu-max-width`, the maximum menu width for the current density. | `var(--sf-popup-menu-max-width)` |

```css
.sf-context-menu {
  --sf-context-menu-radius: 0;
}
```

### Implementation

The remaining variables are internal. Modifiers set them and component parts read them. Avoid setting them in project styles because their names and behavior can change in any release. Defaults come from the base rule (`.sf-context-menu`). Only modifiers set variables without defaults.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-context-menu--block-space` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-space-1/3)` | `padding-bottom`, `padding-block-end`, `padding` |
| `--sf-context-menu--box-shadow` | Unset. Set by modifiers such as `.sf-context-menu[data-sf-sheet]`: `var(--sf-shadow-modal)` | `box-shadow` |
| `--sf-context-menu--field-space-x` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--space-x)` | — |
| `--sf-context-menu--inner-height` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/3--control-height)` | `--sf-context-menu-choice--option-height` |
| `--sf-context-menu--inner-line` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-height-1/3)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-context-menu--inner-space-x` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/3--space-x)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--inner-text-size` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-size-1/3)` | `font-size` |
| `--sf-context-menu--inset-end` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `padding-right`, `padding-left`, `padding-inline`, `padding`, `margin-right`, `margin-left`, `margin-inline` |
| `--sf-context-menu--inset-start` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `padding-left`, `padding-right`, `padding-inline`, `padding`, `margin-left`, `margin-right`, `margin-inline` |
| `--sf-context-menu--item-inset-end-1` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-end-2` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-end` |
| `--sf-context-menu--item-inset-start-1` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--item-inset-start-2` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu--row-padding)` | `--sf-button--padding-inline-start` |
| `--sf-context-menu--label-inset-1` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu--item-inset-start-1) + var(--sf-ui-1--text-space-x))` | — |
| `--sf-context-menu--label-inset-2` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu--item-inset-start-2) + var(--sf-ui-2--text-space-x))` | — |
| `--sf-context-menu--line` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-height-1/2)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `padding-top`, `padding-bottom`, `padding-block`, `width`, `inline-size`, `--sf-avatar--width`, `--sf-avatar--height`, `height`, `block-size`, `margin-inline-start`, `--sf-context-menu-switch--track`, `min-width`, `min-inline-size` |
| `--sf-context-menu--row-height` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block`, `--sf-context-menu-choice--option-height`, `--sf-scroll--thumb-min`, `--sf-context-menu--row-step` |
| `--sf-context-menu--row-padding` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-space-1/2)` | `--sf-context-menu--inset-start`, `--sf-context-menu--inset-end`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-context-menu--row-radius` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-row-radius, var(--sf-radius--ui))` | `border-radius` |
| `--sf-context-menu--row-step` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `max(var(--sf-context-menu--row-height), var(--sf-d1))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-context-menu--screen-inline-size` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content:is([data-sf-width=list], [data-sf-width=panel], [data-sf-width=form], [data-sf-width=form-wide])`: `var(--sf-context-menu-available-inline-size, calc(100vi - var(--sf-space-1)))` | `min-width`, `min-inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu--space-y` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-ui-1/2--space-y)` | `padding`, `min-width`, `min-inline-size` |
| `--sf-context-menu--text-size` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-context-menu--thumb` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-scroll-thumb-width)` | `--sf-context-menu--track` |
| `--sf-context-menu--track` | Unset. Set by modifiers such as `.sf-context-menu--panel .sf-context-menu-body`: `calc(2 * var(--sf-space-1/4) + var(--sf-context-menu--thumb))` | `--sf-scroll-bg-width` |
| `--sf-context-menu-choice--option-height` | Unset. Set by modifiers such as `.sf-context-menu-choice-option.sf-context-menu-item`: `min(var(--sf-context-menu--inner-height), calc(var(--sf-context-menu--row-height) - 2 * var(--sf-a2)))` | `min-height`, `min-block-size`, `width`, `inline-size` |
| `--sf-context-menu-content--background-color` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-background-color, var(--sf-surface-popup))` | `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground`, `background-color` |
| `--sf-context-menu-content--border-radius` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-context-menu-content--edge-inline-end` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu-content--padding-inline-end) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-end`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--edge-inline-start` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `calc(var(--sf-context-menu-content--padding-inline-start) - var(--sf-context-menu-border-width, var(--sf-px)))` | `padding-inline-start`, `padding-inline`, `margin-inline` |
| `--sf-context-menu-content--padding-bottom` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-bottom`, `min-height`, `min-block-size`, `padding-block`, `bottom`, `inset-block-end`, `margin-bottom`, `margin-block-end`, `padding-block-end` |
| `--sf-context-menu-content--padding-inline-end` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-end`, `--sf-context-menu--track`, `--sf-scroll--gap-content`, `--sf-scroll--gap-edge` |
| `--sf-context-menu-content--padding-inline-start` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-inline, var(--sf-space-1/4))` | `--sf-context-menu-content--edge-inline-start` |
| `--sf-context-menu-content--padding-top` | Unset. Set by modifiers such as `.sf-context-menu .sf-context-menu-content`: `var(--sf-context-menu-padding-block, var(--sf-space-1/4))` | `padding-top`, `min-height`, `min-block-size`, `padding-block`, `margin-top`, `margin-block-start` |
| `--sf-context-menu-drill--inline-size` | Unset. Set by modifiers such as `.sf-context-menu.sf-context-menu--drill .sf-context-menu-content`: `var(--sf-context-menu-inline-size, var(--sf-popup-menu-max-width))` | `width`, `inline-size`, `max-width`, `max-inline-size` |
| `--sf-context-menu-item--icon` | Unset. Set by modifiers such as `.sf-context-menu-item:not(:disabled):not(.sf-context-menu-item--disabled):is(:hover, :active, [aria-expanded=true])`: `currentColor` | `--sf-icon--color` |
| `--sf-context-menu-panel--inline-size` | Unset. Set by modifiers such as `.sf-context-menu.sf-context-menu--panel .sf-context-menu-content`: `max(var(--sf-context-menu-trigger-inline-size, var(--sf-a0)), var(--sf-popup-panel-width))` | `width`, `inline-size` |
| `--sf-context-menu-switch--direction` | Unset. Set by modifiers such as `.sf-context-menu-item-switch:dir(rtl)`: `-1` | `transform` |
| `--sf-context-menu-switch--seat` | Unset. Set by modifiers such as `.sf-context-menu-item-switch`: `var(--sf-a2)` | `--sf-context-menu-switch--thumb`, `padding` |
| `--sf-context-menu-switch--thumb` | Unset. Set by modifiers such as `.sf-context-menu-item-switch`: `calc(var(--sf-context-menu-switch--track) - 2 * var(--sf-context-menu-switch--seat))` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-context-menu-switch--track` | Unset. Set by modifiers such as `.sf-context-menu-item-switch`: `var(--sf-context-menu--line)` | `--sf-context-menu-switch--thumb`, `width`, `inline-size`, `height`, `block-size`, `transform` |
| `--sf-context-menu-tail-corner-offset` | `0px` | — |
| `--sf-context-menu-tail-half` | `0px` | — |
| `--sf-context-menu-tail-size` | `0px` | — |
| `--sf-context-menu-viewport-space` | `var(--sf-space-1/2)` | — |

## See also

- [Dropdown](/en/components/navigation/dropdown/)
- [Buttons](/en/components/actions/buttons/)
- [Context menu smart component](/en/smart/navigation/context-menu/)
