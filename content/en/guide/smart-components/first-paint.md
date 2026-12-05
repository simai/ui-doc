---
title: "First paint and lazy loading"
description: "Learn how build-time snapshots, skeletons, and hydration keep component layouts stable, and how assemblies load code and data when a part becomes visible or opens."
---

# First paint and lazy loading

Users should see the shape of the screen on the first frame, while the page loads only what they need now. Each component supplies an initial view. An assembly combines the initial views of its parts for its first paint and decides when each part starts. Code and data follow the same start policy.

## Every component has an initial view

The initial view is what the user sees before the code arrives. **Every smart component** needs one, from a button to a table. Otherwise, the assembly would have a gap in its first frame. The available data determines what to show.

| Component | Initial view |
|:---|:---|
| Appearance known from settings, such as a button, field, tab set, or switch | Static markup showing the final appearance before interaction is available. |
| Data arrives later, as with a tree, menu, or profile picker | A skeleton with bars in place of text, occupying the same space as the loaded view. |
| Closed layer, such as a dialog, drawer, popover, or menu | The layer starts closed. Only its trigger appears, if it has one. |

All SIMAI Framework smart components ship an initial view, including newly added components.

## Build-time snapshots

The build captures the initial view. It opens each component example in a browser using the release build and the real Loader, then saves what the component rendered.

| File | Contents |
|:---|:---|
| `static/<template>/<example>.html` | The host with its attributes, a JSON island for lists and objects, and the rendered markup marked `data-sf-static`. |
| `static/<template>/<example>.skeleton.html` | The skeleton for the same example, for components whose data arrives later. |
| `static/sheets.json` | The stylesheets the markup needs: Core, component styles, icons, utility families, and the utility sheet Loader requests during idle time. It also records whether `<html>` needs a theme class. |

- The build reads examples from `examples.json`. For a component without examples, it captures the default view.
- A snapshot is stable once three consecutive reads match.
- **Closed layers stay closed.** Snapshots of dialogs, drawers, popovers, menus, and dropdowns include only their trigger, if present. They omit the closed layer’s content.
- **The limit is 8 KB per snapshot.** For a larger snapshot, the example must declare `"first-paint": {"max-bytes": N, "why": "…"}`. Otherwise the snapshot check fails. Applying this limit reduced the `sf-input-country` snapshot from 107 KB to 1.7 KB.
- **Two capture runs must produce identical bytes.** The build enforces this in several ways:
  - It captures the page using its body font, Inter, and waits for the font to load. Live pages retain `font-display: optional`.
  - It fixes the clock at `2026-10-27T12:00:00+03:00` unless the example specifies `"first-paint": {"now": "…"}`.
  - It excludes values measured by code, including pixel dimensions and offsets, clipping, translations, and pixel-valued CSS variables set by the component.
  - It omits loading markers such as `loaded` and `sf-icon-loaded` on `sf-icon`.
  - It serializes a list or object setting only once, in a single JSON island.
- Snapshots are committed with the sources so package builds and documentation CI can use them without a browser.
- The snapshot tool’s check mode fails when a snapshot is missing or differs from the current rendering. The framework pair candidate runs this check, so **a stale snapshot blocks the release**.

```sh
# update all snapshots from the build output
node scripts/snapshot-first-paint.mjs <build directory>
# check without writing any files
node scripts/snapshot-first-paint.mjs <build directory> --check
```

A switch, for example, needs ten stylesheets in addition to `core.css` and either `theme-light` or `theme-dark` on `<html>`. A page that embeds a snapshot must load the stylesheets listed in `sheets.json`.

## Skeleton

A component declares late-arriving data in its manifest and keeps its skeleton visible until that data arrives:

```json
"presentation": {"skeleton": {"late": ["items"]}}
```

