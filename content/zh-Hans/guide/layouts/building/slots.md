---
title: "插槽与顺序"
description: "插槽规定节点内哪些位置可以放置子节点，以及子节点的输出顺序。"
---

# 插槽与顺序

插槽规定节点内哪些位置可以放置子节点，以及子节点的输出顺序。本节介绍插槽规则及页面区域。

## 什么是插槽

**插槽**是节点内可放置子节点的命名位置。插槽列表由类型清单定义。编写文档时，请按清单使用插槽，不能根据 HTML 外观自行推测其名称。

以下示例在分栏中放置了两个段落子节点：

```json
{
  "id": "grid",
  "type": "layout.columns",
  "props": {"columns": 2},
  "slots": {"columns": [
    {"id": "left", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "筛选条件"}]}},
    {"id": "right", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "商品"}]}}
  ]}
}
```

简单容器通常只需要 `default`。`layout.columns` 使用 `columns` 插槽，其每个直接子节点对应一列。若需在一列内放置多个节点，可以用 `layout.section` 将它们组合起来（参见[内置渲染器的输出](/zh-hans/guide/layouts/introduction/levels/#内置类型)）。

## 顺序

**元素按插槽数组中的顺序排列。** 没有单独的排序字段。此顺序同时决定 DOM 顺序、阅读顺序和键盘导航顺序。

## 插槽规则

类型清单为每个插槽声明以下限制：

- `min` 和 `max` 指定允许的子节点数量。
- `types` 指定允许的类型，例如 `layout.regions` 只接受 `layout.region`。
- `categories` 指定允许的类型类别：`layout`、`content`、`component` 和 `smart`。

`leaf`（叶节点）类型没有插槽。例如，标题和段落不包含子节点。`composite`（复合节点）类型会声明插槽。

违反限制时会返回具体错误码：

| 错误码 | 原因 |
|:---|:---|
| `slot_unknown` | 清单中没有此插槽 |
| `slot_cardinality` | 子节点数量不符合限制 |
| `slot_required` | 缺少必需的插槽 |
| `slot_child_type_forbidden` | 子节点类型不允许 |
| `slot_child_category_forbidden` | 子节点类别不允许 |
| `leaf_slots_forbidden` | 在叶节点上使用了插槽 |

## 页面区域

当页面有页眉、主体、侧栏和页脚等固定区域时，可使用 `layout.regions` 和 `layout.region` 类型描述这些区域。

```json
{
  "id": "shell",
  "type": "layout.regions",
  "slots": {"regions": [
    {"id": "top", "type": "layout.region",
     "props": {"name": "header", "landmark": "banner", "sticky": true}, "slots": {"default": []}},
    {"id": "body", "type": "layout.region",
     "props": {"name": "main", "landmark": "main", "placement": "center"}, "slots": {"default": []}},
    {"id": "side", "type": "layout.region",
     "props": {"name": "aside", "landmark": "complementary", "placement": "end", "label": "相关内容"},
     "slots": {"default": []}},
    {"id": "bottom", "type": "layout.region",
     "props": {"name": "footer", "landmark": "contentinfo"}, "slots": {"default": []}}
  ]}
}
```

使用区域时需注意以下规则：

- **区域名由作者选择。** `header`、`main` 和 `aside` 只是普通名称。**语义由 `landmark` 决定**：`banner` 对应 `<header>`，`navigation` 对应 `<nav>`，`main` 对应 `<main>`，`complementary` 对应 `<aside>`，`contentinfo` 对应 `<footer>`，`region` 对应 `<section>`，`none` 对应 `<div>`。
- **位置由 `placement` 决定。** 在足够宽的容器中，`start`、`center` 和 `end` 并排显示，`block` 占满一行。列的位置采用逻辑方向，在从右向左书写的界面中会镜像排列。
- **区域可进一步限制内容。** `accepts` 限制类别，`min_items` 和 `max_items` 限制元素数量。
- **校验无障碍规则。** 文档最多包含一个主区域。同一种地标重复出现时须使用不同的标签。`banner`、`main` 和 `contentinfo` 只能位于 `layout.page` 和其他地标以外。设置 `landmark: "region"` 时必须提供 `label`。

`SF.Composition.describeRegions()` 为每个区域返回其子树的指纹。产品可以只重新构建依赖已更改区域的部分。

## 另请参阅

- [内置类型](/zh-hans/guide/layouts/introduction/levels/#内置类型) — 内置类型及其插槽。
- [插入规则](/zh-hans/guide/layouts/building/recipe-templates-and-variants/#插入规则) — 如何向模板的插入点提供内容。
- [获取规范](/zh-hans/guide/layouts/reference/specification/) — Composition Regions 规范包。
