---
title: "Two-axis flex alignment"
description: "These deprecated classes continue to render until 2027-01-01. Use separate alignment classes in new markup."
---

# Two-axis flex alignment

SIMAI Framework is retiring `start-start` through `end-end` (C212 (2)). They retain their rendering behavior until 2027-01-01. Loader records their first use on each page in `SF.deprecations`. Use current classes in new markup.

Specify two classes, `content-main-*` for the main axis and `items-cross-*` for the cross axis. For example, replace `center-center` with `content-main-center items-cross-center`. See [Main-axis content alignment](/en/utilities/grid-and-flexbox-utilities/justify-content/).
## Classes

| Class | CSS | Values |
| :--- | :--- | :--- |

For previous class names in this module and their replacements, see [Updating a project](/en/guide/connection/updating/#previous-class-names).

[Conditions](/en/guide/utilities/conditions/): viewport widths `sm:`, `md:`, `lg:`, `xl:`, and `xxl:`. No state variants. Example: `sm:start-start`.

Classes and variables come from the release CSS and are updated with each release.
