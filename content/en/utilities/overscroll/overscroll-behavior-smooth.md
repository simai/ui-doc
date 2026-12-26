---
title: "Scroll behavior"
description: "Enable or disable smooth scrolling for anchor links and scripted scrolling."
---

# Scroll behavior

`scroll-smooth` and `scroll-auto` set `scroll-behavior`, which controls whether an anchor jump or script scrolls an area smoothly or moves it immediately. Framework base styles enable smooth scrolling on every element, so `scroll-auto` is useful when you need to turn it off.

## Example

Click the “Down 75%” button in both areas. The script scrolls each area by the same amount and the counter shows how long it takes.

:::example {id="utilities/overscroll/overscroll-behavior-smooth" label="Instant and smooth scrolling"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `scroll-smooth` | `scroll-behavior: smooth` | — |
| `scroll-auto` | `scroll-behavior: auto` | — |

[Conditions](/en/guide/utilities/conditions/): no viewport variants. State variants: none.

These classes and variables come from the release CSS and are updated with each release.

## Usage

### When to turn off smooth scrolling

Smooth scrolling helps readers follow a table of contents link to its destination. Instant scrolling works well when scripts frequently reposition an area, such as a chat following its latest message, a log, or a long table with links to specific rows.

```html
<div class="max-h-f4 overflow-auto scroll-auto">
  <!-- feed that the script keeps scrolled to the bottom -->
</div>
```

### Entire page

For anchor links within a page, apply the class to the root element:

```html
<html class="scroll-auto">
```

`scroll-smooth` restores smooth scrolling where an earlier rule disabled it.

## Limitations

- The class does not affect scrolling with a wheel, keyboard, or gesture. The browser and operating system control how smooth those interactions feel.
- If a script specifies `behavior` in `scrollTo` or `scrollIntoView`, that setting takes precedence over the class.
- The Framework does not automatically disable smooth scrolling for the system’s reduced motion preference (`prefers-reduced-motion`). Set `scroll-behavior: auto` in the project’s `prefers-reduced-motion: reduce` media query for those users.
- This family has no breakpoint or state prefixes.

## See also

- [Overscroll behavior](/en/utilities/overscroll/overscroll-behavior/)
- [Scroll margin](/en/utilities/overscroll/scroll-margin/)
