---
title: "Manifesto de tipo"
description: "O manifesto de tipo (`simai.composition.type-manifest`) é o contrato compartilhado pela validação, pelo renderizador, pelo editor, pela documentação e pela IA."
---

# Manifesto de tipo

O manifesto de tipo (`simai.composition.type-manifest`) define o contrato usado pela validação, pelo renderizador, pelo editor, pela documentação e pela IA.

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

- `schema`: `simai.composition.type-manifest` com `"schema_version": 1`. O registro de tipos também aceita a etiqueta anterior `simai.composition.type-manifest.v1`.
- `category`: `layout`, `content`, `component` ou `smart`. Os slots usam a categoria para determinar quais filhos aceitar.
- `mode`: `leaf` ou `composite`.
- `profiles`: perfis de documento que aceitam o tipo.
- `data_schema` e `props_schema`: esquemas fechados de dados e configurações.
- `presentation`: listas fechadas de visualizações, predefinições e modificadores.
- `renderer.kind`: `builtin` (integrado ao Framework), `registered` (no registro) ou `custom-element` (tag de um componente inteligente).
- `assets`: recursos que devem ser carregados junto com o tipo.

Este é um exemplo didático. Um manifesto real fornece esquemas completos dos dados e configurações e limita os tipos dos filhos.
