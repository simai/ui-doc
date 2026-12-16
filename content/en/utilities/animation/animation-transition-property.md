---
title: "Transition property"
description: "Transition a group of properties such as colors, shadows, transforms, or dimensions using the theme duration and easing."
---

# Transition property

`transition-*` classes choose which properties transition and set their theme duration and easing. Use them for color, shadow, transform, or size changes on hover, focus, or a class change.

## Example

### Property groups

Hover over the samples. Text color, border, shadow, and scale all change. The label identifies the class. Only the properties it includes transition smoothly. The others change immediately.

:::example {id="utilities/animation/animation-transition-property" label="Properties that transition"}
:::

### Dimensions

Hover over the bar or focus it with Tab to increase its width and height. Only the dimension named by the class transitions smoothly.

:::example {id="utilities/animation/animation-transition-property-size" label="Width and height transitions"}
:::

### Viewport width

A viewport prefix applies the class at the specified width and above. Resize the viewport: the color changes instantly on narrow screens and transitions smoothly from `md` upward.

:::example {id="utilities/animation/animation-transition-property-responsive" label="Viewport-dependent transition"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `transition-none` | `transition-property: none` | — |
| `transition-all` | `transition-property: all; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition` | `transition-property: color, background-color, border-color, fill, stroke, opacity, box-shadow, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-colors` | `transition-property: color, background-color, border-color, fill, stroke, -webkit-text-decoration-color; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, -webkit-text-decoration-color; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-opacity` | `transition-property: opacity; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-shadow` | `transition-property: box-shadow; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-transform` | `transition-property: -webkit-transform; transition-property: transform; transition-property: transform, -webkit-transform; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-width` | `transition-property: width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-height` | `transition-property: height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-size` | `transition-property: width, height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-width` | `transition-property: max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-height` | `transition-property: max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-size` | `transition-property: max-width, max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex` | `transition-property: flex, flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex-basis` | `transition-property: flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-layout` | `transition-property: flex-grow, flex-shrink, flex-basis, width, min-width, max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:transition-none`.

The classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |
| `--sf-duration-normal` | `0.3S` |

## Usage

### Choose a property group

Except for `transition-none`, every class uses `--sf-duration-normal` (0.3 s) and the `--sf-ease-move` curve.

| Class | Properties that transition |
| :--- | :--- |
| `transition` | Colors, opacity, shadow, transform, and filters |
| `transition-colors` | Text, background, border, underline, fill, and stroke colors |
| `transition-opacity` | Opacity |
| `transition-shadow` | Shadow |
| `transition-transform` | Transform |
| `transition-all` | All properties |
| `transition-none` | No properties. Disables the transition. |

A narrow group reduces browser work and makes the result more predictable than `transition-all`. Only the intended properties animate.

```html
<button type="button" class="transition-colors hover:color-primary">Button</button>
<div class="transition hover:shadow-overlay hover:scale-105">Card</div>
```

### Dimensions and flex

| Class | Properties that transition |
| :--- | :--- |
| `transition-width`, `transition-height`, `transition-size` | Width, height, or both |
| `transition-max-width`, `transition-max-height`, `transition-max-size` | `max-*` constraints |
| `transition-flex`, `transition-flex-basis` | `flex` and `flex-basis` |
| `transition-layout` | `flex-grow`, `flex-shrink`, `flex-basis`, `width`, `min-width`, `max-width` |

Use `transition-layout` for panels that switch between a fixed width and `flex-1`.

### Change the duration

Tokens set the class duration and easing. Override them on an individual block to customize its transition:

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## Limitations

- `duration-*` and `ease-*` set the same properties as `transition-*` with equal specificity. Stylesheet order determines the result. Use tokens to customize the duration and easing of an element with `transition-*`.
- A smooth transition requires numeric endpoints. Transitions to or from `auto`, `fit-content`, or `max-content` jump to the final value.
- These classes do not respond to the system’s reduced motion preference (`prefers-reduced-motion`).
- This family has no state prefixes.

## See also

- [Transition duration](/en/utilities/animation/animation-transition-duration/)
- [Transition timing function](/en/utilities/animation/animation-transition-timing-function/)
- [Transition delay](/en/utilities/animation/animation-transition-delay/)
- [Scale](/en/utilities/transform/transform-scale/)
