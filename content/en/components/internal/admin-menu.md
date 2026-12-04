---
title: "Admin Menu foundation"
description: "Style the side navigation of an admin application, including panels, menu items, and compact mode."
profile: reference
---

# Admin Menu foundation

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

The side navigation in an admin application lets users browse sections by icon, open nested panels, find an item by name, collapse the menu to a narrow strip, and reveal items that do not fit on screen. For a complete menu with search and settings, use the [Admin menu smart component](/en/sets/admin/admin-menu/). For site navigation, use [Menu](/en/components/navigation/menu/).

## Example

:::example {id="components/admin-menu/overview" label="Admin menu"}
:::

## Markup

The example above shows the minimum markup. The root, `<aside class="sf-admin-menu">`, contains an `sf-admin-menu-panel`. Inside the panel are the `sf-admin-menu-head` header, `sf-admin-menu-search` search area, `sf-admin-menu-section sf-admin-menu-main` navigation section, and `sf-admin-menu-bottom` footer.

- Give the `sf-admin-menu` root the `flex` utility and an `aria-label`. Apply `flex flex-col` to the panel. The component sets the panel width.
- Inside the `sf-admin-menu-head` header, put the icon and title in `sf-admin-menu-head-container`.
- Use a `<nav>` with an `aria-label` for each section. Place the items in a `<ul class="p-0 m-0">` list, each inside `<li class="sf-admin-menu-item-wrap flex flex-col">`.
- Use a link or button with `sf-admin-menu-item flex items-cross-center` for each item. Inside its `sf-admin-menu-item-container`, place an `sf-icon` and a label in a `<span>`. To show a count, add a [badge](/en/components/feedback/badges/) after the container.
- Use `sf-admin-menu-bottom` to keep items such as settings at the bottom of the panel.

## Variants

### Nested panel

For a nested panel, add a second `sf-admin-menu-panel` with the `sf-admin-menu-panel-sub` class, an `sf-admin-menu-main-sub` section, and an `sf-admin-menu-back-button` in the header. A closed panel sits beyond the menu edge. The application adds the `open` class to show it and removes the class to hide it. A `button[data-menu="name"]` opens the matching `section[data-panel="name"]`. When activated, the script switches the panel between `inline-end-full` and `inline-end-0`.

:::example {id="components/admin-menu/submenu" label="Nested section panel"}
:::

### Compact mode

The `small` class narrows the panel to a column of icons, hides the item labels, and centers the header. A button with the `data-admin-menu-toggle` attribute toggles compact mode. Give each item an `aria-label` so it has an accessible name when its visible label is hidden.

:::example {id="components/admin-menu/compact" label="Standard and compact panels"}
:::

### Limited height

If the shell constrains the menu height, apply `h-full` to both the root and the panel. The script keeps the items that fit and puts the rest behind an “Expand” control. Activating it shows all items in a scrollable panel and changes the label to “Collapse.” In a container that grows with its content, all items are visible.

:::example {id="components/admin-menu/overflow" label="Menu with limited height"}
:::

## States

The component highlights items on hover and press. Applying the `disabled` class or attribute removes the hover highlight but does not dim the item. Prefer hiding unavailable items.

### Current section

The `active` class highlights the current section with a background color. Add `aria-current="page"` to its link.

:::example {id="components/admin-menu/state-current" label="Current section"}
:::

## Accessibility

- Use an `<aside>` with an `aria-label` for the root and a `<nav>` with an `aria-label` for each section.
- Add both `aria-current="page"` and the `active` class to the current item.
- Hide icons from assistive technology with `aria-hidden="true"`. In compact mode, give each item an accessible name using `aria-label`.
- Name a nested panel’s opening button after the section it opens. Name the back button after its destination.
- Use native links and buttons for items. Tab moves between them, and Enter activates them.

## JavaScript

The script automatically handles every `.sf-admin-menu`, including menus added later. It skips roots inside the `<sf-admin-menu>` smart component. It connects menu items to nested panels, toggles compact mode, and recalculates which items fit when the height changes. The script emits no events.

