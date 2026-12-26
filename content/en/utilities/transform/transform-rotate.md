---
title: "Rotate"
description: "Rotate an element by 1° to 180° for angled labels, arrows, and icons."
---

# Rotate

`rotate-*` classes rotate an element clockwise by the specified number of degrees. Use them to change the direction of arrows and chevrons, tilt labels, or give cards a slight informal tilt.

## Example

### Scale

The dashed outline marks the original position. Each sample rotates around its center and is labeled with its class.

:::example {id="utilities/transform/transform-rotate" label="Rotation angles"}
:::

### On hover

The `hover:` prefix rotates the element while the pointer is over it. Hover over the samples. `transition-transform` smooths the motion.

:::example {id="utilities/transform/transform-rotate-hover" label="Rotate on hover"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `rotate-0` | `transform: rotate(0deg)` | — |
| `rotate-1` | `transform: rotate(1deg)` | — |
| `-rotate-1` | `transform: rotate(-1deg)` | — |
| `rotate-2` | `transform: rotate(2deg)` | — |
| `-rotate-2` | `transform: rotate(-2deg)` | — |
| `rotate-3` | `transform: rotate(3deg)` | — |
| `-rotate-3` | `transform: rotate(-3deg)` | — |
| `rotate-5` | `transform: rotate(5deg)` | — |
| `-rotate-5` | `transform: rotate(-5deg)` | — |
| `rotate-15` | `transform: rotate(15deg)` | — |
| `-rotate-15` | `transform: rotate(-15deg)` | — |
| `rotate-45` | `transform: rotate(45deg)` | — |
| `-rotate-45` | `transform: rotate(-45deg)` | — |
| `rotate-90` | `transform: rotate(90deg)` | — |
| `-rotate-90` | `transform: rotate(-90deg)` | — |
| `rotate-180` | `transform: rotate(180deg)` | — |
| `-rotate-180` | `transform: rotate(-180deg)` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — none; states — `hover:`. Example: `hover:rotate-0`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Choose an angle

`rotate-1` through `rotate-5` give a slight tilt. `rotate-15` and `rotate-45` give a more pronounced tilt. `rotate-90` and `rotate-180` reorient an icon. The number in the class name is the angle in degrees.

### Rotate a disclosure arrow

Rotate a disclosure chevron on hover or with a class applied by a script:

```html
<span class="sf-icon transition-transform hover:rotate-180" aria-hidden="true">expand_more</span>
```

Use [transform origin](/en/utilities/transform/transform-origin/) classes to set the rotation point.

## Limitations

- Rotation, scale, skew, and translation classes each set the entire `transform` property. Only one takes effect on an element, so `rotate-45 scale-2` cannot apply both rotation and scaling. Only `x` and `y` translations combine.
- Transforms preserve the original layout positions. An enlarged or rotated element can overlap its neighbors.
- Negative rotation angles are unavailable. Define counterclockwise rotation in the project styles.
- Only the `hover:` prefix is available. There are no viewport prefixes.

## See also

- [Transform origin](/en/utilities/transform/transform-origin/)
- [Scale](/en/utilities/transform/transform-scale/)
- [Transition property](/en/utilities/animation/animation-transition-property/)
