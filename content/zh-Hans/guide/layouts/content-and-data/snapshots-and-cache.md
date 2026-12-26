---
title: "快照与缓存"
description: "每次构建读取一致的输入快照，并返回用于缓存的确切依赖清单。"
---

# 快照与缓存

本页介绍构建使用的输入快照，以及供产品建立缓存的依赖清单。

## 输入快照

构建前，产品先检查权限，再提供**输入快照**（`simai.composition.inputs`）。每个值都带有封装信息：类型、实际值、摘要和来源（站点作用域、所有者、名称、修订版本）。

框架核对类型、模式、作用域、来源以及重新计算得到的摘要。摘要仅证明值在传输途中没有改变。**来源的真实性和访问授权由产品确认**。

快照规则：

- 一次构建始终使用同一份快照，单个页面不会混用旧模板和新内容。
- 每项输入只读取一次，后续引用复用相同的值。
- **拒绝访问是错误（`access_denied`），不等同于值缺失。** 默认值不能掩盖访问被拒或来源损坏。

框架从产品的可信上下文中取得站点作用域（`scope`），而非从 Recipe 中读取。

## 依赖清单与缓存

构建不仅返回 Document，还返回**依赖清单**（`simai.composition.dependencies`），供缓存使用。清单只列入实际参与本次构建的依赖：

- 已读取的模板与片段，以及它们的修订版本和摘要。
- 已使用的输入，以及取值方式：显式提供或使用默认值。
- 最终 Document 的摘要。
- 执行环境摘要：契约、类型注册表和渲染器的摘要。

紧凑页头的构建依赖文章模板、`header.compact` 片段、`headerMode` 设置和文章正文。未使用的 `header.expanded` 不会列入清单，修改它不会影响此页。一次构建内重复引用某个输入时会复用已读取的值。

紧凑页头的依赖清单片段如下：

```json
{
  "references": [
    {"kind": "template", "ref": "article", "revision": "r1"},
    {"kind": "fragment", "ref": "header.compact", "revision": "r1"}
  ],
  "inputs": [
    {"name": "headerMode", "resolution": "provided"},
    {"name": "body", "resolution": "provided"}
  ]
}
```

完整清单及摘要见[可校验 JSON 示例](/zh-hans/demos/guide/composition-recipe/header-switch.json)的预期结果。

即使因为输入缺失而使用了默认值，清单也会记录**缺失的来源**，以便产品在其可用时识别变化。

产品的缓存键包含 Document 摘要和执行环境摘要。框架报告依赖，产品决定缓存的存储、有效期及启用方式。
