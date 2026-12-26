---
title: "Container queries"
description: "Makes an element a query container so its descendants can adapt to its width."
---

# Container queries

`query-container` makes an element a query container. The `cq-sm:` through `cq-xl:` prefixes on descendants respond to its width independently of the viewport. Use it for cards, widgets, and panels that can appear in both wide and narrow columns.

## Example

### Narrow and wide containers

Both containers use the same `grid grid-col-1 cq-sm:grid-col-2` markup. In the narrow container (`max-w-g4`), the cards stack. In the wide container, they form two columns. On a narrow screen, both containers are narrow.

:::example {id="utilities/layout/query-container" label="query-container: narrow and wide"}
:::

### Named container

The outer block is a wide `query-container/sidebar` enclosing a narrow `query-container`. The `cq-sm:` prefix checks the nearest container, the narrow one, so the items stay stacked. The `cq-sm/sidebar:` prefix checks the container named `sidebar` and arranges the items in a row.

:::example {id="utilities/layout/query-container-named" label="query-container/sidebar and cq-sm/sidebar:"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `query-container` | `container-type: inline-size` | — |
| `query-container/sidebar` | `container-type: inline-size; container-name: sidebar` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — none.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### The container and its prefixes

Place `query-container` on the wrapper and `cq-*`-prefixed classes on its descendants. See [Container query layout](/en/utilities/layout/query-layout/) for the supported classes and width thresholds.

```html
<section class="query-container">
  <div class="grid grid-col-1 cq-sm:grid-col-2 gap-2">
    <article>…</article>
    <article>…</article>
  </div>
</section>
```

### Named container

`query-container/sidebar` names the container `sidebar`. The `cq-sm/sidebar:` prefix and its `md`, `lg`, and `xl` variants find the nearest container with that name, skipping any intervening unnamed containers. An unnamed prefix such as `cq-sm:` uses the nearest container, including one named `sidebar`.

```html
<aside class="query-container/sidebar">
  <div class="query-container">
    <div class="flex flex-col cq-sm/sidebar:flex-row gap-2">…</div>
  </div>
</aside>
```

### Container or viewport width

The `sm:` through `xxl:` prefixes respond to viewport width, while `cq-*` responds to container width. Use viewport breakpoints for the overall page layout and container queries for a block that appears in columns of different widths.

## Limitations

- The container’s width must be independent of its content because `query-container` sets `container-type: inline-size`. Without an explicit width, an inline-block, floating, or absolutely positioned element collapses. Set the container’s width or apply the class to a block that stretches to fit its parent.
- An element cannot query its own width. A `cq-*`-prefixed class on the container itself responds to an outer container.
- This release supports one container name, `sidebar`.
- These classes have no viewport breakpoint or state variants.

## See also

- [Container query layout](/en/utilities/layout/query-layout/)
- [Container](/en/utilities/layout/container/)
- [Conditions](/en/guide/utilities/conditions/)
