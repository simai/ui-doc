---
title: "Comparison with the previous component model"
description: "Map SfBaseElement classes and handwritten smart.manifest.json files to their equivalents in the SIMAI Framework smart component standard."
---

# Comparison with the previous component model

Before the standard, SIMAI Framework smart components extended `SfBaseElement` and authors wrote `smart.manifest.json` by hand. The tables below map familiar concepts to the current standard. Components migrated one family per framework pair release, from `ui-8e0b5505db8f` through `ui-363de49bdfa8`. Since `ui-e84590925e63`, every framework smart component uses directory format 1.4. Previous event and method names still work as aliases. See [Names and vocabulary](/en/guide/smart-components/names/#aliases-for-previous-names) for expiration dates.

New components follow the standard from their first release. An adapter provides the interface during migration for a component that still lacks a manifest. This is the adapter’s only purpose.

## Structure and interface

| Previous concept | Current equivalent | Reference |
|:---|:---|:---|
| Attributes and properties (`static props`, `inputs`) | **Settings** (`settings`) and **values** (`values`). Declare a user-editable value once in `values`. | [Component model](/en/guide/smart-components/model/) |
| Component state | Expose values through the interface and visible states through host attributes in `host-states`. | [State in markup](/en/guide/smart-components/markup/#state-is-visible-in-markup) |
| Public methods (`methods`) | **Actions** (`actions`) return `applied` or `refused`. Methods are generated. Read values directly. | [Actions and outcomes](/en/guide/smart-components/model/#actions-and-outcomes) |
| `SfBaseElement` class, `index.js`, `rule.js`, `meta.mjs` | One directory has five author-maintained inputs: `component.json`, `examples.json`, `index.js` with `js/`, `lang/<language>.json`, and `docs.md`. The build generates the Loader rule, registry entry, and other files. | [Component directory and manifest](/en/guide/smart-components/folder/) |
| Overridable methods (`onConnected`, `beforeRender`, etc.) | `behaviour.js` contains computed values and action implementations. Use the base rendering events. | [Base interface](/en/guide/smart-components/model/#base-interface) |
| Lit template and `templateContext()` | The standard aims for **HTML templates** with `{{…}}`, `:attr`, `@event`, `if`, and `each … key`, compiled to Lit at build time. Most components currently render markup in JavaScript (`js/templates/`). | [Markup and templates](/en/guide/smart-components/markup/) |
| External template (`template="compact"`) | Store `template.<name>.html` in the component directory. Name templates by layout. | [Appearance](/en/guide/smart-components/look/) |
| Public base element members `refresh(reason)`, `set()`, and `state` | Now `rerender`, `assign`, and private `#state`, with aliases for the old names. This frees `refresh` for the vocabulary action. | [Base interface](/en/guide/smart-components/model/#base-interface) |
| Slots populated from the tag’s children | Insert the original content without copying it. Slots support `accepts` and `each`. | [Slots](/en/guide/smart-components/slots/) |
| Placeholders and skeletons before code loads | Each example provides static markup that the component takes over in one frame. | [Static markup](/en/guide/smart-components/markup/#static-markup) |
| Component version and screen compatibility | The registry and lockfile store a **contract fingerprint**. A role can pin `part@<major>`. If a member the assembly uses changes, loading rejects the part. | [Contract fingerprint](/en/guide/smart-components/folder/#contract-fingerprint) |
| Handlers and timers cleaned up by the component | **Instance scope** ties work to an abort signal so it ends with the instance. | [Instance scope](/en/guide/smart-components/assemblies/#instance-scope) |
| Saving a manifest in a tool | Write new files in canonical form and preserve unchanged bytes in existing files. AI tools edit with JSON Patch. | [Manifest file format](/en/guide/smart-components/folder/#manifest-file-format), [Patch a manifest](/en/guide/smart-components/ai/#patch-a-manifest) |

## Events

| Previous concept | Current equivalent | Reference |
|:---|:---|:---|
| Colon-separated events (`sf-menu:navigate`, `modal:after-close`) | `<tag>-<verb>` and `<tag>-<verb>ed`. Old names have dated aliases. | [Event names](/en/guide/smart-components/names/#event-names) |
| DOM event name in the manifest (`events.sf-modal-closed`) | Declare the verb (`closed`). The build derives the DOM name. | [Events on the page](/en/guide/smart-components/page/#event-names) |
| `-intent` suffix (`sf-table-query-intent`) | Use vocabulary verbs, as in `sf-view-table-query` and `sf-view-table-apply`. | [Component-specific verbs](/en/guide/smart-components/names/#component-specific-verbs) |
| `change` convention | `change` reports user edits only. Observe external updates through `data.<key>`. | [The change event](/en/guide/smart-components/page/#the-change-event) |
| `modal:before-close` and similar “before” events | A cancelable request, `<tag>-close {reason, unsaved}`. | [Close reasons](/en/guide/smart-components/layers/#close-reasons) |
| Lifecycle stages `sf-connected`, `sf-before-render`, `sf-disconnected` | Use the base events `sf-props-change`, `sf-updated`, `sf-after-render`, and `sf-component-error`. Components do not duplicate lifecycle events. | [Base interface](/en/guide/smart-components/model/#base-interface) |
| `data-sf-modal-*`, `data-sf-drawer-*` | A single button attribute, `data-sf-action="<id>.<action>"`. | [Action buttons](/en/guide/smart-components/page/#buttons-with-data-sf-action) |

## Composite components and data

| Previous concept | Current equivalent | Reference |
|:---|:---|:---|
| Composite component (`kind: "composite"`) | An **assembly** (`kind: "assembly"`) has parts assigned to roles, a single owner for each piece of data, and rules. | [Assemblies](/en/guide/smart-components/assemblies/) |
| Connecting components without project code, `composition` | Use `roles` and `bind` for connections. Describe reactions with “When → Only if → Do” rules in `rules`. | [Rules](/en/guide/smart-components/rules/) |
| Events bubbling from nested elements | Part events stop at the assembly boundary. Only `emit` sends events out. | [Assembly boundary](/en/guide/smart-components/assemblies/#assembly-boundary) |
| Product component packages with owner prefixes | SIMAI builds components in the framework and its sets (view, chat, mail, editor, effects, chart, pro), all under `sf-`. Product screens are assemblies. Partners and projects publish under their own prefixes and integrate through an interface. | [Where to develop components](/en/guide/smart-components/folder/#where-to-develop-components), [Partner and project packages](/en/guide/smart-components/packages/) |
| Computations and flags in project code | **Derived keys** use a closed set of reads and conditions. Rules have `append` and `remove` steps. Other logic belongs in the part. | [Derived keys](/en/guide/smart-components/assemblies/#derived-keys), [Rules](/en/guide/smart-components/rules/) |
| Hiding fields with styles | `if` removes the part from the DOM, form, and validation. `hidden` keeps it in place and disables the fields inside. | [Showing and hiding parts](/en/guide/smart-components/assemblies/#showing-and-hiding-parts) |
| Handling a host refusal after an unsuccessful change | The `otherwise` branch reads the outcome using `{"outcome": "answer"}`, `"reason"`, or `"message"`. Use `from` to read the event. | [Reading the outcome](/en/guide/smart-components/rules/#what-otherwise-reads) |
| One handler for several events | Give `on` a list of triggers. `from` can read only their shared fields. | [Triggers](/en/guide/smart-components/rules/#triggers) |
| Building notification or prompt text in code | The rule passes a code and count. The language file stores strings and plural forms in `roles.<role>.words`. | [Messages selected by rule codes](/en/guide/smart-components/language/#messages-selected-by-rule-codes) |
| Option, tab, and column labels in settings | The manifest contains only `value` and `key`. Store labels in `roles.<role>.items` and `roles.<role>.columns` in the language file. | [Labels for fixed lists](/en/guide/smart-components/language/#labels-for-fixed-lists) |
| Setting record-based tabs with a method | A per-record role inside a container panel repeats the panel. The container uses the same list. | [Inside a container panel](/en/guide/smart-components/assemblies/#inside-a-container-panel) |
| Resubmitting while waiting for a response | One `concurrency` setting (`parallel`, `queue`, `drop`, or `latest`), with `timeout`, `retry`, and the `cancelled` outcome. | [Concurrent runs](/en/guide/smart-components/rules/#concurrent-runs) |
| Streaming chat replies and file uploads (`upsert`, `file-complete`) | Both use the same stream lifecycle: `begun`, `chunk`, `completed`, `failed`, `cancelled`. The entry key is `growing`. | [Streams](/en/guide/smart-components/data/#streams) |
| Validating a whole form only through a native `<form>` | An assembly can act as a form. `form.aggregates` provides `valid`, `value`, `check-validity`, and `reset`. | [An assembly as a form](/en/guide/smart-components/forms/#an-assembly-as-a-form) |
| Recipe and Document as a second composition model | The assembly is the single composition model. Recipe and Document compile to assemblies or remain storage formats. | [One composition model](/en/guide/smart-components/assemblies/#one-composition-model) |
| Host port and intents | Declare `port` in the manifest and use the generated adapter. The **source**, `sf-source`, supplies data. The host has **four response types**. | [Server data](/en/guide/smart-components/data/) |
| Passing a port to each component manually | Call `connect-port` once on the top-level assembly. The runtime delivers the port to parts at any depth. | [Ports inside assemblies](/en/guide/smart-components/data/#ports-inside-assemblies) |
| List query with view, order, and page | Use `saved-view`, `sort` as a list of `[{key, direction}]`, and numeric `page` and `page-size`. The previous forms remain aliases until 2026-12-01. | [Screen data keys](/en/guide/smart-components/names/#screen-data-keys) |
| Rereading data behind a closed tab | A running part in a closed container defers reads and reads once when the container opens. | [First paint and lazy loading](/en/guide/smart-components/first-paint/) |
| Data states (`populated` and others) | The vocabulary defines seven states. Use `ready` for `populated`. | [Seven data states](/en/guide/smart-components/data/#seven-data-states) |
| Personal view (`persistence.view_preference`) | The component retains `persistence.view_preference` in its manifest. An assembly key uses `"persist": "local"` or `"host"`. | [History and persistence](/en/guide/smart-components/assemblies/#history-and-persistence) |
| Fields by property type and table cells | Display a cell value with class-based markup. Use a smart element only for editing. A cell write waits for `settle`. | [Entries, rows, and nodes](/en/guide/smart-components/entries/) |

## Manifest migration from `smart.manifest.json` to `component.json`

| Previous field | Current equivalent |
|:---|:---|
| `inputs` (JSON schema) | `settings` and `values` |
| `events` | `events` with names from the vocabulary |
| `methods` | `actions`. Reader methods are removed. |
| `state.machines` | Data components use the data state `state`. Fields expose visible states such as `at-min` and `inherited` as host attributes. |
| `persistence` | `persist` on the key |
| `composition` | `roles` and `bind`. The build derives `uses`. Move `declarative.slots` to `slots` and `declarative.host_port` to `port`. |
| `capabilities`, `tags`, `reuse_mode`, `lifecycle` | `catalogue.json` |
| `provenance`, `runtime_pair` | Build lockfile |
| Studio data | `examples.json` |
| `readiness` | Standard checks |
| `contracts.*` (free text) | `docs.md` or an example |
| `accessibility.keyboard`, `accessible_name` | `accessibility.keys` with actions and `accessibility.name.from` |
| `aria-label`, `role` as input settings | Host attributes |
| String settings containing numbers (`min`, `max`, `step`, `heading-level`) | `number` with `integer`, `min`, `max`, and `step` |
| `keys` for a part’s keyboard behavior | `keyboard`. Assemblies reserve `keys` for data. |
| Free-form side effects | `side-effects` |
| Top-level `announces` | `accessibility.announces` |
| `security`, `ownership`, `presentation`, `ai_guidance` | Keep the existing fields. |

With directory format 1.4, the build generates `smart.manifest.json`, `rule.js`, `aliases.json`, `meta.mjs`, Studio files, and `probe.json` from `component.json`, `examples.json`, and `lang/`.

A script migrates older manifests. It lists unmapped items by component for review during migrated manifest validation. See [Component directory and manifest](/en/guide/smart-components/folder/).

## Known differences in the current distribution

The standard tracks discrepancies in shipped components. Each is addressed as its family migrates.

The following items have been resolved and removed from the table:

- Core no longer hides the entire page. Shared base hydration prevents the element from rendering alongside its static children (simai/ui-source#39, #40, release `ui-133dc02b833d`).
- `sf-tree` renders a flat list of keyed, class-based rows. Above 300 visible entries, it renders only the rows in the viewport (simai/ui-source#43, `sf-tree` 2.0, release `ui-363de49bdfa8`).
- `sf-view-properties` keeps one version per record and reads sections through `group.load` (migration items 25 and 35, port 1.15.0 in release `ui-dde3ef154c34`, ui-pro `c6f3cfc`).
- Parts under a false `if`, inside a closed container, or with `start` set to `opened` or `visible` defer loading their code. Field editors in `sf-view-properties` also load lazily (simai/ui-source#47, release `ui-6d7ee4232223`, ui-pro `41956dc`).
- Every smart element has the base action `connect-port`, and `SF.Assembly` delivers the port to the parts (release `ui-8ae9162049f4`).
- Check 36 runs a browser probe against the release candidate. Removing a component leaves no handlers, timers, or requests behind (migration item 36, release `ui-5b5b8543358e`).
- Before its code loads, an element occupies only the space the page gives it. It renders after its styles load. Loader holds the main thread for at most 50 ms (test environment 25, release `ui-f528fb4a3c0a`).
- All smart elements on a page share one runtime, eliminating the copy of the element layer in each bundle (release `ui-1fe369009512`).
- When an element declares a port, Core requests the first rows before component code loads (`SF.EarlyPort`, release `ui-9d72994c3163`).
- The build generates the registry entry `smart.manifest.json` from `component.json`, keeping them in sync (standard 1.4, all framework smart components since `ui-e84590925e63`).

Outstanding items:

| Issue | Tracking item |
|:---|:---|
| `sf-modal` copies slot content with `outerHTML`, losing page event handlers. | simai/ui-source#42 |
| IDs generated by counters collide between class-based fields and smart fields. | simai/ui-source#41 |
| There are three layer lists and two z-index bases. | simai/ui-source#36, #37 |
| `sf-view-table` renders more than a hundred nodes per row and lacks windowing. | simai/ui-pro#2 |
| The `sf-switch` description becomes part of its accessible name. `sf-menu` declares `Escape` for all layouts. | simai/ui-source#44 |
| `SF.language.use` takes precedence over `[lang]`. Plural forms are missing, and the framework pair ships no language files. | simai/ui-source#45 |
| Moving `sf-modal` into `body` loses the host language, theme, and variables. The on state of `sf-switch` uses only a role token for its color. | simai/ui-source#46 |
| A checked `sf-switch` without `value` submits an empty string instead of `on`. | simai/ui-source#38 |
| Setting a field error through an action changes only its color. The form still submits. | Standard scenario A2 |
| Settings use prototype names: `aria-label`, `title`, `role`, `blur`, `prefix`, and `spellcheck`. Remove `aria-label` and `role` from settings and rename the others with aliases. | Migration item 26 |
| The manifest converter writes DOM names as event keys. It is moving to verbs. | Migration item 27 |
| Keyboard `keys`, side effects, and `announces` still occupy their old locations. The old forms are read with a warning until 1.4.0. | Migration item 28 |
| Some settings store numbers as strings. Migrate them to `number`. | Migration item 29 |
| Some components have a second documentation text alongside `docs.md`, and the reference is built from the released version instead of the candidate. | Migration item 30 |
| `sf-message-log` replaces the message node on every response chunk, dropping focus to `body`. The feed can only be set through methods. | Migration item 31 |
| `sf-chat-composer` was built in the product. Its `sf-chat-send` and `sf-chat-stop` events become `sf-chat-composer-submit` and `sf-chat-composer-stop`. | Migration item 32 |
| Studio cannot open a manifest. A single save loses `id`, `version`, `family`, role names, the automatic flag, and the language file. | Migration item 33 |
| All tags use one shared element registry, so two major versions of a tag cannot coexist on one page. | Migration item 34 |
| ui-admin passes the port manually to every component (`setHostPort`) and answers `sf-host-port-request` itself. The assembly runtime delivers the port, repeats panels, defers reads, and resolves strings by code. | Migration item 37 |
| Data view port 1.12 rejects `confirm` in the bulk operation `bulk.apply_selected`, although hosts request confirmation. Port 1.13.0 adds the field. | simai/ui-source#48, migration item 38 |
| `sf-view-properties` does not emit `saved` and has no closed state, so the page creates and removes the panel itself. | simai/ui-pro#4, migration item 39 |
| The ui-admin playground refreshes the list twice at startup. The reference host uses hyphens in reason codes, while Larena uses underscores. The reference host does not answer `record.delete`. | simai/ui-admin#1, migration item 40 |
| The `view` key uses a reserved name, and sort order is written as `{field, dir}`. | Migration item 41 |
| `sf-tabs` takes items through `setItems` and declares `items` as a string. `sf-modal` and `sf-toast` do not accept `code` and `count`. | Migration item 42 |
| In the parts catalog, some events use DOM names, some event fields hold the element itself, some settings are host attributes, some members use prototype names, and several string settings hold lists. The `started` stream event is renamed `begun`. | Migration item 43 |
| Some string settings contain user-facing text. Move their defaults to `runtime` in the language file. The `sf-source` stand-in took `page` as an object. | Migration item 44 |

## Open questions in the standard

Standard 1.3.12 leaves the following questions open:

- How should the ui-pro major version relate to SIMAI Framework pairs?
- How do composition document value types map to key types? The general approach is set. The mapping table will accompany the first document Docara or Larena compiles.
- Which behavior components follow `sf-source`? Candidates include `sf-form-state` (a “form changed” key read by a layer’s `unsaved`) and keyboard shortcuts.
- How should Studio’s validation bar handle optimistic changes to individual row keys and their rollback?
- How should a page handle static markup for two major versions of the same tag?
- Which binding operators beyond `debounce`, or reads beyond the closed list, are needed? Each requires a test environment demonstrating the need.
- Should `do` have an optional `answer` like `ask`? Currently `do` returns nothing to the rule. The host confirmation summary and fingerprint reach the rule through source values. An `answer` would remove them from the source interface.
- What must the host provide for `persist: "host"` to store a setting on the host instead of in the browser?
- If an assembly is itself a layer, should it declare `layer` and join the shared layer stack?
- How should validation check that files named by the manifest, such as `docs.md`, layouts, and language files, exist?
- Should a trait interface list its own strings? The `field-inherit@1` trait supplies the text settings `inherited-text` and `reset-label` to six fields.

## See also

- [Smart components](/en/guide/smart-components/) introduces this chapter.
- [Aliases for previous names](/en/guide/smart-components/names/#aliases-for-previous-names) lists old names and their expiration dates.
