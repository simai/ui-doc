---
title: "Object fit"
description: "Controls how an image or video fits into a fixed-size area. It can fit entirely, fill the area with cropping, stretch, or keep its original size."
---

# Object fit

The `object-*` classes set `object-fit` on replaced elements such as `<img>` and `<video>`. Use them when the image element has a fixed width and height and the file has a different aspect ratio.

## Example

### Fit modes

The same 4:3 image appears in identical wide boxes. Only the class changes. The dashed outline marks the element’s boundary.

:::example {id="utilities/objects/object-fit" label="contain, cover, fill, none, scale-down"}
:::

### Viewport width

A breakpoint prefix applies the class from that viewport width upward. Resize the viewport. Starting at `md`, the image switches from fitting entirely within the box to filling it with cropping.

:::example {id="utilities/objects/object-fit-responsive" label="object-contain md:object-cover"}
:::

## Classes

| Class | CSS | Values |
|:---|:---|:---|
| `object-contain` | `object-fit: contain` | — |
| `object-cover` | `object-fit: cover` | — |
| `object-fill` | `object-fit: fill` | — |
| `object-none` | `object-fit: none` | — |
| `object-scale-down` | `object-fit: scale-down` | — |

[Conditions](/en/guide/utilities/conditions/): viewport width — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; states — none. Example: `sm:object-contain`.

The classes and variables come from the release CSS and are updated with each release.

## Usage

### Choose a fit mode

- `object-cover` works for covers, previews, and avatars. It fills the area without distortion and crops the excess.
- `object-contain` works for logos, diagrams, and product images that need to remain intact. The whole image stays visible, with empty space around the edges.
- `object-fill` stretches the image to fill the area, distorting its proportions.
- `object-none` displays the image at its original size. Use [object position](/en/utilities/objects/object-position/) classes to select the visible part.
- `object-scale-down` shrinks the image like `object-contain` but never enlarges a small image beyond its original size.

The class takes effect when the element has both a width and a height:

```html
<img class="w-full h-e6 object-cover" src="cover.jpg" alt="Article cover image">
<img class="w-e6 h-e6 object-contain" src="logo.svg" alt="Logo">
```

### Combine fit and position

By default, the image is centered in the area. Add a position class to keep the desired part visible when cropping:

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="Portrait">
```

## Limitations

- These classes apply to replaced elements such as `<img>`, `<video>`, and `<object>`. Background images and ordinary blocks are unaffected.
- This family has no state prefixes.

## See also

- [Object position](/en/utilities/objects/object-position/)
