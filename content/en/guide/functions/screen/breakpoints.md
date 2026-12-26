---
title: "Breakpoints"
description: "Use SF.breakpoints to build media queries from the framework width scale, observe a MediaQueryList, and check the current viewport width."
---

# Breakpoints

Framework styles change at the `sm`, `md`, `lg`, `xl`, and `xxl` breakpoints. `SF.breakpoints` exposes those same thresholds to scripts. A component that needs to detect a narrow page can use the same scale as its styles, including at the exact breakpoint.

## Usage

```js
SF.breakpoints.ladder;                       // {xs: '0rem', sm: '32rem', md: '44rem', lg: '60rem', xl: '72rem', xxl: '80rem'}
SF.breakpoints.query('lg');                  // '(min-width: 60rem)'
SF.breakpoints.query('md', {below: true});   // '(max-width: 43.9375rem)'
SF.breakpoints.matches('lg');                // whether the page is currently wide
SF.breakpoints.media('lg')?.addEventListener('change', redraw);
```

| Member | Behavior |
|:---|:---|
| `ladder` | The breakpoint widths in rem, as used in stylesheets. |
| `query(name, {below})` | Returns a media query matching the given width and wider. With `below: true`, matches widths below that breakpoint, like `breakpoint-max` in styles. |
| `media(name, {below, view})` | Returns the query’s `MediaQueryList`. Listen for changes to learn when the width crosses the threshold. Set `view` to the window to measure. Defaults to the current window. |
| `matches(name, {below})` | Returns `true` if the current viewport matches the query. |

## Availability

Available from Core as soon as `core.js` runs.

## Example

The example displays the breakpoints that currently match and updates when the width changes. Open it full screen and switch between phone, tablet, and desktop widths. The log records each change.

:::example {id="guide/functions/breakpoints" label="Breakpoints" preview=sandbox log_console=true}
:::

## Special cases

- For an unknown breakpoint name, `query` and `media` return `null`, and `matches` returns `false`. An unknown name never creates a query that always matches.
- Width is measured against the document’s window. In the example, this is the width of the frame.

## See also

- [Adaptive sizing](/en/guide/size-and-type/adaptive-sizing/) describes how styles change with width.
- [Utilities and layout](/en/guide/utilities/) covers breakpoint prefixes for classes.
