---
title: "Layout"
description: "Arrange elements in rows, columns, or grids using layout utilities in markup."
---

# Layout

Use utilities in markup to arrange elements in a row, column, or grid. This page covers flexbox, grid, page containers, spacing, and visibility.

## Arrange component parts in markup

**Component CSS styles the parts. Layout utilities position them.** A component supplies color, size, borders, and corner radii. To place its parts in a flex container, add utilities to the markup.

The same part can appear in different compositions. The person building the page chooses the arrangement, while the component defines its appearance.

A missing class produces no error. Without the container or alignment classes, the parts may end up in a corner.

```html
<span class="sf-radio-button-box flex">…</span>
<span class="sf-radio-button-box flex content-main-center items-cross-center">…</span>
```

In the first line, the radio button’s dot sits in the corner of the ring. In the second, it sits in the center.

Smart components generate their own markup (see [Markup and templates](/en/guide/smart-components/markup/)). Check the layout classes wherever you write markup yourself, including project templates, examples, and pages.

**Hints in the source.** In the source CSS, a `utility-hint` comment above a component rule lists the utilities the design calls for. You can omit defaults such as `flex-row`, `flex-nowrap`, and `justify-start`. Include `flex` itself and any classes that enable a column, wrapping, or alignment away from the start. The hint uses `.items-center` for cross-axis alignment. In component markup, use `items-cross-center`, as the reference examples do. The `items-center` class sets `place-items: center` on both axes.

```css
/* utility-hint: display/flex (.flex) flex-direction/row (.flex-row)
   flex-wrap/nowrap (.flex-nowrap) justify-content/center (.justify-center)
   align-items/center (.items-center) */
.sf-radio-button .sf-radio-button-box { … }
```

**Check the rendered page.** Layout values may come from a utility, project CSS, inline styles, or a component modifier. The distributed CSS also nests `@supports`, `@layer`, and `:where()`. The browser resolves the final values. To check them, load the script from the documentation:

```html
<script src="/en/assets/tools/layout-check.js"></script>
```

You can also paste the file’s contents into the browser console. The checker prints a console table, and `sfLayoutCheck()` returns the results as an array. Pass a root element to check just part of the page. The check leaves the page unchanged and sends no data. Use the script during development and omit it from production builds.

The checker reports two cases it can establish from the rendered page:

- The element is a container, but its alignment is still the default. The intended alignment from the design is missing.
- The element has a `gap` but is not a layout container, so the gap between its parts has no effect.

A component modifier can supply the intended layout. For example, `sf-menu--horizontal` puts a menu in a row. The checker temporarily removes a part’s modifiers and looks for a change in the computed value. If it changes, the modifier supplied the value. The page may also achieve the intended layout through `text-align`, spacing, or the parent grid. The checker skips hidden elements and labels without child elements.

## Flex rows and columns

Use a flex container to arrange items along one axis.

| Task | Utilities |
|:---|:---|
| Enable flexbox | `flex`, `inline-flex` |
| Set direction | `flex-row`, `flex-col`, `flex-row-reverse`, `flex-col-reverse` |
| Set wrapping | `flex-wrap`, `flex-nowrap`, `flex-wrap-reverse` |
| Space items | `gap-*`, `gap-x-*`, `gap-y-*` |
| Align along the main axis | `justify-start`, `justify-center`, `justify-between`… |
| Align along the cross axis | `items-cross-start`, `items-cross-center`, `items-cross-stretch`… |
| Align along both axes | `center-center`, `start-center`, `end-end`… |
| Set item sizing behavior | `flex-1`, `flex-none`, `grow`, `shrink-none`, `basis-1/3` |
| Align one item | `self-cross-center`, `self-main-end` |

```html
<div class="flex items-cross-center content-main-between gap-1">
  <span>Heading</span>
  <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
    <span class="sf-button-text-container">Action</span>
  </button>
</div>
```

**Main and cross axes.** The `main` axis follows the flow of items. The `cross` axis runs perpendicular to it. With `flex-col`, the main axis runs vertically, so `justify-center` centers items vertically. Names such as `items-cross-*` and `self-cross-*` identify the cross axis explicitly.

Use `justify-*` utilities for main-axis alignment.

Read two-axis shorthands like `center-center` in main-axis, cross-axis order. For example, `start-center` aligns items to the start of the main axis and the center of the cross axis.

## Grid

Use grid when items need to line up on both axes.

