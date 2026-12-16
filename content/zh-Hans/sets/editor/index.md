---
title: "页面编辑器"
description: "editor 组件集提供 sf-editor，可在 SIMAI Framework 中统一编辑页面布局和块内文本。"
---

# 页面编辑器

`editor` 组件集提供页面块编辑器 `<sf-editor>`。布局和文本保存在同一份文档中。单击文字即可输入，单击文字旁边即可选中整个块。文档由应用保存。编辑器也能直接打开旧版[内容编辑器](/zh-hans/pro/editor/editor-content/)创建的连续文本文档。

## 加载组件集

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="editor"></script>
```

## 相关页面

- [页面编辑器](/zh-hans/sets/editor/editor/)介绍如何在同一份文档中编辑布局和文本，以及如何选择不同层级的块，无需切换编辑模式。
- [自定义块](/zh-hans/sets/editor/blocks/)介绍如何使用模板和生成器创建块、验证块，并将其加入编辑器目录。

## 组件集发行信息

以下信息来自 `@simai-studio/sets` 发行目录和组件集清单。

- 版本： **1.6.3**，发行标识 `editor-bf638d73f3ea`，发布于 2026 年 11 月 28 日，基于 SIMAI Framework `ui-4f5678e8c0ed`（核心版本 `>=1.43.0`）
- 组件： `sf-editor` 1.6.3
- npm 包： `@simai-studio/editor`，页面配置为 `data-sf-sets="editor"`
- 许可证：Pro，小企业和非商业用途可免费使用，其他用途需要 SIMAI 商业许可证。
