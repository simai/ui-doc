---
title: "Manifiesto de tipo"
description: "El manifiesto de tipo (`simai.composition.type-manifest`) es el contrato compartido por la validación, el renderizador, el editor, la documentación y la IA."
---

# Manifiesto de tipo

El manifiesto de tipo (`simai.composition.type-manifest`) define el contrato que comparten la validación, el renderizador, el editor, la documentación y la IA.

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

- `schema`: `simai.composition.type-manifest` con `"schema_version": 1`. El registro también acepta la etiqueta anterior `simai.composition.type-manifest.v1`.
- `category`: `layout`, `content`, `component` o `smart`. Los slots utilizan la categoría para admitir nodos hijos.
- `mode`: `leaf` o `composite`.
- `profiles`: perfiles de documento en los que se admite el tipo.
- `data_schema` y `props_schema`: esquemas cerrados de datos y ajustes.
- `presentation`: listas cerradas de vistas, preajustes y modificadores.
- `renderer.kind`: `builtin` (integrado en el Framework), `registered` (inscrito en el registro) o `custom-element` (etiqueta de un componente inteligente).
- `assets`: recursos necesarios al utilizar el tipo.

Este es un ejemplo didáctico. Un manifiesto real especifica los esquemas completos de datos y ajustes y las restricciones sobre los tipos de los hijos.
