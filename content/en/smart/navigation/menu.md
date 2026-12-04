---
title: "Menu"
description: "Build site navigation from data or links, using a column with expandable branches or a row with flyout panels."
---

# Menu

:badge[sf-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.16.0]{variant=outline scheme=on-surface size=1/2}

Use a menu to navigate a site, section, or account area. It displays nested sections, marks the current page, and opens and closes branches. Supply data or nested links. Use it in a header, sidebar, or table of contents. For actions on an object, use [Context menu](/en/smart/navigation/context-menu/). For administrative applications, use [Admin menu](/en/sets/admin/admin-menu/).

For static HTML without JavaScript, see [class-based menus](/en/components/navigation/menu/).

## Example

:::example {id="smart-components/menu/overview" label="Site navigation with a current-section underline and overflow menu"}
:::

The menu marks the current page. A link normally opens a new page that marks itself as current. The examples cancel navigation and move the marker explicitly (see [Navigation and events](#navigation-and-events)).

## Markup

Set `items` to an array of `{id, label, href, icon, badge, current, disabled, open, children}` objects as a property or a JSON attribute. A branch has nested `children`. The menu’s `label` supplies the `aria-label` on its `<nav>`.

```html
<sf-menu label="Sections" items='[{"id":"about","label":"About us","href":"/about/"}]'></sf-menu>
```

Without `items`, the component reads nested `<ul><li><a>` markup. Links inside `<sf-menu>` work without scripts. The component adds branch expansion and keyboard controls. Mark the current page’s link with `aria-current="page"`.

:::example {id="smart-components/menu/markup" label="Menu from links with Contact as the current page"}
:::

## Variants

### Row

With `orientation="horizontal"`, top-level items form a row. Branches open panels below it, with deeper panels beside them. When the row does not fit, a Menu button opens the same links in a column. Set `collapse` to `auto`, `always`, `narrow`, or `none`. With `overflow="more"`, trailing items move into a More branch. Mouse users open branches on hover (`open-on="hover"`, default) or by click only (`open-on="click"`). Touch and keyboard users open branches with their chevrons.

On phones the [Site header](/en/smart/composite/site-header/) (`sf-header-site`) moves navigation into a sliding panel where the menu becomes a tree (see [Phone](#phone)). The examples set `collapse="md"` on the header and `collapse="none"` on the menu so the header handles collapse. Keeping the menu horizontal on narrow screens is unsupported.

Second-level panels open below the section. Third and fourth levels open alongside, reversing direction near the window edge. A 2 px primary line at the left panel edge and a semibold label mark the current path. The › arrow indicates children. The example calls `open(id)` to show the panels initially.

:::example {id="smart-components/menu/horizontal" label="Catalog below the row with deeper panels to the side"}
:::

### Mega menu

`region` on a top-level row item • [attribute reference](#attributes)

A large section can open a mega menu spanning the header. An entry with `region: "name"` displays `<template slot="region-name">` from inside the menu. Without a template, it displays subsection columns with headings and links. Subsections without child pages form a row at the bottom. Open it with the chevron or by hovering for 0.5 seconds.

:::example {id="smart-components/menu/mega" label="Catalog mega menu with subsection columns"}
:::

### Site sidebar

`bordered`, `search` • [attribute reference](#attributes)

With `appearance="navigation"` and no `orientation="horizontal"`, the menu forms a sidebar up to four levels deep. Each level is indented one step. The current path is open and the current page highlighted. Add `bordered` for a border. A collapsed branch containing the current page has a 2 px primary line on the border. Use `search` for a field above the column.

:::example {id="smart-components/menu/column" label="Site sidebar with search and four levels"}
:::

### Basic admin navigation

For a basic admin or account area, use the same column with top-level icons, two levels, and compact density (`data-sf-density="compact"` on the wrapper). Second-level labels align with first-level labels. Group headings use the same text size and a muted color.

:::example {id="smart-components/menu/admin" label="Compact two-level admin navigation with top-level icons"}
:::

### Phone

On phones, the [Site header](/en/smart/composite/site-header/) (`sf-header-site`) replaces the row with a slide-out panel. The menu becomes a column tree with the current page’s path open. Press Menu in the example.

Rows in the panel are 44 px high for touch input. Branches along the current path open automatically.

:::example {id="smart-components/menu/phone" label="Site header on a phone with a slide-out menu"}
:::

### Documentation tree

Use `appearance="documentation-tree"` for a borderless tree with indented levels like a documentation outline.

:::example {id="smart-components/menu/documentation-tree" label="Documentation tree"}
:::

### Icon rail

Use `appearance="rail"` for a strip of top-level icons. Labels remain in link names. Branches do not expand.

:::example {id="smart-components/menu/rail" label="Icon rail"}
:::

### Header navigation

The preceding examples use `appearance="navigation"` for site sections. Items start without borders or fill, show a light fill on hover, and highlight the current page with a primary fill and semibold label. Height, padding, type, and radius match ordinary menu rows, with the shared focus ring. Like `default`, this style works in a row or column according to `orientation` and shares branch, panel, Menu button, and keyboard behavior.

In a row, a semibold label and 2 px line at the bottom of the header mark the section containing the current page (`indicator="line"`, default). Use `indicator="fill"` for headers without a bottom border, such as transparent or photo overlays. An open section uses a gray fill.

:::example {id="smart-components/menu/navigation" label="Section marker with a header-edge underline or fill"}
:::

| State | Fill |
|:---|:---|
| Resting | Transparent |
| Hover | `--sf-surface-state-hover` (4%) |
| Pressed | `--sf-surface-state-active` (12%) |
| Open branch in a row | `--sf-surface-state-select` (8%) |
| Current page | `--sf-primary-container-active` (primary at 20% in a light theme and 32% in a dark theme) |

The current page keeps its fill on hover. In forced colors mode it has a border. Rows have a gap of `--sf-space-1/4` unless overridden by `--sf-menu-gap`.

### Section groups

`group`, `collapsible`, and `open` in `items` • [attribute reference](#attributes)

Group site, record, or settings sections under headings. A top-level entry with `group: true` supplies a heading and entries in `items` or `children`. Entries align with other top-level rows without indentation. The heading aligns with their labels and uses the same row height and font in a muted color.

Groups start open unless they have `open: false`. With `collapsible: true`, the heading is a button. `Enter` and `Space` toggle it and emit `sf-menu-toggle` with the group `id`. Groups without `collapsible` cannot collapse. A group containing the current section opens automatically. In markup, use `data-group` and optionally `data-collapsible` on `<li>`.

In a horizontal row (`orientation="horizontal"`) or icon rail, entries appear in place of the group without its heading.

:::example {id="smart-components/menu/groups" label="Two groups" preview=sandbox log_console=true log_open=false}
:::

### Status dot and count

`status` and `count` in `items` • [attribute reference](#attributes)

Use `status` for a colored dot at the end of the row: `success`, `warning`, `error`, `info`, or `neutral`. Screen readers announce a corresponding term with the label (“OK,” “warning,” “error,” “new activity,” or “no data”). Use `count` or a numeric `badge` to add a count after the label. Values above 99 display as `99+` and zero is hidden. A dot precedes the count if both appear.

:::example {id="smart-components/menu/status" label="Five status dots"}
:::

## States

### Current item

Set `current` to the current page item’s `id` to apply `aria-current="page"` to its link. Use `current-from-location` to find it from the page URL.

Each ancestor on the current path has a medium-weight label. In a row, the top-level section uses a 2 px primary underline at the header’s bottom edge (`indicator="line"`, default) or a fill (`indicator="fill"` for a borderless header). In a `bordered` column and row panels the 2 px line follows the border beside each item on the path. Use `search` to add a field above a column.

:::example {id="smart-components/menu/state-current" label="Laptops as the current item"}
:::

The marker identifies the current page. Following a link normally loads a new page that marks its own item. In the examples the page cancels navigation and moves the marker itself (see [Navigation and events](#navigation-and-events)).

### Disabled item

Use `disabled: true` to disable an entry.

:::example {id="smart-components/menu/state-disabled" label="Disabled item"}
:::

## Behavior

### Navigation and events

Before following a link, the menu emits `sf-menu-navigate` with `id`, `href`, and `item`. Cancel it to handle navigation in the page. Modified clicks and middle-clicks bypass the event. `sf-menu-toggle` reports branch expansion or collapse.

:::example {id="smart-components/menu/navigate" label="Move the current-page marker on activation" log="sf-menu-navigate sf-menu-toggle" log_console=false log_open=true}
:::

```js
const menu = document.querySelector('sf-menu');
menu.addEventListener('sf-menu-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

### Controlling branches

Use `open(id)`, `close(id)`, `toggle(id)`, `isOpen(id)`, and `closeAll()` to manage branches. Open, close, and toggle also accept an object, as in `open({id})`. Changes return `{outcome: 'applied'}`. Otherwise the result is `{outcome: 'refused', reason}`: `unknown` for a missing branch, `compact` for a nonexpanding `rail`, `disabled` for a disabled item, `already` for an unchanged state, or `fixed` for a group without `collapsible`.

## Accessibility

- The component renders a `<nav>` named by `label`, with native links. Branches have buttons with `aria-expanded` and `aria-controls`. A branch that is itself a page has a link and an adjacent button.
- `Tab` visits links and buttons in order. `Enter` and `Space` toggle a branch. `Escape` closes the deepest open panel and restores focus to its button. Columns have no flyouts, so Escape leaves column groups open and remains available to the page.
- This uses the WAI-ARIA navigation pattern and has no application `menu` role.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `orientation` | string | `vertical` | `vertical`, `horizontal` | vertical: a column whose branches open in place; horizontal: the first level in a row, each branch a panel below it (deeper ones to the side), placed by the Framework's geometry. |
| `appearance` | string | `default` | `default`, `documentation-tree`, `rail`, `navigation`, `framed` | The class menu's presentations: default, the C30 site menu -- drawn as navigation (rows with no frame, the current page filled in a column, the 2 px line in a header row); documentation-tree, the tree with no borders and an indent per level; rail, a rail of first-level icons whose words stay in the link's name and whose branches do not open (both columns); navigation, a site header's sections -- rows with no frame and no fill at rest, a state-layer fill under the pointer and a plate on the current page -- a row or a column as orientation says. framed, the former default's framed rows (a 1 px frame on every row, no current mark), is a dated name until 2027-01-01. `SF.deprecations` records the emitted `sf-menu--framed` class under `class-c238-menu-default-navigation`. The legacy value `compact` aliases `rail` until 2027-01-01 and is recorded under `value-menu-appearance-compact-to-rail`. |
| `current-from-location` | boolean | false | — | Without current, the item whose link leads to location.pathname is the current page (a trailing slash and index.html do not matter); a link to a section of the page (#address) is current while location.hash names it. History navigation is followed. |
| `collapse` | string | `auto` | `auto`, `always`, `narrow`, `none` | auto: a row that does not fit its width becomes a button opening the same links as a column (with overflow collapse, the default), and a row again when the width is back; always: the button whatever the orientation; narrow: the button while the page is narrower than the md breakpoint (a phone), and then a selector -- its words and icon are the current item's; none: never. |
| `overflow` | string | `collapse` | `more`, `collapse`, `none` | What a row does when its first level does not fit (the values of sf-tabs' overflow where they mean the same): more, priority+ -- the items that do not fit leave the row from its end for a trailing “More” branch (more-label), the section that holds the current page stays while it fits beside it, and with no item left “More” reads “Menu” (toggle-label); collapse (the default), the same “More” above md and the “Menu” button below md, a phone (collapse auto); none, the row stays whole. sf-menu-overflow says which items left. |
| `more-label` | string | — | — | The words of the “More” branch of a row with overflow more; “More” / “More” in the page language when not set. |
| `keep-current` | boolean | true | — | A row with “More” (overflow more, and the default row above md): the section that holds the current page stays in the row while it fits beside “More” -- it changes places with the last shown section. false: it leaves the row in its turn, as any section, and “More” holding it keeps the holds-current mark and says so in its name (“More, contains current page”). |
| `open-on` | string | `hover` | `click`, `hover` | How a row's branch opens with a mouse: hover (the default), a mouse resting on a branch opens it after 300 ms -- a region after 500 ms -- and it closes 500 ms after the mouse has left the branch and its panel (NN/g, WCAG 1.4.13); click, only a press. Touch, a pen and the keyboard always go through the branch's chevron: a section that is a page is a split control, its name a link and the chevron beside it a button “&lt;section>: subsections”. |
| `indicator` | string | `line` | `line`, `fill` | How a row marks its first-level section that is the current page or holds it: line (the default), a 2 px primary line under the whole control lying on the header's bottom border, as the tabs do (sf-header-site publishes that edge), and a medium label; fill, the C23 plate, for a header with no bottom border (over a photo, transparent). An open section has the neutral select plate, never primary. |
| `label` | string | empty | — | The navigation's name (aria-label of its &lt;nav>); the element's aria-label, or the one of a &lt;nav> written inside it, when not set. |
| `toggle-label` | string | — | — | The words of the button a collapsed menu becomes; “Menu” / “Menu” in the page language when not set. |
| `sticky` | boolean | false | — | The menu stays in sight while the page scrolls (position sticky at --sf-menu-sticky-top, 0 by default), and scrolls inside itself when it is taller than the view. For a section navigation beside a long page. |
| `bordered` | boolean | false | — | A column with a border of its own: a hairline of outline-variant at the surface radius, the plates space-1/4 in from it on every side, and the path to the current page marked by a 2 px primary line on its start border at the closed branch that holds it, besides the medium label. Without it a column has no frame and marks the path with the medium label alone (R065 a). A row ignores it: its panels always have the line (R084). |
| `search` | boolean | false | — | A search field over a column: the rows are filtered as the field is typed in -- without case, variants of e treated alike, on the items' words and the group headings; a match keeps its parents, opened, a matching item keeps its children, closed, a matching heading keeps its group -- and the matched words are highlighted (::highlight(sf-menu-match), --sf-mark). Down from the field enters the results, Down and Up walk them, Up from the first goes back; Escape clears the field, or goes back to it from the results. A polite live region says how many matched; “No results” when none. The field stands still and the rows scroll when the host gives the menu a height. A row ignores it. |
| `search-placeholder` | string | — | — | The words in the search field, and its name; “Search” / “Search” in the page language when not set. |
| `current` | string | empty | — | the id of the current page's item; with current-from-location the location decides |
| `aria-label` | string | empty | — | — |
| `items` | array of objects | `[]` | for example `[{"id":"about","label":"About","href":"/about/"},{"id":"catalog","label":"Catalog","children":[{"id":"solutions","label":"Solutions","href":"/catalog/solutions/"}]},{"id":"contacts","label":"Contacts","href":"/contacts/","badge":"3"}]`, `[{"id":"site","label":"Site","group":true,"items":[{"id":"address","label":"Address","href":"#address","icon":"language","status":"warning"},{"id":"code","label":"Code","href":"#code","icon":"code"}]},{"id":"data","label":"Data","group":true,"collapsible":true,"items":[{"id":"tables","label":"Tables","href":"#tables","count":12}]}]` | The items, [{id, label, href?, icon?, badge?, count?, status?, current?, disabled?, open?, region?, target?, external?, children?}] and first-level groups {group: true, label, collapsible?, open?, items}: an array in the property, the same array as JSON in the attribute. Without items the element reads the nested &lt;ul>&lt;li>&lt;a> written inside it (data-group, data-collapsible and data-status on an &lt;li>). |

#### Shared by all components

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Template variant name. |
| `root-class` | string | empty | — | Classes added to the root element the component draws. |
| `root-style` | string | empty | — | Inline style declarations set on the root element the component draws, custom properties included. |

Each attribute has a corresponding camelCase property on the element. For example, `icon-start` becomes `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `open(args: object\|string)` | object | Open the branch with this id. In a row the panels not above it close. sf-menu-toggle fires for each branch that changed, source method. Answers an outcome: applied, or refused with unknown, compact, disabled, already, or fixed for a group that is not collapsible or that a row does not draw. |
| `close(args: object\|string)` | object | Close the branch with this id; in a row the panels inside it close too. Answers an outcome: applied, or refused with unknown, compact, disabled, already, or fixed for a group that is not collapsible or that a row does not draw. |
| `toggle(args: object\|string)` | object | Open the branch if it is closed, close it if it is open. Answers an outcome: applied, or refused with unknown, compact, disabled, already, or fixed for a group that is not collapsible or that a row does not draw. |
| `closeAll()` | object | Close a row's open panels and the panel of the button a collapsed menu is; a column's groups keep their state. Answers an outcome: applied when anything closed, else refused with already. |
| `isOpen(id: string)` | boolean | Whether the branch with this id is open. |

### Events

Events fire on the element and bubble. Event names use the [shared vocabulary](/en/guide/smart-components/names/). For base element events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-menu-navigate` | `{ id: any, href: string, item: object }` | A link of the menu is pressed to go to its page in the same tab: id, href and item of the link. Cancel it to route the page yourself; the browser then does not go. A press that opens another tab or window does not fire it. |
| `sf-menu-toggle` | `{ id: any, open: boolean, source: "user" \| "method", item: object\|null }` | A branch opened or closed: id and item of the branch (null for the panel of a collapsed menu's button), open, and source -- user for a press, a key, the pointer resting or leaving, or focus leaving the menu; method for open, close, toggle and close-all. Fires once for each branch that changed. |
| `sf-menu-overflow` | `{ hidden: array, fits: boolean }` | A row with overflow more changed which first-level items it shows: hidden, the ids of the items now in “More”, in their order (empty when all fit again); fits, false when no item is left beside “More” -- not even one section and “More” fit the row, so the place it stands in can collapse (sf-header-site collapse auto does). |
| `sf-menu-search` | `{ query: string, count: number }` | The search field's words changed: query, the words trimmed (empty when cleared), and count, how many item words and group headings match. |

### About the component

| | |
|:---|:---|
| Tag | `<sf-menu>`, contract `smart.menu` version `1.16.0` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. May change in future releases. Documented and tested in its own scenario, with product verification pending. |
| Before the code loads | The server reserves space with a block skeleton (`data-sf-skeleton="block"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Navigation landmark. Supply a label or `aria-label` where possible. Supports `Tab`, `Enter`, `Space`, and `Esc`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/menu` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-menu` |

## See also

- [Class-based menus](/en/components/navigation/menu/) use static markup.
- [Context menu](/en/smart/navigation/context-menu/) presents actions for a selected object.
- Recipes: [Admin frame](/en/recipes/navigate/admin-frame/), [First paint](/en/recipes/progress/first-paint/), [Site header](/en/recipes/navigate/site-header/)
