---
title: "Accordion"
description: "Expand and collapse sections beneath their headings."
profile: reference
---

# Accordion

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

An accordion expands and collapses sections beneath their headings. Use it to shorten a long page of independent sections, such as FAQs, details, or settings, while preserving the heading hierarchy. Keep critical messages and the only available next step visible.

## Example

:::example {id="components/accordion/overview" label="Two-section accordion"}
:::

## Markup

The example above shows the minimal markup. Place a `sf-accordion-heading` heading inside `article.sf-accordion`. Inside the heading, add a `sf-accordion-trigger` button with a `sf-accordion-title` label and an `sf-icon` icon. Follow the heading with the `sf-accordion-content` panel.

- Use a native heading from `<h2>` to `<h6>` at the level appropriate for the page. CSS resets its margins and font styling.
- Use a native `<button type="button">` with `aria-expanded`. The script links the button to its panel with `id` and `aria-controls` and adds `aria-labelledby` to panels with `role="region"`.
- A collapsed panel has both the `hidden` attribute and the `hidden` class. An expanded panel has neither. The markup sets the initial state and the script handles subsequent changes.
- The script populates the `sf-icon` icon with `chevron_right`, or with `add` and `remove` for the plus/minus variant.
- The script initializes accordions on page load and when new accordions are inserted.

## Variants

### Surface

