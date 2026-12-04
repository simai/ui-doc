---
title: "Content slider"
description: "Show a sequence of slides one at a time with arrows, dots, and thumbnails."
profile: reference
---

# Content slider

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[2.2.0]{variant=outline scheme=on-surface size=1/2}

A content slider displays images, cards, or other items of equal importance one at a time. Users navigate with arrows and dots. Use it when users can browse the items individually. Keep a list or grid when users need to see the items together.

Use the class-based slider for static markup and server templates. The [smart slider](/en/smart/content/slider/) (`<sf-slider>`) renders the same markup and adds a thumbnail gallery. The carousel, `sf-carousel`, is the slider’s [former name](/en/components/overlays-media/carousel/). Use the [swipe engine](/en/components/tools/swiper/) directly only for a custom track that needs neither slider arrows nor dots.

## Example

:::example {id="components/slider/overview" label="Slider with arrows"}
:::

## Markup

The example above shows the minimum markup. Nest `sf-slider` → `sf-slider-main swiper` → `swiper-wrapper` → `swiper-slide` → `sf-slider-slide`. Beside the main track, place `sf-slider-controls` with `sf-slider-arrows` and `sf-slider-dots`.

- The component script finds each `.sf-slider` and initializes it using the [swipe engine](/en/components/tools/swiper/) from the `swiper` component. The engine requires the `swiper`, `swiper-wrapper`, and `swiper-slide` classes.
- The arrows are icon buttons (`sf-icon-button`) with the classes `sf-slider-button-prev` and `sf-slider-button-next`. Give each its own `aria-label`.
- Add an empty `sf-slider-dots ... sf-slider-pagination` container. The script inserts one `sf-slider-dots-dot` button per slide.
- Drag with a mouse, finger, or pen. Releasing after dragging more than 15% of the slide width, or swiping quickly, advances to the adjacent slide. Otherwise, the track snaps back. Vertical movement scrolls the page. Releasing a drag does not activate a link beneath the pointer, and fields within a slide retain their keyboard controls. Set `data-swiper-allow-touch-move="false"` to disable dragging or `data-swiper-simulate-touch="false"` to disable mouse dragging only.
- The script makes hidden slides `inert`, so their links and buttons cannot receive focus.
- Each `sf-slider-thumbnail` in the `sf-slider-thumbnails` strip is a button named from the image’s `alt` text. The current thumbnail has `aria-current`. The strip has one Tab stop. Arrow keys, Home, and End switch slides. The [smart slider](/en/smart/content/slider/) can render a complete thumbnail gallery.
- Use `data-ratio` (`16/9`, `4/3`, `3/2`, `1/1`, or `21/9`) to keep the image track at a fixed aspect ratio.
- With `data-autoplay`, slides advance automatically only if a visible `sf-slider-rotation` pause button is present. Autoplay pauses while focus is inside the slider and stays off when the user prefers reduced motion. Set the button labels with `data-pause-label` and `data-play-label`.

## Variants

### Navigation placement

