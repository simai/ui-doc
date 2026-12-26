---
title: "Manifest del tipo"
description: "Il manifest del tipo definisce il contratto condiviso da validatore, renderer, editor, documentazione e strumenti di IA."
---

# Manifest del tipo

Il manifest del tipo (`simai.composition.type-manifest`) definisce il contratto condiviso da validatore, renderer, editor, documentazione e strumenti di IA.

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

- `schema` vale `simai.composition.type-manifest` con `"schema_version": 1`. Il registro dei tipi accetta anche il precedente identificatore `simai.composition.type-manifest.v1`.
- `category` può essere `layout`, `content`, `component` o `smart`. Gli slot usano la categoria per stabilire quali nodi figli ammettere.
- `mode` può essere `leaf` o `composite`.
- `profiles` elenca i profili del documento che ammettono il tipo.
- `data_schema` e `props_schema` sono schemi chiusi per dati e impostazioni.
- `presentation` elenca le viste, i preset e i modificatori ammessi.
- `renderer.kind` vale `builtin` per un renderer integrato nel Framework, `registered` per uno aggiunto al registro o `custom-element` per il tag di un componente smart.
- `assets` elenca le risorse da caricare insieme al tipo.

Questo è un esempio didattico. In un manifest completo specifica gli schemi dei dati e delle impostazioni e i vincoli sui tipi dei nodi figli.
