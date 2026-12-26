---
title: "Slots and order"
description: "Slots determine where child nodes can go and the order in which they render."
---

# Slots and order

Slots specify where a node can accept children and in what order they appear. The same mechanism lets you organize a page into named regions.

## What is a slot?

A **slot** is a named location in a node that can hold child nodes. The type manifest declares the available slots. When authoring a Document, look up the slot names in the manifest. The rendered HTML does not define them.

The following example creates two columns, each containing a paragraph:

```json
{
  "id": "grid",
  "type": "layout.columns",
  "props": {"columns": 2},
  "slots": {"columns": [
    {"id": "left", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "Filters"}]}},
    {"id": "right", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "Products"}]}}
  ]}
}
```

A simple container usually needs only `default`. The `layout.columns` type uses the `columns` slot, where each child represents one column. To place multiple nodes in one column, group them in a `layout.section`. See [Built-in types](/en/guide/layouts/introduction/levels/#built-in-types).

## Order

**The order of the slot array is the display order.** There is no separate sort field. The same sequence determines DOM order, reading order, and keyboard navigation order.

## Slot rules

The manifest describes each slot with these settings:

- `min` and `max` specify how many children it accepts.
- `types` lists the permitted types. For example, `layout.regions` accepts only `layout.region`.
- `categories` lists the permitted type categories: `layout`, `content`, `component`, and `smart`.

A `leaf` type has no slots. Headings and paragraphs are leaves and cannot contain child nodes. A `composite` type declares slots.

Validation reports the following codes:

| Code | Cause |
|:---|:---|
| `slot_unknown` | The manifest has no slot with this name. |
| `slot_cardinality` | The number of children is outside the allowed range. |
| `slot_required` | A required slot is missing. |
| `slot_child_type_forbidden` | The slot does not accept this child type. |
| `slot_child_category_forbidden` | The slot does not accept this child's category. |
| `leaf_slots_forbidden` | A leaf node has slots. |

## Page regions

Use `layout.regions` and `layout.region` for persistent page areas such as a header, main content, sidebar, and footer.

```json
{
  "id": "shell",
  "type": "layout.regions",
  "slots": {"regions": [
    {"id": "top", "type": "layout.region",
     "props": {"name": "header", "landmark": "banner", "sticky": true}, "slots": {"default": []}},
    {"id": "body", "type": "layout.region",
     "props": {"name": "main", "landmark": "main", "placement": "center"}, "slots": {"default": []}},
    {"id": "side", "type": "layout.region",
     "props": {"name": "aside", "landmark": "complementary", "placement": "end", "label": "Related"},
     "slots": {"default": []}},
    {"id": "bottom", "type": "layout.region",
     "props": {"name": "footer", "landmark": "contentinfo"}, "slots": {"default": []}}
  ]}
}
```

The following settings determine how regions work:

- **The author chooses the region name.** Names like `header`, `main`, and `aside` are examples. **The `landmark` sets the semantics.** The renderer maps `banner` to `<header>`, `navigation` to `<nav>`, `main` to `<main>`, `complementary` to `<aside>`, `contentinfo` to `<footer>`, `region` to `<section>`, and `none` to `<div>`.
- **Use `placement` to position the region.** In a wide enough container, `start`, `center`, and `end` sit side by side. A `block` region spans the entire row. The columns follow the logical direction and mirror in right-to-left layouts.
- **A region can restrict its content.** Use `accepts` for permitted categories and `min_items` and `max_items` for the number of items.
- **Validation checks accessibility.** A Document can have at most one main region. Repeated landmarks of the same kind require distinct labels. The `banner`, `main`, and `contentinfo` landmarks are allowed only outside `layout.page` and outside other landmarks. A region with `landmark: "region"` requires a `label`.

`SF.Composition.describeRegions()` returns a fingerprint of each region's subtree. A product can use this to rebuild only what depends on a changed region.

## See also

- [Built-in types](/en/guide/layouts/introduction/levels/#built-in-types) lists the built-in types and their slots.
- [Insertion rules](/en/guide/layouts/building/recipe-templates-and-variants/#insertion-rules) explains how to fill template insertion points.
- [Where to find the specification](/en/guide/layouts/reference/specification/) covers the Composition Regions package.
