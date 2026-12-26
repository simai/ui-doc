---
title: "Forms: backgrounds and grouping"
description: "Place a form on the appropriate surface, choose a field appearance, group related fields, and size them for the expected answers."
---

# Forms: backgrounds and grouping

A form uses the background of its page, card, or drawer. Outline the fields and separate groups with headings and space. The following short form shows these rules together.

## Example

:::example {id="guide/colour/forms/page" label="Short form on a page"}
:::

Look for these details:

- The form sits directly below the page heading, with no card or separate background ([Where to place a form](#where-to-place-a-form)).
- All fields have outlines ([Choose a field appearance](#choose-a-field-appearance)).
- The gap between fields is smaller than the gap before the buttons. A single group needs no group heading ([Spacing and groups](#spacing-and-groups)).
- The code field is shorter than the name field because it expects a shorter answer ([Rows and widths](#rows-and-widths)).

## Where to place a form

Put a short, single-purpose form directly on the page. Examples include creating a project, signing in, or submitting a request. An extra card would add a border without separating the form from anything.

On a settings page, people can change sections independently. Give each section a card with its own heading. Place one set of form buttons below the last card.

:::example {id="guide/colour/forms/cards" label="Settings page with one card per section"}
:::

Drawers and dialogs already provide a containing surface. Inside them, use headings for groups and an optional divider between groups.

:::example {id="guide/colour/forms/panel" label="Form in a drawer"}
:::

On a gray sidebar or backing surface, place the form in a card. See [Surfaces](/en/guide/colour/surfaces/) for the available backgrounds.

:::example {id="guide/colour/forms/do-place" label="Form placement examples"}
:::

## Choose a field appearance

An outlined field is the default for every form. Its boundary remains visible on white, gray, and colored backgrounds.

Reserve filled fields (`appearance="filled"`) for search and filters above a table or list, on a white surface such as the page, a card, or a pop-up panel. On gray or colored surfaces the fill can blend into the background.

:::example {id="guide/colour/forms/filter" label="Filters above a table"}
:::

Use a consistent field appearance within each form.

:::example {id="guide/colour/forms/do-field" label="Choosing a field appearance"}
:::

## Spacing and groups

| Between | Gap |
|:---|:---|
| Fields in one group | `--sf-space-1` (`gap-1`) |
| Options for one question | `--sf-space-1/2` (`gap-1/2`) |
| A group heading and its first field | `--sf-space-1` |
| Two groups, or the last group and the buttons | `--sf-space-3` (`gap-3`) |
| Section cards | `--sf-space-3` (`gap-3`) |

These tokens adjust automatically with [density](/en/guide/size-and-type/density/). Give groups headings when a form contains more than one group. Leave group borders off. For a question with multiple controls, such as radio buttons, checkboxes, or parts of a date or address, use a borderless `fieldset` and put the question in its `legend`. Use a divider between groups only alongside a heading, inside a drawer, dialog, or single card.

:::example {id="guide/colour/forms/do-groups" label="Grouping fields"}
:::

## Rows and widths

Put fields on the same row only when they form one answer, such as first and last name, city and postal code, or the start and end of a range. Let field width suggest the expected answer length. Use a short field (`w-e6`, 8rem) for a postal code or other code, a medium field (`w-f6`, 16rem) for a phone number or date, and the full column for a name, email, or address. Limit the form column to `max-w-h0` (40rem). Set the width on the wrapper, for example `<div class="w-e6"><sf-input …></sf-input></div>`. Place labels above fields so readers can scan one column and labels stay in place on phones.

:::example {id="guide/colour/forms/widths" label="Rows and field widths"}
:::

:::example {id="guide/colour/forms/do-widths" label="Arranging fields in rows"}
:::

On phones, stack rows into a single column. Keep labels above fields, preserve card padding, and place buttons at the end of the form.

## Check your form

- **Placement.** Use the page, a section card, or a drawer as the form background. Place a card between the form and a gray surface. [Where to place a form](#where-to-place-a-form)
- **Fields.** Use outlines consistently. Reserve filled fields for search and filters above a table or list. [Choose a field appearance](#choose-a-field-appearance)
- **Spacing.** Use `gap-1` between fields and `gap-3` between groups and before buttons. [Spacing and groups](#spacing-and-groups)
- **Groups.** Add headings when there are multiple groups. Omit group borders and use a borderless `fieldset` for a question with multiple options. [Spacing and groups](#spacing-and-groups)
- **Width.** Match field width to the expected answer, keep columns within 40rem, and combine only parts of one answer on a row. [Rows and widths](#rows-and-widths)
- **Phones.** Use one column, labels above fields, and buttons at the end. [Rows and widths](#rows-and-widths)

## See also

- [Settings form](/en/recipes/edit/settings-form/) — a settings page recipe.
- [Surfaces](/en/guide/colour/surfaces/) — background roles.
- [Text field](/en/smart/forms/inputs/) — field appearances.
- [Card](/en/components/content/card/)
