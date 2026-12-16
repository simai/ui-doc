---
title: "Conditions"
description: "A condition determines when a utility applies based on viewport width, element state, or container width."
---

# Conditions

A condition specifies **when** a utility applies. It can depend on viewport width, element state, or container width. Place the condition before the class name and separate the two with a colon. An unconditional class applies at every width and in every state unless another rule overrides it.

## Viewport breakpoints

A responsive condition activates a utility **at or above** a given viewport width. Start with unconditional classes for narrow screens, then add classes for wider screens. This is a mobile-first layout.

| Condition | Minimum width | Scale step | Typical viewport |
|:---|---:|:---|:---|
| None | 0 | — | Phone, base layout |
| `sm:` | 32rem | `--sf-g6` | Large phone or narrow window |
| `md:` | 44rem | `--sf-h1` | Tablet |
| `lg:` | 60rem | `--sf-h5` | Laptop or desktop |
| `xl:` | 72rem | `--sf-h8` | Wide desktop |
| `xxl:` | 80rem | `--sf-i0` | Extra-wide screen |

Breakpoints use steps from the [size scale](/en/guide/size-and-type/scales/). Because they are expressed in `rem`, they adjust to the font size the user chooses in the browser. The variables `--sf-breakpoint-sm` through `--sf-breakpoint-xxl` reference the same steps. Use them for widths that need to align with a breakpoint. In your own CSS media queries, use the values from the table directly. Media queries cannot read these variables.

```html
<div class="flex flex-col md:flex-row gap-2 lg:gap-4">
  <aside class="w-full md:w-1/3">…</aside>
  <main class="w-full md:w-2/3">…</main>
</div>
```

Below `md`, the blocks form a column. At `md`, they form a row. At `lg`, the gap increases.

When using breakpoints:

