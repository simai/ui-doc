---
title: "类型清单"
description: "类型清单（`simai.composition.type-manifest`）是校验器、渲染器、编辑器、文档和 AI 共用的契约。"
---

# 类型清单

类型清单（`simai.composition.type-manifest`）是校验器、渲染器、编辑器、文档和 AI 共用的契约。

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

- `schema`：`simai.composition.type-manifest`，与 `"schema_version": 1` 配合使用。类型注册表也接受旧标识 `simai.composition.type-manifest.v1`。
- `category`：`layout`、`content`、`component` 或 `smart`。插槽根据类别限制允许的子节点。
- `mode`：`leaf` 或 `composite`。
- `profiles`：允许使用此类型的文档配置。
- `data_schema` 和 `props_schema`：封闭的数据和设置模式。
- `presentation`：外观、预设和修饰项的封闭列表。
- `renderer.kind`：`builtin`（框架内置）、`registered`（已在注册表中注册）或 `custom-element`（智能组件标签）。
- `assets`：使用该类型时必须加载的资源。

此处为教学示例。实际清单应完整说明数据和设置的模式，以及对子节点类型的限制。