| Task | Utilities |
|:---|:---|
| Enable grid | `grid`, `inline-grid` |
| Set the column count | `grid-col-1` through `grid-col-12`, `grid-col-none`, `grid-col-subgrid` |
| Place an item | `col-span-2`, `col-span-full`, `col-start-3`, `row-span-2` |
| Set automatic tracks and flow | `auto-cols-fr`, `auto-rows-min`, `grid-flow-*` |
| Set gaps | `gap-*`, `col-gap-*`, `row-gap-*` |

`grid-col-3` creates three equal columns with `repeat(3, minmax(0, 1fr))`. Content cannot force a column wider than its share. With `subgrid`, a nested grid can align to its parent’s columns.

```html
<ul class="grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
  <li>…</li>
  <li class="md:col-span-2">…</li>
</ul>
```

## Page container

`container` fills the available width and adds side padding. Its maximum width and side padding increase at successive breakpoints. Use it to wrap the main page content. To center it, add `m-inline-auto` because the container itself sets no margins.

A breakpoint-specific class such as `sm:container` or `md:container` fills the available width below that breakpoint. At the breakpoint, its width is capped at the corresponding step and stays capped on wider screens.

On desktop, `max-container-1` through `max-container-8` on an ancestor limit the width of every nested `container`. The limits use size scale steps from `--sf-h5` through `--sf-i4`, so one class on a wrapper can set the content width for an entire section.

```html
<body class="max-container-3">
  <main class="container m-inline-auto">…</main>
</body>
```

For complete page layouts with headers, sidebars, and content regions, see [Layouts and composition](/en/guide/layouts/) and [Page regions](/en/guide/layouts/building/slots/#page-regions). Layout utilities provide the building blocks.

### Example: Header, hero, and cards

You can build a simple page directly from utilities and existing components without a composition document:

```html
<header class="border-bottom-1 border-outline-variant">
  <div class="container m-inline-auto p-y-2 flex flex-wrap items-cross-center content-main-between gap-2">
    <a href="/">Project name</a>
    <nav aria-label="Main menu">
      <ul class="list-none m-0 p-0 flex flex-wrap gap-2">
        <li><a href="/catalog/">Catalog</a></li>
        <li><a href="/contacts/">Contact</a></li>
      </ul>
    </nav>
  </div>
</header>

<main class="container m-inline-auto flex flex-col gap-4 p-y-4">
  <section class="flex flex-col gap-2 md:w-2/3">
    <h1 class="sf-h-1 m-0">Hero heading</h1>
    <p class="sf-body-large m-0 color-on-surface-variant">One sentence about what visitors will get.</p>
    <a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-2 self-cross-start">
      <span class="sf-button-text-container">Get started</span>
    </a>
  </section>

  <ul class="list-none m-0 p-0 grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
    <li class="p-2 radius-surface bg-surface-container flex flex-col gap-1">
      <h2 class="sf-h-4 m-0">First card</h2>
      <p class="m-0 color-on-surface-variant">Short description.</p>
    </li>
    <!-- remaining cards -->
  </ul>
</main>
```

The centered container wraps the content. The header lets the menu wrap on narrow screens. At `md`, the hero takes up two-thirds of the available width. The card grid has one column on phones, two from `md`, and three from `lg`. Padding and gaps use the UI scale and grow automatically on desktop. The call to action links to another page, so the markup uses a link styled with button classes. See [Component accessibility](/en/guide/components/surfaces-and-accessibility/).

Collapsing the menu into a button on narrow screens requires interactive behavior. Use a component or project script, such as a [drawer](/en/smart/overlays/drawer/) containing the menu.

## Spacing with `gap`, `space`, and margins

Choose the spacing utility according to where the spacing belongs:

- **`gap-*`** is the usual choice for flexbox and grid. Set `gap-*`, `gap-x-*`, or `gap-y-*` on the container to space its children.
- **`space-x-*` and `space-y-*`** work in normal flow outside flexbox and grid. They add a margin to each child after the first.
- **`m-*`** adds a margin to an individual element when the spacing belongs to that item.

## Visibility and print

`hidden` removes an element from layout. `invisible` hides it while preserving its space. Combine display utilities with a breakpoint for responsive visibility. For example, `hidden lg:block` shows an element only on desktop.

`sr-only` hides an element visually while keeping it available to screen readers. `not-sr-only` makes it visible again. For print, use `print-hidden`, `print-block`, or `print-flex`.

**See also:** [Component anatomy](/en/guide/components/what-is/#anatomy-root-parts-modifiers-and-states), [Markup and templates](/en/guide/smart-components/markup/), and [Page regions](/en/guide/layouts/building/slots/#page-regions).
