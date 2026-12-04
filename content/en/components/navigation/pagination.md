---
title: "Pagination"
description: "Divide a long list into pages and navigate to an adjacent or specific page."
profile: reference
---

# Pagination

:badge[sf-pagination]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

Pagination divides a long list of results into pages, identifies the current page, and provides links to adjacent or specific pages. Place it immediately after the list it controls.

The classes provide page numbers and a page number field. The [pagination smart component](/en/smart/navigation/pagination/) provides complete layouts through its `appearance` attribute:

| Appearance | Example | Use case |
|:---|:---|:---|
| `field` | `⇤ ‹ [3] of 12 › ⇥` | Dense table |
| `numbers` | `‹ 1 … 4 [5] 6 … 12 ›` | Site, catalog, or search results |
| `arrows` | `‹ Back · Page 3 · Next ›` | Page count is unknown or approximate |
| `cursor` | `Start · Next ›` | List with no page numbers or final page |
| `more` | `Show 20 more` | Feed or selection in a dialog |

The smart component also includes a range indicator (“41–60 of 240”) and a page size selector (“20 per page ▾”).

## Example

:::example {id="components/pagination/overview" label="Pagination below a list with a range indicator alongside"}
:::

## Markup

The example above shows the minimum markup: `<nav class="sf-pagination">` contains an `sf-pagination-list` of `sf-pagination-item` items.

- Give the `<nav>` root an `aria-label`. Reserve the navigation region for page controls. The range (“41–60 of 96”) and page size selector (“20 per page ▾”) belong to the list. Place them alongside the `<nav>`.
- Apply `list-none m-0 p-0` to `<ol class="sf-pagination-list">`. Each item holds one page number or arrow. Items are 8 px apart, or 4 px at compact density.
- A page number uses `sf-page-number` with `flex items-cross-center content-main-center`. It matches a size 1 control, square for a short number and wider for more digits.
- Previous and next arrows use `sf-icon-button` with `sf-icon-button--ghost`, `sf-icon-button--on-surface`, and `sf-pagination-direction` to mirror the arrow in right-to-left layouts.
- The component has no script. The application or smart component supplies numbers, URLs, and navigation.
- The smart component assembles the other parts in the class table, including the page size selector (`sf-pagination-count`), selected-row indicator, and range.

In a narrow column, such as a sidebar or phone layout, page controls shrink to the width of their digits and the row stays on one line.

A divider below the pagination row marks the end of a list placed directly on a page. Within a card, shaded surface, `bg-surface-*` block, docked panel, or popover, the enclosing edge or background already marks the boundary. The divider becomes transparent to avoid a duplicate line just above that edge. It still occupies one pixel so row height stays the same. The public `--sf-pagination-divider-color` variable controls this divider and the divider for the “Show more” row. For a custom page border outside these surfaces, set it to `transparent`:

```css
.list-box { border: var(--sf-px) solid var(--sf-outline-variant); --sf-pagination-divider-color: transparent; }
```

## Variants

### Size

