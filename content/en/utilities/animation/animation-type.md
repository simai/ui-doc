---
title: "Animation type"
description: "Fade an element in when rendered, optionally sliding it in from one side. Play once or repeat."
---

# Animation type

The `animation` class fades an element in when the browser renders it. Direction classes add a short slide from the left, right, or bottom. `infinite` repeats the animation continuously. Use these classes for cards, notifications, or other blocks entering the page.

## Example

### Direction

Each sample loops so you can see the motion. The label identifies the direction class.

:::example {id="utilities/animation/animation-type" label="Fade in and slide from three sides"}
:::

### Play once or loop

Without `infinite`, the animation runs once when the element renders. Replay removes and reapplies `animation` on the left sample.

:::example {id="utilities/animation/animation-type-repeat" label="One-time and looping animation"}
:::

### When the element enters the viewport

With `animation-on-view`, the animation waits until at least 15% of the element is visible, then plays once. Scroll the region to see cards appear as they enter it.

:::example {id="utilities/animation/animation-on-view" label="Animate on entering the viewport"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `animation` | `animation-name: sf-animation-fade; animation-duration: var(--sf-duration-normal); animation-timing-function: var(--sf-ease-enter); animation-fill-mode: both; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `infinite` | `animation-iteration-count: infinite; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `animation-on-view` (`.animation-on-view[data-sf-on-view=waiting]`) | `animation-play-state: paused; (prefers-reduced-motion: reduce): animation-play-state: running` | — |

For legacy class names and their replacements, see [Previous class names](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — none.

The classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-duration-normal` | `0.3S` |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-b0` | `0.625rem` |

## Usage

### Base class and direction

`animation` sets the animation name, duration, curve, and fill mode. `animation-from-*` changes only the name. Always pair a direction with the base class. Without it, the animation has zero duration and there is no visible movement.

```html
<div class="animation">Fades in</div>
<div class="animation animation-from-bottom">Slides up from below</div>
```

The element fades in as it moves into place. The offset is small: 10px at `1rem = 16px` (token `--sf-b0`).

### Duration

The default duration is `--sf-duration-normal` (0.3 s). Choose a different [animation duration](/en/utilities/animation/animation-duration/) class to adjust it:

```html
<div class="animation animation-from-left animation-duration-slow">Slow</div>
```

### Repeat

`infinite` repeats the animation indefinitely. Use it for indicators and demonstrations. Continuous motion distracts users who are reading content.

```html
<div class="animation infinite">Repeats</div>
```

### When the element enters the viewport

Pair `animation-on-view` with `animation` and, optionally, a direction class. The Framework core watches these elements and starts the animation when at least 15% is visible. For very tall blocks it starts as soon as an edge appears. It plays once, even if the user scrolls back. Blocks added later also wait until they enter the viewport.

```html
<div class="animation animation-from-bottom animation-on-view">Appears on scroll</div>
```

Without JavaScript or when the system requests reduced motion (`prefers-reduced-motion: reduce`), the block appears immediately. This class replaces `wow` from earlier Framework versions.

### Start later

An animation begins when an element with the class enters the document or when the class is added to an existing element. To reveal a block in response to an action, add the class in a script. To replay, remove and reapply it.

## Limitations

- Without `animation-on-view`, an animation runs even outside the viewport. A block below the fold can finish its entrance before the user sees it.
- Directions are physical. `animation-from-left` enters from the left even in right-to-left text.
- Except for viewport waiting with `animation-on-view`, these classes do not account for the system’s reduced motion preference (`prefers-reduced-motion`). Disable nonessential motion in project CSS with `prefers-reduced-motion: reduce`.
- This family has no viewport or state prefixes.

## See also

- [Animation duration](/en/utilities/animation/animation-duration/)
- [Transition property](/en/utilities/animation/animation-transition-property/)
- [Translate](/en/utilities/transform/transform-translate/)
