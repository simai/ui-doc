---
title: "Motion"
description: "Use duration and easing variables to control transitions and animations across a project or within a single block."
---

# Motion

SIMAI Framework defines three durations and four easing curves on `:root`. Components and utility classes read these variables, so you can adjust motion in one place.

## When to use it

Use these variables to add a smooth transition, adjust motion speed across an interface, or give a custom component the same easing as a framework component.

## Variables

| Variable | Value | Use |
| :--- | :--- | :--- |
| `--sf-duration-fast` | `0.1s` | Brief feedback such as a hover color change |
| `--sf-duration-normal` | `0.3s` | Default duration for transition classes |
| `--sf-duration-slow` | `0.5s` | Longer movements or changes over a large area |
| `--sf-animation` | `cubic-bezier(.25, .8, .25, 1)` | Easing for the `animation` class |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` | Movement within the page, used by transition classes |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` | Entry with a quick start and a gentle stop |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` | Prompt exit without a delay |

Entry and exit use different curves. An overlay that exits along its entry curve can feel slower than its duration suggests.

## Enable a transition

Properties change immediately by default. Add a class to enable motion:

- `transition`, `transition-colors`, `transition-opacity`, `transition-transform`, and other [transition property classes](/en/utilities/animation/animation-transition-property/) use `--sf-duration-normal` and `--sf-ease-move`.
- `duration-fast`, `duration-normal`, and `duration-slow` select a duration variable. Without a transition property class, the transition applies to all properties. Combining a duration class with a `transition-*` class makes the duration depend on stylesheet order, since both set it. Override the variable instead, as shown below.
- `animation` starts a fade-in using `--sf-duration-normal` and `--sf-animation`. Use `animation-duration-fast`, `animation-duration-normal`, or `animation-duration-slow` to change its duration.

Components that enter and leave the screen, such as notifications and drawers, read `--sf-ease-enter` and `--sf-ease-exit` directly. Use these variables in your own CSS. There are no corresponding utility classes.

To honor the system's reduced-motion preference, add a project rule as shown below. Core keeps motion enabled by default.

## Example

Hover over each sample to compare the durations of the color transitions.

:::example {id="guide/fundamentals/motion" label="Duration"}
:::

Use the same variables for a transition in your own CSS:

```css
.project-panel {
    transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
.project-panel--closing {
    transition-timing-function: var(--sf-ease-exit);
}
```

Override a variable globally or within a block. This example slows down transitions inside the block that use `--sf-duration-normal`:

```css
.project-onboarding {
    --sf-duration-normal: var(--sf-duration-slow);
}
```

To follow the system's reduced-motion preference:

```css
@media (prefers-reduced-motion: reduce) {
    :root {
        --sf-duration-fast: 0s;
        --sf-duration-normal: 0s;
        --sf-duration-slow: 0s;
    }
}
```
