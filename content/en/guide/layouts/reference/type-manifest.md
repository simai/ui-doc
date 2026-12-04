---
title: "Type manifest"
description: "The type manifest defines the contract shared by validation, rendering, editing, documentation, and AI tools."
---

# Type manifest

The type manifest (`simai.composition.type-manifest`) defines the contract used by the validator, renderer, editor, documentation, and AI tools.

```json
{
  "schema": "simai.composition.type-manifest",
  "schema_version": 1,
  "type": "project.product-grid",
  "version": "1.0.0",
  "category": "component",
  "mode": "composite",
  "profiles": ["ui-layout"],
  "data_schema": {"type": "object"},
  "props_schema": {"type": "object"},
  "presentation": {"views": ["default"], "presets": ["cards"], "modifiers": []},
  "slots": {"items": {"min": 0, "max": 100}},
  "renderer": {"kind": "registered", "name": "project.product-grid"},
  "assets": ["project/product-grid"],
  "capabilities": []
}
```

- `schema` is `simai.composition.type-manifest` with `"schema_version": 1`. The type registry also accepts the legacy identifier `simai.composition.type-manifest.v1`.
- `category` is `layout`, `content`, `component`, or `smart`. Slots use the category to determine which children they accept.
- `mode` is `leaf` or `composite`.
- `profiles` lists the Document profiles that allow the type.
- `data_schema` and `props_schema` are closed schemas for data and settings.
- `presentation` lists the allowed views, presets, and modifiers.
- `renderer.kind` is `builtin` for a renderer included in the framework, `registered` for a renderer supplied through the registry, or `custom-element` for a smart component tag.
- `assets` lists the resources to load with the type.

The example is abbreviated. A full manifest defines the complete data and settings schemas and the constraints on child types.
