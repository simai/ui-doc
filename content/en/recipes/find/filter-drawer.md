---
title: "Filters in a drawer"
description: "Filter a list on multiple criteria with a Filters button, a side panel of controls, a result count, and removable tags above the list."
---

# Filters in a drawer

When people combine filters such as status, shipping method, and assignee, put the controls in a side panel. Keep the list visible beside it. The panel’s action shows how many records match, and a tag above the list lets users remove each applied filter in one click.

## Example

Select Filters, choose Paid and Courier, or enter a maximum price. The panel button updates its order count. Show applies the filters and closes the panel. Use the tags above the list to clear filters individually.

:::example {id="recipes/filter-drawer/overview" label="Orders" preview=sandbox log="sf-tag-close sf-drawer-opened sf-drawer-closed" log_console=true log_open=false}
:::

## When to use it

- Users combine three or more criteria.
- The list is long and users change filters occasionally.

For one criterion with two to five values, use a [segmented control](/en/smart/actions/segmented/) above the list, as in [Record list](/en/recipes/find/resource-list/). Use a saved view in [Data view](/en/sets/view/table/) for a filter combination that users save and reuse.

## States

Applied filters remain visible when the drawer closes: the button reads “Filters · 2,” and each condition has a removable tag. If no items match, show an empty state with a “Reset filters” button. The apply button is busy while the list updates.

:::example {id="recipes/filter-drawer/states" label="States" preview=sandbox}
:::

## On phones

On phones, display Filters as an icon beside search. Open the drawer from the bottom at full width and place applied filter tags below search. Open the example full screen and select a phone width.

:::example {id="recipes/filter-drawer/phone" label="Phone" preview=sandbox}
:::

## Density

Admin filters use compact density. `data-sf-density="compact"` reduces drawer checkboxes, switches, and buttons by one size.

:::example {id="recipes/filter-drawer/density" label="Density" preview=sandbox}
:::

## Components