- Each condition applies only to its own class. The `md:` prefix on one class has no effect on adjacent classes.
- Rules load in ascending order: base, `sm`, `md`, `lg`, `xl`, then `xxl`. Once a wider breakpoint applies, its rule overrides the rule for a narrower one. The order of names in the `class` attribute makes no difference.
- Responsive variants are available for display, layout, sizing, spacing, alignment, and positioning. Text and background colors have no viewport variants. Check the [Conditions line in the reference](#the-conditions-line-in-the-reference) for the variants a utility supports.

## Mobile and desktop modes

In addition to its five breakpoints, the Framework has two sizing modes. **Mobile** applies below 60rem, and **desktop** starts at 60rem, the `lg` breakpoint. The mode changes **token values**: spacing steps, text sizes, and control heights are larger on desktop. Class names have no `mobile:` or `desktop:` prefixes.

The same `p-2 gap-1 text-3` markup produces a tighter layout on a phone and a roomier one on desktop. Use width conditions to change **structure**, such as switching from a column to a row or revealing a hidden element. For details on sizing, see [Adaptive sizing](/en/guide/size-and-type/adaptive-sizing/).

## Element states

A state condition activates a utility while the element is in a particular state:

| Condition | When it applies |
|:---|:---|
| `hover:` | The pointer is over the element. |
| `focus-visible:` | The element has keyboard focus. |
| `focus:` | The element has focus, including after a mouse click. |
| `active:` | The element is being pressed. |

```html
<button class="bg-primary color-on-primary hover:bg-primary active:bg-primary
               focus-visible:ring-2 focus-visible:ring-primary">
  Save
</button>
```

In `bg-primary hover:bg-primary`, the two classes serve different purposes. A background utility with a state uses the role’s **state token**. For example, `hover:bg-primary` uses `var(--sf-primary-hover)`, and `active:bg-primary` uses `var(--sf-primary-active)`. The theme supplies the colors for hover and press. Text and border color utilities keep their original tokens in these states: `hover:color-primary` uses `var(--sf-primary)`, and `hover:border-primary` uses `var(--sf-primary-outline)`.

Utilities with state variants include text, background, and border colors, SVG fill and stroke, shadows, opacity, filters, transforms, font weight, outlines, and focus rings. Some families support only `hover:`. Others also support `focus:`, `focus-visible:`, and `active:`. Spacing, sizing, and layout have no state variants, so hovering over an element does not resize it or shift its neighbors.

**Use `focus-visible:` for focus indicators.** Framework components show the focus ring during keyboard interaction. The `focus:` variant also activates after a mouse click. For focus outlines and rings, use classes such as `focus-visible:ring-2` and `focus-visible:outline-primary`. See [Focus](/en/guide/size-and-type/focus/).

Make important information available without hover so people can access it on touchscreens. When color indicates a state, also use text, a shape, or an icon to convey it.

## Container width

Viewport breakpoints measure the **window**. The same block, however, may appear in a wide main area or a narrow sidebar. Use a **container width** condition to adapt the block to its available space.

Declare a container with `query-container`. Its descendants can then use `cq-sm:`, `cq-md:`, `cq-lg:`, and `cq-xl:`. Their thresholds match `sm`, `md`, `lg`, and `xl`, measured against the container’s width.

```html
<section class="query-container">
  <div class="flex flex-col cq-md:flex-row gap-2">…</div>
</section>
```

For nested containers, you can name the one you want to measure. With `query-container/sidebar`, the condition `cq-md/sidebar:flex-row` uses the nearest container with that name. The Framework contract defines the supported names. Currently, it includes only `sidebar`.

Container conditions are available for display, flex direction and wrapping, gaps, grid columns, `justify-*`, and `items-cross-*`. In markup, write `cq-sm:justify-between`. Loader maps it to the stylesheet class `cq-sm:content-main-between`. These layout utilities let a block adapt to the space it occupies.

Container queries also work when an adjacent panel has a user-adjustable width, such as a menu with a [resize handle](/en/smart/overlays/resizer/). Resizing the panel leaves the viewport width unchanged, so `md:` cannot detect the loss of content space. Make the content area itself a container (`<main class="query-container">`) and use `cq-*` conditions for the layout inside it.

## The Conditions line in the reference

On each utility reference page, the **Conditions** line below the class table lists the conditions that family supports:

```text
Conditions: viewport width — sm:, md:, lg:, xl:, xxl:; states — none. Example: sm:svg-1/4.
Conditions: viewport width — none; states — active:, hover:. Example: active:bg-surface-container.
```

- **Viewport width** lists the supported [breakpoints](#viewport-breakpoints). If it lists `sm:` through `xxl:`, you can use any of them with a class in that family, as in `md:p-2` or `xl:hidden`. “None” means the class applies at all widths and has no responsive variants such as `md:bg-primary`.
- **States** lists the supported [element states](#element-states). If only `hover:` is listed, the family has no `focus:` or `active:` variant.
- **Example** shows a class from that family with a supported condition.

On the [container queries reference page](/en/utilities/layout/query-layout/), the same line lists the container width conditions `cq-sm:` through `cq-xl:` and their named `/sidebar` variants (see [Container width](#container-width)).

If a condition is absent from that line, its class is absent from the stylesheets. Loader will find no matching module, and the class will have no effect. See [Exact matches](/en/guide/utilities/loading/#exact-matches).

## One condition per class

Each class accepts one condition. Loader does not recognize combinations such as `md:hover:bg-primary` or `cq-sm:hover:flex-row`. To apply a hover style only on wide screens, use a component or project CSS. See [Utilities and components](/en/guide/utilities/utilities-and-components/#when-to-use-utilities-and-components).

## Theme and writing direction

Themes and writing direction work without conditional prefixes.

**Theme.** Set `theme-light` or `theme-dark` on the page root or a container. Color roles inside it switch automatically, so `bg-surface-container` works in both themes. There is no `dark:bg-…` variant. See [Themes](/en/guide/colour/themes/#themes).

**Writing direction.** Side and alignment utilities use logical names (`inline-start`, `inline-end`, `start`, `end`). Set `dir` on the document or container, and the same classes mirror automatically. For older browsers, the build adds physical fallback rules that respect `dir`. No `rtl:…` prefix is needed.

Occasionally, a physical side of the screen matters, for example when working with coordinates or a drag gesture. Use project CSS for these cases.

**See also:** [Themes](/en/guide/colour/themes/#themes), [Adaptive sizing](/en/guide/size-and-type/adaptive-sizing/), [Focus](/en/guide/size-and-type/focus/), and [Utilities and components](/en/guide/utilities/utilities-and-components/#when-to-use-utilities-and-components).