- **The build derives the skeleton from the snapshot.** It replaces each text run with a bar at the same font size, respecting single-line ellipsis or clipping. It clears values and replaces images with solid fills. The skeleton host carries `data-sf-first-paint="skeleton"` and `aria-busy="true"`.
- **Write `skeleton.html` only when the generated skeleton is incorrect.** This usually happens when a setting determines the number of repeated rows. A custom template replaces the generated one and reads its row count from the setting:

  ```json
  "presentation": {"skeleton": {"file": "skeleton.html", "repeat": {"rows": "page-size"}}}
  ```

- A skeleton reads settings only. It requires no data.
- The skeleton and final view must have the same bounds regardless of the data. Reserve a fixed number of lines for variable-length text: one with an ellipsis, or several with clipping and a corresponding minimum height.
- Skeletons work before any scripts run.
- For a component without a port or late-arriving data, static markup supplies the initial view.
- **Use one pulse per group.** Apply `.sf-skeleton--animation-pulse` to the container so the entire skeleton pulses together. It stays still with `prefers-reduced-motion`. Grouping the animation noticeably speeds up row rendering on a slow CPU.

**A component with a port** uses its actual row or card markup for the skeleton, with bars inside. The number of repetitions comes from a setting that bounds the data, such as page size, a row limit, or an expected count. For example, `sf-view` and `sf-admin-menu` use `expected-columns`. The skeleton and loaded data then share the same styles, including media and container queries, and occupy the same bounds at every width.

- If no setting predicts the size, as with a record layout or the number of menu items, the component maintains its **outer bounds**. It fills its allocated area or the declared `min-block-size` and lets the content grow inside its own scrolling area.
- **List pages are an exception.** A list page has one scrolling area, and the list never becomes a separate one (owner decision, October 15, 2026). Its skeleton derives the shape of the data from settings.

**Components publish their dimensions.** To let a page reserve space in advance, a component exposes CSS variables derived from size tokens and documents the formula. For example, `sf-view-table` exposes `--sf-table-row-block-size-<size>`, `--sf-table-head-block-size-<size>`, and `--sf-table-toolbar-block-size-<size>`.

Components with late-arriving data ship snapshot-based skeletons: `sf-tree`, `sf-menu`, `sf-list`, `sf-list-feed`, and `sf-profile-picker`. Only `sf-profile-picker` uses a handwritten skeleton: a collapsed button with a bar in place of the profile name (`{"file": "skeleton.html", "late": ["profiles"]}`).

## Hydration in the browser

When the live element takes over prerendered markup, it:

1. **Adopts or replaces** children marked `data-sf-static` on its first render, within a single frame, without rendering alongside them.
2. **Produces the same DOM** for the same settings.
3. **Reads initial values from host attributes** and the `<script type="application/json" data-sf-settings>` island. A mismatch in prerendered children cannot reverse the component’s state.
4. **Submits the same form value** as the prerendered markup.

The shared smart element base implements hydration once for all components. A part inside a prerendered parent adopts its own markup before its first render, avoiding a duplicate instance. A component with late-arriving data keeps its prerendered skeleton until the data arrives, then replaces it with content in one frame.

Core keeps the page visible. Before a tag is defined, it hides only elements that have neither prerendered markup nor a skeleton.

## Space reserved before code loads

Until its code arrives, a smart element occupies the space the page allocated:

- **With a prerendered initial view** (`data-sf-static`), the element shows that markup and uses its bounds.
- **Without an initial view**, the element reserves only the height declared by the page through `block-size`, `min-block-size`, or `--sf-skeleton-block-size`.
- **Core does not infer a shape.** A row count (`--sf-skeleton-rows`) alone reserves no space. Core draws no bars inside `rows`, `record`, or `menu` placeholders. The `block` and `line` placeholders fill the declared space with a single bar.

The page or prerendered view determines the bounds. If the page supplies neither markup nor a size, the element grows when it renders.

