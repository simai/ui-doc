---
title: "Table of contents"
description: "Link to sections on one page and highlight the current section while scrolling. Choose a column, collapsible row, rail, or anchor bar."
---

# Table of contents

:badge[sf-contents]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

The table of contents links to sections on one page and marks the current section as the reader scrolls. Its four layouts suit documentation, help pages, long articles, and settings forms. Use [Pager](/en/smart/navigation/pager/) for neighboring pages and [Menu](/en/smart/navigation/menu/) for site sections.

## Example

:::example {id="smart-components/contents/overview" label="Column" preview=sandbox}
:::

## Markup

Add a single element.

```html
<sf-contents target="#article"></sf-contents>
```

By default, the component collects `h2` and `h3` headings from the page’s `<main>`, or from `<body>` if no main element exists. Set `target` to a CSS selector to specify another container. Place the contents beside an article in a grid cell. See [Give a sticky column enough height](#give-a-sticky-column-enough-height) for the layout.

- `levels` selects one heading level (`2`) or a range (`2-3` by default). Deeper levels are indented.
- A heading without an `id` gets one derived from its text. Headings inside `[hidden]` or `[data-sf-contents-skip]` are skipped.
- `label` sets the list heading and navigation name. It defaults to “On this page” in the page language.

Supply a prepared list through the `items` property or links inside the element. See [Section sources](#section-sources).

## Variants

Use `layout` to select the presentation. The list and its behavior are shared across layouts.

| `layout` | Appearance | Where to use it |
|:---|:---|:---|
| `column` | Sticky heading and list along a line, with a bar marking the current section | Documentation or help on wide screens |
| `sheet` | A button with the current section and a reading progress line. It opens the list. | Phones or narrow columns |
| `rail` | An edge mark for each section, longer for the current one. Labels appear on hover and focus. | Articles and landing pages where navigation should stay unobtrusive |
| `bar` | A sticky row of section anchors with an underline on the current one | Long forms and settings pages |
| `auto` | `column` at or above the `collapse` breakpoint, `sheet` below | Documentation at any width |

See the [example](#example) at the top for the column layout.

### Collapsible row

`layout` • default `auto` • [attribute reference](#attributes)

With `layout="sheet"`, a single button shows the current section with a reading progress line below it. Activate it to open the list. Selecting a section, pressing `Escape`, or clicking outside closes it.

:::example {id="smart-components/contents/sheet" label="Button"}
:::

### Edge marks

`layout` • default `auto` • [attribute reference](#attributes)

With `layout="rail"`, each section has a short mark, and the current section has a longer one. Names appear on hover and focus and always remain available as link names for screen readers.

:::example {id="smart-components/contents/rail" label="Edge marks"}
:::

### Anchor bar

`layout` • default `auto` • [attribute reference](#attributes)

Use `layout="bar"` for a row of anchors above the sections. The current section is underlined. The row sticks to the top while scrolling, which suits a long form with all sections on one page.

:::example {id="smart-components/contents/bar" label="Anchor bar"}
:::

Sections that do not fit move, in order and without splitting, into a trailing “More (n)” menu. As with [Tabs](/en/smart/navigation/tabs/), the current section stays visible. Set `overflow="scroll"` to scroll horizontally instead.

:::example {id="smart-components/contents/bar-narrow" label="Narrow row with More"}
:::

### Responsive layout

`layout`, `collapse` • [attribute reference](#attributes)

The default `layout="auto"` uses a column at or above the `collapse` breakpoint and a collapsible row below it. Choose a SIMAI Framework grid step: `sm` (32rem), `md` (44rem), `lg` (60rem, default), or `xl` (72rem). A component CSS `@media` rule applies the right layout on first paint without JavaScript. The example uses `collapse="sm"`. Narrow the viewport to switch from a column to a button.

:::example {id="smart-components/contents/auto" label="Column" preview=sandbox}
:::

### Size

`size` • default `1/2` • [attribute reference](#attributes)

The `size` setting applies to text and the collapsible row button. Use `1/2` (default) or `1`.

:::example {id="smart-components/contents/sizes" label="Two sizes"}
:::

### Line

`line` • default `own` • [attribute reference](#attributes)

Column items sit along a thin line, with a segment marking the current section. With `own`, the component draws its own line. With `edge`, place it flush against the column divider so the marker overlays it. With `none`, only color marks the current section.

:::example {id="smart-components/contents/line" label="Component line, column divider, or no line"}
:::

### Nested items

`expand` • default `all` • [attribute reference](#attributes)

Use `expand="all"` to show all levels. Use `expand="current"` to expand only the branch being read and collapse other sections to their top-level entries. This keeps long outlines within reach. The rail and bar always show all entries.

:::example {id="smart-components/contents/expand" label="All levels or current branch"}
:::

## Behavior

### Give a sticky column enough height

A sticky element moves only within its parent. For a column, rail, or anchor bar to stay visible, its container must stretch to the height of the adjacent content. A grid cell does this by default. Using `align-items: start` or `align-self: start` shrinks the cell to the list height and makes it scroll away.

```html
<style>
  .page { display: grid; grid-template-columns: minmax(0, 1fr) 14rem; gap: 1.5rem; }
  /* without align-items: start, the aside stretches to the height of the article */
</style>
<div class="page">
  <article id="article">…</article>
  <aside><sf-contents target="#article"></sf-contents></aside>
</div>
```

In a `flex` row, keep `align-self: stretch` on the `aside`. The sticky column stops `--sf-contents-inset-block-start` below the viewport top (default `--sf-space-1`). With a sticky header, set this to the header height. Disable sticking with `sticky="false"`.

### Section sources

The first available source wins.

1. Use `items` with `[{id, text, level?}]` if the server already knows the sections, as Docara does. Pass the list as a property or a JSON island inside the element. The attribute does not hold lists. The heading `level` defaults to `2`.
2. Write links inside the element as `<a href="#id">text</a>`. Use `data-level="3"` or `aria-level` for a deeper level. The component reads these links once to build the list.
3. Otherwise, it collects headings from `target` within `levels`.

```html
<sf-contents layout="auto">
  <script type="application/json" data-sf-settings>{"items": [
    {"id": "intro", "text": "Introduction", "level": 2},
    {"id": "cdn", "text": "Using a CDN", "level": 3}
  ]}</script>
</sf-contents>
```

The rendered list uses ordinary links (`<a href="#intro">`), so the browser can navigate to a section without JavaScript. The server renders the initial element from its snapshot (`static/default/*.html`), including the tag, island, and list marked with `data-sf-static`.

### Current section

The current section is the last one whose top has reached or passed the top of the scroll region. At the end of scrolling, it is the last visible section. The region’s `scroll-padding-top` defines that top edge. A page with a sticky header sets `html { scroll-padding-top: … }` to align both navigation and the active marker. For headings inside a scrollable block, the component tracks the nearest scrolling ancestor, as in these examples.

- The current link has `aria-current="location"`.
- The `current` property contains its `id`.
- Scrolling or selecting another section emits `sf-contents-change` with `detail: {id, previous}`. Identifying the initial section emits no event.

```js
const contents = document.querySelector('sf-contents');
contents.addEventListener('sf-contents-change', ({detail}) => {
  analytics.track('section', detail.id);
});
```

The example scrolls sections within their own container and uses `sf-contents-change` to list visited sections below it, as an analytics listener might.

:::example {id="smart-components/contents/change" label="Section changes" preview=sandbox log="sf-contents-change" log_open=false}
:::

### Section links and the URL

Selecting a link scrolls smoothly to the section and focuses it, unless reduced motion disables the animation. A section without `tabindex` receives `tabindex="-1"`. With `hash` enabled (default), selecting or scrolling to a section writes its `#id` to the URL with `history.replaceState`, without adding history entries. Use `hash="false"` to preserve the URL, as on this page. Modified clicks retain normal browser behavior.

### Actions

- `refresh()` collects headings again after the page’s content changes.
- `toggle()` opens or closes the collapsible row’s list. It returns a refusal in other layouts.

### Appearance

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-contents-color` | Link color | `--sf-on-surface-variant` |
| `--sf-contents-current-color` | Current link, its bar, tick, or underline, and the reading progress line | `--sf-primary` |
| `--sf-contents-line-color` | Column line, anchor bar border, and reading progress track | `--sf-outline-variant` |
| `--sf-contents-background-color` | Anchor bar fill and open sheet list background | `--sf-surface-page` / `--sf-surface-popup` |
| `--sf-contents-indent` | Indent for deeper levels | `--sf-space-1/2` |
| `--sf-contents-gap` | Space between links | `0` (column), `--sf-space-1/2` (rail), `--sf-space-1/4` (anchors) |
| `--sf-contents-inset-block-start` | Top offset for the sticky column, rail, and anchor bar | `--sf-space-1` |
| `--sf-contents-z-index` | Stacking order of the anchor bar and open sheet list | `--sf-z-index-5` |

## Accessibility

- The element renders a `<nav>` landmark named by `label`. Avoid wrapping it in a second `<nav>`.
- `Tab` reaches each link. The current section has `aria-current="location"`.
- In a collapsible row, the button name combines the heading and section (“heading: section”) and exposes `aria-expanded`. `Enter` or `Space` opens the list. `Escape` closes it and returns focus to the button. Selecting a section or clicking outside also closes it.
- Rail labels stay visually hidden until hover or focus but remain the link names.
- The reading progress line is decorative and hidden from assistive technology.
- After navigation, focus moves to the section so `Tab` continues through its content.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `layout` | string | `auto` | `auto`, `column`, `sheet`, `rail`, `bar` | Use a side list with a current marker, a disclosure with reading progress, edge marks with labels on hover, focus, or touch, or a sticky anchor bar with overflow handling. Auto uses a CSS media rule to select a column at or above `collapse` and a sheet below it, including at first paint. Below `md` (44rem), the disclosure opens a bottom sheet. For an inline outline above an article on a phone, use a column with `sticky="false"`. The legacy `compact` alias for `sheet` remains until 2027-01-01. |
| `collapse` | string | `lg` | `sm`, `md`, `lg`, `xl` | With layout auto: the Framework breakpoint (sm 32rem, md 44rem, lg 60rem, xl 72rem) below which the column turns into the sheet |
| `target` | string | empty | — | A CSS selector of the content whose headings make the contents, when no items are given; empty: the page's main, else its body. The headings found get an id when they have none |
| `levels` | string | `2-3` | — | The heading levels collected from the target: one level (2) or a range (2-3). A deeper level is indented |
| `size` | string | `1/2` | `1/2`, `1` | The ladder rung of the text and of the sheet view's controls |
| `sticky` | boolean | true | — | Every layout stays in view while the page scrolls (position sticky, below --sf-contents-inset-block-start): the column, the rail, the bar, and the sheet's button, which takes the page surface as its backing so nothing shows through it |
| `line` | string | `own` | `own`, `edge`, `none` | Who draws the line the entries stand on, in the column and the bar: own (the default) -- the element draws its 1 px line; edge -- the host's divider is the line: the element draws none and the current section's 2 px mark lies on its inline-start edge (the bar: its bottom edge), over the divider's pixel, so the host puts it flush against its divider (an inset shadow or a border on the column, the element its first child); none -- no line and no mark, the current section is its ink and weight alone. The text's distance from the line is --sf-contents-inset-inline |
| `expand` | string | `all` | `all`, `current` | Which deeper entries the column and the sheet's list show: all (the default) every level; current only the deeper entries of the current branch -- the top-level section being read and the entries under it -- the other branches folded to their top entry, as a long documentation page needs. The rail and the bar show every entry |
| `overflow` | string | `more` | `more`, `scroll` | In a bar, `more` moves whole sections in order to a trailing “More (n)” menu and keeps the current one visible, as in `sf-tabs`. Use `scroll` for horizontal scrolling without a scrollbar, the behavior before 1.5.0 (journal entry `behaviour-contents-bar-overflow-more`). |
| `hash` | string | `choose` | `choose`, `scroll`, `false` | When the address shows the current section, with history.replaceState, so no history entry is added: choose (the default) writes #id when a section is chosen; scroll also when the page is scrolled to one; false never. Before 1.5.0 this was a boolean and on meant scroll; true and an empty attribute now read as choose (journal behaviour-contents-hash-choose) |
| `label` | string | — | — | List heading and navigation name. Defaults to the localized “On this page.” |
| `heading-level` | integer | `2` | 2 to 6 | Outline level of the list heading (`role="heading"` and `aria-level`). The column shows it, and it names the navigation in every layout. |
| `items` | array | `[]` | For example, `[{"id":"intro","text":"Introduction","level":2},{"id":"cdn","text":"Via CDN","level":3,"count":2,"status":"error"}]` | Pass sections as `[{id, text, level?, count?, status?}]` when the server knows them. The component tracks the supplied IDs instead of collecting headings. Level defaults to 2. A positive count and a status of error, warning, or success add an `sf-badge` with `line="text"` to the entry and its name, such as “Contacts: 2 errors.” Selecting an error section focuses its first invalid field. Inline links use `data-count` and `data-status`. |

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
| `refresh()` | object | Collects the headings of the target again (vocabulary refresh): for a page whose content changed after the contents drew |
| `toggle()` | object | Opens the sheet view's list when it is closed and closes it when it is open; refused (reason not-compact, its name kept) while the layout is not the sheet |

### Events

Events fire on the element and bubble. Event names use the [shared vocabulary](/en/guide/smart-components/names/). For base element events, see [Base interface](/en/guide/smart-components/model/#base-interface).

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-contents-change` | `{ id: any, previous: any }` | The current section changed, by scrolling or by a section chosen: a fact, sent as sf-contents-change, not when the element first finds it |

### About the component

| | |
|:---|:---|
| Tag | `<sf-contents>`, contract `smart.contents` version `1.9.0` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. May change in future releases. Documented and tested in its own scenario, with product verification pending. |
| Before the code loads | The server reserves space with a block skeleton (`data-sf-skeleton="block"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Named navigation landmark. `Tab` moves between links. `Enter` scrolls to a section and focuses it. Enter or Space opens the sheet button. Escape closes it and restores focus to the button. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/contents` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-contents` |

## See also

- [Pager](/en/smart/navigation/pager/) opens a neighboring page.
- [Menu](/en/smart/navigation/menu/) navigates site sections.
- [Tabs](/en/smart/navigation/tabs/) switches panels in place on the page.
