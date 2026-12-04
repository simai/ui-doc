---
title: "Page header"
description: "Give an application page a title, breadcrumb trail, back button, favorite toggle, actions, and tabs."
---

# Page header

:badge[sf-header-page]{variant=outline scheme=on-surface size=1/2} :badge[1.12.0]{variant=outline scheme=on-surface size=1/2}

The page header identifies the current application page and holds its breadcrumb trail, title, favorite star, actions, and tabs. Applications with a side menu, such as an admin console, SIMAI Pro, or a mail app, have no separate top bar. Each page begins with this header in the workspace beside the [admin menu](/en/sets/admin/admin-menu/). The menu locates the section. The header identifies the page and shows what users can do there. For a website, use the [site header](/en/smart/composite/site-header/).

## Example

:::example {id="smart-components/page-header/overview" label="Record list header"}
:::

## Markup

Provide a heading. Pass the breadcrumb trail and actions through slots:

```html
<sf-header-page heading="Solution catalog">
  <sf-breadcrumbs slot="path" aria-label="Page breadcrumb" items='[…]'></sf-breadcrumbs>
  <sf-button slot="actions" icon-start="add" text="Create"></sf-button>
</sf-header-page>
```

`heading` is the page title. The component renders it as an `h1` at heading step 4 (20/24, or 16/18 on phones). A long title stays on one line and ends in an ellipsis.

Use `count` for the number of records on a page without a table footer, such as a folder or settings section. On a list page, the table footer already shows the range and total, such as “1–50 of 448.” An empty value hides the count.

Slots:

- `path` holds the trail above the title row, usually [breadcrumbs](/en/smart/navigation/breadcrumbs/).
- `actions` holds page actions at the end of the row, 8 px apart. The header places the primary action (one filled button per page) last. Outlined and quiet actions precede it in page order. The header moves the existing nodes so reading order and `Tab` order follow the visual order.
- `start` holds a control before the title, such as a back button (a ghost `sf-button-icon` with `arrow_back`) on a page opened from a list, or ☰ on a phone.
- `tabs` holds page views in an `sf-tabs` with `type="underline"`. The tab line forms the bottom edge of the header. Place the tabs in the slot without a gap.

The page styles the buttons in `actions`. The header arranges them and supplies localized labels for the star and the “All sites” indicator in the page language.

## Variants

### Actions that do not fit

