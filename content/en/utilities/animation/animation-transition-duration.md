---
title: "Transition duration"
description: "Set a fast, normal, or slow transition between element states."
---

# Transition duration

`duration-*` classes set `transition-duration` using one of three timing tokens. Use them to control how quickly an element changes on hover, focus, or a class change.

## Example

Hover over a track or focus it with Tab. Each dot travels the same distance. Only the duration changes. Each label gives the class on the dot.

:::example {id="utilities/animation/animation-transition-duration" label="Three transition durations"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `duration-fast` | `transition-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-normal` | `transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-slow` | `transition-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — none.

The classes and variables come from the release CSS and are updated with each release.

## Variables

These classes use theme tokens. Changing a token affects every class, component, and theme rule that uses it. Set the token in the project theme. See [All tokens](/en/guide/colour/all-tokens/).

| Variable | Default value |
|:---|:---|
| `--sf-duration-fast` | `0.1S` |
| `--sf-duration-normal` | `0.3S` |
| `--sf-duration-slow` | `0.5S` |

## Usage

### Choose a duration

| Class | Token | Value |
| :--- | :--- | :--- |
| `duration-fast` | `--sf-duration-fast` | 0.1 s |
| `duration-normal` | `--sf-duration-normal` | 0.3 s |
| `duration-slow` | `--sf-duration-slow` | 0.5 s |

Fast transitions suit hover and press feedback. Use normal for color and shadow changes, or slow for larger movements.

### Combine timing functions and delays

Without a `transition-*` class, the transition covers all properties because `transition-property` defaults to `all`. Add easing and delay with `ease-*` and `delay-*`:

```html
<a class="duration-fast ease-enter hover:color-primary" href="#">Link</a>
```

### Duration of transition-* classes

[Transition property](/en/utilities/animation/animation-transition-property/) classes set their own duration with `--sf-duration-normal`. To change it, override the token on the element or an ancestor:

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## Limitations

- `duration-*` and `transition-*` classes set the same property with equal specificity. Stylesheet order determines which wins. Use a token override on the element as shown above.
- These classes do not respond to the system’s reduced motion preference (`prefers-reduced-motion`).
- This family has no viewport or state prefixes.

## See also

- [Transition property](/en/utilities/animation/animation-transition-property/)
- [Transition timing function](/en/utilities/animation/animation-transition-timing-function/)
- [Transition delay](/en/utilities/animation/animation-transition-delay/)
- [Animation duration](/en/utilities/animation/animation-duration/)
