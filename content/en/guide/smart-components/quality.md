---
title: "Checks"
description: "Learn which checks smart components must pass, how CI tests release candidates, what the admin playground measures, and how to read readiness levels and assembly debug logs."
---

# Checks

The SIMAI Framework build rejects a component if it fails any standard check, including version check 27a. The sections below group the checks by purpose. Numbers in parentheses refer to the standard. The quality profile sets the numeric limits. The component reference reports readiness and lifecycle separately.

## Contract and code

- The manifest passes schema validation. Names use kebab-case and avoid reserved words. Top-level fields come from a closed list. The validator checks the source text for duplicate object keys (1).
- The build generates element code, methods, the Loader rule, and the registry entry from the manifest (2). With directory format 1.4, five author-maintained inputs produce seven files: `rule.js`, `aliases.json`, `meta.mjs`, `studio.fixture.json`, `studio.scenario.json`, `probe.json`, and `smart.manifest.json`. Any difference between a generated file and the expected build output fails the check.
- Every template parses and every name it references exists (3).
- Every icon exists in the icon font (9).
- Each shipped host port passes its schema (10).
- Event names and payloads follow the vocabulary (11).
- Trait member names do not collide with component member names (18).
- The component declares all side effects and specifies its version (19). This check also covers accessibility in the browser, as described below.

## Assemblies, bindings, and rules

- Each binding and connection point matches the part’s interface and type. Each key has one owner. Bindings across levels form no cycles. Derived keys use only the allowed operations and form no cycles. A role’s constant settings are valid for its part. `each` names a list key, and `if` and `hidden` name boolean keys. A layout contains one `<x-role>` for a role with `each`. If the placeholder is inside a container panel, the container uses the role’s list as its items (4).
- Each rule has a unique `id` and references existing events, actions, keys, and payload fields. Steps, reads, and conditions come from closed lists. Mutations cannot use `latest`. Each trigger appears only once in a trigger list, and `from` reads only fields shared by all triggers. An `{"outcome": …}` read occurs only inside `otherwise`. The runtime checks triggers and payload fields again at load time (5).
- The assembly interface is complete. Every value names a key, and at least one rule emits each declared event (6).
- Every interface in a slot’s `accepts` list resolves. No example has a rejected slot. When a repeated slot receives a new list, it preserves existing instances (31).
- Two instances of each assembly example run on the same page, keep their keys separate, and produce unique IDs. No template generates IDs from a counter (32).
- The build records the contract fingerprint. Removing or changing a member since the previous release requires a new major version. Adding a member requires a new minor version. Every role pinned to `@<major>` resolves to that major version. An assembly example rejects a part with a changed interface member it uses and reports the reason (35).
- The framework pair candidate runs the instance scope and concurrency probe (`tests/browser/instance-scope.browser.mjs`) in a browser for each example. Mounting and removing an instance 100 times leaves no handlers, timers, requests, streams, or observers. A `drop` rule refuses a second cancelable trigger with `busy`. A `latest` rule aborts the previous request. A step that exceeds `timeout` returns `unavailable` (36).

## Examples and conformance probe

- Each example renders and satisfies its `expect` assertions. A scripted assembly example produces the expected log (7).
- At least one example exercises each declared key on the keyboard (16).
- The `probe.json` conformance probe passes against the built element (20).
- The component documentation follows version 2 of the smart component page standard (13).

## First paint

- Every component has an initial view. The build captures a browser snapshot for each example, the snapshots are committed, and snapshot check mode finds none out of date (8).
- A snapshot is identical across runs and stays within 8 KB unless the example declares an override with `"first-paint": {"max-bytes", "why"}` (24).
- Each example renders statically without a browser or unresolved names (21).
- Static and live bounding boxes agree within ±0.5 px. Colors, accessibility properties (role, name, and state), and form values match. Missing static markup fails check 21. The comparison still runs (22).
- Hydrating static markup produces one instance, with 0 px of layout shift and no frame in which the component disappears (23).
- In every example, the declared skeleton matches the final bounding box. At viewport widths of 1280 and 390 px, an assembly’s first paint gives each part its final bounds within ±0.5 px, including parts measured with their container closed as well as open. Measurement begins once the first-paint stylesheets arrive and covers three phases: HTML and stylesheets, hydration, and data arrival. Each known exception records its reason and measured shift (24).
- A part that has not started loads no code and requests no data. Opening it or scrolling it into view loads the code and data once each. The skeleton stays visible until the data arrives. Reopening it loads nothing (33).

## Data

- A component with a port passes the port test suite and replays recorded responses through the generated adapter (25).
- Each host response takes a data component to a state in the vocabulary. It accepts `populated` only as an alias (26).
- While `total-exact` is false, the displayed count reads “~N” (29).

