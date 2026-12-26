---
title: "Workspace"
description: "Build an application screen with a rail, list, main region, and panel that adapt to the width of their container."
---

# Workspace

A **workspace** arranges an application screen into a rail, list, main region, and panel. For example, a chat workspace can show a conversation list, the open conversation, and a source preview. It responds to the width of its own container, so you can embed it in another page or a sidebar. The styles ship in `core.css` and the script in `core.js`. No additional resources are required.

## Example

:::example {id="guide/workspace/overview" label="Conversation list, open conversation, and panel"}
:::

## Markup

Place the regions directly inside `.sf-workspace` in the following order. All are optional. Their order in the markup determines reading order and Tab order. The workspace fills its parent's height, and each region scrolls independently.

- `.sf-workspace-rail` contains the rail.
- `.sf-workspace-list` contains the list.
- `.sf-workspace-main` contains the main content and its `.sf-workspace-back` button.
- `.sf-workspace-panel` contains the panel.

## How the layout adapts

| Container width | Visible regions |
|:---|:---|
| Wide (64rem and up by default) | Rail, list, main region, and open panel side by side |
| Medium (40rem and up, below the wide breakpoint) | Rail, list, and main region side by side. An open panel overlays the content. |
| Narrow (below the medium breakpoint) | Either the list with its rail or the main region. An open panel overlays the content. |

Classes set the breakpoints because the container query cannot read variables. For the medium breakpoint, choose `sf-workspace--split-g6`, `-h0`, `-h2`, or `-h4` (32, 40, 48, or 56rem, respectively, with `h0` as the default). For the wide breakpoint, choose `sf-workspace--wide-h4`, `-h6`, `-h8`, `-i0`, or `-i2` (56, 64, 72, 80, or 96rem, with `h6` as the default). Keep the medium breakpoint below the wide one.

Use these public variables to size and style the regions:

| Variable | Default | Purpose |
|:---|:---|:---|
| `--sf-workspace-rail` | `auto` | Rail width. By default the rail fits its content. |
| `--sf-workspace-list` | `var(--sf-g0)`, 20rem | List width when displayed beside the main region |
| `--sf-workspace-panel` | `var(--sf-g1)`, 22rem | Panel width both as a column and as an overlay |
| `--sf-workspace-gap` | `var(--sf-0)` | Gap between regions |
| `--sf-workspace-divider-color` | `var(--sf-outline-variant)` | Divider color between regions |
| `--sf-workspace-drawer-background-color` | `var(--sf-surface-popup)` | Overlay panel background |

The main region fills the remaining space. In a right-to-left document, the rail is on the right and the panel slides in from the left.

## State

Set these attributes on `.sf-workspace`:

- `data-sf-workspace-view="list"` or `"main"` selects the region shown in a narrow container. The default is the list. At medium and wider widths, the attribute has no effect.
- `data-sf-workspace-panel="open"` opens the panel. Without it, the panel is hidden at every width. An open panel stays open when the width changes.
- `data-sf-workspace-list="hidden"` hides the list at every width, for example when a sidebar shows a single conversation. This also hides the Back button.

## Narrow layouts and the Back button

The `.sf-workspace-back` button appears only when a narrow container shows the main region and there is a list to return to. Activating it shows the list automatically. To handle the action yourself, call `preventDefault()`.

Mark the open list item with `aria-current` so it can regain focus when the user returns to the list. When switching to the main region, focus moves to the Back button. Focus moves only if the previously focused region becomes hidden.

## Overlay panel

Below the wide breakpoint, an open panel slides over the main region and a scrim covers the rest of the workspace. In this mode the panel behaves like a [drawer](/en/smart/overlays/drawer/):

- Focus moves inside the panel.
- Other regions become `inert`, and Tab stays inside the panel.
- Clicking the scrim closes the panel. Escape also closes it when it is the topmost layer.
- Closing the panel restores focus to the element that opened it.

With `prefers-reduced-motion: reduce`, the panel appears without animation.

## Scripting

```js
const workspace = SF.workspace(element);
workspace.show('main');   // or 'list'
workspace.panel(true);    // open; panel(false) closes it, panel() toggles it
workspace.view;           // 'list' or 'main'
workspace.panelOpen;      // true or false
workspace.layout;         // 'narrow', 'split', or 'wide'
```

Core observes these attributes on each `.sf-workspace`, so changing an attribute has the same effect as calling the API. A workspace inserted later with its panel already open is picked up on the first attribute change, click, or call to `SF.workspace(element)`. Call it explicitly when inserting such a workspace. Core does not observe workspaces inside a shadow DOM.

The following events bubble from the element regardless of how the state changed:

- `sf-workspace-view` carries `detail: {view}` when the displayed view changes.
- `sf-workspace-panel` carries `detail: {open}` when the panel opens or closes. A change from column to overlay alone does not fire it.

In the example, the buttons call `show()` and `panel()`. The line beneath the workspace reads `view`, `panelOpen`, and `layout`, and the log displays events. Use the size control to narrow the example. At narrow widths, only one view is visible and the panel opens as an overlay.

:::example {id="guide/workspace/script" label="Control a workspace with JavaScript" preview=sandbox log="sf-workspace-view sf-workspace-panel" log_open=true}
:::
