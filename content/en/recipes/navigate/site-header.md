---
title: "Site header"
description: "Keep the logo, sections, search, language, theme, and cart in one row. On phones, move section links into a menu."
---

# Site header

A single row for the logo, sections, and tools shows visitors where they are and lets them navigate, search, or change the language and theme. On phones, section links move into a menu while search and the cart remain in the header.

## Example

Try the pump store header. The arrow beside Catalog opens its subsections. Use the search button or ⌘K / Ctrl+K to search for a pump. Turn on Search unavailable and open search to see the error inside the dialog. The rest of the header remains usable.

:::example {id="recipes/site-header/overview" label="Aquabur store" preview=sandbox log="sf-menu-navigate sf-search-navigate sf-language-change" log_console=true log_open=false}
:::

## When to use it

| Context | Use |
|:---|:---|
| A website, store, documentation site, or portal | Use this recipe |
| An application divided into sections, such as an admin interface or account area | Use the Admin application shell recipe for a sidebar on the left. |
| More than seven top-level sections | Set `overflow="more"` on the menu. Items that do not fit move under More, but the section containing the current page stays in the row. |
| Single-language site | Omit the language selector. |
| Site without a store | Omit the cart. Keep search, language, and theme. |

## States

:::example {id="recipes/site-header/states" label="Header states" preview=sandbox}
:::

Handle a search failure inside the search dialog. Turn on Search unavailable in the first example, then open search.

## On phones

Open the example at phone width. Sections and the language selector move behind the menu button. The row keeps search, theme, cart, and ☰, in that order. On tablets and desktops, language sits between search and theme. Use a menu button for language (`mode="menu"`). Place it in the header’s `tools` slot with `hidden sm:inline-flex` and add a second language selector in the menu’s `actions` slot with `sm:hidden`. The site chooses the side for the menu button. The default is left. In this store it goes last on the right, after the cart. The drawer opens from the button’s side, with its close button in the same position.

:::example {id="recipes/site-header/phone" label="Menu button on the left or right" preview=sandbox}
:::

## Density

Sites use regular density. For a narrow catalog or documentation header, apply compact density to the header container.

:::example {id="recipes/site-header/density" label="Regular and compact" preview=sandbox}
:::

## Writing the message

- Use section names that match the page names, such as “Catalog,” “Delivery,” and “Contact.”
- Say what visitors can search for, for example “Find a pump, filter, or article.”
- Name icon-only buttons for screen readers, such as “Search” or “Cart.” Explain the cart count with a label such as “items in cart.”
- Make clear that a failure is limited to search, for example “Search is unavailable. Try again later.”

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Header | [Site header](/en/smart/composite/site-header/) | Use the `brand`, `nav`, and `tools` slots. For a store, set `menu-placement="inline-end"`. |
| Logo | Link | Place in `slot="brand"` and link to the home page. |
| Sections | [Menu](/en/smart/navigation/menu/) | Set `orientation="horizontal"` and `appearance="navigation"`. Use a panel opened by an arrow for subsections and `current` for the active item. |
| Tools | [Icon button](/en/smart/actions/icon-buttons/) and [Language](/en/smart/navigation/language/) | In the `tools` slot, place search, language, theme, and cart in that order. Put the menu button last, with `gap-1/3` between controls. |
| Language on phones | [Language](/en/smart/navigation/language/) | Use `sm:hidden` in the `actions` slot to put language in the ☰ menu with sections. The header-row language selector uses `hidden sm:inline-flex`. |
| Theme | [Icon button](/en/smart/actions/icon-buttons/) | `theme-cycle` uses one button to cycle through the opposite of the visible theme, the other theme, and the system preference. |
| Search | [Search](/en/smart/composite/search/) | Use the `sf-search` dialog with data supplied through `provider`. Shortcut: ⌘K / Ctrl+K. |

## Accessibility

Keyboard navigation:

