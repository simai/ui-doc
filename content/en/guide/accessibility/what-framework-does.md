---
title: "What SIMAI Framework provides"
description: "Built-in focus, keyboard controls, roles, text scaling, motion preferences, contrast, and language support."
---

# What SIMAI Framework provides

Sites using SIMAI Framework get the following features without additional configuration. Framework checks cover each behavior across releases.

| Feature | How it works |
|:---|:---|
| Text scaling | Text and element sizes use `rem`. Browser text size and page zoom scale the interface without clipping. |
| Visible focus | Every element reachable with Tab has a `:focus-visible` ring using `--sf-focus` in both themes. |
| Keyboard interaction | Smart components support Tab, Enter, Space, Escape, and arrow-key navigation within lists and menus. See the [component keyboard reference](/en/guide/accessibility/components/) for the keys each component supports. |
| Roles and names | Components set their own role, name, and state (`aria-expanded`, `aria-pressed`, `aria-current`) and announce changes in a `role="status"` region. |
| System contrast themes | With `forced-colors: active` (Windows contrast themes), components preserve their shape, borders, and focus indicators using system colors. |
| Reduced motion | `prefers-reduced-motion` and the “Stop motion” setting disable animations, automatic scrolling, and effects. |
| Increased contrast | With `prefers-contrast: more`, subtle borders and secondary text use the full text color. |
| Reduced transparency | With `prefers-reduced-transparency`, glass and blur effects become solid fills. |
| Dark theme | Colors use `light-dark()` pairs. The theme follows the system or the user’s choice and maintains contrast in both modes. |
| Language | Components resolve strings using the nearest `lang` attribute. The registry includes eleven languages and accepts custom strings. |
| Right-to-left text | Logical properties define spacing and sides, so layouts mirror with `dir="rtl"`. |
| Skip link | Core inserts “Skip to content” at the start of `<body>` if the page has a main region and no skip link of its own. |
| Display settings | `SF.displaySettings` and the [Display settings panel](/en/guide/accessibility/display-settings/) support text scaling up to 200%, five color schemes, spacing, image options, and motion preferences. Settings stay in the user’s browser. |

## What the site author provides

Authors know what their content means. Use a logical heading hierarchy, meaningful image descriptions, clear link text and error messages, sufficient contrast for custom colors, and layouts that wrap when zoomed. See the [Author checklist](/en/guide/accessibility/author-checklist/).

## See also

- [Surfaces and accessibility](/en/guide/components/surfaces-and-accessibility/) covers how components use borders, height, and icon color.
- [Contrast](/en/guide/colour/contrast/) gives contrast thresholds for text and borders.