`sf-pagination--size-1/2` • [reference](#classes)

Without a modifier, numbers and arrows are size 1 controls (40 px). Use `sf-pagination--size-1/2` below a dense table to reduce the row to size 1/2 (32 px, with a 20 px icon). Set the arrows to `sf-icon-button--size-1`. The row modifier also reduces their size.

:::example {id="components/pagination/sizes" label="Sizes 1 and 1/2"}
:::

### Page links

When each page has its own URL, use `<a href>` for numbers and arrows. Users can open a page in a new tab, copy its URL, and navigate without JavaScript. Style the arrows like icon buttons and add `rel="prev"` and `rel="next"`. On the first or last page, omit the unavailable arrow’s URL and set `aria-disabled="true"`. Use buttons if a script switches results without changing the URL. The example script updates only the current page indicator so the reader stays on the documentation page.

:::example {id="components/pagination/links" label="Linked page numbers"}
:::

### Long ranges

`sf-page-number--ellipsis` • [reference](#classes)

For a long range, show the first and last pages, the current page, and its neighbors. Represent gaps with `sf-page-number--ellipsis`. The ellipsis is plain text, receives no focus, and has `aria-hidden="true"` on its item.

:::example {id="components/pagination/long-range" label="Pages with gaps"}
:::

### Page number field

For long lists such as table views, place a page number field between the arrows. It shows the current page and lets users jump to any page by number. Use `sf-pagination-page-field` around an `sf-input` with `sf-pagination-page-input`. When the total is exact, follow it with muted `sf-pagination-of` text such as “of 12.” First, previous, next, and last arrows are icon buttons with `sf-pagination-direction`. Your code handles the entered number. The [`<sf-pagination>` smart component](/en/smart/navigation/pagination/) builds this layout, calculates the page count from `total` and `page-size`, navigates on `Enter`, and dispatches `sf-page-change`.

:::example {id="components/pagination/page-field" label="Page number field"}
:::

## States

Page numbers look like transparent buttons at rest. The component applies button fills on hover and press.

### Current page

The `selected` class or `aria-current="page"` highlights the current page with a soft `--sf-primary-container` fill and no border. Include `aria-current="page"` for accessibility.

:::example {id="components/pagination/state-current" label="Regular and current pages"}
:::

### Disabled

The `disabled` class dims a number. Also set the `disabled` attribute on the button to keep it out of the focus order. Disable unavailable arrow buttons on the first or last page with `disabled`, as in the main example.

:::example {id="components/pagination/state-disabled" label="Disabled page number"}
:::

### Focus

A focused number receives a `:focus-visible` ring. The example uses the `focus-visible` class, which the component styles like the pseudo-class.

:::example {id="components/pagination/state-focus" label="Focused page number"}
:::

## Usage

### Legacy names

The legacy `sf-page-number--circle` class renders a square until 2027-01-01 and is recorded in `SF.deprecations`. Square is the only shape, so `sf-page-number--square` is optional. Replace any “Found: …” counter (`sf-pagination-total`) inside `<nav>` with a range alongside the row.

## Accessibility

- Use a `<nav>` root with an `aria-label`, such as “Result pages,” and put the page numbers in a list.
- Mark the current page with `selected` and `aria-current="page"`.
- Give numbers an `aria-label` such as “Page 4,” and arrows “Previous page” and “Next page.” Hide icons with `aria-hidden="true"`.
- Keep the ellipsis out of the Tab order and hidden from screen readers.
- Enter activates numbers and arrows. Space also activates buttons. The component supplies the focus ring.

## Classes

**`sf-pagination`**

| Element | Classes |
|:---|:---|
| Block | `sf-pagination` |
| Parts | `sf-pagination-actions`, `sf-pagination-actions-count`, `sf-pagination-actions-separator`, `sf-pagination-bottom`, `sf-pagination-container`, `sf-pagination-count`, `sf-pagination-gap`, `sf-pagination-item`, `sf-pagination-item-field`, `sf-pagination-left`, `sf-pagination-link`, `sf-pagination-list`, `sf-pagination-main`, `sf-pagination-marked`, `sf-pagination-marked-text`, `sf-pagination-more`, `sf-pagination-of`, `sf-pagination-page`, `sf-pagination-page-field`, `sf-pagination-page-input`, `sf-pagination-pages-label`, `sf-pagination-place`, `sf-pagination-progress`, `sf-pagination-range`, `sf-pagination-shown`, `sf-pagination-slot`, `sf-pagination-top`, `sf-pagination-total` |
| Modifiers | `sf-pagination--footer`, `sf-pagination--more` |
| Sizes | `sf-pagination--size-1/2` |

**`sf-page-number`**

| Element | Classes |
|:---|:---|
| Block | `sf-page-number` |
| Modifiers | `sf-page-number--ellipsis`, `sf-page-number--square` |

The class and variable lists come from the release stylesheet and are updated with each release.

## Variables

The component reads these internal variables, and modifiers set their values. Their names and behavior can change. Use shared tokens to style a project and the template to customize a smart component in depth (see [Component variables](/en/guide/components/what-is/#component-variables)). Defaults come from the base rule (`.sf-pagination`, `.sf-page-number`). Only modifiers set variables without defaults.

| Variable | Default | Sets |
|:---|:---|:---|
| `--sf-pagination--block-size` | `calc(2 * var(--sf-pagination--padding-block) + var(--sf-pagination--control-height) + var(--sf-px))` | `min-height`, `min-block-size` |
| `--sf-pagination--control-height` | `var(--sf-ui-1--control-height)` | `--sf-pagination--block-size`, `flex`, `min-width`, `min-inline-size`, `--sf-page-number--width`, `height`, `block-size` |
| `--sf-pagination--padding-block` | `var(--sf-space-1)` | `--sf-pagination--block-size`, `--sf-pagination-main--padding-bottom`, `--sf-pagination-main--padding-top` |
| `--sf-pagination--place-x` | `var(--sf-ui-1--text-space-x)` | `min-width`, `min-inline-size`, `--sf-button--padding-inline-start`, `--sf-button--padding-inline-end`, `--sf-page-number--space-x` |
| `--sf-pagination--space-x` | `var(--sf-ui-1--space-x)` | `flex` |
| `--sf-pagination--text-height` | `var(--sf-text-height-1)` | `line-height` |
| `--sf-pagination--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-pagination-actions--background-color` | Unset. Set by modifiers such as `.sf-pagination-actions`: `var(--sf-surface-raised)` | `background-color` |
| `--sf-pagination-actions--border-color` | Unset. Set by modifiers such as `.sf-pagination-actions`: `var(--sf-outline-variant)` | `border-top-color`, `border-block-start-color` |
| `--sf-pagination-actions--gap` | Unset. Set by modifiers such as `.sf-pagination-actions`: `var(--sf-gap--groups)` | `gap` |
| `--sf-pagination-actions--padding-block` | Unset. Set by modifiers such as `.sf-pagination-actions`: `var(--sf-space-1)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-pagination-actions--padding-inline` | Unset. Set by modifiers such as `.sf-pagination-actions`: `var(--sf-space-2)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-pagination-actions--radius` | Unset. Set by modifiers such as `.sf-pagination-actions`: `var(--sf-radius--surface)` | `border-radius` |
| `--sf-pagination-block-size-1` | Unset. Set by modifiers such as `:root`: `calc(2 * var(--sf-space-1) + var(--sf-ui-1--control-height) + var(--sf-px))` | — |
| `--sf-pagination-bottom--background-color` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-bottom`: `transparent` | `background-color` |
| `--sf-pagination-bottom--gap` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1/2)` | `gap` |
| `--sf-pagination-bottom--padding-bottom` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1)` | `padding-bottom` |
| `--sf-pagination-bottom--padding-top` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-bottom`: `var(--sf-space-1)` | `padding-top` |
| `--sf-pagination-container--background-color` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-container`: `transparent` | `background-color` |
| `--sf-pagination-container--font-size` | Unset. Set by modifiers such as `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-container--gap` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-container`: `var(--sf-pagination-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-pagination-container--line-height` | Unset. Set by modifiers such as `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-count--background-color` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-count`: `transparent` | `background-color` |
| `--sf-pagination-count--font-size` | Unset. Set by modifiers such as `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-count--gap` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-count`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-count--line-height` | Unset. Set by modifiers such as `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-left--background-color` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-left`: `transparent` | `background-color` |
| `--sf-pagination-left--gap` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-left`: `var(--sf-space-1)` | `gap` |
| `--sf-pagination-main--background-color` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-main`: `transparent` | `background-color` |
| `--sf-pagination-main--border-bottom-width` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-main`: `var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-main--border-color` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-main`: `var(--sf-pagination-divider-color, var(--sf-pagination-main--line-on-place, var(--sf-outline-variant)))` | `border-color` |
| `--sf-pagination-main--border-style` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-main`: `solid` | `border-style` |
| `--sf-pagination-main--line-on-place` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-main`: `color-mix(in srgb, transparent, var(--sf-place--ink-variant) 0%)` | `--sf-pagination-main--border-color` |
| `--sf-pagination-main--padding-bottom` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-main`: `var(--sf-pagination--padding-block)` | `padding-bottom` |
| `--sf-pagination-main--padding-top` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-main`: `var(--sf-pagination--padding-block)` | `padding-top` |
| `--sf-pagination-marked--background-color` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-marked`: `transparent` | `background-color` |
| `--sf-pagination-marked--gap` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-marked`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-marked-text--color` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-marked-text:nth-child(1)`: `var(--sf-on-surface-variant)` | `color` |
| `--sf-pagination-marked-text--font-family` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-marked-text`: `var(--sf-text--family)` | `font-family` |
| `--sf-pagination-marked-text--font-size` | Unset. Set by modifiers such as `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-marked-text--font-weight` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-marked-text:nth-child(1)`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-pagination-marked-text--line-height` | Unset. Set by modifiers such as `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-pagination-page-input--digits` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-page-field`: `1` | `width`, `inline-size` |
| `--sf-pagination-top--background-color` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-top`: `transparent` | `background-color` |
| `--sf-pagination-top--border-bottom-width` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-top`: `var(--sf-px)` | `border-bottom-width` |
| `--sf-pagination-top--border-color` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-top`: `var(--sf-pagination-divider-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-pagination-top--border-style` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-top`: `solid` | `border-style` |
| `--sf-pagination-top--padding-bottom` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-top`: `calc(var(--sf-space-3) - var(--sf-space-1))` | `padding-bottom` |
| `--sf-pagination-total--background-color` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-total`: `transparent` | `background-color` |
| `--sf-pagination-total--font-size` | Unset. Set by modifiers such as `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-pagination-total--gap` | Unset. Set by modifiers such as `.sf-pagination .sf-pagination-total`: `var(--sf-space-1/3)` | `gap` |
| `--sf-pagination-total--line-height` | Unset. Set by modifiers such as `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--background-color` | `var(--sf-pagination-page-background-color, transparent)` | `background-color` |
| `--sf-page-number--border-end-end-radius` | Unset. Set by modifiers such as `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-end-radius` |
| `--sf-page-number--border-end-start-radius` | Unset. Set by modifiers such as `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-end-start-radius` |
| `--sf-page-number--border-start-end-radius` | Unset. Set by modifiers such as `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-end-radius` |
| `--sf-page-number--border-start-start-radius` | Unset. Set by modifiers such as `.sf-page-number--square`: `var(--sf-pagination-page-radius, var(--sf-radius--ui))` | `border-start-start-radius` |
| `--sf-page-number--border-width` | Unset. Set by modifiers such as `.sf-page-number--ellipsis`: `0` | `border-width` |
| `--sf-page-number--color` | `var(--sf-pagination-page-color, var(--sf-on-surface))` | `color` |
| `--sf-page-number--font-size` | Unset. Set by modifiers such as `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-page-number--font-weight` | Unset. Set by modifiers such as `.sf-page-number--ellipsis`: `var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-page-number--height` | Unset. Set by modifiers such as `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--control-height)` | `height`, `block-size` |
| `--sf-page-number--line-height` | Unset. Set by modifiers such as `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-page-number--space-x` | Unset. Set by modifiers such as `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--space-x)` | `padding-left`, `padding-right`, `padding-inline`, `min-width`, `min-inline-size` |
| `--sf-page-number--width` | Unset. Set by modifiers such as `.sf-pagination.sf-pagination--size-1/2`: `var(--sf-ui-1/2--control-height)` | `min-width`, `min-inline-size` |

## See also

- [Pagination smart component](/en/smart/navigation/pagination/)
- [Icon buttons](/en/components/actions/icon-buttons/)