The component renders after its styles arrive, avoiding a frame of unstyled text. See [Load order](/en/guide/smart-components/runtime/#load-order).

Server markup selects a placeholder through `data-sf-skeleton`. Each component’s generated release manifest (`smart.manifest.json`) declares its shape in `presentation.skeleton.shape`.

| Value | Behavior before code loads |
|:---|:---|
| `rows`, `record`, `menu` | Reserve the declared height and stay empty until the component draws its own skeleton. |
| `block` | Fill the declared bounds with a single bar. Without a height, use the height of a size-1 control. |
| `line` | Display a bar within one line of text. |
| `none` | Display no placeholder. Inline elements and page overlays use this shape because a placeholder would shift the surrounding line. |

```html
<sf-view data-sf-skeleton="rows" style="--sf-skeleton-block-size: 640px"></sf-view>
<sf-view-properties data-sf-skeleton="record"></sf-view-properties>
```

A placeholder appears only while the element is undefined (`:not(:defined)`) and has no prerendered initial view. It pulses unless the user prefers reduced motion. Loader shows its preloader (`SF_BOOT_CONFIG.preloader`) only on pages without prerendered initial views or placeholders. The following table lists each component’s shape. The component reference also lists it under the placeholder shown before code loads.

### Component shapes

This list comes from the `ui-22467e65a6a9` release and package manifests and is updated with them. The `presentation.skeleton.shape` field declares the shape. A component with its own skeleton for loading data declares `while_loading: template`.

| Shape | Components |
|:---|:---|
| `rows` | `<sf-chat-threads>` (custom skeleton), `<sf-view>` (custom skeleton), `<sf-view-table>` (custom skeleton) |
| `record` | `<sf-view-properties>` (custom skeleton) |
| `menu` | `<sf-admin-menu>`, `<sf-tree>` |
| `block` | `<sf-accordion>`, `<sf-alert>`, `<sf-alert-bar>`, `<sf-contents>`, `<sf-editor-inline>`, `<sf-empty-state>`, `<sf-file-preview>`, `<sf-file-upload>`, `<sf-gallery>`, `<sf-header-page>`, `<sf-header-site>`, `<sf-include>` (custom skeleton), `<sf-input>`, `<sf-input-code>`, `<sf-input-color>`, `<sf-input-country>`, `<sf-input-date>`, `<sf-input-image>`, `<sf-input-lookup>`, `<sf-input-quantity>`, `<sf-input-rich>`, `<sf-input-textarea>`, `<sf-language>`, `<sf-list>` (custom skeleton), `<sf-menu>`, `<sf-pager>`, `<sf-pagination>`, `<sf-profile-picker>`, `<sf-settings>`, `<sf-slider>`, `<sf-slider-range>`, `<sf-steps>`, `<sf-tabs>`, `<sf-theme-generator>`, `<sf-tile-metric>`, `<sf-view-board>`, `<sf-view-calendar>`, `<sf-view-cards>` (custom skeleton), `<sf-wizard>`, `<sf-wizard-step>` |
| `line` | `<sf-breadcrumbs>`, `<sf-list-item>`, `<sf-tree-item>` |
| `none` | `<sf-admin-activity>`, `<sf-admin-notifications>`, `<sf-admin-shell>`, `<sf-avatar>`, `<sf-avatar-group>`, `<sf-badge>`, `<sf-bulk-actions>`, `<sf-button>`, `<sf-button-close>`, `<sf-button-copy>`, `<sf-button-icon>`, `<sf-change>`, `<sf-checkbox>`, `<sf-confirm>`, `<sf-confirm-change>`, `<sf-display-settings>`, `<sf-drawer>`, `<sf-dropdown>`, `<sf-editor-overlay>`, `<sf-file-download>`, `<sf-form>`, `<sf-help-mark>`, `<sf-icon>`, `<sf-input-choice>`, `<sf-list-attention>`, `<sf-list-description>`, `<sf-list-feed>`, `<sf-list-timeline>`, `<sf-menu-context>`, `<sf-modal>`, `<sf-popover>`, `<sf-progress-bar>`, `<sf-progress-ring>`, `<sf-progress-run>`, `<sf-progress-scale>`, `<sf-radio>`, `<sf-reference-link>`, `<sf-resizer>`, `<sf-search>`, `<sf-segmented>`, `<sf-skeleton>`, `<sf-sortable>`, `<sf-spinner>`, `<sf-switch>`, `<sf-tag>`, `<sf-tag-group>`, `<sf-time>`, `<sf-toast>`, `<sf-tooltip>`, `<sf-view-flow>` |

These components do not declare a shape: `<sf-chat-composer>`, `<sf-chat-interlocutor>`, `<sf-chat-message>`, `<sf-chat-window>`, `<sf-editor>`, `<sf-mail-canvas>`, `<sf-mail-inspector>`, `<sf-mail-letters>`, `<sf-mail-library>`, `<sf-mail-structure>`.

## An assembly’s first paint

The framework build generates the assembly’s first paint for each layout and example:

- Each role receives the part’s host with static markup if its data is known at build time. Otherwise it receives the skeleton, with its row count taken from the role’s settings.
- The output ships as `static/<layout>/<example>.html`. The `static/sheets.json` file lists styles for **every** part, including parts that have not started. Rendering their skeletons requires their styles but no component code.
- The page head includes `<link rel="modulepreload">` for Core and for parts that start immediately. On a slow network, this shortened the time to a usable screen from 2.5 to 1.5 seconds.

`SF.Assembly` moves the prerendered part hosts into the live layout in the same step that inserts the parts. Each part then hydrates its own markup.

## Three phases without layout shifts

| Phase | What the user sees |
|:---|:---|
| HTML and styles arrive | The first frame shows the whole assembly’s initial view. The request to a declared port has already started. |
| Code arrives | Each part hydrates its markup within the same bounds. |
| Data arrives | Content replaces the skeleton in one frame. |

:::diagram {engine=mermaid title="Three loading phases: initial view, hydration, and data"}
flowchart LR
    html["HTML and styles — initial view of the assembly"] --> code["Code arrives — parts hydrate their markup"]
    code --> data["Data arrives — content replaces the skeleton"]
:::

Check 24 verifies that nothing shifts between phases:

- Render each snapshot with its stylesheets, place Core in `<head>`, and delay component code.
- At viewport widths of 1280 and 390 px, measure the component’s bounds, or each part’s bounds for an assembly, at three points: when stylesheets arrive, when code hydrates the markup, and when late data arrives. Measure a closed container as if open.
- Start measuring only after the first-paint stylesheets arrive. Use the last frame before the code runs, with all page fonts loaded, for the first phase.
- Allow ±0.5 px. Record the reason and measured shift for each known exception.

Known exceptions include an icon font subset that adds 1 px to a line and a label supplied by the page as text alongside prerendered markup.

## When a part starts

An assembly role can specify when to start its part:

```json
"roles": {
  "head":    {"part": "sf-record-head", "start": "now"},
  "history": {"part": "sf-record-history", "start": "visible"},
  "access":  {"part": "sf-field-group", "start": "opened"}
}
```

| `start` | When the part starts |
|:---|:---|
| `now` (default) | When the assembly starts. |
| `visible` | When the part’s bounding box first enters the viewport. |
| `opened` | When the user opens its tab, section, accordion item, dialog, or panel. |

## One start policy for code and data

:::diagram {engine=mermaid title="A deferred part shows its skeleton before starting, then loads code and data once"}
stateDiagram-v2
    state "Waiting: skeleton only, no code or data" as waiting
    state "Starting: loading code and data" as starting
    state "Started" as started
    [*] --> waiting
    waiting --> starting: opened or visible
    starting --> started: data arrives
    started --> started: closed and reopened
:::

Before a part starts:

- Its presence alone does not trigger a code download.
- It makes no host requests. Data used only by parts that have not started is not fetched.
- Its role’s rules do not run, and its events are not queued.
- Its first frame is visible with `aria-busy="true"`.

A role gated by `if` behaves the same way. While the condition is false, the part does not start or load code. It starts the first time the condition becomes true. Loader also defers code for smart elements inside a closed container, including `[hidden]`, `[inert]`, or a closed `<details>` or `<dialog>`, until the container opens.

After a part starts:

- It stays started. Closing and reopening a tab does not reload anything that has stayed the same.
- **A started part inside a container that closes again defers binding-triggered reads until it reopens.** While closed, it retains the previous content with `aria-busy="true"`. When reopened, it reads once using the latest values, regardless of how many changes occurred. Reads explicitly requested through a rule action still run. Switching a record panel to a different record therefore does not reread sections behind closed tabs.
- Code shared by several roles loads with the first role. Other roles wait for their own start condition.
- The assembly determines when a part starts.
- Controls that open deferred parts are available immediately to keyboard and screen reader users, including tabs, section headings, and dialog buttons. For tabs above deferred panels, arrow keys move focus and Enter or Space opens the panel.

Every element has the base values `shown` (visible in an open container) and `started` (started by its assembly). The element exposes start information through `data-sf-started` and `data-sf-start`.

A container can appear closed while retaining the part’s bounds, for example when collapsed through `block-size: 0`. It communicates its state through `aria-expanded` or `hidden` so the runtime can determine it without measuring the box.

## Opening a part from a tab

For an `opened` part to start when a tab, section, or dialog opens, place the role inside its container panel in the layout. This can be an `sf-tabs` panel, an `sf-accordion` section, `sf-modal` content, or a `<details>` element.

```html
<sf-tabs>
  <div role="tabpanel"><x-role name="orders"></x-role></div>
  <div role="tabpanel" hidden><x-role name="clients"></x-role></div>
</sf-tabs>
```

- A container component must remove `hidden` to show its panel and set `hidden` to close it.
- The runtime starts an `opened` role when there is no element with `hidden`, closed `<details>`, or closed `<dialog>` between the role and the assembly host.
- This requires no rules, keys, or bindings. The container itself starts immediately, and its tabs open the parts.
- For tabs generated from a record list, place a per-record role inside the container panel. See [Inside a container panel](/en/guide/smart-components/assemblies/#inside-a-container-panel).

## One record section

A record card displays one section. If the host port supports `group.load {record_id, group, reason}` (the `group-load` capability), the first response supplies the record heading, revision, section structure, and fields for one section. Each subsequent section requests its fields when opened. For hosts without this capability, the adapter requests the full record once per revision and serves sections from that response.

The `simai.property-view-port` port supports `group.load`. The `view` set’s `sf-view-properties` uses it to read sections and falls back to `record.load` for a host without `group-load`. Opening a record requests its heading and first section. Opening another section requests that section. A closed tab makes no request until opened, and returning to a previously opened tab makes no additional request.

All sections share one record revision. The `group.load` response carries the whole record’s revision, and `group.save` sends it back for the host to compare. See [Changes and conflicts](/en/guide/smart-components/data/#changes-and-conflicts).

## Other lazy-loaded content

- A part excluded by `if`, inside a closed container, or waiting for `start: "opened"` or `start: "visible"` does not load its code.
- The field editors in `sf-view-properties` load lazily. Their code is not fetched until the record opens.
- Components in the `view` set also ship an initial view. The `sf-view-properties` skeleton shows section tabs and cards for field groups.

## Where to use lazy loading

- Sections and tabs in a record card.
- Accordions and tabs with expensive content.
- Dialogs and drawers whose content is needed on open.
- Long pages and admin panels with several widgets.
- Tables below the initial viewport.
- Documentation pages with dozens of examples.

## See also

- [Markup and templates](/en/guide/smart-components/markup/) covers static markup and hydration.
- [Loading and the shared runtime](/en/guide/smart-components/runtime/) covers load order, rendering after styles arrive, and browser support.
- [Assemblies](/en/guide/smart-components/assemblies/) describes roles and layouts.
- [Server data](/en/guide/smart-components/data/) explains ports and data sources.
- [Checks](/en/guide/smart-components/quality/) describes checks 24 and 33.
- [Authoring guidelines](/en/guide/smart-components/authors/) explains when to regenerate snapshots and when to bump a version.
