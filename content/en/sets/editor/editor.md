---
title: "Page editor"
description: "Edit page blocks and text in a single document by moving between levels of the page."
---

# Page editor

:badge[sf-editor]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

The page editor is SIMAI’s unified page block editor for layout and text. Move between levels in the same document: click text to type or click beside it to select a block. Press `Esc` to move up a level or `Enter` to move down.

The element dispatches `change` with the updated document after every edit. The host handles storage. Use this editor to assemble pages from blocks and edit the text in place. It edits layout and text and opens documents from the earlier single-flow [content editor](/en/pro/editor/editor-content/). The [`editor` set](/en/sets/editor/) supplies `<sf-editor>`. To extend its catalog, see [Custom blocks](/en/sets/editor/blocks/).

## Example

Click text to type, or click beside it to select the block. Press `Esc` to move up a level. The log shows a `change` event after each edit. The page saves the document.

:::example {id="smart-components/editor/overview" label="Shipping and payment page in the editor" preview=sandbox log="change" log_console=true log_open=false}
:::

## Data

```js
editor.document = doc;           // Composition Document, ui-layout profile
editor.types = [cardsType];      // custom block types from the host
editor.renderers = {'site.cards': renderCards};
editor.editorManifests = [cardsEditor];
editor.siteBlocks = savedBlocks; // site blocks from the builder
editor.words = {ru: {...}, en: {...}};
editor.rights = {layout: true, template: false, builder: true};
editor.theme = {name: 'brand', label: 'Brand', settings_url: '/admin/theme', defaults: {}};
editor.addEventListener('change', (event) => save(event.detail.document, event.detail.scope));
editor.addEventListener('sf-editor-block-save', (event) => keepBlock(event.detail.manifest, event.detail.words));
editor.connectPort({sources, fields, preview, saveBlock});
```

A page with a site template uses `layout.regions` with `banner`, `main`, and `contentinfo` regions. The header and footer belong to the template. They appear dimmed with a lock until the user explicitly selects Edit template (`edit-template`). A `change` with `scope: 'template'` updates the header or footer across all pages.

## Toolbar and host slots

A single toolbar at the top contains undo and redo, a screen switcher in the center, and icon buttons for help and output. A theme button appears only if the host supplies a `theme`. The example has no theme or theme button. Host controls, such as page or language selectors, share the same row through slots:

```html
<sf-editor>
  <sf-button-icon slot="start" icon="menu" aria-label="Pages"></sf-button-icon>
  <sf-dropdown slot="actions" size="1/2" aria-label="Language"></sf-dropdown>
</sf-editor>
```

