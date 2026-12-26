---
title: "Empty state and first action"
description: "Explain an empty section, an unsuccessful search, or a failed load. Show the reason and the next action."
---

# Empty state and first action

An empty state is the first thing users see in a new section. Explain why the section is empty and offer one action to get started, such as Add product, Create site, or Invite member. Other reasons for an empty screen include data still being prepared, a filter with no matches, a lost connection, a failed request, and insufficient permissions. Each needs its own message and action.

## Example

Click Add product. The first product appears, and the heading gains a count and its own Add product button. Start over restores the empty state.

:::example {id="recipes/empty-state/overview" label="First product" preview=sandbox log_console=true log_open=false}
:::

## When to use it

| Reason | `kind` | Action |
|:---|:---|:---|
| No records yet | `no-data` | Offer one primary action to create the first record. |
| First visit to a section | `first-use` | Explain the section and offer one action, such as Create first site. |
| Data is being prepared | `processing` | Explain what is happening and how long it will take. No action is needed. |
| No filter or search matches | `nothing-found` | Offer Reset filters or Show all. |
| No connection | `offline` | Explain what to check and offer Retry. |
| Data failed to load | `error` | The component supplies Retry. |
| Access denied | `no-access` | Offer Request access if applicable, or omit the action. |

A full-section empty state uses size `2` inside a border where the list will appear. Use `1/2` in panels and tables, or a single row (`layout="inline"`) in dropdowns and search.

## States

Match the message to the cause. For a first visit, explain the section and offer one action. While preparing data, explain what is happening and how long to wait. For no matches, suggest how to adjust the search. For a lost connection, say what to check. A load failure displays an alert with Retry.

:::example {id="recipes/empty-state/states" label="States" preview=sandbox}
:::

## On phones

On phones, place the empty state below the heading and make its action button full width. Open the example full screen and select a phone viewport.

:::example {id="recipes/empty-state/phone" label="Phone" preview=sandbox}
:::

## Density

Use compact density for admin empty states. Setting `data-sf-density="compact"` reduces the illustration, text, and button by one size step.

:::example {id="recipes/empty-state/density" label="Density" preview=sandbox}
:::

## Building blocks

| Part | Component | Configuration |
|:---|:---|:---|
| Section heading | [Page header](/en/smart/composite/page-header/) | Omit `count` and the `actions` button while there are no records. Put the only action in the empty state. |
| Empty state | [Empty state](/en/smart/feedback/empty-state/) | `kind="no-data"`, `size="2"`, `heading-level="2"`, and custom `heading` and `text` |
| First action | [Button](/en/smart/actions/buttons/) | Place in the `actions` slot using the default style. |
| Slot | Border | `radius-surface border border-outline-variant` around the space reserved for the list |
| First record | [List](/en/smart/content/list/) | Replaces the empty state. Move Add into the header. |

## Accessibility

- Use a section heading for the empty state (`heading-level`) so screen reader users can find it through heading navigation.
- Hide the decorative illustration from screen readers. Convey its meaning in the heading and text.
- Name the object in the action button, for example “Add product.”
- Move focus to the first record when it appears.

## Guidelines

:::example {id="recipes/empty-state/do-dont" label="Guidelines"}
:::

- **Offer one action.** Lead users to a single next step. Put import and help links in the text or show them after the first record is created. Avoid presenting three equally prominent buttons.
- **Identify the cause.** If a filter hides all products, explain that and offer to reset the filter. Saying “No products yet” can make users think their products disappeared.
- **Show the button once.** Keep Add in the empty state until the first record appears, then move it into the header.
- **Distinguish errors from empty results.** Use `kind="error"` with Retry when data fails to load. Reserve “No results” for a successful search without matches.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Empty state and first action, release ui-1ed6b6c9a040.
Rules:
1. Choose kind by cause: no-data for no records, first-use for a first visit with one Create action, processing when data is being prepared (explain what is happening and how long to wait, without an action), nothing-found for no filter or search matches, offline for a lost connection (Retry and automatic retry), error for a load failure (the component supplies Retry), and no-access for insufficient permissions.
2. In an empty section, put sf-empty-state size="2" heading-level="2" inside radius-surface border border-outline-variant where the list will appear. Use size="1/2" in a panel and layout="inline" in a dropdown.
3. Use one action in slot="actions": the default sf-button style for no-data, or appearance="outline" scheme="on-surface" with Reset filters for nothing-found.
4. When there are no records, sf-header-page has no count or visible actions. Move Add to the header after the first record appears. Because sf-header-page reads slots at startup, include the header button in the initial markup inside <div slot="actions" hidden> when updating without a reload. Remove hidden to show it. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Products">
      <sf-breadcrumbs slot="path" aria-label="Page path" items='[{"label":"Store","href":"/shop/"},{"label":"Products"}]'></sf-breadcrumbs>
    </sf-header-page>
    <div class="flex flex-col items-cross-center p-y-4 radius-surface border border-outline-variant">
      <sf-empty-state kind="no-data" size="2" heading-level="2" heading="No products yet" text="Add your first product to start taking orders.">
        <sf-button slot="actions" icon-start="add" text="Add product" href="/shop/products/new/"></sf-button>
      </sf-empty-state>
    </div>
  </div>
</div>
```

## See also

- [Record list](/en/recipes/find/resource-list/) for an empty search result.
- [Filters in a drawer](/en/recipes/find/filter-drawer/) for an empty filtered list.
