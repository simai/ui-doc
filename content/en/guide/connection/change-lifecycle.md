---
title: "Change lifecycle"
description: "Learn how the framework deprecates public names, schedules their removal, and records the changes a project needs to make."
---

# Change lifecycle

When a public attribute, value, event, class, token, utility, option, property, or component name changes, the framework records its replacement and announces its removal date. The old name continues to work during a compatibility period. See [Update a project](/en/guide/connection/updating/#how-to-update-a-project) to apply these changes.

The `ui-source` repository defines the lifecycle rules in `contracts/lifecycle-policy.json` and the `simai.change-lifecycle` standard.

## Scheduled removal

A deprecated name has a **calendar removal date**. The framework announces that date when it deprecates the name, so projects know when to adopt the canonical name regardless of release numbering.

## Two stages

1. **Compatibility** (`compat`). The deprecated name works through an alias. The change log identifies the replacement and removal date. Documentation examples use the canonical name. Each component's reference page lists its previous names in a table. When a component reads an alias on a running page, it records the use in `SF.deprecations`. Console warnings are off by default. See [Check a running page for deprecated names](#check-a-running-page-for-deprecated-names).
2. **Removed** (`removed`). The distribution no longer contains the code for the old name. The component no longer reads or records it in `SF.deprecations`. Its change log entry remains available so projects pinned to any earlier release can still upgrade.

## Removal calendar

**Cleanup runs on the first day of each month.**

- Remove a name at the **first cleanup at least 30 days after deprecation**.
- An entry can receive **one extension of up to 30 days**. Before the deadline, identify the product that still depends on the name and when it will migrate.
- **Seven days before cleanup**, framework checks issue warnings for entries nearing removal. These warnings do not fail the checks.

For example, 30 days after October 9 is November 8. The next cleanup is **December 1**. A name deprecated on September 30 is removed on November 1.

An overdue compatibility entry blocks publication of a release. This keeps the distribution within the announced deadlines.

## Change log

The **change log** is the machine-readable `contracts/changes/journal.json` file in the public [`simai/ui-source` repository](https://github.com/simai/ui-source). It uses the `simai.change-journal` format. Both the log and the [`sf-upgrade` tool](/en/guide/connection/updating/#the-sf-upgrade-tool) live in `ui-source`. The `ui` distribution omits the log. This append-only file is the complete list of changes that require project edits.

The JSON object contains three fields: the format name, a reference to the lifecycle policy, and the list of records:

```json
{
  "schema": "simai.change-journal",
  "schema_version": 1,
  "policy": "contracts/lifecycle-policy.json",
  "records": [
    {"id": "attribute-type-to-appearance", "stage": "compat", "…": "…"}
  ]
}
```

Scripts read the entries from `records`. Each entry provides the following information:

| Field | Meaning |
|:---|:---|
| `id`, `summary`, `recorded_on` | What changed, why, and when it was recorded |
| `kind` | Affected API surface: `attribute`, `value`, `event`, `class`, `token`, `utility`, `option`, `property`, `component`, `behaviour`, `format` (data format name), or `global` (name on `window.SF`) |
| `items` | Each old name (`from`), its replacement (`to`), and the affected `component`. Omitting `component` applies the item to all components. |
| `deprecated_on`, `remove_after` | Deprecation date and removal date. A record applies to every release whose source journal already contains it. Use `build_inputs.source.commit` in the release record to identify that journal. |
| `stage` | `compat` or `removed` |
| `rewrite` | An automatic rewrite such as `rename-attribute`, `rename-value`, `rename-event`, `rename-class`, or `replace-component`. Use `manual` for changes that need manual edits and `none` when there is nothing to replace. |
| `examples`, `manual` | Before-and-after example and instructions for manual edits |
| `extended_to`, `extension_reason` | Extended deadline and reason, if applicable |
| `removed_on`, `removed_in_pair` | Date and release in which the name was removed |

The following abbreviated record includes one component in `items`:

```json
{
  "id": "attribute-type-to-appearance",
  "stage": "compat",
  "kind": "attribute",
  "items": [{"component": "sf-button", "from": "type", "to": "appearance"}],
  "deprecated_on": "2026-10-09",
  "remove_after": "2026-12-01",
  "rewrite": "rename-attribute",
  "examples": {
    "before": "<sf-button type=\"outline\">",
    "after": "<sf-button appearance=\"outline\">"
  }
}
```

Use `rewrite` to determine whether the change can be automated, `remove_after` for the deadline, and `examples` for the expected code. See [Apply a change log entry](/en/guide/connection/updating/#example-apply-a-change-log-entry) for a worked example.

Consult the journal itself for the current list of entries. It changes each month.

## Check a running page for deprecated names

Smart components record deprecated attributes and values they read through aliases. Inspect the list in the browser:

```js
SF.deprecations.list();
```

Each row identifies the component, the kind of name (attribute or value), the old name, its canonical replacement, and the number of occurrences. To enable console warnings, add the following attribute to the root element:

```html
<html data-sf-deprecations="warn">
```

Alternatively, set `SF.deprecations.warn = true`.

The list has the following scope:

- `SF.deprecations` is available as soon as `core.js` executes, even on pages without smart elements. Entries appear when smart components read old names.
- It covers the attributes and attribute values parsed by smart components.
- Only names read through aliases appear. Some components handle old names directly, so they remain unreported even with `data-sf-deprecations="warn"`. One example is a status value passed through `scheme` on `sf-badge`. The status column in the component reference's table of previous names identifies which aliases the component reports. For a complete check, run `sf-upgrade` even if the list is empty.
- Use [`sf-upgrade`](/en/guide/connection/updating/#the-sf-upgrade-tool) to find deprecated classes, utilities, tokens, and event names in the project source. For example, the `token-heading-font-unused` entry removes the unused `--sf-heading--font-family`, `--sf-heading--font-weight`, and `--sf-heading--font-style` variables from Core after December 1, 2026. For headings (`h1`–`h6` and `sf-h-1` through `sf-h-6`), use `--sf-heading--family` and `--sf-heading--weight`. For large `sf-display-*` headings, use `--sf-display--family` and `--sf-display--weight`, or apply a project class to the heading. Move the settings to these variables and remove the old variables from the project theme. See [All variables](/en/guide/colour/all-tokens/).
