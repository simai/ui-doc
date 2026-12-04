---
title: "Tree"
description: "Show a hierarchy of sections, folders, or categories with expandable branches."
profile: reference
---

# Tree

:badge[sf-tree]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

A tree displays a hierarchy of folders, sections, or categories. Users can expand and collapse branches. Use a [menu](/en/components/navigation/menu/) for site navigation with submenus. A [list](/en/smart/content/list-item/) is usually sufficient for two levels.

## Example

:::example {id="components/tree/overview" label="File tree"}
:::

## Markup

The example above shows the minimum markup. The `sf-tree` root contains `sf-tree-item` nodes. Each node holds an `sf-tree-item-container` row and, for a branch, an `sf-tree-group` of children.

- Give the `sf-tree` root an `aria-label`. The root and nodes arrange their contents in columns, with 4 px between rows and between a branch and its group. The script sets the `tree` role.
- Each `sf-tree-item` is a direct child of the root or a group. Its `sf-tree-item-container` row uses `flex items-cross-center` and contains a toggle, an `sf-tree-node-icon` type icon, and an `sf-tree-item-name` label.
- Nest children in an `sf-tree-group` within their parent. The group supplies indentation and `role="group"`. The script groups nodes placed directly inside a parent.
- Start each branch row with an `sf-icon-button` or an `sf-tree-chevron` containing `chevron_right` or `keyboard_arrow_down`. Use `sf-tree-toggle-spacer` in that position for a leaf.
- A label can be an `<a href>` link. Pressing Enter on the node then follows the link.

### Tree node

An `sf-tree-item` node has a row containing a branch toggle, icon, and label. In a branch, an `sf-tree-group` of children immediately follows the row. Use nodes inside an `sf-tree` root, which provides expansion, roles, and keyboard support.

Node attributes include `open` for an expanded branch, `data-value` for its event value, `data-open-icon` and `data-closed-icon` for the expanded and collapsed type icons (defaults `folder_open` and `folder`), and `aria-disabled="true"` for a disabled node.

:::example {id="components/tree-item/overview" label="Branch and leaf"}
:::

#### Node icon

