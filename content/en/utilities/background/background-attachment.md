---
title: "Background attachment"
description: "Choose how a background image moves when the page or its element scrolls."
---

# Background attachment

`bg-scroll`, `bg-local`, and `bg-fixed` set `background-attachment`, anchoring the background to the element’s box, its scrolling content, or the viewport. Use them for scrollable panels with a background image or to keep a background fixed while the page scrolls over it.

## Example

Scroll each panel with the mouse wheel, a touch gesture, or the keyboard after pressing Tab to focus it. `bg-scroll` keeps the background still inside the panel, `bg-local` scrolls it with the content, and `bg-fixed` anchors it to the viewport.

:::example {id="utilities/background/background-attachment" label="bg-scroll, bg-local, and bg-fixed"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `bg-fixed` | `background-attachment: fixed` | — |
| `bg-local` | `background-attachment: local` | — |
| `bg-scroll` | `background-attachment: scroll` | — |

Conditions ([how conditions work](/en/guide/utilities/conditions/)): viewport width: `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states: none. Example: `sm:bg-fixed`.

The class and variable lists come from the release CSS and are updated with each release.

## Usage

### Choosing a utility

| Class | When the element’s content scrolls | When the page scrolls |
| :--- | :--- | :--- |
| `bg-scroll` | Stays still | Moves with the element |
| `bg-local` | Moves with the content | Moves with the element |
| `bg-fixed` | Stays still | Stays fixed in the viewport |

`bg-scroll` is the browser default. Use it to restore that behavior at a wider breakpoint.

### Combining size and position

Attachment utilities control anchoring. Use the size, position, and repeat utilities for those settings. Supply the image with `background-image` in project CSS or in a `style` attribute.

```html
<section class="bg-fixed bg-cover bg-center"
         style="background-image: url(/images/hero.jpg)">
  …
</section>
```

### Viewport width

A breakpoint prefix applies from that width upward. For example, `md:bg-fixed` enables a fixed background only on wider screens.

```html
<section class="bg-scroll md:bg-fixed bg-cover">…</section>
```

## Limitations

- Mobile browsers often render `bg-fixed` like `bg-scroll`. Enable the effect at a wider breakpoint.
- `bg-fixed` repaints the background as the page scrolls, which can slow down long pages.
- This family has no state prefixes.

## See also

- [Background size](/en/utilities/background/background-size/)
- [Background position](/en/utilities/background/background-position/)
- [Overflow](/en/utilities/layout/overflow/)
