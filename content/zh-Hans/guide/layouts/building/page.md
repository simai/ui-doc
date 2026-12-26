---
title: "页面"
description: "`layout.page` 是界面文档的根类型。"
---

# 页面

`layout.page` 是界面文档的根类型。每个文档有且仅有一个根节点。独立屏幕或通过独立 URL 发布的内容适合使用页面。插入已有页面的片段可使用分区或[区块](/zh-hans/guide/layouts/building/block/)。

```json
{
  "schema": "simai.composition.document",
  "schema_version": 1,
  "id": "about-page",
  "profile": "ui-layout",
  "root": {
    "id": "page",
    "type": "layout.page",
    "slots": {"default": []}
  }
}
```

将 `profile` 设为 `ui-layout`，表示该文档描述界面。`default` 数组按显示顺序保存元素。内置页面渲染为 `<main>`；如果项目页面已经包含 `<main>`，请使用分区作为文档根节点。

内置页面只有 `default` 插槽。若 Recipe 模板声明了 `header`、`main` 等插入点，其内容会在构建时按相应顺序成为 `default` 的普通子节点。
