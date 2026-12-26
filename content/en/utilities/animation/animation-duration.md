---
title: "Animation duration"
description: "Use theme timing tokens to set a fast, normal, or slow entrance animation."
---

# Animation duration

`animation-duration-*` classes set CSS animation duration using one of three timing tokens. Combine them with [`animation`](/en/utilities/animation/animation-type/) for a faster or slower entrance.

## Example

The same left-hand entrance repeats at three speeds. Each sample is labeled with its duration class and also uses `animation`, `animation-from-left`, and `infinite`.

:::example {id="utilities/animation/animation-duration" label="Three animation durations"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `animation-duration-fast` | `animation-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-normal` | `animation-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-slow` | `animation-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |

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
| `animation-duration-fast` | `--sf-duration-fast` | 0.1 s |
| `animation-duration-normal` | `--sf-duration-normal` | 0.3 s |
| `animation-duration-slow` | `--sf-duration-slow` | 0.5 s |

`animation` already uses `--sf-duration-normal`. Use `animation-duration-normal` only to restore the normal duration after an override. Short durations suit small elements such as tooltips and icons. Longer durations suit larger blocks that travel farther.

```html
<div class="animation animation-from-bottom animation-duration-slow">
  Large block
</div>
```

### Project-wide duration

The classes read timing tokens. To speed up or slow down all project animations and transitions together, change the tokens in the theme.

## Limitations

- These classes affect CSS animations (`animation-duration`). For hover and focus transitions, use [transition duration](/en/utilities/animation/animation-transition-duration/) classes.
- This family has no viewport or state prefixes.

## See also

- [Animation type](/en/utilities/animation/animation-type/)
- [Transition duration](/en/utilities/animation/animation-transition-duration/)
