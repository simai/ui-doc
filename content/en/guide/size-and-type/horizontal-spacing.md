---
title: "Horizontal spacing"
description: "Choose a spacing token for icons and labels, list rows, field edges, neighboring controls, and groups."
---

# Horizontal spacing

How far should an icon sit from its label? How much space belongs between content and its container edge? How far apart should neighboring items be? The framework defines a role for each case. Each role uses an existing token so spacing adapts to density and screen width without changing the rule.

See the [Vertical sizing reference](/en/guide/size-and-type/vertical-sizing/) for vertical dimensions and [Spacing](/en/guide/size-and-type/spacing/) for the `--sf-space-*` scale.

## Six roles

Values below are in pixels for normal desktop density, compact desktop density, and phone widths. The examples use normal density. Narrow the viewport to see the phone values.

| Role | Where to use it | Token | Normal | Compact | Phone |
|:---|:---|:---|---:|---:|---:|
| **H1** Icon to label inside a control | Button, tag, tab, segment, link button | `--sf-ui-S--text-space-x` | 7 · 8 · 10 | 6 · 7 · 8 | 6 · 6 · 8 |
| **H2** Icon to text in a row | List, vertical menu, options, field with an icon, notification, table cell, tree | `--sf-space-1/2` | 12 | 8 | 8 |
| **H3** Icon to inline text | Breadcrumbs, link with an icon, help label | `--sf-space-1/4` | 4 | 4 | 4 |
| **H4** Edge to value or first icon | Field, dropdown and its options, list, menu, table of contents | By size (see [H4](#h4-field-list-and-menu-edges)) | 12 · 16 · 20 | 12 · 12 · 16 | 12 · 12 · 16 |
| **H5** Between neighboring items | Buttons in a group · tags and chips · tabs | `--sf-space-1/3` · `--sf-space-1/4` · 0 | 8 · 4 · 0 | 4 · 4 · 0 | 8 · 4 · 0 |
| **H6** Between groups and inside surfaces | Groups, field and button, notification, cell · card, dialog | `--sf-space-1` · `--sf-space-2` | 16 · 20 | 12 · 16 | 12 · 16 |

For H1 and H4, the three numbers correspond to sizes `1/2`, `1`, and `2`. For H5 and H6, they correspond to the groups separated by dots. First decide whether the item is a **control** that you activate as a unit or a **row** of content inside a container. An icon sits closer to its label in a button than it does in a list row.

Inside a component, reference the role token through the component's own variable. Use layout utilities such as `gap-2` and `p-2` on the page to arrange components.

## H1. Inside a control

The gap between a button icon and its label comes from `--sf-ui-S--text-space-x` at the button's own size step. Tags, tabs, segments, and link buttons follow the same rule. With an icon, the leading inset is `--sf-ui-S--space-x`. Without one, add the label spacing to that inset to account for the space before the text.

:::example {id="guide/horizontal-spacing/controls" label="Buttons and tags at three sizes"}
:::

## H2 and H3. Icons in rows and running text

In a row, separate an icon from its text by `--sf-space-1/2`: 12 px at normal density and 8 px in compact regions and on phones. Lists, menus, options, fields with icons, notifications, table cells, and tree rows share this value. For a row assembled in page markup, use `gap-1/2`.

In running text, keep the icon close to its word with `--sf-space-1/4` (4 px). Breadcrumbs, icon links, and help labels use this spacing.

:::example {id="guide/horizontal-spacing/rows" label="Rows, a notification, and breadcrumbs"}
:::

Align rows as follows:

- **Align a field with its list.** Place each option's icon under the field icon and its text under the field value.
- **Reserve the icon column.** If any row has an icon, leave that space empty in rows without icons so all text starts on the same axis.
- **Align group headings with the row icons.** In lists without icons, align the headings with the text.

:::example {id="guide/horizontal-spacing/row-gap" label="Spacing between row elements"}
:::

## H4. Field, list, and menu edges

The inset from the edge to the first icon or text depends on the component size. It stays the same with or without an icon and includes the border.

| Size | Token | Normal | Compact | Phone |
|:---|:---|---:|---:|---:|
| `1/2` | `--sf-space-1/2`; use `--sf-space-1` in compact regions and on phones | 12 | 12 | 12 |
| `1` | `--sf-space-1` | 16 | 12 | 12 |
| `2` | `--sf-space-2` | 20 | 16 | 16 |

- **Rounded corners.** For a field with a radius greater than 4 px, add half the excess to its text inset: `inset = base inset + (radius − 4) / 2`. Limit the radius to half the height of a single-line field. A multiline field uses the single-line field's radius. A tag inside a field uses a radius 4 px smaller than the field's. Icons retain the base inset.
- **Panels.** In a dropdown panel, context menu, or vertical menu, the row background starts `--sf-space-1/4` (4 px) from the panel edge. Use the remaining inset inside the row so its content sits at the specified distance from the panel edge.
- **Enclosed lists.** For a list, menu, or table of contents inside a border, use the same 4 px inset for the row background and the standard inset for its content.

The built-in fields and lists differ from this standard as described in [Current component differences](#current-component-differences). There is no live example for this rule.

## H5 and H6. Neighbors and groups

- Separate buttons within a group with `--sf-space-1/3`: 8 px normally and 4 px at compact density. Use `gap-1/3` in markup.
- Separate adjacent tags and chips with `--sf-space-1/4` (4 px), or `gap-1/4`.
- Separate one group from another, or a field from a button, with `--sf-space-1`: 16 px normally and 12 px at compact density and on phones. Use `gap-1` in markup.
- For surface padding, use `--sf-space-1` in notifications and table cells, and `--sf-space-2` in cards and dialogs (20 px normally, 16 px at compact density and on phones).

:::example {id="guide/horizontal-spacing/neighbours" label="Button groups and tags"}
:::

**Tabs** touch with no gap, so the entire row accepts taps. A tab's side padding matches a button of the same size (14 · 16 · 20 px, or 12 · 14 · 18 px on phones). The label has no separate padding. A 2 px indicator sits directly under the selected tab's text. Omit leading padding on the first tab and trailing padding on the last so the first letters align with the heading above. Compact density reduces the padding by one step, as it does for buttons.

## One size step per row

A label, its value, and an adjacent control such as a copy button, action icon, or icon link share **one size step**:

- Size `1/2` text pairs with a `size="1/2"` button (32 px tall, 20 px icon).
- Size `1` text pairs with a `size="1"` button (40 px tall, 24 px icon).

An inline label uses the same text size as its value. A smaller label belongs above the value, as with a field label. A button in a button row or field uses the row or field size. Density changes the row as a unit: in a `compact` region the text and button both move down one step.

:::example {id="guide/horizontal-spacing/one-row" label="Sizing elements in one row"}
:::

## Scrollable panels

Inside a scrollable panel, leave `I = --sf-space-1/4` (4 px) on every side of the row backgrounds. A scrollbar that takes up space consists of an inset, a thumb, and another inset: `I + --sf-scroll-thumb-width + I`, or 14 px (`--sf-scroll-bg-width`). When scrolling is unnecessary, leave only the usual 4 px inset on the right.

```text
without scrollbar: edge | 4 | row surface | 4 | edge
with scrollbar:    edge | 4 | row surface | 4 | thumb 6 | 4 | edge
```

The gap before the scrollbar matches the inset from the left edge.

## Nested levels

Indent each nested level by one row column. The child's first column (arrow, checkbox, or icon) aligns beneath the parent's second column. The indent equals the column width plus the H2 row gap. Leaf nodes reserve the arrow's space. A text-only list uses its H4 inset as its indent: 16 · 12 · 12 px for menus and 12 px for a table of contents. The rule also applies on phones. Beyond four levels on a phone, consider opening a panel. See [Tree](/en/smart/navigation/tree/), [Menu](/en/smart/navigation/menu/), and [Table of contents](/en/smart/navigation/contents/).

## Current component differences

The standard predates some component implementations. Use the specified values in the last column when choosing spacing.

| Component | Current behavior | Standard |
|:---|:---|:---|
| [List](/en/smart/content/list/) `sf-list` | Icon-to-text gap is 28 px normally, 23 px at compact density, and 22 px on phones, regardless of size. In a bordered list the icon starts 25 px from the edge. Group headings align with neither icons nor text. | H2: 12 · 8 · 8 px. H4 with a 4 px background inset. Align headings with icons. |
| [Menu](/en/smart/navigation/menu/) `sf-menu`, vertical | Icon-to-text gap is 8 px normally and 4 px at compact density. | H2: 12 · 8 · 8 px. |
| [Dropdown](/en/smart/navigation/dropdown/) `sf-dropdown` | The value starts 25 px from the field edge. Options start at 16 px at every size, on a different axis. | H4: 12 · 16 · 20 px for both field and options. |
| [Input fields](/en/smart/forms/inputs/) `sf-input` | Values start 22 · 25 · 31 px from the edge, with the border outside the inset. Icon-to-value gap is 8 px. | H4: 12 · 16 · 20 px. H2: 12 px. |
| [Tabs](/en/smart/navigation/tabs/) `sf-tabs`, line appearance | Tabs have gaps of 20 · 24 · 32 px, zero tab padding, and separate label padding. | Tabs touch, use button padding, and place the indicator under the text. |
| [Segmented control](/en/smart/actions/segmented/), track | A 32 px segment uses step 1 padding, placing its text 28 px from the track edge. | Use padding one step more compact for a segment inside a track. |
| [Table of contents](/en/smart/navigation/contents/) `sf-contents`, size `1/2` | On phones, text starts 8 px from the edge. Indentation is 8 px on phones and at compact density. | H4: 12 px in all three cases. |
| [Tree](/en/smart/navigation/tree/) `sf-tree` | Indentation uses `--sf-space-3` independently of the row columns. On phones the child arrow overlaps the parent arrow. Sizes `1/2` and `2` are unavailable. | Indent by one column plus H2. Use sizes from the shared scale. |
| Multilevel menu | Text aligns under parent text only at the second level. | Align text at every level. |
| Context menu and dropdown panel scrollbars | 4 px thumb, 12 px track. | Use `--sf-scroll-thumb-width` (6 px) for the thumb and 14 px for the track. |

Some documentation examples also use `gap-2` (20 px) between buttons or tags.

## See also

- [Spacing](/en/guide/size-and-type/spacing/) — the `--sf-space-*` scale and gaps between blocks.
- [Spacing reference](/en/guide/size-and-type/spacing-scale/) — every step on narrow and wide screens.
- [The size scale](/en/guide/size-and-type/size-ladder/) — `--sf-ui-S--space-x` and `--sf-ui-S--text-space-x` at each step.
- [Density](/en/guide/size-and-type/density/) — how a `compact` region moves components down a step.
- [Geometry standards and checks](/en/guide/size-and-type/geometry/) — measuring component spacing.
