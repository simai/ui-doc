---
title: "Component"
description: "An ordinary component enters a layout as a registered type with a manifest and a renderer."
---

# Component

An ordinary [component](/en/guide/components/what-is/) enters a layout as a **registered type**. The type manifest defines the accepted data, settings, and variants. The type renderer owns the component's HTML, so the JSON only needs to describe the node. Use a component for a button, card, field, or menu that does not need to manage complex state. For stateful elements, see [Smart components in a layout](/en/guide/layouts/building/smart-component/).

```json
{
  "id": "product-42",
  "type": "project.product-card",
  "data": {"title": "Armchair", "price": "₽12,900"},
  "presentation": {"preset": "catalog"}
}
```

To use this node, first register the manifest and renderer for `project.product-card`. See [Custom types](/en/guide/layouts/reference/custom-type/). Validation rejects an unknown property or variant before rendering. Consult the component reference for its parameters. This chapter describes its place in the tree.