1. Tab visits the logo, sections, search, language, theme, and cart. On phones, language appears in the ☰ menu. A section with children has a link and a separate arrow button.
2. Press Enter or Space on the arrow to open its panel. Escape closes the panel and returns focus to the arrow.
3. ⌘K / Ctrl+K opens search from anywhere. Escape clears the query and a second Escape closes the dialog.
4. On phones the menu button indicates whether the drawer is expanded. The drawer contains focus. Its close button dismisses it and returns focus to the opener.

| Role | Screen reader announcement | Source |
|:---|:---|:---|
| Current section | “Catalog, current page” | Menu `current` state |
| Cart | “Cart, 2 items in cart” | `aria-label` and `badge-label` |
| Theme | “Theme: light. Activate for dark.” | `theme-cycle` |
| Language | “Site language: English” | Language selector `label` |
| Search dialog | Dialog named “Search store” | Search `label` |

## Implementation guidelines

:::example {id="recipes/site-header/do-dont" label="Implementation guidelines" preview=sandbox}
:::

- **Use one theme button.** A cycling button takes one slot and names the theme that activation will select.
- **Keep the cart at the edge.** Place search first, then page settings, then the cart as the store’s main action. The menu button follows the cart on phones.
- **Link the logo to the home page.** This removes the need for a separate Home item in the section menu.

## Copy for AI

```html
<!-- SIMAI Framework recipe “Site header”, release ui-1ed6b6c9a040.
Rules:
1. Use sf-header-site. Place the logo in slot="brand" and link it to the home page.
2. Use sf-menu orientation="horizontal" appearance="navigation" for sections and set current on the active one. For more than seven sections, set overflow="more".
3. In slot="tools", put search, language, theme, and cart in that order. On a site without a shop, use search, language, and theme. Set gap-1/3.
4. For the theme, use a single sf-button-icon theme-cycle. For language, use sf-language mode="menu" on multilingual sites.
5. On phones, move the language control into the ☰ menu. In slot="tools", wrap it in an element with class="hidden sm:inline-flex". Place a second sf-language in slot="actions" with class="sm:hidden". On tablets and desktops, the language control stays in the header row.
6. On phones, the menu button appears on the left by default. For a shop, set menu-placement="inline-end" to put it last on the right, after the cart.
7. Give icon-only buttons an aria-label and the cart count a badge-label.
8. Use sf-search with a provider. Show search errors inside the search window so the header remains usable. -->
<sf-header-site menu-placement="inline-end">
  <a slot="brand" href="/">Aquabur</a>
  <sf-menu label="Shop sections" orientation="horizontal" appearance="navigation" current="catalog" items='[{"id":"catalog","label":"Catalog","href":"/catalog/"},{"id":"delivery","label":"Shipping","href":"/delivery/"},{"id":"contacts","label":"Contact","href":"/contacts/"}]'></sf-menu>
  <span slot="tools" class="flex items-cross-center gap-1/3">
    <sf-button-icon icon="search" appearance="ghost" scheme="on-surface" aria-label="Search"></sf-button-icon>
    <span class="hidden sm:inline-flex"><sf-language languages="ru en" mode="menu" label="Site language"></sf-language></span>
    <sf-button-icon theme-cycle appearance="ghost" scheme="on-surface"></sf-button-icon>
    <sf-button-icon icon="shopping_cart" appearance="ghost" scheme="on-surface" aria-label="Cart" badge-count="2" badge-label="items in cart"></sf-button-icon>
  </span>
  <div slot="actions" class="sm:hidden"><sf-language languages="ru en" mode="menu" label="Site language"></sf-language></div>
</sf-header-site>
<sf-search label="Search the shop" placeholder="Find a pump, filter, or article"></sf-search>
```

## Where it is used

| Product | Screen |
|:---|:---|
| simai.io and SIMAI sites | Header on every page |
| Larena sites and stores | Site theme header |
| Docara | Documentation header with the menu button on the left |
| ui-effects | Effects catalog header |

## Language button

The language button combines an icon and a language code, such as “EN ▾.” On phones it moves into the ☰ menu, leaving search, theme, and cart in the narrow header.

## See also

- [Site header](/en/smart/composite/site-header/) for all header settings
- [Menu](/en/smart/navigation/menu/) for the section row and subsections
- [Search](/en/smart/composite/search/) for the search dialog and its data
