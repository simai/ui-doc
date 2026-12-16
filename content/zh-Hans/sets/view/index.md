---
title: "数据视图"
description: "view 组件集通过同一数据端口，以表格、记录详情、看板、卡片或日历展示应用记录。"
---

# 数据视图

`view` 组件集用于展示订单、商品、任务、用户等应用记录。应用管理记录、权限和保存操作。组件通过 `simai.dataview-port` 数据端口请求数据并展示结果。设置 `<sf-view>` 的 `layout` 属性即可选择用表格、看板、卡片或日历呈现同一份列表。

| 任务 | 使用的组件 |
|:---|:---|
| 在大量服务器端记录中搜索、筛选、排序和分页 | 在 [`<sf-view>`](/zh-hans/sets/view/view/) 中使用[表格](/zh-hans/sets/view/table/) |
| 按状态分列，移动卡片时更新状态字段 | [看板](/zh-hans/sets/view/board/)，`layout="board"` |
| 以网格展示带图片的记录 | [卡片](/zh-hans/sets/view/cards/)，`layout="cards"` |
| 按日期展示记录 | [日历](/zh-hans/sets/view/calendar/)，`layout="calendar"` |
| 查看和编辑一条记录的字段 | [记录详情](/zh-hans/sets/view/properties/) |

免费的 SIMAI Framework 也提供无需数据端口的[简单列表](/zh-hans/smart/content/list/)和[基于工具类的表格](/zh-hans/utilities/tables/)。

## 加载组件集

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

本节各页的交互示例使用下方“组件集发行信息”列出的组件集和组件版本。

## 相关页面

- [数据视图容器](/zh-hans/sets/view/view/)：`<sf-view>` 通过数据端口获取应用记录，支持搜索、筛选、排序、分页和选择展示方式。
- [表格](/zh-hans/sets/view/table/)：`<sf-view>` 中的 `<sf-view-table>` 提供行列、操作、选择、列设置和分页。
- [记录详情](/zh-hans/sets/view/properties/)：`<sf-view-properties>` 分区展示一条记录的字段，支持查看并将修改作为一个修订版本保存。
- [看板](/zh-hans/sets/view/board/)：`<sf-view-board>` 按某一字段的值将记录分列，移动卡片会更新该字段。
- [卡片](/zh-hans/sets/view/cards/)：`<sf-view-cards>` 使用卡片网格展示记录，每张卡片包括封面、标题和最多四个字段。
- [日历](/zh-hans/sets/view/calendar/)：`<sf-view-calendar>` 按记录的日期显示记录，支持月、周、日和列表视图。

## 组件集发行信息

以下信息来自 `@simai-studio/sets` 发行目录和组件集清单。

- 版本：**1.21.0**，发行标识 `view-b3726e054f88`，发布于 2026 年 11 月 30 日，基于 SIMAI Framework `ui-23a7f858ed53`（核心版本 `>=1.69.0`）。
- 组件： `sf-view` 1.42.0, `sf-view-table` 1.41.0, `sf-view-properties` 1.33.2, `sf-view-flow` 1.3.2（预览版）, `sf-view-board` 1.5.2（预览版）, `sf-view-cards` 1.5.4（预览版）, `sf-view-calendar` 1.3.3（预览版）
- npm 包： `@simai-studio/view`，页面配置为 `data-sf-sets="view"`
- 许可证：Pro，小企业和非商业用途可免费使用，其他用途需要 SIMAI 商业许可证。
