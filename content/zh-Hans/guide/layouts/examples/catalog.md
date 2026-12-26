---
title: "商品目录"
description: "使用内置类型和外部数据引用构建商品目录，无需单独定义目录类型。"
---

# 商品目录

本示例使用内置类型组合外部数据引用，**无需单独定义目录类型**：

- 一个包含标题和介绍段落的区段。
- 两列内容，第一列留给筛选器，第二列留给商品卡片。
- 区段绑定到 `project/catalog` 所有者的 `products` 数据集，修订版本为 `42`。

演示只显示数据引用和布局结构，不发起网络请求。项目负责获取商品及检查权限。若项目把目录保存为内容块，即 Recipe 模板（见[内容块](/zh-hans/guide/layouts/building/block/)），文档会保留相同的外部引用。

本示例适合与 CMS 或应用集成，界面结构和商品获取彼此独立。

## 在浏览器中试用

选择“目录”。第一列表示筛选器，第二列表示商品卡片。演示展示数据引用和分栏结构，不加载外部商品。请比较文档和报告中的 `bindings` 字段。

:::internal_preview {size="tall" title="交互示例"}
[打开演示](/zh-hans/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.zh-Hans.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.zh-Hans.js" lang="javascript" title="index.js"}
:::
