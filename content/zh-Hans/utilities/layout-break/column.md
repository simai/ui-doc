---
title: "分栏"
description: "将区块内容按指定栏数排列，如报纸排版。"
---

# 分栏

`layout-col-*` 设置 `column-count`，让内容像报纸文字一样从一栏流入下一栏。适用于长文本、列表和高度不一的卡片。要按行排列单元格，请使用[网格](/zh-hans/utilities/grid/grid-template-columns/)。

## 示例

### 栏数

六个相同的元素分别排成两栏、三栏或四栏。浏览器会平衡各栏的高度。

:::example {id="utilities/layout-break/column" label="layout-col-2, layout-col-3, layout-col-4"}
:::

### 视口宽度

宽度前缀从指定视口宽度起生效。调整视口宽度：窄屏上显示一栏，从 `md` 起分为两栏，从 `xl` 起分为三栏。

:::example {id="utilities/layout-break/column-responsive" label="根据视口宽度调整栏数"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `layout-col-1` | `column-count: 1` | — |
| `layout-col-2` | `column-count: 2` | — |
| `layout-col-3` | `column-count: 3` | — |
| `layout-col-4` | `column-count: 4` | — |
| `layout-col-5` | `column-count: 5` | — |
| `layout-col-6` | `column-count: 6` | — |
| `layout-col-7` | `column-count: 7` | — |
| `layout-col-8` | `column-count: 8` | — |
| `layout-col-9` | `column-count: 9` | — |
| `layout-col-10` | `column-count: 10` | — |
| `layout-col-11` | `column-count: 11` | — |
| `layout-col-12` | `column-count: 12` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:layout-col-1`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 栏数与间距

用 [`col-gap-*`](/zh-hans/utilities/layout-break/column-gap/) 设置栏间距，用 [`break-before-*`](/zh-hans/utilities/layout-break/break-before/)、[`break-after-*`](/zh-hans/utilities/layout-break/break-after/) 和 [`break-inside-*`](/zh-hans/utilities/layout-break/break-inside/) 控制分隔。

```html
<div class="layout-col-1 md:layout-col-2 col-gap-4">
  <article class="break-inside-avoid">卡片 1</article>
  <article class="break-inside-avoid">卡片 2</article>
</div>
```

### 恢复单栏

`layout-col-1` 将内容恢复为单栏。例如，可以添加宽度前缀以覆盖窄屏使用的分栏设置。

```html
<div class="layout-col-2 lg:layout-col-1">
  <!-- 段落 -->
</div>
```

## 限制

- `layout-col-auto` 设置 `column-count: auto`。如果没有指定 `column-width`（框架没有对应的工具类），浏览器会保持单栏显示。
- 各栏按先从上到下、再进入下一栏的顺序阅读。对于按行阅读的卡片，请使用网格。
- 此系列没有状态前缀。

## 相关内容

- [栏间距](/zh-hans/utilities/layout-break/column-gap/)
- [元素内部的分隔](/zh-hans/utilities/layout-break/break-inside/)
- [网格列模板](/zh-hans/utilities/grid/grid-template-columns/)
