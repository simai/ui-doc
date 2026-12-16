---
title: "Transition delay"
description: "Deprecated classes continue to render until 2027-01-01. Avoid them in new markup."
---

# Transition delay

SIMAI Framework is retiring `delay-*` classes (C187 (6)). They continue to render as before until 2027-01-01. The Loader records the first use on each page in `SF.deprecations`. Avoid these classes in new markup.

Each component manages any delay it needs. Use the motion roles `ease-enter`, `ease-exit`, `ease-move`, and `ease-linear` to set easing.
