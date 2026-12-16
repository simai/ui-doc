---
title: "Typmanifest"
description: "Das Typmanifest (`simai.composition.type-manifest`) ist der gemeinsame Vertrag für Validierung, Renderer, Editor, Dokumentation und KI."
---

# Typmanifest

Das Typmanifest (`simai.composition.type-manifest`) ist der gemeinsame Vertrag für Validierung, Renderer, Editor, Dokumentation und KI.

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

- Das Feld `schema` enthält `simai.composition.type-manifest`, ergänzt um `"schema_version": 1`. Das Typregister akzeptiert außerdem die frühere Kennung `simai.composition.type-manifest.v1`.
- `category` — `layout`, `content`, `component` oder `smart`; anhand davon werden die Plätze für Kinder freigegeben.
- `mode` — `leaf` oder `composite`.
- `profiles` — in welchen Dokumentprofilen ist der Dokumenttyp erlaubt?
- `data_schema` und `props_schema` – geschlossene Daten- und Einstellungsstrukturen.
- `presentation` — geschlossene Listen von Arten, Presets und Modifikatoren.
- `renderer.kind` — `builtin` (integriert im Framework), `registered` (registriert im Registrierdienst) oder `custom-element` (Tag eines smarten Komponenten).
- `assets` — Ressourcen, die zusammen mit dem Typ angehängt werden müssen.

Dies ist ein Beispiel für einen Lehrfall; ein echter Manifest legt vollständige Datenschemata und Konfigurationen sowie Beschränkungen für abgeleitete Typen fest.
