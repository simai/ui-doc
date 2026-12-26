---
title: "Focus"
description: "Use the shared focus ring to show which element has keyboard focus."
---

# Focus

The focus ring shows keyboard users which element will receive their next input. The framework uses one ring across components so it is easy to recognize and can be customized in one place.

## One focus ring across components

When navigating without a mouse, people rely on the focus indicator to track their position. Each component draws its ring from four variables:

| Variable | Value | Reason |
|:---|:---|:---|
| `--sf-focus--width` | 2 px | The framework uses the area of a 2 px perimeter as its WCAG 2.2 focus indicator benchmark. A 1 px ring along the same perimeter has less area. |
| `--sf-focus--style` | `solid` | The measured translucent ring had a contrast ratio of 1.4:1, below the 3:1 target. |
| `--sf-focus--offset` | 1 px | The gap exposes the surface behind the control so the ring stands out. |
| `--sf-focus--color` | The `--sf-focus` role ([Utility color roles](/en/guide/colour/colour-roles/#utility-color-roles)) | Changing this role updates the ring throughout the project. |

Width and offset use pixels via `--sf-px`. Changing the root font size leaves the solid 2 px line and 1 px gap unchanged.

The following example shows how the ring is drawn. Core already supplies a global rule for focus-visible elements (see [Special cases](#special-cases)). Add a project rule only when a control needs a different treatment.

```css
.project-control:focus-visible {
    outline: var(--sf-focus--width) var(--sf-focus--style) var(--sf-focus--color);
    outline-offset: var(--sf-focus--offset);
}
```

The values come from measurements. For example, a ring touching a switch's blue track had a contrast ratio of 1.0:1. A one-pixel gap separates the ring from the track.

## Keyboard focus

The framework uses `:focus-visible` to show the ring during keyboard navigation. On pointer activation, the browser determines whether to show a focus indicator.

- Use `:focus-visible` for the ring. Using `:focus` also displays it on every click that gives the element focus.

## Draw the ring with an outline

Use `outline` for the ring. A shadow shares the property used for elevation, can overlap neighboring controls, and disappears in forced-colors mode.

The same distinction applies to utilities. Use `focus-visible:outline-*` for a real outline. The [`focus-visible:ring-*` utilities](/en/utilities/outline/ring/) draw a shadow. Use the `focus-visible:` prefix for keyboard focus because `focus:` also matches after a mouse click. In high-contrast mode (`forced-colors`), the browser substitutes a system outline color, such as the element's text color or `Highlight`. A project control that uses an outline gets this behavior automatically.

## Special cases

- **Adjacent elements.** Button group segments, tabs, calendar cells, and list rows may touch their neighbors. An outer ring could overlap another item or be clipped by a scroll container. Move the ring inside using `outline-offset: calc(var(--sf-focus--width) * -1)`.
- **Filled elements.** The fill and ring can come from nearby steps in the same palette. For example, the ring against a primary button's fill in dark mode has a contrast ratio of 1.31:1. A filled button therefore adds an inner line in its label color, which already contrasts with the fill. This line preserves the button's elevation shadow.
- **Custom project controls.** Core's global `:focus-visible { outline: … var(--sf-focus--*) }` rule in `sf.base` draws the ring on any keyboard-focused element, including a focusable project element with `tabindex="0"` or `role="button"`. Supply a custom `:focus-visible` rule only for a different treatment, such as an inset ring. The `.focus-visible` class draws the same ring.
- **Which element draws the ring?** The global rule styles the element that holds focus. If a component draws the ring on a visible wrapper, such as a field border, checkbox box, or switch track, remove the inner native element's outline while its replacement is visible. Otherwise both rings appear:

  ```css
  .project-field:has(input:focus-visible) .project-field-box {
      outline: var(--sf-focus--width) var(--sf-focus--style) var(--sf-focus--color);
      outline-offset: var(--sf-focus--offset);
  }

  .project-field input:focus-visible {
      outline: none;
  }
  ```

Follow these rules:

- Always provide an equivalent visible indicator when removing the default ring. Using `outline: none` alone hides keyboard focus.
- Draw the ring with an outline. Shadows can cover neighbors and disappear in high-contrast mode.
- Use the shared `--sf-focus` color role so a project can change all focus rings together.

## See also

- [Utility color roles](/en/guide/colour/colour-roles/#utility-color-roles) — the `--sf-focus` color role.
- [Elevation: surfaces and shadows](/en/guide/colour/elevation/) — elevation shadows.
- [Links](/en/guide/size-and-type/typography/#links) — focus indicators for links.
