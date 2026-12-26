---
title: "Swipe engine"
description: "Move through a row of slides with buttons, keyboard controls, or dragging. The engine powers sliders and galleries."
profile: reference
---

# Swipe engine

Swiper, the Framework’s built-in swipe engine, moves a row of slides in response to buttons, keyboard input, dragging, or script calls. It powers the slider and leaves slide styling and behavior to the project. For built-in arrows, pagination dots, and autoplay, use the [content slider](/en/components/overlays-media/slider/).

## Example

:::example {id="components/swiper/overview" label="Slides"}
:::

## Markup

The example above shows the minimum markup: a `swiper` root containing a `swiper-wrapper` track and its `swiper-slide` children.

- `swiper` clips the track to its width. `swiper-wrapper` arranges the slides in a row and moves when the active slide changes. Each `swiper-slide` spans the root’s full width by default.
- Use standard Framework buttons anywhere on the page and pass them to the engine through its options. When a button has no slide to navigate to, it receives `disabled` and `swiper-button-disabled`, leaves the Tab order, and takes on its disabled appearance. If it had focus, focus moves to the other button.
- Set the gap between slides in pixels with `spaceBetween`. Padding inside a slide does not set this gap.
- Initialize each root explicitly with `new Swiper(root, options)` to enable navigation.

## Variants

### Number of visible slides

`slidesPerView` controls how many slides appear at once. A fractional value such as 2.2 reveals part of the next slide. Use `breakpoints` to change options at minimum widths in pixels. By default, the engine measures the track (`breakpointsBase: 'container'`), so the component adapts to the space it occupies. Use `breakpointsBase: 'window'` to measure the window instead. When the width changes, the engine reevaluates `breakpoints` and emits `breakpoint` and `resize`.

:::example {id="components/swiper/responsive" label="Responsive slide count"}
:::

## Accessibility

- Give the root `role="region"` and an accessible name with `aria-label`. Add `tabindex="0"` if keyboard controls are enabled.
- The engine gives each slide `role="group"` and a name such as “1 / 3.” Configure the labels and role with `a11y.slideLabelMessage` (`{{index}}`, `{{slidesLength}}`), `a11y.itemRoleDescriptionMessage`, and `a11y.slideRole`. `update()` recalculates names so an added third slide becomes “3 / 3.” Names supplied by the page are preserved.
- The engine marks slides outside the visible area `inert`, removing their links and buttons from the focus order. With `a11y: false`, the calling code handles accessibility.
- Give navigation buttons accessible names such as “Previous slide” and “Next slide.”
- With `keyboard: true`, the left and right arrow keys navigate in the writing direction when pressed within `keyboard.el` (the track by default). Fields retain their native keyboard behavior.
- Users can drag with a mouse, finger, or pen. Drag past 15% of a slide or swipe quickly to move to the adjacent slide. Otherwise the track snaps back. Vertical movement scrolls the page. The engine suppresses clicks immediately after a drag. Fields and `.swiper-no-swiping` elements do not start a drag.
- With the system’s reduced-motion setting enabled, slides change without a sliding transition and autoplay does not start.

## JavaScript

`window.Swiper` is the engine constructor. It becomes available after the component script runs. The Framework carousel waits for it automatically.

Options:

| Option | Effect |
|:---|:---|
| `slidesPerView` | Number of visible slides (default 1). A fractional value reveals part of the next slide. |
| `spaceBetween` | Gap between slides in pixels. |
| `breakpoints` | Options by minimum track width, or window width with `breakpointsBase: 'window'`. |
| `breakpointsBase` | `container` (default) or `window`. |
| `allowTouchMove` | `false` disables dragging. |
| `simulateTouch` | `false` disables mouse dragging while preserving touch and pen dragging. |
| `initialSlide` | Zero-based index of the first slide to display. |
| `speed` | Transition duration in milliseconds (default 300). |
| `loop` | Return to the first slide after the last. |
| `keyboard` | `true` enables arrow key navigation. Use `{el}` to specify where to listen for keys. |
| `a11y` | Configures slide labels. Set to `false` to handle accessibility yourself. |
| `navigation` | `prevEl` and `nextEl` (elements or selectors), and `disabledClass`. |
| `pagination` | `el`, `clickable`, `bulletElement`, `bulletClass`, and `bulletActiveClass` configure one dot per slide. Style the dots with classes. Use `type: 'fraction'` for a counter such as “2 / 12.” With `keyboard: true`, the dots share one Tab stop and support the arrow keys, `Home`, and `End`. |
| `autoplay` | `{delay}` advances the slides every `delay` milliseconds. |

Instance methods include `slideNext()`, `slidePrev()`, `slideTo(index)`, `update()` after adding or removing slides, `enable()`, `disable()`, `autoplay.start()`, and `autoplay.stop()`. Call `destroy()` to remove event handlers and styles. `activeIndex` identifies the current slide, `slides` lists all slides, and `previousIndex` identifies the slide shown before the last change. Use `on(name, listener)` to subscribe to `init`, `slideChange`, `transitionEnd`, `autoplayStart`, `autoplayStop`, `breakpoint`, `resize`, `update`, and `destroy`. Each listener receives the instance.

After changing the set of slides, call `update()` on the existing instance. Keep one instance per root.

:::example {id="components/swiper/lifecycle" label="Add a slide"}
:::

Initialize the engine with navigation buttons, a gap, and a slide count that adapts to the track width:

```js
const swiper = new Swiper(document.querySelector('#gallery'), {
  keyboard: true,
  slidesPerView: 1,
  spaceBetween: 12,
  breakpoints: {640: {slidesPerView: 2}},
  navigation: {prevEl: '#gallery-prev', nextEl: '#gallery-next'},
});
swiper.on('slideChange', (instance) => console.log(instance.activeIndex));
```

## Classes

| Role | Classes |
|:---|:---|
| Block | `swiper` |
| Parts | `swiper-button-disabled`, `swiper-css-mode`, `swiper-dragging`, `swiper-mouse-drag`, `swiper-slide`, `swiper-touch`, `swiper-wrapper` |

The classes and variables come from the release CSS and are updated with each release.

## See also

- [Carousel](/en/components/overlays-media/carousel/)
- [Content slider](/en/components/overlays-media/slider/)
