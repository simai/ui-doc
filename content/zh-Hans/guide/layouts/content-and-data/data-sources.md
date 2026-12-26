---
title: "输入与数据源"
description: "Recipe 声明输入和与数据源的绑定，不直接访问数据库或 API。"
---

# 输入与数据源

本页介绍 Recipe 如何声明输入，以及 Document 节点如何保存与数据源的关联。

## Recipe 输入

Recipe **声明**输入，不直接访问数据库或 API。输入分为三类：

- `parameter`：不依赖外部来源的简单值。
- `setting`：站点、章节或页面的设置。
- `content`：内容。

每项输入都有值模式。设置和内容还声明预期来源 `expectedOrigin`，包含所有者、名称和可选的修订版本。

```json
"body": {
  "kind": "content",
  "schema": {"type": "array"},
  "expectedOrigin": {"owner": "example/content", "ref": "article.demo", "revision": "108"}
}
```

输入的默认值只能是已确定的字面量。

文本、卡片或设置来自项目数据库、API 或 CMS 时，使用输入传递。项目先检查权限，再向框架提供可信的[输入快照](/zh-hans/guide/layouts/content-and-data/snapshots-and-cache/#输入快照)。不要将访问令牌、SQL、私有地址或可直接执行的查询写入 Recipe。

## 数据源绑定

接收外部内容的节点会保存**绑定**（`bindings`）。Recipe 中的简写 `{input, target}` 会在最终 Document 中展开为完整的来源记录：

```json
"bindings": [{"owner": "project/catalog", "ref": "products", "target": "items", "revision": "42"}]
```

绑定告诉产品节点对应哪个数据集：所有者 `owner`、数据集名称 `ref`、目标字段 `target` 和修订版本。绑定本身既不加载数据，也不授予访问权限。`normalize()` 将文档中的所有绑定收集到依赖列表中。

项目必须先检查访问权限，才能传入值。框架会核对作用域、来源、修订版本和摘要。访问被拒绝是错误，不等同于值缺失，此时不会生成不完整的 Document。
