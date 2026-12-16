---
title: "Text direction"
description: "Use logical properties and direction-aware controls in left-to-right and right-to-left layouts."
---

# Text direction

SIMAI Framework supports both left-to-right (LTR) and right-to-left (RTL) writing. Use direction-aware positioning so the same layout works in either direction.

## Inline start and inline end

In RTL, spacing, icons, menus, and navigation can all change direction along with the text. For sides that follow the writing direction, the framework uses **inline start (`start`)** and **inline end (`end`)**. In RTL, the line starts on the right.

Set the `dir` attribute on the document or a container. Components read the direction from CSS and the DOM. The data stays in its original order.

```html
<div dir="rtl" class="p-inline-start-4">Line starts on the right</div>
```

### Example

Both panels apply the same padding at the start of the line. Compare the position of the label in each writing direction:

:::example {id="guide/directions" label="The same inline padding"}
:::

Keep these behaviors in mind:

- **Set `dir` separately from `lang`.** An Arabic or Hebrew page needs both attributes, for example `<html lang="ar" dir="rtl">`. Core sets `dir` on `<html>` only when it is missing, using the computed CSS direction. The page supplies `lang`.
- **Components mirror their own arrows**, including pagination, menu, and breadcrumb arrows. **Project-supplied icons** render as provided, including a button's `icon-start` and `icon-end` or icons in markup. Select an appropriate RTL icon or flip it in project CSS, for example `[dir="rtl"] .project-next .sf-icon { transform: scaleX(-1); }`. The icon font does not mirror glyphs, including `arrow_*`, `chevron_*`, and `keyboard_arrow_*`.
- **Changing `dir` at runtime.** Rules using `[dir="rtl"]` and `:dir()` apply immediately. Components that calculate positions in JavaScript, such as calendars and popovers, read the direction the next time they open.
- **Panels rendered elsewhere in the DOM.** The `sf-dropdown` list, the `sf-input-date` calendar, drawers, and tooltips take their direction from the component or its trigger. They use the nearest ancestor with `dir`, falling back to `html`. Setting `dir` on the wrapper is sufficient even if the panel renders under `body`.

## Rules

- Use **logical properties** for inline spacing and positioning: `padding-inline-start`, `margin-inline-end`, and `inset-inline-start`. Horizontal spacing utilities use logical sides: `p-inline-start-N`, `p-inline-end-N`, `p-x-N`, and `m-inline-start-N`. They have no physical `left` or `right` variants.
- The vertical sides (`top` and `bottom`) stay the same in LTR and RTL.
- Viewport coordinates, drag positions, slider geometry, and third-party library calculations still use physical coordinates. These describe measurements in space.
- A direction-dependent `translateX` needs an explicit RTL value. Changing the positioning property alone is insufficient.
- The build adds a physical fallback before each logical property for older browsers. The logical declaration takes precedence in browsers that support it.

## Component setting names

Smart component settings use the same terminology. Buttons and badges use `icon-start` and `icon-end`, fields use `icon-start` and `text-end`, and drawers use `inline-start` and `inline-end`. See each component's reference page for details.

- Test a normally LTR page in RTL as well. This makes it easier to spot unintended physical positioning.

## See also

- [Value types](/en/guide/size-and-type/scales/#value-types) — direction and alignment values.
- [Utility names](/en/guide/utilities/naming/) and [Values](/en/guide/utilities/values/) — logical utility syntax.
- [Components](/en/components/) and [Smart components](/en/smart/) — side settings for individual components.
- [Interface language](/en/guide/size-and-type/language/) — set page language independently of direction.
