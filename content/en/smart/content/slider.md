---
title: "Content slider"
description: "Browse slides with arrows, dots, and thumbnails."
---

# Content slider

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

A slider displays one slide at a time. Users navigate with arrows, dots, thumbnails, or a swipe. Use it for material viewed in sequence. Place items side by side when readers need to compare them.

See [class-based content slider](/en/components/overlays-media/slider/) for the underlying markup. `<sf-slider>` wraps the supplied slides and initializes their behavior.

## Example

:::example {id="smart-components/slider/overview" label="Result" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Each direct child with `slot="slide"` becomes one slide:

```html
<sf-slider>
  <article slot="slide">First slide</article>
  <article slot="slide">Second slide</article>
</sf-slider>
```

Keep a card’s heading, text, and action within one child. Whitespace and comments between children do not become slides. Use `slide-class` to add utilities to each slide wrapper.

## Variants

### Images and cards

`root-class` • [reference](#attributes)

The two slider variants place navigation differently.

- **Images.** Use the default without an extra class. Arrows and dots appear above the image on raised surfaces with shadows, keeping controls legible over any photo. The slider reserves the `ratio` aspect ratio from first paint.
- **Cards.** Use `root-class="sf-slider--content"` for news, reviews, or products. A row below the cards shows the position at the start and gray arrows at the end. The edge of the next card signals more content.

:::example {id="smart-components/slider/navigation-position" label="Images and cards"}
:::

### Arrows

`arrows`, `button-type`, `button-size` • [reference](#attributes)

`arrows` enables the arrows and is on by default. Without `button-type`, they are subdued gray icon buttons because navigation is a secondary action. Choose `primary`, `dark`, or `light` with `button-type`, and set their size with `button-size`.

:::example {id="smart-components/slider/arrows" label="Arrow variants"}
:::

### Dots and counter

`dots`, `dots-type` • [reference](#attributes)

`dots` enables position indicators and is on by default. Dots are 8 px wide, and the current dot expands into a 24 × 8 px pill. Up to seven slides use dots. Eight or more use a counter such as “2 / 12.” Dots appear on a filled surface over images and without a surface below cards. Use `dots-type` for the dot background on colored surfaces.

:::example {id="smart-components/slider/dots-type" label="Dots and counter"}
:::

### Thumbnails

`thumbs`, `thumbs-class`, `thumb-class` • [reference](#attributes)

`thumbs` adds a thumbnail strip below the slides. If a slide contains an image or video, the thumbnail shows that media. Otherwise it uses a copy of the slide. `thumbs-class` and `thumb-class` add utilities to the strip and individual thumbnails.

:::example {id="components/slider/smart-thumbnails" label="Slider with thumbnails"}
:::

### Looping

`loop` • [reference](#attributes)

`loop` lets navigation wrap from either end.

:::example {id="smart-components/slider/loop" label="Bounded and looping sliders"}
:::

### Styling

`slide-class`, `thumbs-class`, `thumb-class` • [reference](#attributes)

`root-class`, `slide-class`, `thumbs-class`, and `thumb-class` accept SIMAI Framework utilities for color roles, spacing, and corner radii. A card inside a frame uses the frame radius minus its padding, with a minimum of 4 px. Styling changes preserve the current slide and focus.

:::example {id="components/slider/smart-customization" label="Styling"}
:::

## States

### At the boundary

`loop` • [reference](#attributes)

Without `loop`, the previous arrow is disabled at the first slide and the next arrow at the last.

:::example {id="smart-components/slider/state-edge" label="Slider on the first slide"}
:::

## Behavior

### Autoplay and pause

`data-autoplay`, `data-autoplay-delay`

`data-autoplay="true"` enables autoplay. `data-autoplay-delay` sets the delay in milliseconds. The slider supplies a visible “Stop rotation” button. Autoplay requires a visible pause control. After stopping, the button reads “Start rotation.” Focus entering the slider stops autoplay until the user restarts it. Hovering and switching to another browser tab pause it temporarily. With reduced motion enabled, transitions are immediate and autoplay does not start.

:::example {id="smart-components/slider/autoplay" label="Autoplay with pause"}
:::

### Motion

`space-between`, `speed` • [reference](#attributes)

When `space-between` and `speed` are omitted, SIMAI Framework tokens determine spacing and transition duration. Numeric attribute values override them.

### Control from code

`slideNext()` and `slidePrev()` move forward and backward. Changing slides dispatches a bubbling `change` event. In `event.detail`, `activeIndex` identifies the current slide, `previousIndex` the previous slide, and `realIndex` the slide excluding copies created by `loop`. Call `refresh()` to recalculate layout after resizing the container.

:::example {id="smart-components/slider/from-code" label="Navigate from code" preview=sandbox log="change" log_open=false}
:::

## Accessibility

- The slider is a region described as a carousel. Screen readers announce slides as “slide, 2 of 5.” Set `aria-label` to a name such as “Company news.” The default is “Slides.”
- Autoplay always has a visible pause button. Automatic slide changes are not announced.
- Dots share one `Tab` stop. Press `←` or `→` to change slides.
- Arrows are buttons in the `Tab` order with the names “Previous slide” and “Next slide.” Dots are named “Go to slide N.”
- Offscreen slides are hidden from assistive technology and cannot receive focus. Their links and buttons stay outside the `Tab` order.
- Keep important information available outside autoplay.

## Reference

### Attributes

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `button-type` | string | `secondary` | — | The arrows' look: secondary (the default, the quiet grey icon buttons: paging is no main action, decision C116; over a picture they stand on popup plates with the overlay shadow, under cards they are tonal on-surface, decision C143), primary (filled primary), dark (filled on-surface), light (ghost on-surface). |
| `button-size` | string | `1` | `1/3`, `1/2`, `1`, `2`, `3` | The arrow buttons' size, an sf-icon-button size. |
| `dots` | boolean | yes | — | — |
| `dots-type` | string | `primary-container` | `primary-container`, `primary`, `surface-container`, `surface-inverse`, `primary-dark`, `primary-light`, `light`, `dark`, `clear` | The dots' plate by its colour role. Not written (decision C143): over a picture a popup plate with the overlay shadow, under cards no plate; the dots are 8 px, the current one a 24 x 8 pill, and from eight slides a counter “2 / 12” stands in their place. Written: primary-container (a primary-container plate with on-primary-container dots), primary (a primary plate with on-primary dots), surface-container (a raised neutral plate with on-surface dots), surface-inverse (an inverse plate with on-surface-inverse dots). Former words, dated aliases until 2027-01-01: primary-dark is primary-container, primary-light is primary, light and clear are surface-container, dark is surface-inverse. |
| `dots-size` | string | `2` | `1`, `2` | The dots' size step. |
| `thumbs` | boolean | no | — | — |
| `thumbs-class` | string | empty | — | — |
| `thumb-class` | string | empty | — | — |
| `arrows` | boolean | yes | — | — |
| `loop` | boolean | no | — | — |
| `space-between` | number | `12` | — | — |
| `speed` | number | `450` | — | — |
| `slide-class` | string | empty | — | — |
| `ratio` | string | `16/9` | `16/9`, `4/3`, `3/2`, `1/1`, `21/9`, `auto` | The frame of a picture slider (decision C143 (8)): the slides' box keeps this ratio from the first frame, before the code arrives, so the page does not jump. auto: the slides' own height. A card slider (root-class sf-slider--content) takes its cards' height and ignores it. |
| `indicator` | string | `under` | `under`, `inside` | Where the position (the dots, or “2 / 12” from eight slides) and the pause button stand on a picture slider or a hero (owner decision C398): under (the default) a gap under the picture; inside over the bottom of the picture, --sf-space-2 above its edge, with no plate and no veil, the counter in the end corner. A card slider (root-class sf-slider--content) and a slider with thumbnails keep them under. |
| `indicator-ink` | string | `auto` | `auto`, `light`, `dark`, `outline` | The ink of the position inside the picture (indicator="inside", owner decision C398). auto (the default): the strip of the shown picture behind the row is measured on every slide change, picture load and resize, and the dots take the light ink (--sf-on-surface-media) or the dark one (--sf-surface-media-active), whichever stands out more, over --sf-duration-normal; a picture that cannot be measured (another site without CORS, a video, a background image, still loading) a strip of high variance (light and dark parts 3:1 apart, fine stripes too) or a strip the better ink holds at less than 3:1 takes outline. light, dark: that ink always. outline: light dots at full strength with a 1 px ring of the dark ink, one of the two at 3:1 or more against any part of the picture. The public variable --sf-slider-indicator-ink wins over all of them. |
| `aria-label` | string | empty | — | — |

#### Common to all components

| Attribute | Type | Default | Values | Behavior |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | — | Name of the rendering template. `default` selects the built-in template. |
| `root-class` | string | empty | — | Custom CSS classes for the rendered element. |
| `root-style` | string | empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding element property in camelCase. For example, `icon-start` maps to `iconStart`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Behavior |
|:---|:---|:---|
| `refresh()` | object | Rebind the slider after its slides changed: forwards the data attributes and rebuilds Swiper, keeping the events bound. Returns the element. |
| `slideNext()` | object | Move to the next slide, as the next arrow does. Returns the element. |
| `slidePrev()` | object | Move to the previous slide, as the previous arrow does. Returns the element. |
| `getSlider()` | object or empty | The Swiper instance behind the slider, or null before it is bound. |

### Events

Events fire on the element and bubble. Their names use the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for events shared by all components.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `change` | `{ activeIndex: number, realIndex: number, previousIndex: number }` | — |

### About this component

| | |
|:---|:---|
| Tag | `<sf-slider>`, contract `smart.slider`, version `1.5.0` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Experimental. Documented and tested in its own scenario. Product verification is pending, and future releases may change the component. |
| Before the code loads | While the code loads, a block skeleton occupies the component’s space. The server sets `data-sf-skeleton="block"`. See [Layout before the code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a page region. Provide a label or `aria-label`. Keyboard: `Tab`. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/slider` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-slider` |

## See also

- [Class-based content slider](/en/components/overlays-media/slider/) — the same slider in static markup.
