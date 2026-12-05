---
title: "Tabs"
description: "Switch between related content sections on the same page."
profile: reference
---

# Tabs

:badge[sf-tabs]{variant=outline scheme=on-surface size=1/2} :badge[1.6.0]{variant=outline scheme=on-surface size=1/2}

Tabs show one of several related sections in place. Keep labels short and group sections that describe the same object. For a process with ordered stages, use [steps](/en/components/navigation/step/).

## Example

:::example {id="components/tabs/overview" label="Underlined tabs"}
:::

## Markup

The example above shows the minimum markup. Inside `sf-tabs`, `sf-tabs-top-container` holds the `sf-tabs-top` list of tabs. Its sibling `sf-tabs-main-container` holds the `sf-tabs-main-tab` panels.

- Apply `flex flex-col` to the `sf-tabs` root. Root modifiers set the variant and size.
- `sf-tabs-top-container` uses the `flex` utility and draws the line below the tabs.
- Give `sf-tabs-top` the `flex` utility and an `aria-label`. Place the tabs directly inside it.
- Each tab is an `sf-button` (or `sf-icon-button`) with a button variant, scheme, and size, typically `sf-button--default sf-button--primary sf-button--size-1`. Put the label in `sf-button-text-container`. The tab variant supplies the colors, and the tab arranges its own icon and label without `flex items-cross-center` on the button.
- Panels in `sf-tabs-main-container` correspond to tabs in source order. Provide one `sf-tabs-main-tab` per tab.
- The tab row neither wraps nor scrolls. Tabs that do not fit move into a “More (n)” button at the end. The selected tab stays visible and the tab order stays the same.

## Variants

### Appearance