`SF.AdminMenu.init(scope)` initializes menus inside `scope`. The component registers the `AdminMenu` class. `SF.Loader` is available by the time `window` receives `sf-loader-init`. Call `SF.Loader.ready('AdminMenu', callback)` to run `callback` once the script has loaded.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('AdminMenu', () => {
  SF.AdminMenu.init(document.querySelector('#app-shell'));
}));
```

## Classes

| Part | Classes |
|:---|:---|
| Block | `sf-admin-menu` |
| Parts | `sf-admin-menu-back`, `sf-admin-menu-back-button`, `sf-admin-menu-bottom`, `sf-admin-menu-divider`, `sf-admin-menu-head`, `sf-admin-menu-head-container`, `sf-admin-menu-item`, `sf-admin-menu-item-container`, `sf-admin-menu-item-icon`, `sf-admin-menu-item-placeholder`, `sf-admin-menu-item-segment`, `sf-admin-menu-item-settings`, `sf-admin-menu-item-wrap`, `sf-admin-menu-main`, `sf-admin-menu-main-sub`, `sf-admin-menu-panel`, `sf-admin-menu-panel-search`, `sf-admin-menu-panel-sub`, `sf-admin-menu-search`, `sf-admin-menu-search-field`, `sf-admin-menu-search-group-head`, `sf-admin-menu-search-keys`, `sf-admin-menu-search-mark`, `sf-admin-menu-search-results`, `sf-admin-menu-search-results-area`, `sf-admin-menu-search-row`, `sf-admin-menu-search-skeleton`, `sf-admin-menu-search-toggle`, `sf-admin-menu-section` |

The classes and variables come from the release CSS and are updated with each release.

## Variables

The component reads these variables, and modifiers set their values. The table shows how they affect its appearance. Variable names and definitions are internal and can change. Use shared tokens to customize a project’s appearance. To change the presentation of a smart component more extensively, customize its template. See [Component variables](/en/guide/components/what-is/#component-variables). The table lists defaults from the base rule (`.sf-admin-menu`). Where there is no base value, only modifiers set the variable.

| Variable | Default | Controls |
|:---|:---|:---|
| `--sf-admin-menu-item--background-color` | Set by modifiers only, for example `.sf-admin-menu-item:not(:disabled):not(.disabled):hover`: `var(--sf-secondary-container-hover)` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-item--border-color` | Set by modifiers only, for example `.sf-admin-menu-item-segment:not(.disabled):hover .sf-admin-menu-item`: `var(--sf-transparent)` | `border-color` |
| `--sf-admin-menu-item--border-end-end-radius` | Set by modifiers only, for example `.sf-admin-menu-item.segment-start`: `0` | `border-end-end-radius` |
| `--sf-admin-menu-item--border-end-start-radius` | Set by modifiers only, for example `.sf-admin-menu-item.segment-middle`: `0` | `border-end-start-radius` |
| `--sf-admin-menu-item--border-start-end-radius` | Set by modifiers only, for example `.sf-admin-menu-item.segment-start`: `0` | `border-start-end-radius` |
| `--sf-admin-menu-item--border-start-start-radius` | Set by modifiers only, for example `.sf-admin-menu-item.segment-middle`: `0` | `border-start-start-radius` |
| `--sf-admin-menu-item--mask-size` | Set by modifiers only, for example `.sf-admin-menu-item-wrap.settings-on:hover .sf-admin-menu-item.settings-active`: `calc(var(--sf-space-7) * 2)` | `mask-image` |
| `--sf-admin-menu-item-container--color` | Set by modifiers only, for example `.sf-admin-menu-item:not(:disabled):not(.disabled):hover .sf-admin-menu-item-container`: `var(--sf-on-secondary-container)` | `color` |
| `--sf-admin-menu-item-segment--background-color` | Set by modifiers only, for example `.sf-admin-menu-item-segment:not(.disabled):hover`: `var(
                    --sf-secondary-container-hover
    )` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-main--padding-inline-end` | Set by modifiers only, for example `.sf-admin-menu-main.open`: `0` | `margin-inline-end`, `padding-inline-end` |

## See also

- [Menu](/en/components/navigation/menu/)
- [Admin menu smart component](/en/sets/admin/admin-menu/)
