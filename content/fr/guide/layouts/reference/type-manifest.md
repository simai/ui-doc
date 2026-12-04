---
title: "Manifeste de type"
description: "Le manifeste de type définit le contrat commun à la validation, au rendu, à l’édition, à la documentation et aux outils d’IA."
---

# Manifeste de type

Le manifeste de type (`simai.composition.type-manifest`) définit le contrat utilisé par le validateur, le render, l'éditeur, la documentation et les outils d'IA.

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

- `schema` est `simai.composition.type-manifest` avec `"schema_version": 1`. Le registre de type accepte également l'identificateur `simai.composition.type-manifest.v1`.
- `category` est `layout`, `content`, `component`, ou `smart`. Les fentes utilisent la catégorie pour déterminer quels enfants ils acceptent.
- `mode` est `leaf` ou `composite`.
- `profiles` énumère les profils de documents qui permettent le type.
- `data_schema` et `props_schema` sont des schémas fermés pour les données et les paramètres.
- `presentation` liste les vues, les préréglages et les modificateurs autorisés.
- `renderer.kind` est `builtin` pour un render inclus dans le framework, `registered` pour un render fourni via le registre, ou `custom-element` pour une balise de composant Smart.
- `assets` liste les ressources à charger avec le type.

L'exemple est abrégé. Un manifeste complet définit les données complètes et les schémas de configuration et les contraintes sur les types d'enfant.
