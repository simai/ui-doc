---
title: "Panels and property fields"
description: "Keep the block library and the selected node's properties in docked panels beside the canvas."
---

# Panels and property fields

Use docked side panels for the block library and for fields that edit the selected node's properties.

## Side panels

To keep the library and properties visible alongside the canvas, set `docked` on `<sf-drawer>`. The drawer becomes a page region without a scrim or focus trap. A container marked `data-sf-drawer-dock-host` receives padding equal to the width of the open panels.

```html
<div class="editor-page" data-sf-drawer-dock-host>
  <sf-editor-overlay for="canvas" accepts="blocks"></sf-editor-overlay>
  <div id="canvas"></div>
</div>
<sf-drawer id="blocks" docked open placement="inline-start" title="Blocks">
  <sf-sortable group="blocks" mode="copy" label="Block library">…</sf-sortable>
</sf-drawer>
<sf-drawer id="properties" docked open placement="inline-end" title="Properties">…</sf-drawer>
```

Docked panels behave as follows:

- The left and right panels can open at the same time. Padding is calculated separately for each side.
- On narrow screens, the panel overlays the page so the canvas can retain its width.
- If the inline editor or a drag operation has already handled Escape, the panel stays open.
- Use `--sf-drawer-dock-block-start` to specify the height of the editor header above the panels.

Docked panels suit workspaces where authors frequently move between the canvas and settings. For a short confirmation or a setting that should return the user to the page afterward, use `<sf-modal>` or a modal drawer. See the [drawer reference](/en/smart/overlays/drawer/).

## Node property fields

The properties panel can generate its fields from an **editor manifest** (`simai.composition.editor-manifest`) for the node type. The manifest describes which fields authors can edit, where each field writes (`props`, `data`, or `presentation`), its field type, limits, options, default value, and label keys.

The supported field types are `choice` (select from a list), `integer`, `text` (a string), and `toggle` (a switch). For example, a section offers the `surface` or `contrast` preset, a column layout accepts a column count from 1 to 12, and a heading accepts a level from 1 to 6.

An editor manifest leaves the Recipe and Document unchanged. Its permission hints are names for lookups in the product registry. The product makes authorization decisions and handles translations, drafts, saving, and publication. For a form that works without JavaScript, use `renderFieldFallback` to render fields on the server and `parseFieldSubmission` to parse the submitted values.