`sf-slider--content` • [Class reference](#classes)

By default, the arrows and dots overlay the slides, which works well for images and other media. Use `sf-slider--content` for cards containing text and actions. It places the controls in a row below the slides and preserves their natural height. Part of the next card remains visible. The default is 1.15 cards per view, increasing to 2.2 at the `sm` breakpoint unless `data-slides-per-view` specifies a count.

:::example {id="components/slider/content" label="Navigation placement"}
:::

### Arrows

`sf-slider-arrows`, `sf-slider-arrows--plate`, `sf-slider-arrows--light`, `sf-slider-arrows--dark` • [Class reference](#classes)

Plain `sf-slider-arrows` gives cards on the page background subtle arrows without a backing surface. `sf-slider-arrows--plate` places each arrow on a raised popup surface with a shadow so it stays visible over an image. `sf-slider-arrows--light` uses light circles with dark arrows in both themes. Hover and pressed states appear over the light surface. `sf-slider-arrows--dark` uses dark circles.

:::example {id="components/slider/arrows" label="Arrows"}
:::

### Dots and counter

`sf-slider-dots--plate`, `sf-slider-dots--bare` • [Class reference](#classes)

Dots are 8 px at every size. The active dot stretches into a 24 × 8 px bar in the primary color. Use `sf-slider-dots--plate` for dots on a plate over an image or `sf-slider-dots--bare` for dots at the start of a row below cards. The dots share one Tab stop. Use the arrow keys, Home, and End to move between slides. With eight or more slides, a counter such as “2 / 12” (`sf-slider-dots--count`) replaces the dots.

:::example {id="components/slider/dots" label="Dots on a plate and below cards"}
:::

### Placement inside the image

`data-indicator="inside"` • [Content slider](/en/smart/content/slider/)

On image and hero sliders, set `data-indicator="inside"` on the block to place the dots (`sf-slider-dots--bare`) and pause button over the lower part of the image. Their distance from the bottom edge is `--sf-slider-dots-offset-block` (default `--sf-space-2`). They share a line without a plate or scrim. A counter such as “2 / 12” sits in the end corner. Without this attribute, the indicator sits below the image. Card sliders (`sf-slider--content`) and sliders with thumbnails always keep the indicator below the image.

The slider chooses the dot color automatically. On each slide change, image load, or resize, it samples the strip of the image behind the dots and picks whichever color is more visible: light `--sf-on-surface-media` or dark `--sf-surface-media-active`. If it cannot sample the image (for example, cross-origin images without CORS, videos, or background images), or the strip has too much variation, it uses light dots with a 1 px dark ring. Set `data-indicator-ink="light"`, `"dark"`, or `"outline"` to skip sampling. The variable `--sf-slider-indicator-ink` overrides all of these settings.

The [smart content slider](/en/smart/content/slider/) uses `indicator="inside"` and `indicator-ink` for the same settings, as shown in the example.

:::example {id="components/slider/inside" label="Dots over the image"}
:::

### Looping

By default, the slider stops at the first and last slides. Set `data-loop="true"` to wrap around when the sequence has no meaningful beginning or end.

:::example {id="components/slider/loop" label="Bounded and looping sliders"}
:::

### Autoplay, aspect ratio, and counter

A slider with `data-autoplay` advances automatically only with an `sf-slider-rotation` pause button inside `sf-slider-rotation-place`. Over an image, the button sits on a plate in the upper end corner. With `data-ratio="16/9"`, each slide fills a 16:9 frame. At eight slides or more, a counter such as “2 / 12” replaces the dots.

:::example {id="components/slider/autoplay" label="Eight slides with a pause control and a 16:9 aspect ratio"}
:::

## States

The script sets arrow and dot states based on the track position. The component applies hover styles automatically.

### At the boundary

On the first slide, the previous arrow receives `swiper-button-disabled` and appears muted. The same applies to the next arrow on the last slide. With `data-loop="true"`, the track has no boundaries. The current slide’s dot receives the `active` class.

:::example {id="components/slider/state-boundary" label="Slider on the first slide"}
:::

### Focus

Tabbing to an arrow or dot displays its `:focus-visible` ring. The example uses the `focus-visible` class to show this state.

:::example {id="components/slider/state-focus" label="Focused arrow and dot"}
:::

## Accessibility

- Give the arrows clear `aria-label` values such as “Previous slide” and “Next slide.” Dots receive names such as “Go to slide 1” in the page language. The current dot has `aria-current="true"`.
- The slider is a named region (`role="region"`) with the role description “carousel.” Supply `aria-label` or `aria-labelledby` in the page markup. Otherwise the slider uses `data-label`, falling back to “Slides.”
- Each slide is a group with the role description “slide” and a positional name such as “2 of 5.” Customize these with `data-slide-label` (`{n}`, `{count}`) and `data-slide-roledescription`.
- Slide order in the markup determines reading order. Keep essential information available outside the slider as well.
- Visible slides stay in the Tab order. Hidden slides are skipped.
- With `prefers-reduced-motion`, slides switch without animation and autoplay is disabled.
- Enable autoplay (`data-autoplay="true"`) only with a visible pause button. The script pauses autoplay while focus is inside the slider or the browser tab is hidden. The button switches its icon and accessible name between “Stop autoplay” and “Start autoplay.”

## JavaScript

Set the following `data-*` attributes on `sf-slider` or `sf-slider-main`.

| Attribute | Controls |
|:---|:---|
| `data-loop` | Wrap around at the ends of the track |
| `data-slides-per-view` | Number of slides visible at once (default 1) |
| `data-speed` | Transition duration in milliseconds. Defaults to `--sf-slider--duration`. |
| `data-autoplay`, `data-autoplay-delay` | Autoplay and delay between slides (default 3000 milliseconds) |
| `data-swiper-keyboard="true"` | Use the arrow keys to switch slides while focus is inside the track |
| `data-swiper-initial-slide` | Zero-based index of the initial slide |
| `data-swiper-options` | Engine options as a JSON object, such as `breakpoints` |

Use `SF.Slider` to control the slider from code. Here `root` is the `sf-slider` element.

| Function | Behavior |
|:---|:---|
| `SF.Slider.bind(root)` | Bind the slider and return the Swiper instance |
| `SF.Slider.refresh(root)` | Recalculate the slider after the slides change |
| `SF.Slider.unbind(root)` | Unbind the slider |

`bind` returns `null` while the Swiper engine is loading. The script binds the slider automatically once the engine is ready. The instance emits `slideChange`, `transitionEnd`, `autoplayStart`, and `autoplayStop` and provides the methods `slideTo(index)`, `slideNext()`, and `slidePrev()`. In the example, the page waits for the instance and labels the current slide on `slideChange`.

:::example {id="components/slider/slide-change" label="Slide number" preview=sandbox}
:::

## Classes

| Element | Classes |
|:---|:---|
| Block | `sf-slider` |
| Parts | `sf-slider-arrows`, `sf-slider-arrows--dark`, `sf-slider-arrows--light`, `sf-slider-arrows--plate`, `sf-slider-button-next`, `sf-slider-button-prev`, `sf-slider-controls`, `sf-slider-dots`, `sf-slider-dots--bare`, `sf-slider-dots--clear`, `sf-slider-dots--count`, `sf-slider-dots--dark`, `sf-slider-dots--framed`, `sf-slider-dots--light`, `sf-slider-dots--plate`, `sf-slider-dots--primary`, `sf-slider-dots--size-1`, `sf-slider-dots--size-2`, `sf-slider-dots--timed`, `sf-slider-dots-current`, `sf-slider-dots-dot`, `sf-slider-dots-total`, `sf-slider-main`, `sf-slider-pagination`, `sf-slider-rotation-place`, `sf-slider-slide`, `sf-slider-thumbnail`, `sf-slider-thumbnails` |
| Modifiers | `sf-slider--content` |

The class and variable lists come from the release CSS and are updated with each release.

## Variables

### Customization

These variables customize the component. Renaming or removing one requires advance notice in the change log, just like an attribute change. The Framework leaves them unset, so you can define them on the component (`.sf-slider`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles still take effect.

| Variable | Controls | Default |
|:---|:---|:---|
| `--sf-slider-gap` | Gap between slides, navigation buttons, and thumbnails. | `var(--sf-space-1)` |
| `--sf-slider-arrow-offset-inline` | Inset of the arrows from the image’s inline edges (`--sf-space-2` as of component.slider 2.0.0). | `var(--sf-space-2)` |
| `--sf-slider-dots-offset-block` | Distance from the image’s bottom edge to the indicator and pause button when placed inside it (`data-indicator="inside"`, component.slider 2.2.0). Below the image, the gap comes from `--sf-slider-gap`. | `var(--sf-space-2)` |
| `--sf-slider-thumbnail-size` | Thumbnail side length. | `var(--sf-d2)` |
| `--sf-slider-thumbnail-radius` | Thumbnail corner radius. | `var(--sf-radius--ui)` |
| `--sf-slider-indicator-ink` | Override the color of the indicator inside an image (`data-indicator="inside"`). If unset, the slider samples the image and picks `--sf-on-surface-media` or `--sf-surface-media-active` (component.slider 2.1.0). | `var(--sf-on-surface-media)`, depending on indicator-ink and the sampled image |

```css
.sf-slider {
  --sf-slider-thumbnail-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them, and the component’s parts read them. Their names and structure may change in any release. Avoid setting them in a project. Defaults come from the base block rule (`.sf-slider`). Only modifiers set variables that have no default.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-slider--duration` | `var(--sf-duration-normal)` | — |
| `--sf-slider--ratio` | Unset. Set by modifiers such as `.sf-slider[data-ratio="16/9"]`: `16 / 9` | `aspect-ratio` |
| `--sf-slider--space-between` | `var(--sf-space-1/2)` | — |
| `--sf-slider-arrows--backdrop-filter` | Unset. Set by modifiers such as `.sf-slider-arrows--light`: `var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-arrows--box-shadow` | Unset. Set by modifiers such as `.sf-slider-arrows--light`: `var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--backdrop-filter` | Unset. Set by modifiers such as `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`: `var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-dots--background-color` | Unset. Set by modifiers such as `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-primary)` | `background-color` |
| `--sf-slider-dots--border-end-end-radius` | Unset. Set by modifiers such as `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-end-end-radius` |
| `--sf-slider-dots--border-end-start-radius` | Unset. Set by modifiers such as `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-end-start-radius` |
| `--sf-slider-dots--border-start-end-radius` | Unset. Set by modifiers such as `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-start-end-radius` |
| `--sf-slider-dots--border-start-start-radius` | Unset. Set by modifiers such as `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-start-start-radius` |
| `--sf-slider-dots--box-shadow` | Unset. Set by modifiers such as `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`: `var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--fill-color` | Unset. Set by modifiers such as `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails)) .sf-slider-dots--timed.sf-slider-dots--bare`: `var(--sf-slider-indicator-ink, var(--sf-slider-indicator--ink))` | `background-color` |
| `--sf-slider-dots--gap` | Unset. Set by modifiers such as `.sf-slider-dots`: `var(--sf-space-1/3)` | `gap`, `width`, `outline` |
| `--sf-slider-dots--padding-bottom` | Unset. Set by modifiers such as `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-bottom` |
| `--sf-slider-dots--padding-inline-end` | Unset. Set by modifiers such as `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-inline-end` |
| `--sf-slider-dots--padding-inline-start` | Unset. Set by modifiers such as `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-inline-start` |
| `--sf-slider-dots--padding-top` | Unset. Set by modifiers such as `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-top` |
| `--sf-slider-dots-dot--active-color` | Unset. Set by modifiers such as `.sf-slider-dots:is(.sf-slider-dots--plate, .sf-slider-dots--bare)`: `var(--sf-primary)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `color` |
| `--sf-slider-dots-dot--active-width` | Unset. Set by modifiers such as `.sf-slider-dots`: `var(--sf-c2)` | `width` |
| `--sf-slider-dots-dot--background-color` | Unset. Set by modifiers such as `.sf-slider-dots .sf-slider-dots-dot`: `transparent` | `background-color` |
| `--sf-slider-dots-dot--border-end-end-radius` | Unset. Set by modifiers such as `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-slider-dots-dot--border-end-start-radius` | Unset. Set by modifiers such as `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-slider-dots-dot--border-start-end-radius` | Unset. Set by modifiers such as `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-slider-dots-dot--border-start-start-radius` | Unset. Set by modifiers such as `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-slider-dots-dot--color` | Unset. Set by modifiers such as `.sf-slider-dots`: `var(--sf-on-surface)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `--sf-slider-dots-dot--active-color`, `color` |
| `--sf-slider-dots-dot--height` | Unset. Set by modifiers such as `.sf-slider-dots`: `var(--sf-a8)` | `padding-top`, `padding-bottom`, `height`, `inline-size` |
| `--sf-slider-dots-dot--target-size` | Unset. Set by modifiers such as `.sf-slider-dots`: `var(--sf-ui-1/3--control-height)` | `padding-inline-start`, `padding-top`, `padding-inline-end`, `padding-bottom`, `height`, `margin-bottom`, `margin-block-end`, `min-height`, `min-block-size` |
| `--sf-slider-dots-dot--width` | Unset. Set by modifiers such as `.sf-slider-dots`: `var(--sf-a8)` | `padding-inline-start`, `padding-inline-end`, `width` |
| `--sf-slider-indicator--dot-opacity` | Unset. Set by modifiers such as `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-opacity-80)` | `opacity` |
| `--sf-slider-indicator--ink` | Unset. Set by modifiers such as `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-slider-indicator--ink-light)` | `--sf-slider-dots-dot--color`, `--sf-slider-dots-dot--active-color`, `--sf-slider-dots--fill-color`, `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-dark` | Unset. Set by modifiers such as `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-surface-media-active)` | `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-light` | Unset. Set by modifiers such as `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-on-surface-media)` | `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ring` | Unset. Set by modifiers such as `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-slider-indicator--ink-dark)` | `box-shadow`, `text-shadow` |
| `--sf-slider-thumbnails--space-between` | `var(--sf-space-1/2)` | — |

## See also

- [Swipe engine](/en/components/tools/swiper/)
- [Smart slider](/en/smart/content/slider/)