## Fields, layers, and records

- Form field checks cover the submitted value, reset, disabled and read-only behavior, and validation that blocks submission. A part excluded by `if` contributes neither a value nor a validation error. Fields in a hidden container neither submit values nor block submission. A component’s internal fields stay out of the page form. A form assembly’s `valid` and `value` match those of a native form wrapped around it (14).
- A layer moves focus inside, traps it, and restores it with a fallback target. Only the top layer handles Escape and outside clicks (15).
- With large record sets, selection and per-record state survive a new `items` list. Rerendering a record preserves focus and selection inside it. The component meets the quality profile limits under CPU throttling (17). See [Entries, rows, and nodes](/en/guide/smart-components/entries/).

## Accessibility and language

- Each example runs in a browser. Checks cover the role, exact accessible name, keyboard behavior, focus ring, value changes, and axe-core results (second part of check 19). See [Accessibility](/en/guide/smart-components/accessibility/).
- Every shipped language file labels the full interface and rule keys and includes every `runtime` string from the source language. Messages selected by code reference assembly roles and use kebab-case codes. Plural forms follow the language’s rules and include `other` and `{n}`. Every literal message code in a rule has a corresponding string. Fixed-list entries contain no display text. Each has a label in `roles.<role>.items` or `roles.<role>.columns` (12).

## Manifest accuracy

- Every public-looking CSS variable read by the code (`--sf-<tag>-<name>` with a fallback) appears in `css-variables`. The manifest declares the side effects present in the code. No manifest section is copied byte for byte from another component (28).
- A manifest converted from the previous format contains no `unmapped` items. The change log documents each `partial` item (27).
- Versions track file changes under `simai.linkage` 1.0.0. Each unit has a descriptor with its identifier, version, hash of all its files, and dependencies. A release fails if a unit’s hash changes without a version change. One command recomputes hashes and dependencies. Version updates are explicit. This check applies starting with the first framework pair that ships the unit inventory (27a). See [Authoring guidelines](/en/guide/smart-components/authors/).
- Framework names use `sf-`. Partner packages use their own prefix and cannot use `sf-`. A name contains at most three words after the prefix and excludes `--`, `__`, `.`, and words in `naming-words.json`. It must be unique and registered in the registry or the package’s own list. The directory name corresponds to the tag. The manifest declares `family`, and a package component also declares `package` (30).

## Saving manifests and generating the AI summary

- Opening and saving a manifest without edits preserves its bytes. After a scripted edit, opening and saving it again also preserves its bytes. The editor preserves `x-` fields, `$comment`, and rule order, and rejects duplicate keys (34).
- The release’s AI summary is built from the standard, vocabulary, parts catalog, and valid sample manifests. Each included sample, together with its layout and language file, passes checks 1, 4–6, and 12. The embedded catalog matches the `parts-catalogue.json` that the validator uses to resolve parts (37).

## Admin playground

Before release, the framework pair runs through the **admin playground** (38), a working admin application built from released components with prepared data and a mock host that introduces latency. Scenarios cover opening a list and record, switching tabs, searching, filtering, changing pages and page size, performing a bulk action with an approximate count (“~N”), opening a window and menu, and switching from desktop to phone. The tests use fast, fast-4G, and slow-3G networks, an unthrottled CPU and 4× and 6× slowdowns, cold and warm caches, and viewport widths of 1440, 1024, and 390 px.

| Measurement | Limit |
|:---|:---|
| Page layout shift | At most 0.02 for the page and 0 for the components’ own boxes |
| Initial frames | No blank or unstyled frame, no icon name visible in place of its icon, and one consistent menu state from the first frame |
| List data request | Within 100 ms of the list code becoming ready. A declared port requests data earlier. |
| Loader after loading | No task longer than 50 ms |
| Time until the list is interactive | Within 2.5 s on fast-4G with 4× CPU slowdown and a cold cache |

The list is **interactive** at the later of these two points:

- **Rows are visible.** The component has rendered rows from the port response, removed `data-sf-awaiting`, and displayed its first data row on screen. Rows the page rendered earlier, such as static rows or a server-rendered table, are visible before the component is interactive.
- **The first input gets a response.** Starting at this point, the main thread goes 500 ms without a long animation frame (over 50 ms), allowing the list to handle the first click or keystroke within one frame.

On the test setup, static rows appeared after 0.7 s. A measurement based only on the first visible row would have passed even though the component’s own rows took 5.3 s to appear.

## Quality profile