`sf-tabs--underline`, `sf-tabs--pills` • [reference](#classes)

Tabs have two variants. The default underline variant (explicitly `sf-tabs--underline`) places text tabs side by side and underlines the selected label to its text width. Use it for page or card sections. The `sf-tabs--pills` variant leaves 4 px between tabs. The selected pill uses a soft primary fill (`--sf-primary-container`). Other pills have plain text, no border, and a highlight on hover. Use pills for filters or period selection.

The selected label becomes semibold without changing width, so neighboring tabs stay in place.

:::example {id="components/tabs/appearance" label="Underline and pill variants"}
:::

### Size

`sf-tabs--size-1-2`, `sf-tabs--size-1`, `sf-tabs--size-2` • [reference](#classes)

Tab sizes follow the button scale. The root modifier sets font size, padding, and icon spacing. Give each tab button the matching size (`sf-button--size-1/2`, `sf-button--size-1`, or `sf-button--size-2`). A size 1 tab is 40 px tall, like a size 1 button.

:::example {id="components/tabs/sizes" label="Three sizes"}
:::

### Orientation

`sf-tabs--vertical` • [reference](#classes)

Tabs form a row above the panels by default. Use `sf-tabs--vertical` to place them in a column beside the panel, for example in settings with many sections. Apply `flex flex-row` to the root and `flex flex-col` to the list. Up and Down then navigate between tabs.

:::example {id="components/tabs/orientation" label="Tab orientation"}
:::

### Icon-only tabs

Use `sf-icon-button` for icon-only tabs in a compact toolbar. Give each button an `aria-label` and hide its icon with `aria-hidden="true"`.

:::example {id="components/tabs/icons" label="Icon-only tabs"}
:::

## States

### Selected

The selected tab and panel receive `selected`. Other panels receive `hidden`. Set the initial tab with a zero-based `data-active-index` on the root or `selected` on a tab. Otherwise the first tab opens. The script keeps `data-active-index` in sync, and changing the attribute switches tabs.

:::example {id="components/tabs/state-selected" label="Second tab selected"}
:::

### Disabled

Set `disabled` on the button, add the `disabled` class, or use `aria-disabled="true"` to prevent selection. Clicks and arrow-key navigation skip the disabled tab.

:::example {id="components/tabs/disabled" label="Disabled tab"}
:::

### Focus

A focused tab uses the button’s `:focus-visible` ring. The example uses the `focus-visible` class, which the button styles like the pseudo-class.

:::example {id="components/tabs/state-focus" label="Focused tab"}
:::

## Usage

### Previous names

Previous names remain available until 2027-01-01. Their use appears in `SF.deprecations`.

| Previous | Current |
|:---|:---|
| `sf-tabs` without a modifier: filled buttons | Removed variant. Without a modifier, tabs use an underline. |
| `sf-tabs--full` | Underlined tabs share the row evenly, each at least as wide as its label. |
| `sf-tab` with `nav > ul > li` and `sf-tab-inactive` / `sf-tab-active` parts | `sf-tabs` with buttons in `sf-tabs-top` |
| `data-active` on the `sf-tab` root | `data-active-index` on the root or `selected` on a tab |
| `SF.Tab` | `SF.Tabs.init()` and `SF.Tabs.activate()` |
| `sf:tab-change` event | Class-based tabs have no change event. Observe `data-active-index` or use `<sf-tabs>` with its `sf-tabs-change` event. |

The former single-tab page redirects here.

## Accessibility

The script assigns roles and relationships automatically:

- `sf-tabs-top` receives `role="tablist"` and `aria-orientation` (`vertical` for `sf-tabs--vertical`). If the list lacks an `aria-label`, it takes the label from the root.
- Tabs receive `role="tab"`, `aria-selected`, `aria-controls`, and an accessible name from the label. Panels receive `role="tabpanel"`, `aria-labelledby`, and `tabindex="0"`.
- Only the selected tab stays in the Tab order.

Left and Right (Up and Down for vertical tabs) select and open the adjacent available tab. Horizontal navigation reverses in right-to-left layouts. Home and End select the first and last tabs. Enter and Space activate the button. Give each group its own `aria-label`.

## JavaScript

The script loads automatically for each `.sf-tabs`, including instances added later. It observes tabs and panels so you can add pairs without reinitializing. It skips roots rendered by the `<sf-tabs>` smart component. Only the smart component dispatches the `sf-tabs-change` event.

:::example {id="components/tabs/dynamic" label="Adding a tab"}
:::

`SF.Tabs.activate(root, index)` opens a tab by index. `SF.Tabs.init(target)` initializes roots within `target` and refreshes changed markup. The component registers the `Tabs` class. `SF.Loader` is available by the time `window` receives `sf-loader-init`. `SF.Loader.ready('Tabs', callback)` calls `callback` when the script loads.

:::example {id="components/tabs/activate" label="Activate a tab from code" preview=sandbox}
:::

## Classes

| Element | Classes |
|:---|:---|
| Block | `sf-tabs` |
| Parts | `sf-tabs-count`, `sf-tabs-errors`, `sf-tabs-icon-only`, `sf-tabs-main-container`, `sf-tabs-more`, `sf-tabs-more-errors`, `sf-tabs-name`, `sf-tabs-overflowed`, `sf-tabs-said`, `sf-tabs-settings`, `sf-tabs-settings-handle`, `sf-tabs-settings-label`, `sf-tabs-settings-list`, `sf-tabs-settings-pin`, `sf-tabs-settings-row`, `sf-tabs-squeezed`, `sf-tabs-top`, `sf-tabs-top-container`, `sf-tabs-top-container--tools` |
| Modifiers | `sf-tabs--edge-fade`, `sf-tabs--overflow-more`, `sf-tabs--overflow-wrap`, `sf-tabs--pills`, `sf-tabs--sticky`, `sf-tabs--underline`, `sf-tabs--vertical` |
| Sizes | `sf-tabs--size-1`, `sf-tabs--size-1-2`, `sf-tabs--size-2` |

The class and variable lists come from the release stylesheet and are updated with each release.

## Variables

### Customization

These public variables have stable names. Renaming or removing one requires advance notice in the change log, just as for an attribute. The Framework leaves them unset, so you can set them on the component (`.sf-tabs`) or any ancestor. They control the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so those states remain visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-tabs-color` | Resting text and icon color in the `underline` and `full` variants. The selected tab has its own color. | `var(--sf-on-surface-variant)` (varies by variant) |
| `--sf-tabs-indicator-color` | Underline color for the selected tab in the `underline` variant. | `var(--sf-primary)` (varies by variant) |
| `--sf-tabs-indicator-width` | Underline thickness beneath the selected label in the underline variant. Tab height stays the same. | `calc(var(--sf-px) * 2)` (varies by variant and size) |
| `--sf-tabs-border-color` | Divider color below the tab row. The `pills`, `full`, and vertical variants omit the divider. | `var(--sf-outline-variant)` (varies by variant) |
| `--sf-tabs-border-width` | Divider thickness beneath the tab row. The `underline` row sits on the divider. | `var(--sf-px)` (varies by variant) |
| `--sf-tabs-gap` | Spacing between tabs. Underlined tabs sit flush, pills use --sf-space-1, and vertical tabs use --sf-space-1/4. | `var(--sf-space-0)` (varies by variant and size) |
| `--sf-tabs-padding-inline` | Inline padding of underline and vertical tabs. The label has no padding, so the underline matches its text width. Underline uses the button padding for the tab size (--sf-ui-N--space-x, where N is the size). Unless the tabs share the row equally (fit), the first tab has no leading padding and the last has no trailing padding. Vertical uses --sf-space-1, like a menu column. | `var(--sf-ui-1--space-x)` (varies by variant and size) |
| `--sf-tabs-sticky-top` | Top offset of a sticky tab row. Set it to the height of the fixed header above the row. | `var(--sf-0)` |

```css
.sf-tabs {
  --sf-tabs-color: var(--sf-on-surface-variant);
}
```

### Implementation

The remaining variables are internal. Modifiers set them and component parts read them. Avoid setting them in project styles because their names and behavior can change in any release. Defaults come from the base rule (`.sf-tabs`). Only modifiers set variables without defaults.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-tabs--bar-pad` | Unset. Set by modifiers such as `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs, .sf-tabs:has(> .sf-tabs-top-container.sf-bar)):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `calc(var(--sf-ui-1--space-y-tightness-default) + var(--sf-bar--gap, var(--sf-space-1/3)))` | `--sf-button--padding-top`, `--sf-button--padding-bottom`, `--sf-icon-button--padding-top`, `--sf-icon-button--padding-bottom` |
| `--sf-tabs--fade` | Unset. Set by modifiers such as `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-space-2)` | `--sf-tabs--fade-start`, `--sf-tabs--fade-end`, `mask-image`, `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--fade-end` | Unset. Set by modifiers such as `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-right`, `--sf-tabs--fade-left` |
| `--sf-tabs--fade-left` | Unset. Set by modifiers such as `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-start)` | `mask-image` |
| `--sf-tabs--fade-right` | Unset. Set by modifiers such as `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade-end)` | `mask-image` |
| `--sf-tabs--fade-start` | Unset. Set by modifiers such as `:is(.sf-tabs.sf-tabs--edge-fade, .sf-tabs--edge-fade > .sf-tabs) > .sf-tabs-top-container > .sf-tabs-top[data-sf-tabs-edge]`: `var(--sf-tabs--fade)` | `--sf-tabs--fade-left`, `--sf-tabs--fade-right` |
| `--sf-tabs--focus-ink` | Unset. Set by modifiers such as `.sf-tabs-top .sf-button`: `var(--sf-on-surface)` | `--sf-focus--color` |
| `--sf-tabs--icon-gap` | Unset. Set by modifiers such as `.sf-tabs.sf-tabs--size-1-2:is(.sf-tabs--underline, .sf-tabs--vertical, :not(.sf-tabs--pills)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-ui-1/2--text-space-x)` | `-moz-column-gap`, `column-gap` |
| `--sf-tabs--icon-line` | Unset. Set by modifiers such as `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))).sf-tabs--size-1-2 > .sf-tabs-top-container > .sf-tabs-top .sf-icon-button`: `var(--sf-text-height-1/2)` | `width`, `inline-size` |
| `--sf-tabs--line-drop` | Unset. Set by modifiers such as `.sf-tabs:is(.sf-tabs--underline, :not(.sf-tabs--pills):not(.sf-tabs--vertical)) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-button--padding-bottom)` | `bottom`, `inset-block-end` |
| `--sf-tabs--narrow` | Unset. Set by modifiers such as `.sf-tabs-top-container > .sf-tabs-top`: `1` | — |
| `--sf-tabs--padding-inline` | Unset. Set by modifiers such as `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top .sf-button`: `var(--sf-tabs-padding-inline, var(--sf-ui-1--space-x))` | `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `flex` |
| `--sf-tabs-top--gap` | Unset. Set by modifiers such as `.sf-tabs.sf-tabs--full > .sf-tabs-top-container > .sf-tabs-top`: `0` | `gap` |
| `--sf-tabs-top--margin` | Unset. Set by modifiers such as `:is(.sf-tabs--underline, :where(.sf-tabs:not(.sf-tabs--pills):not(.sf-tabs--vertical))) > .sf-tabs-top-container > .sf-tabs-top`: `0 0 calc(var(--sf-tabs-border-width, var(--sf-tabs--border-width, var(--sf-px))) * -1) 0` | `margin` |
| `--sf-tabs-top-container--border-color` | Unset. Set by modifiers such as `.sf-tabs--pills > .sf-tabs-top-container`: `transparent` | `border-color` |
| `--sf-tabs-top-container--border-width` | Unset. Set by modifiers such as `.sf-tabs--pills > .sf-tabs-top-container`: `0` | `border-width` |
| `--sf-tabs-top-container--padding-bottom` | Unset. Set by modifiers such as `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-bottom` |
| `--sf-tabs-top-container--padding-inline-end` | Unset. Set by modifiers such as `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-end` |
| `--sf-tabs-top-container--padding-inline-start` | Unset. Set by modifiers such as `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-inline-start` |
| `--sf-tabs-top-container--padding-top` | Unset. Set by modifiers such as `:is(.sf-bar > sf-tabs > .sf-tabs, .sf-bar > .sf-tabs, .sf-bar > * > sf-tabs > .sf-tabs):not(.sf-tabs--pills):not(.sf-tabs--vertical) > .sf-tabs-top-container`: `0` | `padding-top` |

## See also

- [Steps](/en/components/navigation/step/)
- [Tabs smart component](/en/smart/navigation/tabs/)