`overflow`, `priority` • default: `more` • [reference](#attributes)

When actions run out of space, the header moves them into a “More” menu (⋯) at the end of the row. The trigger is a quiet icon button sized to match the actions. Actions move from the end first. Set `priority` to control which actions move: `1` is most important, higher numbers move sooner, and actions without a priority move first. Use `priority="pin"` to keep an action visible. The primary action and a pressed toggle always stay visible. The actions stay beside the title until the actions that must remain need their own row. Below 32rem, only primary, pressed, and pinned actions stay visible. Use `overflow="wrap"` to wrap actions onto additional lines instead.

:::example {id="smart-components/page-header/overflow" label="Wide and narrow headers"}
:::

### Back button and tabs

`start`, `tabs`

Place a back button at the start of the row on a page opened from a list. Put the tabs for the page’s views in the `tabs` slot, where their line forms the header’s bottom edge.

:::example {id="smart-components/page-header/back-tabs" label="Order details with a back button and tabs"}
:::

### Conversation header

`start`, `media`, `description`, `heading-level`

Place the back button in `start`, the other participant’s avatar in `media` before their name, their name in `heading`, and conversation actions in `actions`. Use `description` for a status line such as “Online” or “Last seen yesterday.” When the avatar has no explicit `size`, it takes size `1` with a description and `1/2` with a heading alone. For a conversation embedded in a page with its own `h1`, use `heading-level="2"`. The heading keeps the same appearance. The `heading` slot can also hold a control such as an assistant picker in an AI conversation.

:::example {id="smart-components/page-header/conversation" label="Conversation header"}
:::

### Page shared by all sites

Set `level="install"` to show an “All sites” indicator beside the title. Use it on installation-wide pages, such as users, packages, or updates. The default, `site`, leaves the indicator hidden.

:::example {id="smart-components/page-header/install" label="Installation-wide page"}
:::

## States

### Favorites

The `star` attribute controls the favorite button. Omit it to hide the star. Use `off` or `false` for an unselected star and `on` or `true` for a selected star. Show the button only on pages users can actually add to favorites.

The star is a toggle button (`sf-button-icon appearance="toggle"`). When off, it has a quiet appearance without a fill. When on, it has a soft primary fill and a 1 px inset border. Its icon stays outlined. It has one name and tooltip, “Add to favorites,” and communicates its state through `aria-pressed`.

:::example {id="smart-components/page-header/state-star" label="Favorite star off and on"}
:::

## Behavior

### Sticky header

`sticky` • off by default • [reference](#attributes)

Set `sticky` to keep the header at the top of its scrolling workspace, with half a spacing step above and below. As content scrolls underneath, the header gains a raised surface and shadow. The breadcrumb trail collapses, leaving the title row visible.

### Expressive header

`expressive` • [reference](#attributes)

Use `expressive` for a light primary tint that fades toward the bottom. Headers narrower than 30rem keep their plain appearance. Set `data-sf-style="expressive"` on the root or a container to enable this treatment for all headers inside it, or `data-sf-style="strict"` to disable it.

### Page placement and action sizes

Size buttons in `actions` to match the page’s other controls. Beside `sf-input--size-1` fields, use size 1 buttons (`size="1"` on a smart button or `sf-button--size-1` on a class-based button). Give icon-only buttons an accessible name with the appropriate attribute: `label` on `<sf-button-copy>` or `aria-label` on a class-based button.

The header provides no outer padding. Place it inside the same padded page container as the rest of the content. Otherwise the trail, title, and actions sit flush against the window edges.

```html
<main class="p-4 flex flex-col gap-3">
  <sf-header-page heading="Solution settings">
    <sf-breadcrumbs slot="path">…</sf-breadcrumbs>
    <sf-button-copy slot="actions" value="https://larena.test/admin/solutions/42" icon="link" text="Copy link" label="Copy page link" size="1"></sf-button-copy>
  </sf-header-page>
  <form>…</form>
</main>
```

### Favorites

`star`, `sf-header-page-toggle` event • [reference](#attributes)

Activating the star emits the cancelable `sf-header-page-toggle` event. Its `event.detail.on` property contains the state the user requested. By default the component then toggles `star`. If a server stores favorites, cancel the event, wait for the response, and set `star` from that response. The star will then reflect the saved state.

:::example {id="smart-components/page-header/favourite" label="Server-backed favorites" preview=sandbox log="sf-header-page-toggle" log_open=true}
:::

If the same page appears in the admin menu’s favorites, call `refresh()` on `<sf-admin-menu>` after the server responds to reload the menu’s favorites.

## Accessibility

- The header supplies the page’s `h1`. Avoid adding a second `h1` to the page.
- The star is a toggle in the normal `Tab` order with `aria-pressed`. Its label describes the action, “Add to favorites” or “Remove from favorites.” `Enter` and `Space` toggle it.
- Focus follows the markup order: trail, star, then actions. Give icon-only action buttons an `aria-label`.
- Give the trail an accessible name, such as `aria-label="Breadcrumb"`.

## Reference

### Attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `heading` | String | Empty | — | The application page title at heading step 4 (20/24). This is an exception to the step 6 h1 in C21 (C161 (2)). A website page retains its own h1. |
| `heading-level` | Integer | `1` | 1 to 6 | The heading element level. Use the default `h1` for the page title or `2` for a header embedded in a page with its own `h1`, such as a conversation. Only the tag changes. The appearance stays at heading step 4. |
| `description` | String | Empty | — | Secondary text below the title at text step `1/3` (12/16, making the title and description together step `1`). In a conversation, it indicates whether the other person is online. An empty value omits the line. |
| `count` | String | Empty | — | Record count formatted by the host, such as 448 or approximately 1,200, for a page without a table footer. List pages show totals in their table footer (C161 (6)). An empty value hides the count. |
| `level` | String | `site` | `site`, `install` | Use `install` for a page shared by all sites. |
| `expressive` | Boolean | False | — | Adds a rounded, padded background in primary tone 50 at opacity 16 (24 in dark mode), fading toward the bottom. Below 30rem the header stays plain. Off by default. Use `data-sf-style="expressive"` or `data-sf-style="strict"` on an ancestor to enable or disable the treatment for its headers. |
| `overflow` | String | `more` | `more`, `wrap` | When space runs out (C155 (7), C161 (4)), `more` keeps one row and moves trailing actions into the ⋯ menu according to `priority` when set. Priority 1 is highest. Pinned actions, the primary filled action, and pressed toggles stay visible. With `wrap`, actions flow onto additional lines. |
| `sticky` | Boolean | False | — | Pins the header to the top of the nearest scrolling workspace, or the window, with half a spacing step above and below the row. At the top the header stays flat. As content scrolls underneath, it gains elevation (C20) and hides the trail (host state `data-scrolled`). Off by default (C161 (7)). |
| `star` | Boolean | False | — | Omit the attribute to hide the star. Use `false` or `off` for an unselected star and `true` or `on` for a selected star. |

#### Shared component attributes

| Attribute | Type | Default | Values | Description |
|:---|:---|:---|:---|:---|
| `template` | String | `default` | — | Rendering template name. `default` selects the built-in template. |
| `root-class` | String | Empty | — | Additional CSS classes for the rendered element. |
| `root-style` | String | Empty | — | Custom styles for the rendered element, such as `max-width: 20rem`. |

Each attribute has a corresponding camelCase element property, such as `iconStart` for `icon-start`. The property for `template` is `templateName`.

### Methods

There are no public methods.

### Events

Events fire on the element itself and bubble. Event names use verbs from the [shared vocabulary](/en/guide/smart-components/names/). See [Component model](/en/guide/smart-components/model/#base-interface) for shared base element events.

| Event | `detail` | When it fires |
|:---|:---|:---|
| `sf-header-page-toggle` | `{ on: boolean }` | The user activates the star to request adding the page to favorites (`on`) or removing it (`off`). An application that handles the request cancels the event and sets `star` itself. |

### About this component

| | |
|:---|:---|
| Tag | `<sf-header-page>`, contract `smart.header-page` version `1.12.0` |
| Distribution | Framework release `ui-da57c86bfa12` |
| [Readiness](/en/guide/smart-components/quality/#component-readiness) | Trial component. It has been documented and tested in its own scenario. It has yet to be tested in products and may change in future releases. |
| Before the code loads | A block skeleton reserves space while the component code loads (the server writes `data-sf-skeleton="block"`). See [The box before code loads](/en/guide/smart-components/first-paint/#space-reserved-before-code-loads). |
| Accessibility | The component supplies its own name and has no dedicated screen reader role. Use `Tab` to reach the star and actions, and `Enter` or `Space` to toggle the star. |
| Source | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/header-page` |
| Class rule | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-header-page` |

## See also

- [Admin menu](/en/sets/admin/admin-menu/) — admin navigation beside the page header.
- [Breadcrumbs](/en/smart/navigation/breadcrumbs/) — the page trail for the `path` slot.
- Recipes: [Admin shell](/en/recipes/navigate/admin-frame/), [Record details](/en/recipes/edit/record-card/), [Dashboard with tiles](/en/recipes/notify/dashboard/), [Empty section and first action](/en/recipes/progress/empty-state/), [Record list](/en/recipes/find/resource-list/), [Settings form](/en/recipes/edit/settings-form/).
