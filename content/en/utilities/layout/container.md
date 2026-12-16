---
title: "Container"
description: "Constrain page content to a viewport size step and add horizontal padding."
---

# Container

`container` fills the available width, limits it according to the current viewport step, and adds padding on both sides. Use it for the main page column, header, and footer to constrain content on wide screens and keep it away from the edges on narrow screens.

## Example

### Container and centering

The dashed line marks the available width, the light fill shows the container including its padding, and the dark fill shows its contents. Resize the viewport to see the limit and padding change at each breakpoint. Without `m-inline-auto`, the container aligns to the start of the line.

:::example {id="utilities/layout/container" label="container and m-inline-auto"}
:::

### Enable a container at a breakpoint

A viewport prefix applies at the specified width and above. Resize the viewport: below `md`, the element has no container padding or width limit. From `md` upward it becomes a container.

:::example {id="utilities/layout/container-responsive" label="md:container"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `container` | `width: 100%; padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); from sm: width: 100%; max-width: var(--sf-breakpoint-sm); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); from md: width: 100%; max-width: var(--sf-breakpoint-md); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); from lg: width: 100%; max-width: var(--sf-breakpoint-lg); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); from xl: width: 100%; max-width: var(--sf-breakpoint-xl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); from xxl: width: 100%; max-width: var(--sf-breakpoint-xxl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6)))` | — |
| `container-flush` | `--sf-container--inset: 0px` | — |
| `container-breakout` | `width: auto; max-width: none; margin-inline-start: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); margin-inline-end: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); html:has(.container-breakout) { container-type: inline-size }; html:has(.container-breakout) body { --sf-container-breakout--page: 100cqi }` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:container`.

The classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-container-gutter` | Set by the theme |
| `--sf-space-1` | `var(--sf-b2); from lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); from lg: var(--sf-c0)` |
| `--sf-breakpoint-sm` | `from sm: var(--sf-g6)` |
| `--sf-space-3` | `var(--sf-b6); from lg: var(--sf-c2)` |
| `--sf-breakpoint-md` | `from md: var(--sf-h1)` |
| `--sf-space-4` | `var(--sf-c2); from lg: var(--sf-c6)` |
| `--sf-breakpoint-lg` | `from lg: var(--sf-h5)` |
| `--sf-space-5` | `var(--sf-c6); from lg: var(--sf-d0)` |
| `--sf-breakpoint-xl` | `from xl: var(--sf-h8)` |
| `--sf-space-6` | `var(--sf-c6); from lg: var(--sf-d2)` |
| `--sf-breakpoint-xxl` | `from xxl: var(--sf-i0)` |
| `--sf-container-breakout-page` | Set by the theme |

## Usage

### Container breakpoints

`container` always uses `width: 100%` and never exceeds its parent’s width. The viewport step sets its other dimensions:

| Viewport width | Maximum width | Padding at the start and end of the line |
|:---|:---|:---|
| Below `sm` | None | `--sf-space-1` |
| From `sm` | `--sf-breakpoint-sm` | `--sf-space-2` |
| From `md` | `--sf-breakpoint-md` | `--sf-space-3` |
| From `lg` | `--sf-breakpoint-lg` | `--sf-space-4` |
| From `xl` | `--sf-breakpoint-xl` | `--sf-space-5` |
| From `xxl` | `--sf-breakpoint-xxl` | `--sf-space-6` |

At the browser’s default font size, a step’s maximum width is at least the viewport width where the step starts. The container initially fills the viewport and stops growing once the viewport exceeds that maximum.

### Centering

The container has no outer margins by default. Add `m-inline-auto` to center it:

```html
<main class="container m-inline-auto">
  <!-- page content -->
</main>
```

### Viewport-prefixed container

`sm:container` through `xxl:container` apply from the specified viewport width and set a single fixed step with that width limit and padding. Higher breakpoints do not change it: at `xl`, `md:container` still uses the `--sf-breakpoint-md` limit. Use a prefix for an edge-to-edge layout on smaller screens, such as a full-screen gallery.

```html
<section class="md:container m-inline-auto">
  <!-- edge to edge below md -->
</section>
```

### Custom padding

Set `--sf-container-gutter` in the project theme or on a common ancestor to use the same container padding across the site. Every container, including viewport-prefixed containers, uses it to align the header, content, and footer. Without the variable, padding follows the steps in the table above.

```css
:root {
  --sf-container-gutter: var(--sf-space-4);
}
```

The variable supplies one value at every viewport width. To increase padding at wider widths, set different values at theme breakpoints or leave the variable unset.

### Nested container

The outer container already provides edge padding. Add `container-flush` to a nested container, for example inside a content block or full-width strip, to remove its own padding. This affects only that container. Deeper containers retain their padding.

```html
<main class="container m-inline-auto">
  <section class="bg-surface-container">
    <div class="container container-flush m-inline-auto">
      <!-- block content aligned with the rest of the page -->
    </div>
  </section>
</main>
```

### Set a different width limit

To apply a different width limit on wide screens, add [`max-container-{1–8}`](/en/utilities/layout/max-container/) to an ancestor.

## Limitations

- Container padding uses logical sides and remains at the start and end of each line in right-to-left text.
- `container` sets `max-width` and padding. Width or padding classes on the same element can override them.
- Container steps depend on viewport width. To adapt a block to the width of its own placement, use [container queries](/en/utilities/layout/query-container/).

## See also

- [Maximum container width](/en/utilities/layout/max-container/)
- [Container queries](/en/utilities/layout/query-container/)
- [Margin](/en/utilities/indents/margin/)