The **quality profile** for a standard version ships in `quality.json`. It sets the numeric limits for check 17, the windowing threshold for large lists (300 records), and CI time limits. The checks read their limits from this file.

- The numbers in this guide reflect the current profile.
- The profile records the standard version, reference implementation used for measurements, and measurement date.
- Measurements on reference components may justify a new profile limit without changing the standard version. The change log records the adjustment.

## Component readiness

A component’s reference page reports two fields from the release’s generated `smart.manifest.json`. Authors do not enter them in the component directory. The catalog reads the lifecycle from `catalogue.json`. The checks on this page establish readiness.

**Readiness** indicates how the component has been tested.

| Display label | Level | Meaning |
|:---|:---|:---|
| Described | `described` | The component can be loaded, works according to its manifest, and has a test scenario. Product acceptance is pending. A project can use it, including in production, after testing its own scenario in a browser. |
| Runs in a Studio scenario | `runnable` | Meets the described level and has passed a Studio scenario. Product acceptance is pending. |
| Verified by acceptance testing | `verified` | The primary scenario has passed acceptance testing. |
| Accepted in a product | `accepted` | A product has accepted the component and uses it successfully. |
| `host-required` | `host-required` | Requires an application connected through a port. See [Server data](/en/guide/smart-components/data/#port). |

**Lifecycle** indicates whether the interface may change. An *experimental* interface may change between releases, so pin the framework version in your project. Replace a *deprecated* component before removal. An *internal* component is for framework use only. See [Update a project](/en/guide/connection/updating/#how-to-update-a-project).

## CI checks

| Topic | Behavior |
|:---|:---|
| Environment | Checks 7, 20–25, 33, and 36 run in a headless browser in SIMAI Framework and ui-pro CI against the **release candidate**. The playground (38) runs before the pair is cut for release. |
| Pull request | Tests changed components. Changes to Core, a helper, or a trait trigger checks for every component. |
| Release | Every component must pass before the pair can ship. |
| Known failure | A `baseline.json` entry appears as skipped with a reference. If a known failure unexpectedly passes, the run fails so the entry can be removed. |
| Waiting | Checks wait for a condition to become true. |
| Time limits | Check 20 allows 15 s per component, check 22 allows 10 s per example, and check 23 allows 20 s per component. Exceeding a limit fails the check. |
| Report | JUnit XML with one test case per check |
| Time budget | About 15 minutes for all components and up to 3 minutes per pull request |

On the test setup, two consecutive runs finished within budget with no intermittent results.

## Error handling

A component error leaves the page usable. The component reports incomplete operations accurately.

| Situation | Component behavior |
|:---|:---|
| Invalid setting value | Uses the default. |
| Styles fail to load | Continues rendering without blocking the page. |
| Missing port | Reports the unavailable capability through the `unavailable` data state. See [Seven data states](/en/guide/smart-components/data/#seven-data-states). |
| Rendering error | Logs the error to the console, sets `data-sf-error` to the phase (`render`), and dispatches the bubbling base event `sf-component-error` with `detail: {phase, message, element}`. The [fragment boundary](/en/guide/layouts/building/interface-fragments/#fragment-boundary) displays an error state in the component’s place. |

The component records use of supported legacy names in `SF.deprecations`. Call `SF.deprecations.list()` to see what still uses them on this page and `SF.deprecations.clear()` to reset the list. See [Aliases for previous names](/en/guide/smart-components/names/#aliases-for-previous-names) and [Change lifecycle](/en/guide/connection/change-lifecycle/).

## Debug log

In development mode (enabled by `?sf-debug` in the URL or `SF_BOOT_CONFIG.debug.scope`), each bus keeps a log of:

- Each turn’s chain of causes, the rules that ran, were skipped, or were interrupted, each step and its reads, each host response, and the writes applied.
- Turns started while another was waiting and how `concurrency` handled them, `cancelled` responses resulting from user actions, unsolicited port data and the corresponding port intent, and fingerprint differences detected at load time.
- Everything that crossed the assembly boundary in either direction.
- A map of keys with their owners and readers, and the time-travel history.

The log displays sentences drawn from the language files and supports JSON export. Production mode records nothing. A turn looks like this:

```text
Run 14 · reason: list.open {id: "42"}
  rule r-open completed
    set chosen ← id = "42"
    emit open {id: "42"}
  applied: chosen = "42"; outbound: selected = "42"
```

## See also

- [Component directory and manifest](/en/guide/smart-components/folder/) describes `examples.json`, `probe.json`, and `baseline.json`.
- [Rules](/en/guide/smart-components/rules/) explains the turns recorded in the log.
- [AI summary](/en/guide/smart-components/ai/) describes the constraints supplied to AI tools.
