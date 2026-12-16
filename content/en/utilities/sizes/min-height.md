---
title: "Minimum height"
description: "Keep an element at least as tall as its parent, the viewport, or its content, or remove the automatic minimum height in a flex layout."
---

# Minimum height

Minimum height classes set `min-height`. An element can grow taller than the specified value. Use them when a block should fill at least the height of its parent or the viewport and still grow with its content.

## Examples

### Parent height

The dashed outline marks a parent with height `h-e6`. With `min-h-full`, the element fills the parent’s height even though its own height is set to `h-c0`.

:::example {id="utilities/sizes/min-height" label="min-h-full"}
:::

### Content height

Each sample has a height of `h-a8`, less than the text needs. Without a minimum, the text extends beyond the background. `min-h-min`, `min-h-max`, and `min-h-fit` expand the element to its content height.

:::example {id="utilities/sizes/min-height-content" label="min-h-min, min-h-max and min-h-fit"}
:::

### Scrolling in a flex column

By default, a flex item will not shrink below its content height, so the nested list is clipped at the frame instead of scrolling. Adding `min-h-0` removes the minimum. The item takes the remaining space and the list scrolls inside it.

:::example {id="utilities/sizes/min-height-flex" label="min-h-0 in a flex column"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `min-h-full` | `min-height: 100%` | — |
| `min-h-screen` | `min-height: 100vh` | — |
| `min-h-min` | `min-height: -webkit-min-content; min-height: -moz-min-content; min-height: min-content` | — |
| `min-h-max` | `min-height: -webkit-max-content; min-height: -moz-max-content; min-height: max-content` | — |
| `min-h-fit` | `min-height: -webkit-fit-content; min-height: -moz-fit-content; min-height: fit-content` | — |
| `min-h-0` | `min-height: 0` | — |

[Conditions](/en/guide/utilities/conditions/): viewport prefixes are `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. State prefixes are unavailable. For example, `sm:min-h-full`.

The class and variable lists come from the release CSS and are updated with each release.

## Usage

### Choosing a value

- Use `min-h-screen` for a page or introductory section that should be at least as tall as the viewport and grow with its content.
- Use `min-h-full` for a block that should be at least as tall as a parent with a specified height.
- Use `min-h-0` for a flex or grid item with scrollable content.
- Use `min-h-fit` for an element with a fixed height that should expand to avoid clipping text.

```html
<body class="flex flex-col min-h-screen">
  <header>…</header>
  <main class="flex-1">…</main>
  <footer>…</footer>
</body>

<div class="flex flex-col h-screen">
  <header>…</header>
  <div class="flex-1 min-h-0 flex flex-col">
    <div class="flex-1 overflow-auto">Scrollable area</div>
  </div>
</div>
```

### Responsive minimums

A breakpoint prefix applies the class from that viewport width upward.

```html
<section class="md:min-h-screen">Introductory section</section>
```

## Limitations

- This family has no size scale steps. Use the [height classes](/en/utilities/sizes/height/) to set a specific height.
- `min-h-full` requires a parent with a specified height.
- `min-h-screen` equals the viewport height (`100vh`). In mobile browsers, this can exceed the visible area while the address bar is displayed.
- Minimum height takes precedence over height and maximum height.
- This family has no state prefixes.

## See also

- [Height](/en/utilities/sizes/height/)
- [Maximum height](/en/utilities/sizes/max-height/)
- [Minimum width](/en/utilities/sizes/min-width/)
- [Overflow](/en/utilities/layout/overflow/)