`sf-accordion--outline`, `sf-accordion--flush` • [Reference](#classes)

By default, an accordion is a standalone filled card. Use `sf-accordion--outline` for an accordion on an existing surface. It adds an outline and leaves the background transparent. Use `sf-accordion--flush` for dense lists in a shared container. It removes the background and corner radius, leaving only a bottom divider.

:::example {id="components/accordion/appearance" label="Accordion surfaces"}
:::

### Size

`sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1` • [Reference](#classes)

Without a size class, headings have generous padding suitable for text pages. In a dense interface such as a properties panel or sidebar, add `sf-accordion--size-1/3`, `sf-accordion--size-1/2`, `sf-accordion--size-1`, `sf-accordion--size-2`, or `sf-accordion--size-3` to each `.sf-accordion` to align it with the control size scale.

- The header matches the height of a field or button of the same size. It grows only if a long heading wraps.
- The heading uses the font size and line height for its size. The chevron is one line high.
- Horizontal header padding matches the size’s padding, and panel content aligns with the heading text.

Size is local to each accordion. A nested accordion without a size class keeps its default size. The size class sets padding, so apply any padding variable overrides after it.

:::example {id="components/accordion/sizes" label="Accordion sizes"}
:::

### Icon

`sf-accordion--plus-minus` • [Reference](#classes)

The chevron is the last icon in the header. It points down when collapsed and up when expanded. Trees use a right-pointing chevron. Mark an icon before the title with `sf-accordion-lead` to keep it from rotating. Use `sf-accordion-summary` before the chevron for a short summary in hint text color, such as “2 selected” or “Courier.” Chevrons work well for menus, hierarchies, and sequential steps. Use `sf-accordion--plus-minus` for questions and details: a plus shows that text can be expanded, and a minus that it can be collapsed.

:::example {id="components/accordion/icon" label="Chevron and plus/minus icons"}
:::

### One expanded section

By default, each section opens independently. A `.sf-accordion-group` container with `data-mode="single"` keeps one section open at a time. Opening another closes the previous section. Place each accordion directly inside the container.

:::example {id="components/accordion/single" label="One expanded section"}
:::

### Nested accordion

An accordion inside a section always uses dividers, regardless of its declared appearance. It has no fill, border, or side padding, so its headings and text align with the outer section’s text. Nest one level only. Use a [tree](/en/components/navigation/tree/) for deeper hierarchies. The outer sections in the example have an icon before the title and a summary at the end of the header.

:::example {id="components/accordion/nested" label="Section with a nested accordion, icon, and summary"}
:::

### Single section

`sf-accordion--static` • [Reference](#classes)

A lone `.sf-accordion` in `.sf-accordion-group`, or a section with `sf-accordion--single`, remains expanded and displays an ordinary heading. A `span.sf-accordion-trigger` element with `data-sf-accordion-static` replaces the button, and the root receives `sf-accordion--static`. The header keeps its height and bottom divider, with no arrow, hover effect, or `Tab` stop. Adding a second section restores the button and leaves the first section open. Removing the other sections restores the plain heading. Add `data-single-section="toggle"` to keep a single section collapsible, for example when a list will be populated later.

:::example {id="components/accordion/single-section" label="Single section"}
:::

## States

The header handles hover and pressed states automatically.

### Expanded

When a section is expanded, the button has `aria-expanded="true"` and the panel has no `hidden`. The script adds `active` to the accordion, rotates the chevron, and draws a divider between header and panel.

:::example {id="components/accordion/state-open" label="Collapsed and expanded sections"}
:::

### Focus

When users tab to the header, the focus ring sits inside it and remains visible where the header meets the panel. Only the header is highlighted. The example uses `focus-visible`, which the CSS handles like `:focus-visible`.

:::example {id="components/accordion/state-focus" label="Focused accordion header"}
:::

## Accessibility

- The button inside the heading provides the section’s role, name, and `aria-expanded` state. Press Enter or Space to toggle it.
- Use a short heading that describes the section’s content.
- Apply `role="region"` to panels only when there are few sections. Each such panel becomes a page landmark.
- Each header is a separate Tab stop. Arrow keys do not switch sections.
- The chevron is mirrored in right-to-left layouts. Its rotation is instantaneous when reduced motion is enabled. In high-contrast mode the focus ring uses the text color.

## Classes

| Item | Classes |
|:---|:---|
| Block | `sf-accordion` |
| Parts | `sf-accordion-content`, `sf-accordion-group`, `sf-accordion-heading`, `sf-accordion-lead`, `sf-accordion-summary`, `sf-accordion-title`, `sf-accordion-trigger` |
| Modifiers | `sf-accordion--flush`, `sf-accordion--legacy`, `sf-accordion--outline`, `sf-accordion--plus-minus`, `sf-accordion--single`, `sf-accordion--static` |
| Sizes | `sf-accordion--size-1`, `sf-accordion--size-1/2`, `sf-accordion--size-1/3`, `sf-accordion--size-2`, `sf-accordion--size-3` |

These classes and variables come from the release CSS and are updated with each release.

## Variables

### Customization

These variables are the component’s public styling interface. Renames and removals require advance notice in the change log, just like attribute changes. The Framework leaves them unset, so you can define them on the component (`.sf-accordion`) or any ancestor. They style the resting state. Hover, focus, pressed, disabled, and error styles take precedence to keep those states visible.

| Variable | Description | Default |
|:---|:---|:---|
| `--sf-accordion-background-color` | Section fill at rest. The outline and flush variants have no resting fill. Hover and pressed states retain their own fills. | `var(--sf-surface-container)`, depending on the variant |
| `--sf-accordion-border-color` | Border color for the outline variant and bottom divider color for the flush variant. | `var(--sf-outline-variant)`, depending on the variant |
| `--sf-accordion-border-width` | Width of that border or divider and of the divider below an expanded header. | `var(--sf-px)`, depending on the variant |
| `--sf-accordion-radius` | Section corner radius. Flush sections retain square corners. | `var(--sf-radius--surface)`, depending on the variant |
| `--sf-accordion-title-color` | Section title color in the header. | `var(--sf-on-surface)` |
| `--sf-accordion-content-color` | Section body text color. | `var(--sf-on-surface)` |
| `--sf-accordion-icon-color` | Color of the indicator (chevron or plus/minus) and the icon before the title. Disabled sections use their own color. | `var(--sf-on-surface-icon)` |
| `--sf-accordion-divider-color` | Divider color below an expanded header or the header of a single section. | `var(--sf-outline-variant)` |

```css
.sf-accordion {
  --sf-accordion-radius: 0;
}
```

### Internals

The remaining variables are internal. Modifiers set them and component parts read them. Their names and implementation may change with any release, so leave them unset in project code. Defaults come from the base block rule (`.sf-accordion`). Only modifiers set variables that have no default.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-accordion--background-color` | `var(--sf-accordion-background-color, var(--sf-surface-container))` | `background-color` |
| `--sf-accordion--border-color` | `var(--sf-accordion-border-color, var(--sf-outline-variant))` | `border`, `border-bottom`, `border-block-end` |
| `--sf-accordion--border-width` | `var(--sf-accordion-border-width, var(--sf-px))` | `--sf-accordion--frame-block`, `border`, `border-bottom`, `border-block-end`, `height` |
| `--sf-accordion--content-padding` | `var(--sf-accordion--trigger-padding-inline)` | `padding`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-accordion--duration` | `calc(var(--sf-duration-fast) * 2)` | `transition` |
| `--sf-accordion--easing` | `var(--sf-ease-move)` | `transition` |
| `--sf-accordion--frame-block` | Unset. Set by modifiers, for example `.sf-accordion.sf-accordion--outline`: `calc(var(--sf-accordion--border-width) * 2)` | `min-height`, `min-block-size`, `padding` |
| `--sf-accordion--icon-size` | `var(--sf-text-height-1)` | `font-size`, `height`, `width` |
| `--sf-accordion--radius` | `var(--sf-accordion-radius, var(--sf-radius--surface))` | `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--sf-accordion--text-height` | `var(--sf-text--height)` | `--sf-accordion--trigger-padding-block`, `line-height` |
| `--sf-accordion--text-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-accordion--trigger-min-block-size` | `var(--sf-ui-3--control-height)` | `min-height`, `min-block-size` |
| `--sf-accordion--trigger-padding-block` | `max(calc(var(--sf-px) * 0), calc((var(--sf-ui-3--control-height) - var(--sf-accordion--text-height)) / 2))` | `padding` |
| `--sf-accordion--trigger-padding-inline` | `var(--sf-space-3)` | `--sf-accordion--content-padding`, `padding` |

## See also

- [Content divider](/en/components/content/content-divider/)