- `start` appears at the beginning of the row, before undo and redo.
- `actions` appears at the end of the row, before help, output, and theme.
- `page` displays custom page settings in the right panel while no block is selected (see [Page settings](#page-settings)).

As with `sf-header-page`, the editor collects slotted elements on its first connection. Use `setSlot(name, element)` for elements added later. Toolbar controls use size `1/2`.

Use `heading` for the page title and `caption` for the line below it. They appear at the start of the row:

```html
<sf-editor heading="Home" caption="Site page · draft"></sf-editor>
```

Edit template appears alongside them as a subdued text link without an icon.

The library on the left lists SIMAI Framework sections with icons and block counts. Favorites and recent blocks appear at the top. A short hint appears when Favorites is empty. Each section opens in place with a Back control. Search results show their section. Block variants appear as cards with an image generated from the variant tree. The Add to favorites star is a toggle button. When active, it has a muted primary background and a thin border. The star keeps its outline.

The page appears as a sheet with a shadow on a subdued background. The selected block has an outline and a floating toolbar above it with its path, drag handle, Move up, Move down, Duplicate, and More. The right panel shows the block’s icon, name, and section, along with Parameters, JSON, and HTML tabs. Fields are grouped under Content, Layout, and Advanced. Each field shows a dot indicating where its value comes from, a Reset action, and its SIMAI Framework binding in small monospace text. Reset restores the variant value if the block was inserted as a variant, then falls back to the theme and type defaults. A site block instance exposes only the parameters enabled by the builder and has no Additional classes field.

## Page settings

When no block is selected, the right panel shows any page settings the host supplies through the `pageSettings` property or the `page` slot:

```js
editor.pageSettings = {
  name: 'Home', address: '/', status: 'draft · unpublished changes',
  template: {value: 'main', options: [{value: 'main', text: 'Default: header and footer'}, {value: 'none', text: 'No header or footer'}]},
  theme: {label: 'Linear', settings_url: '/admin/site'},
  publish: {note: 'Visitors see the previous version until you publish the page.'},
  history: {count: 12},
};
editor.addEventListener('sf-editor-page-change', (event) => savePage(event.detail.key, event.detail.value));
editor.addEventListener('sf-editor-page-action', (event) => event.detail.action === 'publish' ? publish() : openHistory());
```

All keys are optional. The panel omits missing entries. A template with `options` appears as a dropdown. Without options, it displays only the template name. The theme entry shows its name and a link to its settings. Changes to the name, address, or template send `sf-editor-page-change` with `{key, value}`, where `key` is `name`, `address`, or `template`. Clicking Publish or History sends `sf-editor-page-action` with `{action}` (`publish` or `history`). The host saves the change and supplies `pageSettings` again. If there are no settings or `page` slot contents, the panel displays a short hint.

```html
<sf-editor>
  <div slot="page">…custom page settings…</div>
</sf-editor>
```

## Permissions and theme

The host supplies permissions. The editor has no role switcher. With `layout: false`, authors can type only within text areas (`layout.area`). The remaining content is dimmed and marked with a lock and explanation. Use `reasons` to supply the host’s own explanations.

The theme is read-only in the editor. Its defaults contribute one layer of parameter values, and its attributes apply to the rendered page. The `settings_url` leads to the place where users can change the theme.

## Insertion, moving, and columns

Users can open the same catalog from “+” between blocks, “/” on an empty line, or by dragging or clicking in the left library. The “+” and “/” menus list the same sections as the library. Each section shows an icon and block count and opens in place. Use Back, or press `←` or `Backspace` in an empty search field, to return to the sections. Search results show their section. Typing “/” in text opens the Text section directly. A type with `catalogue.also_in`, such as a button, appears in its own section and the additional sections listed there, but only once in search results. Sections with no eligible items for the insertion point are hidden.

Drag a block by its handle and follow the insertion line, use Alt+Up or Alt+Down on the selected block, or use Alt+Shift+Up or Alt+Shift+Down while typing. Dropping beside the edge of a neighboring block divides the space into columns. Split into columns is also available in the handle menu and the panel.

## Parameters and data

The right panel shows the source of each value: type, theme, variant, block, or screen. The desktop, tablet, and phone switcher previews the page on the selected screen and determines which screen a value applies to. The Data tab binds a block to a host source through the sources port. Select the source, map fields, set the item count and empty-state text, choose a preview state (populated, empty, error, or loading), and link to a block in the same section. The block does not fetch data itself.

## Block builder

Create custom block and Make site block open the builder. Assemble a block from the same parts available in the editor, choose the parameters authors can change, and save it as a site block (`sf-editor-block-save`). Editing a site block saves a new version and migrates its instances on the page (`upgradeComposed`), preserving the author’s text and values.

## Output

Output displays the page as JSON, HTML with utility classes, and Markdown for its text areas. The `output` action provides the same formats.

## Keyboard shortcuts

The notation matches the `data-sf-shortcut` attribute for [keyboard keys](/en/components/content/kbd/#key-combinations-in-text). `mod` means `⌘` on Mac and `Ctrl` elsewhere. `alt` means `⌥` on Mac and `Alt` elsewhere. The editor accepts both forms.

| Context | Key | Action |
|:---|:---|:---|
| Page | `enter` / `escape` | Move down / up one level |
| Page | `up`, `down` | Select the adjacent block |
| Page | `alt+up`, `alt+down` | Move the block |
| Page | `backspace` or `delete`, `mod+d` | Delete or duplicate the block |
| Text | `enter`, `backspace` at the start | Split or join blocks |
| Text | `/` | Open the catalog |
| Text | `alt+shift+up`, `alt+shift+down` | Move the block without interrupting typing |
| Anywhere | `mod+z`, `mod+shift+z` | Undo or redo using the shared text and structure history |

## API reference

This reference comes from the component manifest for `editor` package release `editor-bf638d73f3ea` on Framework release `ui-22467e65a6a9`. It updates with the release. To correct a description, edit the manifest.

Each attribute has a corresponding camelCase property. For example, `search-placeholder` maps to `searchPlaceholder`. The property for `template` is `templateName`.

| | |
|:---|:---|
| Tag | `<sf-editor>` |
| Purpose | Edit layout and text in one Composition Document at different levels. Click text to type, click beside it to select a block, press Esc to move up, and press Enter to move down. The “+” between blocks, “/” in text, and the library share one catalog with Text and Blocks, groups, illustrated variants, search, favorites, and recent items. Move blocks using the handle and insertion lines or Alt+arrow keys. Drop beside a block to split the space into columns. The parameter panel shows the source of each value (type, theme, variant, block, or screen) and supports per-screen values. The Data tab binds a block to an application source through the sources port. The builder creates and updates site blocks everywhere they are used. Editing the site template is a separate explicit action. The application supplies permissions and the theme. The editor uses one undo history and exports JSON, HTML, and Markdown. |
| Contract | `smart.editor`, version `1.6.3` |
| Distribution | `editor` package (`SF_BOOT_CONFIG.packages.editor`) |
| [Lifecycle](/en/guide/smart-components/quality/#component-readiness) | Experimental. The API may change between releases. |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | `host-required` |

### Attributes

- `template` — `string`, default `default`. Rendering template name. `default` selects the built-in template.
- `root-class` — `string`, empty by default. Custom CSS classes for the rendered element.
- `root-style` — `string`, empty by default. Custom styles for the rendered element, such as `max-width: 20rem`.
- `screen` — `string`, default `desktop`. Allowed values: `desktop`, `tablet`, `phone`. Determines the screen used for rendering and editing values: desktop (lg), tablet (md), or phone (xs).
- `readonly` — `boolean`, default `false`. Opens the page without the library, insertion, moving, deletion, parameters, uploads, or saving. Selection, structure, the screen switcher, and output remain available. The editor also enters read-only mode when its document port returns `rights.save: false` or the language falls outside `rights.languages`.
- `preferences-key` — `string`, empty by default. Stores favorite and recent blocks through SF.Preferences at sf-editor/&lt;key&gt;. An empty key keeps them only for the session.
- `heading` — `string`, empty by default. The page title supplied by the application at the start of the toolbar.
- `caption` — `string`, empty by default. Short text below the heading describing the page’s location or status in the application.
- `label` — `string`. Accessible name of the page.
- `document` — `object`, default `null`. A Composition Document using the ui-layout profile: layout.page or layout.regions with banner, main, and contentinfo for a site template. A new document starts a new editing session. The editor recognizes its own document from a change event and retains it.
- `types` — `array`, default `[]`. Application block types alongside SIMAI Framework types. Supply their renderers in renderers.
- `renderers` — `object`, default `null`. Renderers for application types, so the editor renders the page the same way as the site.
- `editor-manifests` — `array` of `object`, default `[]`. Parameter descriptions for application block types or replacements for the built-ins. The editor uses these to build the parameter panel.
- `site-blocks` — `array`, default `[]`. Site-specific blocks from the builder. The catalog offers the latest version of each.
- `words` — `object`, default `null`. Application block strings by locale.
- `rights` — `object`, default `null`. Application permissions. Setting layout to false restricts editing to text areas. Setting template to false locks the site template. Setting builder to false hides the block builder. The editor has no role switcher.
- `theme` — `object`, default `null`. Site theme. Its defaults provide a layer of parameter values, and its attributes apply to the rendered page. The editor never changes the theme. The settings_url points to its settings.
- `media` — `object`, default `null`. Host uploads alongside the document port. Image fields show an upload button that passes the file to `upload(file)`. The field stores the returned media reference. The canvas resolves it with `url(ref)`. Without this object, uploads are hidden, and the media reference remains an opaque string.
- `page-settings` — `object`, default `null`. Custom page settings in the parameter panel when no block is selected: editable name and address, site template (a list if `options` are provided), theme and settings link, publishing, and history. Edits and actions produce `page-change` and `page-action` events. The application saves the changes and supplies the settings again. Without settings or `page` slot content, the panel displays a short hint.

### Methods

- `select(args?: object)` returns `object`. Selects a block as if clicked. Omit the ID to clear the selection.
- `edit(args: object)` returns `object`. Places the cursor at the end of a text block.
- `insert(args: object)` returns `object`. Adds a block of the specified type and variant after a block or at the first eligible location. The value is the new block’s ID.
- `undo()` returns `object`. Undoes a change (mod+Z: ⌘Z on Apple devices, Ctrl+Z elsewhere). Text and structure share a history.
- `redo()` returns `object`. Redoes a change (shift+mod+Z: ⇧⌘Z on Apple devices, Ctrl+Shift+Z elsewhere).
- `setParameter(args: object)` returns `object`. Sets a block parameter for the specified screen when values vary by screen.
- `editTemplate(args?: object)` returns `object`. Starts editing the site template (the header and footer for all pages). Pass false to finish.
- `buildBlock(args?: object)` returns `object`. Opens the builder to create a site block, create one from the selected block, or update a site block everywhere.
- `output(args: object)` returns `object`. Returns the page as JSON, HTML with Framework classes, or Markdown for the text. The value is a string.

### Events

All events originate on the element and bubble. See [Names and shared vocabulary](/en/guide/smart-components/names/) for event verbs and [Component model: Base interface](/en/guide/smart-components/model/#base-interface) for base element events.

- `change` — `detail`: `{ document: object, reason: string, scope: "page" | "template" }`. The page changed. The application saves the document. Template scope means the change affects the header or footer across all pages.
- `sf-editor-select` — `detail`: `{ ids: array }`. A block was selected. The array is empty when nothing is selected.
- `sf-editor-block-save` — `detail`: `{ manifest: object, words: object, changes: array }`. A site block was saved. Store its manifest in site-blocks.
- `sf-editor-page-change` — `detail`: `{ key: "name" | "address" | "template", value: string }`. A page setting changed (`{key: name | address | template, value}`). Save it and set `page-settings` again.
- `sf-editor-page-action` — `detail`: `{ action: "publish" | "history" }`. The user clicked Publish or History (`{action: publish | history}`). The application performs the action.

### Accessibility

- Role: group (`group`).
- Accessible name: provided internally.
- Keys: `Tab`, `Enter`, `Escape`, `ArrowUp`, `ArrowDown`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Meta+Z`.
- Focus: the page is one Tab stop. Enter and Esc move between levels, and arrow keys select neighboring blocks. Tab moves through panels. A status line announces changes.

### Minimal markup

```html
<sf-editor id="page"></sf-editor> <script>page.document = doc; page.addEventListener('change', (e) => save(e.detail.document));</script>
```

### Source

- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor`
- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor/rule.js#name=cl-editor`

## See also

- [Content editor](/en/pro/editor/editor-content/) describes the earlier editor and the migration to `<sf-editor>`.
- [Custom blocks](/en/sets/editor/blocks/) explains how to add a block to the editor catalog.
- [Layout editor](/en/guide/layouts/editor/overview/) describes the parts that make up the editor.
