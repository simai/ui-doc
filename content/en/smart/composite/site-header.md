---
title: "Site header"
description: "Arrange branding, navigation, links, and tools in a single row. On narrow screens, move navigation and links into a drawer."
---

# Site header

:badge[sf-header-site]{variant=outline scheme=on-surface size=1/2} :badge[1.17.1]{variant=outline scheme=on-surface size=1/2}

The site header spans its container and displays branding, navigation, links, and tools in a single row. On narrow screens, the menu button opens a drawer containing the navigation and links. SIMAI uses this header across its effects catalog, documentation sites, and portal.

The header provides the layout. The site supplies the logo, navigation, search, language, theme, and color controls as SIMAI Framework components in slots.

## Example

:::example {id="smart-components/site-header/overview" label="Site header" preview=sandbox}
:::

## Markup

Place the brand in `brand`, navigation in the default slot, links in `actions`, and utilities in `tools`. The header moves the original elements into place. Each page has one navigation element, which retains its event handlers and state.

```html
<sf-header-site>
  <a slot="brand" href="/"><span>SIMAI</span></a>
  <nav aria-label="Sections">
    <a href="/framework/">Framework</a>
    <a href="/docara/">Docara</a>
  </nav>
  <a slot="actions" href="https://github.com/simai">GitHub</a>
  <sf-segmented slot="tools" appearance="track" theme-switch size="1/2" aria-label="Theme"></sf-segmented>
</sf-header-site>
```

| Slot | Wide layout | Narrow layout |
|:---|:---|:---|
| `brand` | At the start | Stays in the bar |
| Default (`nav`) | Fills the space after the brand. Set `navigation-align="center"` to center it in the bar. | Stacks vertically in the drawer |
| `actions` | At the end, before the tools | Below navigation in the drawer |
| `tools` | At the end | Search, profile, and other tools stay in the bar. Language (`sf-language`) and theme (`theme-switch`) move to Settings below the navigation in the drawer. |
| `sheet` | Hidden | Last in the drawer |

- Supply a `<nav aria-label>` or a [menu](/en/smart/navigation/menu/) with `orientation="horizontal" collapse="none"`. When the header collapses, it changes the menu’s `orientation` to stack the items vertically.
- Put persistent tools such as search, profile, language, theme (`<sf-segmented theme-switch>`), and color in `tools`. The collapsed bar keeps the menu button, brand, search, and profile visible. The drawer displays Language and Theme on separate rows in the Settings group, each with its own control. The header moves the same elements as it collapses and expands. Put lower-priority links in `actions` to move them into the drawer at narrow widths.
- The `sheet` slot holds drawer-only content such as a documentation tree. The site can populate it on `sf-header-site-opened`.

## Variants

### Collapse breakpoint

`collapse` sets the header width below which the bar collapses: `sm` (32rem), `md` (44rem), `lg` (60rem, the default), or `xl` (72rem). Use `always` to show a drawer at every width or `none` to keep the bar expanded. The header measures its own width. Even in a wide window, a header in a narrow column, card, or example frame collapses with its navigation so the menu button leaves room for the language control and tools. A full-width header uses the same breakpoints. A CSS container query applies the layout on first paint, even without JavaScript.

With `auto`, the header measures its row and makes room in stages. First, tools that support an icon-only state (`sf-button` with `shrink="icon"`) shrink. Then navigation items move into More one at a time. The menu button and drawer appear only when even one item and More can no longer fit together. Before the code loads, CSS treats `auto` like `md`.

:::example {id="smart-components/site-header/collapse" label="Collapse breakpoint" preview=sandbox}
:::

### Menu button placement

