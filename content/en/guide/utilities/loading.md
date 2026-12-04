---
title: "How utilities load"
description: "Loader finds utility classes in markup and automatically loads the modules they need."
---

# How utilities load

Loader finds utility classes in markup and loads only the modules they need. This page describes loading behavior specific to utilities. For the full process, see [How Loader works](/en/guide/connection/loader/).

## On-demand loading

Each utility family has separate **modules** for its conditions. Typically, there is one for the base classes, one per breakpoint, and one per state. For example, padding has `padding/default` and modules from `padding/sm` through `padding/xxl`. The distribution includes files such as `utility/padding/md/css/md.css` alongside the minified `md.min.css`. Loader uses the minified file by default. To load the readable version for debugging, set `SF_BOOT_CONFIG.minified = false`, add `?sf-debug` to the URL, or set `data-sf-debug` on `<html>` (see [How Loader works](/en/guide/connection/loader/)).

Loader scans the markup, splits each `class` attribute into individual classes, and matches them against module rules. For example, finding `md:p-x-4` loads `padding/md`. If nothing matches, nothing loads. Loader continues watching the page after the initial scan, so it also picks up classes in markup added by scripts.

Modules load in a fixed order: base styles, `sm`, `md`, `lg`, `xl`, `xxl`, then `hover`, `focus`, `focus-visible`, and `active`. Styles for a wider breakpoint take precedence over those for a narrower breakpoint, and state styles override the base value.

All utilities belong to the `sf.utilities` cascade layer. See [Utilities and components](/en/guide/utilities/utilities-and-components/#when-to-use-utilities-and-components) for how this affects styling.

## Exact matches

Each module rule contains a **finite list** of classes, generated from the actual class names in its stylesheet when the Framework is built. A typo or unsupported value such as `gap-999` or `flex-invalid` has no effect and does not trigger a module download.

Check the utility reference for the exact class you need. A name that looks like an existing class may have no matching rule.

## Compatibility

A deprecated class name continues to work during its compatibility period. See [Change lifecycle](/en/guide/connection/change-lifecycle/) for how the Framework reports and retires these names.

Loader recognizes a short list of utility module aliases. For example, it resolves the previous `column-gap/*` modules (`column-gap/default` through `column-gap/xxl`) to the canonical `gap/*` modules. An alias selects a module file. The corresponding utility reference page lists the available class names. When a production build pins its asset plan, Loader uses the files listed in that plan and skips alias resolution.

To replace a previous name:

1. Find the canonical name on the utility’s reference page.
2. Replace the previous name and verify that the expected module loads.
3. Check the base appearance, then test at different viewport widths and in both writing directions.

## Full utility bundle

The distribution also includes the full utility stylesheet, `core/css/utility.full.css`, for environments where Loader cannot run, such as pages without JavaScript. On a typical page, Loader loads the modules the page uses.

**See also:** [How Loader works](/en/guide/connection/loader/) for Loader and the distribution, [Change lifecycle](/en/guide/connection/change-lifecycle/) for compatibility and updates, and [Utilities and components](/en/guide/utilities/utilities-and-components/#when-to-use-utilities-and-components) for the utility cascade layer.