Place the `sf-icon sf-tree-node-icon` type icon between the toggle and label. Use a folder for a branch and a page, file, or image icon for a leaf, as appropriate. The icon uses a muted color and inherits the label color on hover or in a selected row. To change its color, set `--sf-tree-item-icon-color` (see [Variables](#variables)). In a tree without type icons, only the chevron precedes the label.

:::example {id="components/tree-item/icon" label="Nodes with icons"}
:::

#### Linked label

If a node leads to a page, use `<a class="sf-tree-item-name">` for the label. Enter on the node follows the link. Set `tabindex="-1"` on the link to keep it out of the `Tab` order because the node itself receives focus.

:::example {id="components/tree-item/link" label="Linked labels"}
:::

## Variants

### Branch toggle

The script places a `keyboard_arrow_down` chevron for an open branch or a `chevron_right` chevron for a closed one in an `sf-icon-button` or `sf-tree-chevron`. Clicking either toggle expands or collapses the branch. Clicking elsewhere in the row focuses it. In a tree without selection, this also expands the branch or opens the leaf. The script switches the branch icon between `folder_open` and `folder`. Use the [tree smart component](/en/smart/navigation/tree/) for checkbox selection.

:::example {id="components/tree/toggle" label="Button and chevron"}
:::

### Size

`sf-tree--size-1/2`, `sf-tree--size-2` • [reference](#classes)

A tree row follows the control size scale. Row height, chevron and icon columns, and label text all use the same size. Size 1 is the default (40 px row, 36 px on phones). Use `sf-tree--size-1/2` for a narrow panel or `sf-tree--size-2` for a larger row. Each level indents by one chevron column plus the gap, placing the child icon under the parent label.

:::example {id="components/tree/sizes" label="Sizes 1/2, 1, and 2"}
:::

### Static tree

`sf-tree--static` • [reference](#classes)

Use `sf-tree--static` to describe a structure in text, such as project files or documentation sections. It uses a `ul`/`li` list of `sf-tree-group` groups without chevrons, click actions, Tab stops, or highlighting. Rows use normal text line heights and monospaced labels. An `sf-tree-item-note` following the label wraps below it in narrow rows. The script skips static trees.

:::example {id="components/tree/static" label="Project structure"}
:::

### Aligning leaves

On a leaf, `sf-tree-toggle-spacer` reserves the toggle space and aligns leaf labels with branch labels. If no node expands, set `data-sf-tree-flat="true"` on the root to remove these indents.

:::example {id="components/tree/alignment" label="Aligned leaves"}
:::

## States

Hover highlights only the row under the pointer with `--sf-surface-container-hover`. The parent row keeps its own background.

### Expanded

The `open` class or attribute on a node reveals its group. The script keeps both in sync, sets `aria-expanded` on branches, and updates the toggle icon. It removes `open` from leaves.

:::example {id="components/tree/states" label="Collapsed and expanded branches"}
:::

### Selected

Set `data-selection` on the root to enable selection. Use `single` for one node or `multiple` for several. In multiple mode the root receives `aria-multiselectable`. Press Space or click a row to select it. A selected node receives `aria-selected="true"`, the `active` class, and a soft primary fill (`--sf-primary-container`). Hover darkens the selected color by one step. Without `data-selection`, Space activates the node, just as Enter activates a leaf.

:::example {id="components/tree/state-selected" label="Selected node"}
:::

### Current page

For page navigation, mark the current page with `aria-current="page"`. Its row receives a primary fill and semibold text. The chevron and icon use the label color. A collapsed ancestor of the current page has a semibold label without the fill, keeping the current location visible even inside a closed branch.

:::example {id="components/tree/current" label="Current page and its collapsed ancestor"}
:::

### Disabled

`aria-disabled="true"` dims a node and suppresses hover highlighting. Enter does not activate a disabled leaf.

:::example {id="components/tree/state-disabled" label="Disabled node"}
:::

### Focus

A focused node receives an inset `:focus-visible` ring. The example uses the `focus-visible` class, which the component styles like the pseudo-class.

:::example {id="components/tree/state-focus" label="Focused node"}
:::

## Accessibility

The script sets `role="tree"` on the root, `role="treeitem"` on nodes, `role="group"` on groups, and `aria-expanded` on branches. One node stays in the Tab order. Provide an `aria-label` or `aria-labelledby` on the root.

Up and Down move to the adjacent visible node. Home and End move to the first and last. Right expands a branch or moves to its first child if open. Left collapses a branch or moves to its parent. Enter expands a branch or activates a leaf. Space selects a node. Typing letters focuses a node whose label begins with those letters.

The toggle provides a pointer equivalent to the arrow keys. The node’s `aria-expanded` already communicates its state. Give the toggle `tabindex="-1"` and `aria-hidden="true"` to avoid extra Tab stops and duplicate labels in the node’s accessible name.

## JavaScript

The script loads automatically for each `.sf-tree`, including trees added later. It skips roots inside the `<sf-tree>` smart component.

| Function | Behavior |
|:---|:---|
| `SF.Tree.init(target)` | Initializes trees in `target`. |
| `SF.Tree.sync(root)` | Updates roles, groups, and icons after markup changes. |
| `SF.Tree.open(item)`, `SF.Tree.close(item)`, `SF.Tree.toggle(item)` | Expand, collapse, or toggle a branch. Each returns `false` for a leaf. |

Events bubble and have the same names as those of the `<sf-tree>` smart component:

| Event | Target and trigger | `event.detail` |
|:---|:---|:---|
| `sf-tree-toggle` | Node: a branch expands or collapses. | `id`, `open`, `value` |
| `sf-tree-open` | Node: Enter on a leaf whose label is not a link. | `id`, `value` |
| `sf-tree-select` | Root: selection changes. | `ids`, `id`, `selected` |

`id` and `value` come from the node’s `data-value` attribute. `detail` carries data only. Use `event.target` for the node. For `sf-tree-select`, the target is the root, so find the node by `id`. Enable selection with `data-selection` set to `single` or `multiple`.

The component registers the `Tree` class. `SF.Loader` is available when `window` receives `sf-loader-init`. `SF.Loader.ready('Tree', callback)` calls `callback` when the script loads.

In the example, buttons expand and collapse a branch from code. Pressing Enter on a file dispatches `sf-tree-open`, and the page displays the name of the file.

:::example {id="components/tree/open" label="Control a tree from code" preview=sandbox log="sf-tree-toggle sf-tree-open" log_open=true}
:::

## Classes

**`sf-tree`**

| Element | Classes |
|:---|:---|
| Block | `sf-tree` |
| Parts | `sf-tree-check`, `sf-tree-chevron`, `sf-tree-group`, `sf-tree-node-icon`, `sf-tree-toggle-spacer` |
| Modifiers | `sf-tree--static` |
| Sizes | `sf-tree--size-1/2`, `sf-tree--size-2` |

**`sf-tree-item`**

| Element | Classes |
|:---|:---|
| Block | `sf-tree-item` |
| Parts | `sf-tree-item-container`, `sf-tree-item-name`, `sf-tree-item-note`, `sf-tree-item-retry`, `sf-tree-item-spinner` |
| Modifiers | `sf-tree-item--error`, `sf-tree-item--hidden`, `sf-tree-item--holds-current`, `sf-tree-item--loading`, `sf-tree-item--mark`, `sf-tree-item--more` |

The class and variable lists come from the release stylesheet and are updated with each release.

## Variables

### Customization

These public variables have stable names. Renaming or removing one requires advance notice in the change log, just as for an attribute. The Framework leaves them unset, so you can set them on the component (`sf-tree-item, .sf-tree-item`) or any ancestor. They control the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so those states remain visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-tree-item-gap` | Gap between the chevron, checkbox, icon, and name. The sf-tree indentation step follows this gap. | `var(--sf-space-1\/2)` |
| `--sf-tree-item-name-color` | Name color outside a tree. Inside a tree, the name inherits its row color. | `var(--sf-primary)` |
| `--sf-tree-item-icon-color` | Chevron and icon color. | `var(--sf-on-surface-variant)` |
| `--sf-tree-item-drop-background-color` | Background of a node targeted by a drop. | `var(--sf-primary-container)` |
| `--sf-tree-item-drop-outline-color` | Dashed ring on a node targeted by a drop. | `var(--sf-primary)` |

```css
sf-tree-item, .sf-tree-item {
  --sf-tree-item-gap: var(--sf-space-1\/2);
}
```

These public variables have stable names. Renaming or removing one requires advance notice in the change log, just as for an attribute. The Framework leaves them unset, so you can set them on the component (`sf-tree, .sf-tree`) or any ancestor. They control the resting appearance. Hover, focus, pressed, disabled, and error styles take precedence so those states remain visible.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-tree-gap` | Gap between rows (4 px, as in a menu column). | `var(--sf-space-1\/4)` |
| `--sf-tree-padding-inline` | Inline padding on both sides of the rows. | `var(--sf-space-1)` |
| `--sf-tree-indent` | Indentation per level. By default, the first column width plus the row gap places the child’s first column beneath the parent’s second. | `calc(var(--sf-icon-size-3) + var(--sf-tree-item-gap))` |
| `--sf-tree-radius` | Row corner radius. | `var(--sf-radius--ui)` |
| `--sf-tree-color` | Row text color. | `var(--sf-on-surface)` |
| `--sf-tree-selected-background-color` | Selected or current row fill. | `var(--sf-primary-container)` |

```css
sf-tree, .sf-tree {
  --sf-tree-radius: 0;
}
```

### Implementation

The remaining variables are internal. Modifiers set them and component parts read them. Avoid setting them in project styles because their names and behavior can change in any release. Defaults come from the base rule (`.sf-tree`, `.sf-tree-item`). Only modifiers set variables without defaults.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-tree--code-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-tree--column` | `var(--sf-icon-size-3)` | `--sf-tree--indent`, `padding-top`, `padding-bottom`, `padding-block`, `flex`, `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `font-size`, `--sf-loader-svg-width`, `--sf-loader-svg-height` |
| `--sf-tree--indent` | `var(--sf-tree-indent, var(--sf-tree-item--nested-padding-inline-start, calc(var(--sf-tree--column) + var(--sf-tree--part-gap))))` | `margin-inline-start`, `padding-inline-start` |
| `--sf-tree--inset` | `var(--sf-space-1)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-tree--part-gap` | `var(--sf-tree-item-gap, var(--sf-space-1/2))` | `--sf-tree--indent`, `-moz-column-gap`, `column-gap` |
| `--sf-tree--row` | `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-tree--text-height` | `var(--sf-text-height-1)` | `line-height`, `min-height`, `min-block-size`, `--sf-icon--height` |
| `--sf-tree--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-tree-item-icon--color` | Unset. Set by modifiers such as `.sf-tree:not(.sf-tree--static) .sf-tree-item:not([aria-disabled=true]):not([aria-current=page]):not(.active):not([aria-selected=true]) > .sf-tree-item-container:hover`: `currentColor` | — |

## See also

- [Menu](/en/components/navigation/menu/)
- [Tree smart component](/en/smart/navigation/tree/)
