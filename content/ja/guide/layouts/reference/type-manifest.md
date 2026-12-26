---
title: "型マニフェスト"
description: "型のマニフェスト（`simai.composition.type-manifest`）は、検証、レンダラー、エディター、ドキュメント、AI が共通で使う契約です。"
---

# 型マニフェスト

型のマニフェスト（`simai.composition.type-manifest`）は、検証、レンダラー、エディター、ドキュメント、AI が共通で使う契約です。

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

- `schema` は `simai.composition.type-manifest`、バージョンは `"schema_version": 1` です。型レジストリは従来の識別子 `simai.composition.type-manifest.v1` も受け付けます。
- `category` — `layout`、`content`、`component` または `smart`。この基準に基づきスロットが子どもを許可します。
- `mode` — `leaf` または `composite`.
- `profiles` — ドキュメントタイプが許可されるプロフィールです。
- `data_schema` および `props_schema` — 閉じたデータおよび設定のスキーマ。
- `presentation` — サブタイプ、プレセット、モディファイアのクローズドリスト
- `renderer.kind` には `builtin`（Framework 組み込み）、`registered`（レジストリに登録済み）、`custom-element`（スマートコンポーネントのタグ）のいずれかを指定します。
- `assets` — タイプとともに接続する必要があるリソース。

これは教育用の例です。本物のマニフェストは、完全なデータ構造と設定、および派生型の制約を定義します。