| Part | Component | Configuration |
|:---|:---|:---|
| Search | [Text field](/en/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| Filters button | [Button](/en/smart/actions/buttons/) | `appearance="outline"`, `scheme="on-surface"`, `icon-start="filter_list"`, `data-drawer="toggle"`. Point `aria-controls` to the panel’s `id`. |
| Panel | [Drawer](/en/smart/overlays/drawer/) | `modal="false"` `placement="inline-end"` `size="1/2"`, `heading="Filters"` |
| Multiple values per criterion | [Checkbox](/en/smart/forms/checkbox/) | Inside a `fieldset` with a `legend` |
| One value per criterion | [Radio buttons](/en/smart/forms/radio/) | Inside a `fieldset` with “Any” as the first option |
| Price range | [Range slider](/en/smart/forms/range-slider/) | Set `field` and `label="Price, ₽"` in a `measure-narrow` block. The minimum and maximum fields share the width equally beneath the track, including in the full-width phone panel. Put the unit in the label and set `lower-label` and `upper-label`. |
| Panel actions | [Button](/en/smart/actions/buttons/) | “Show N orders” uses the default variant and updates after each choice. Reset uses `appearance="ghost"` and `scheme="on-surface"`. |
| Applied filters | [Tag](/en/smart/content/tags/) | `kind="default"` and `closable`, with the condition name in `close-label`. Follow with Clear all using `appearance="ghost"` and `size="1/2"`. |
| No matches | [Empty state](/en/smart/feedback/empty-state/) | In the list’s `empty` slot, use `kind="nothing-found"` and a “Reset filters” action. |

## Accessibility

- The Filters button identifies its drawer through `aria-controls` and states the number of active conditions: “Filters, 2 selected.”
- The drawer is a dialog named “Filters.” `Escape` closes it and returns focus to the button.
- Group conditions in a `fieldset` with a `legend`.
- Name both price handles and both inputs: “Minimum price” and “Maximum price.”
- Give each remove button a name such as “Remove: Paid.” Announce the number of matching orders after applying filters.

## Implementation guidelines

:::example {id="recipes/filter-drawer/do-dont" label="Implementation guidelines"}
:::

- **Keep applied filters visible.** Tags above the list explain why fewer records appear.
- **Show the result count before applying filters.** “Show 3 orders” previews the result. “No orders” tells the user that applying the filters would return an empty list.
- **Distinguish the actions.** Make Show the primary action and Reset a subdued secondary action.
- **Keep the list visible.** A nonmodal drawer (`modal="false"`) leaves the list visible beside it without a backdrop.

## Copy for AI

```html
<!-- SIMAI Framework recipe: Filters in a drawer, release ui-1ed6b6c9a040.
Rules:
1. Use sf-drawer modal="false" placement="inline-end" size="1/2" heading="Filters". Open it with sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" data-drawer="toggle" aria-controls="<panel ID>".
2. For multiple allowed values, use sf-checkbox controls in a fieldset with a legend. For one value, use sf-radio in a fieldset with “Any” first.
3. At the end of the panel, show “Show N records” in the default variant. Update N after each selection. At zero, show “No records.” Use “Reset” with appearance="ghost" scheme="on-surface". Avoid the generic label “Apply.”
4. Above the list, show applied filters with sf-tag kind="default" closable and a distinct close-label, followed by “Clear all” using sf-button appearance="ghost" scheme="on-surface" size="1/2". Omit the row when no filters apply.
5. For no matches, use sf-empty-state slot="empty" kind="nothing-found" with a “Reset filters” action.
6. The drawer may move its content. Locate fields when handling the event and attach listeners to document.
7. Use sf-slider-range field label="Price, ₽" lower-label="Minimum price" upper-label="Maximum price". Set class="measure-narrow" on the containing block to show both fields below the track in any panel, including at full phone width. Put the unit in the label rather than suffix. Represent a restricted range with a tag such as “up to ₽5,000.” -->
<div data-sf-overlay-container data-sf-density="compact">
  <div class="flex flex-wrap gap-2 items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="Order number or customer" aria-label="Search orders"></sf-input>
    <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filters" data-drawer="toggle" aria-controls="orders-filters"></sf-button>
  </div>
  <div class="flex flex-wrap gap-1 items-cross-center" role="group" aria-label="Selected filters">
    <sf-tag kind="default" closable text="Paid" close-label="Remove the Paid filter"></sf-tag>
    <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="Clear all"></sf-button>
  </div>
  <sf-list id="orders" label="Orders">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="No orders match these filters."></sf-empty-state>
  </sf-list>
  <sf-drawer id="orders-filters" modal="false" placement="inline-end" size="1/2" heading="Filters">
    <form id="filters-form" class="flex flex-col gap-3">
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">Status</legend>
        <sf-checkbox name="status" value="new" label="New"></sf-checkbox>
        <sf-checkbox name="status" value="paid" label="Paid" checked></sf-checkbox>
      </fieldset>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">Shipping</legend>
        <sf-radio name="delivery" value="any" label="Any" checked></sf-radio>
        <sf-radio name="delivery" value="courier" label="Courier delivery"></sf-radio>
      </fieldset>
      <div class="measure-narrow"><sf-slider-range label="Price, ₽" min="0" max="20000" step="500" value="0,20000" field lower-label="Minimum price" upper-label="Maximum price" name="price"></sf-slider-range></div>
      <div class="flex flex-wrap gap-2">
        <sf-button id="filters-apply" text="Show 3 orders"></sf-button>
        <sf-button id="filters-clear" appearance="ghost" scheme="on-surface" text="Reset"></sf-button>
      </div>
    </form>
  </sf-drawer>
</div>
```

## See also

- [Record list](/en/recipes/find/resource-list/) — filter on one criterion
- [Empty section and first action](/en/recipes/progress/empty-state/)