`menu-placement` • default: `inline-start` • [reference](#attributes)

The menu button and drawer appear on the same side. With `inline-start`, the button comes before the brand and the drawer opens from the inline start edge. With `inline-end`, the button follows the tools and the drawer opens from the inline end edge. Both positions mirror on right-to-left pages.

:::example {id="smart-components/site-header/menu-placement" label="Menu button at either end of the bar" preview=sandbox}
:::

### Custom menu button

`data-header-site`, `aria-controls` • [reference](#methods)

A page control outside the header can open the drawer, such as a Catalog button in a bar below the header. Give the button `data-header-site="toggle"` and set `aria-controls` to the header’s `id`. Activating the button toggles the drawer, and the header updates the button’s `aria-expanded` state. Use `data-header-site="open"` or `"close"` for one-way controls.

While the custom button is visible outside the drawer, the header hides its built-in menu button so users have a single opener.

:::example {id="smart-components/site-header/own-toggle" label="Open the header drawer with a custom button" preview=sandbox}
:::

### Size and sticky positioning

`size` sets the control size step to `1` (the default) or `1/2`. The bar height includes a control at that step, `--sf-space-1` padding above and below, and a 1 px border. Set slotted buttons to the same `size`. Use `sticky` to keep the bar at the top of the window as the page scrolls.

:::example {id="smart-components/site-header/compact" label="Size and sticky positioning" preview=sandbox}
:::

### Centered navigation

`navigation-align` positions navigation in the wide layout. The default, `start`, puts it immediately after the brand. Use `center` to center it in the bar between the brand and tools, as in the Docara header. The navigation stays at the exact center while both sides fit, then shifts just enough to avoid overlap. If the `actions` slot is populated, the navigation is centered in the space between the brand and the links. CSS positions it correctly on first paint without a measurement pass. Use a [menu](/en/smart/navigation/menu/#header-navigation) with `appearance="navigation"` for the Docara navigation style.

:::example {id="smart-components/site-header/center" label="Navigation centered in the bar" preview=sandbox}
:::

## Behavior

### Drawer and events

By default the drawer opens from the inline start edge over a backdrop. It uses the shared SIMAI Framework overlay stack, just like a [drawer](/en/smart/overlays/drawer/) or [modal dialog](/en/smart/overlays/modal/). Only the top layer handles Escape and Tab. The page stays locked against scrolling while the drawer is open.

Use `open()`, `close({reason})`, and `toggle()` to operate the drawer from code. Cancel `sf-header-site-open` to prevent opening. The `sf-header-site-close` event includes the reason: `close`, `escape`, `outside`, `cancelled`, or `api`.

In this example, the page builds the documentation tree in the `sheet` slot the first time the drawer opens.

:::example {id="smart-components/site-header/sheet" label="Populate the drawer when it opens" preview=sandbox log="sf-header-site-open sf-header-site-opened sf-header-site-close" log_open=true}
:::

Clicking the backdrop, activating the close button, or following a link inside the drawer closes it. The drawer also closes when the window grows beyond the `collapse` breakpoint.

### Gutters and page placement

The bar uses the same gutters as `.container`. Set `--sf-container-gutter` once for the entire page. The bar exposes `--sf-site-header-background-color`, `--sf-site-header-color`, `--sf-site-header-border-color`, `--sf-site-header-block-size`, `--sf-site-header-gap`, `--sf-site-header-tools-gap`, `--sf-site-header-brand-size`, `--sf-site-header-sheet-inline-size`, and `--sf-site-header-z-index`. The tools gap also sets the distance between the color swatch and its reset button.

## Usage

### Search, language, theme, and user menu

Place site tools in `tools`. Search and profile stay in the collapsed bar. Language and theme move to Settings below the navigation in the drawer. The example shows, from left to right, a [search](/en/smart/composite/search/) icon, language menu, [theme](/en/components/tools/theme/) button, and [avatar with a user menu](/en/smart/content/avatar/#user-menu). All use the same `1/2` size as the bar. Narrow the example window to see the drawer.

:::example {id="smart-components/site-header/tools" label="Site header tools" preview=sandbox}
:::

## Accessibility

- The component renders a `<header>`. It serves as the page’s banner landmark when placed outside `main`, `article`, `aside`, `nav`, and `section`.
- The site supplies the `<nav>` landmark and its `aria-label`. The header adds no second navigation wrapper.
- The menu button has `aria-haspopup="dialog"`, `aria-controls`, and `aria-expanded`. The open drawer is a dialog named by its title (`label`).
- `Tab` moves through the brand, navigation, links, and tools in order. While the drawer is open, focus stays inside it. `Enter` and `Space` on the menu button open the drawer and focus the current page link, or the first link if none is current. `Escape` closes the drawer and returns focus to the menu button.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `collapse` | String | `lg` | `none`, `sm`, `md`, `lg`, `xl`, `auto`, `always` | Below the selected container width (`sm` 32rem, `md` 44rem, `lg` 60rem, `xl` 72rem), navigation and actions move into the drawer and the menu button appears. `always` uses the drawer at every width, and `none` keeps the bar expanded. A container query handles first paint without JavaScript. With `auto`, tools shrink first (for example, `sf-button` with `shrink="icon"`). Then `sf-menu` with `overflow="more"` moves navigation items into More. The drawer appears when a single item and More no longer fit. Each resize is resolved in one pass before paint. Before code loads, `auto` behaves like `md`. Once code loads, `data-fitted` indicates that the header has measured itself before paint. |
| `fit` | Boolean | False | — | At or above a fixed `collapse` breakpoint (`sm`, `md`, `lg`, or `xl`), fit the row as in auto mode (C371, C372). Tools shrink first (`sf-button shrink="icon"`, `sf-language shrink="code"`). Next, the navigation menu moves items into More. When no item fits beside More, show the menu button and drawer. Below the breakpoint, CSS always collapses the bar, including on first paint without scripts. Above it, `data-fitted` indicates pre-paint measurement. The `auto`, `always`, and `none` modes ignore `fit`. |
| `menu-placement` | String | `inline-start` | `inline-start`, `inline-end` | Positions the menu button and drawer together. At the inline start, the button comes first. At the inline end, it follows the tools. Both mirror in right-to-left layouts. |
| `sticky` | Boolean | False | — | Keep the bar at the top of the window. It starts flat and gains the raised surface shadow once content scrolls underneath (`data-scrolled`). |
| `size` | String | `1` | `1/2`, `1` | Set bar height and the size of its menu and close buttons. Set the same size on buttons supplied through slots. |
| `navigation-align` | String | `start` | `start`, `center` | Place navigation after the brand or in the center of the wide bar. Center it exactly while both sides fit, then use the remaining space without overlap. In the collapsed layout, navigation always moves to the drawer. |
| `label` | String | — | — | Drawer title and accessible name. Defaults to “Menu” in the page language. |
| `menu-label` | String | — | — | Menu button name. Defaults to “Open menu” in the page language. |
| `close-label` | String | — | — | Drawer close button name. Defaults to “Close menu” in the page language. |

#### Shared component attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | String | `default` | — | Rendering template name. `default` selects the built-in template. |
| `root-class` | String | Empty | — | Additional CSS classes for the rendered element. |
| `root-style` | String | Empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding camelCase element property, such as `iconStart` for `icon-start`. The property for `template` is `templateName`.

### Methods

| Method | Returns | Description |
|:---|:---|:---|
| `open()` | Object | Open the drawer. The request is rejected if the bar is expanded or the page cancels `sf-header-site-open`. |
| `close(args: object)` | Object | Close the drawer. The request is rejected if the drawer is already closed or the page cancels `sf-header-site-close`. |
| `toggle()` | Object | Open the closed drawer or close the open one. |

### Events

Events fire on the element and bubble. Names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for shared base element events.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-header-site-open` | Empty object | Before the drawer opens. Cancel to prevent opening. |
| `sf-header-site-opened` | Empty object | After the drawer opens. Populate a deferred `sheet` slot here. |
| `sf-header-site-close` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | Before closing. Reports the close button, Escape, a backdrop click, cancellation, or an API action. Following a drawer link or growing past the breakpoint reports `api`. |
| `sf-header-site-closed` | `{ reason: "close" \| "escape" \| "outside" \| "cancelled" \| "api" }` | After closing, with the reason. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-header-site>`, contract `smart.header-site` version `1.17.1` |
| Distribution | Framework release `ui-22467e65a6a9` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Trial component. Documented and tested in its own scenario. It has yet to be tested in products and may change in future releases. |
| Before the code loads | A block skeleton reserves space while the code loads (the server writes `data-sf-skeleton="block"`). See [Space reserved before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | Announced as a site header. The component supplies its own name. Tab moves through the logo, navigation, links, and tools. Enter or Space on the menu button opens the drawer. Escape closes it and returns focus to the button. |
| Source | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/header-site` |
| Class rule | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-header-site` |

## See also

- [Menu](/en/smart/navigation/menu/) — site sections in a row or column.
- [Drawer](/en/smart/overlays/drawer/) — uses the same overlay stack.
- [Page header](/en/smart/composite/page-header/) — the row above application page content.
- Recipe: [Site header](/en/recipes/navigate/site-header/).
