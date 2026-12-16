---
title: "占位符"
description: "解释空状态，例如暂无数据、无搜索结果或分区尚未填入内容。"
profile: reference
---

# 占位符

:badge[sf-placeholder]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

占位符用于解释暂无数据、无搜索结果或分区尚未填入内容等空状态。若正在等待数据，请使用[骨架屏](/zh-hans/components/feedback/skeleton/)。要显示“准备中”（图标圆圈中显示加载指示器或百分比进度环），或使用内置的原因说明和操作按钮，请参阅[空状态智能组件](/zh-hans/smart/feedback/empty-state/)（`kind="processing"`、`value`）。

## 示例

:::example {id="components/placeholder/basic" label="带操作按钮的空分区"}
:::

## 标记结构

最简标记见上方示例。`sf-placeholder` 下先放置图像 `sf-placeholder__visual` 和 `sf-placeholder__content`，再放置包含 `sf-placeholder__title` 和 `sf-placeholder__description` 的 `sf-placeholder__header`，最后是 `sf-placeholder__actions`。

- 必须提供区块、`sf-placeholder__content` 和描述当前状态的标题 `sf-placeholder__title`。
- `sf-placeholder__description` 说明原因或下一步操作。
- `sf-placeholder__visual` 用于放置插图或大图标，是区块的直接子元素，不会收缩。
- 若用户可以采取操作改变现状，请在 `sf-placeholder__actions` 中放置一个用途明确的按钮。
- 组件无需 JavaScript。

## 变体

### 布局

`sf-placeholder--column`、`sf-placeholder--row` · [参考](#类名)

`sf-placeholder--column` 将图片放在文字上方，整体居中，是在分区中央展示空状态的默认布局。`sf-placeholder--row` 将图文水平排列，文字按行首对齐，适合表格上方等较宽区域。

:::example {id="components/placeholder/overview" label="占位符布局"}
:::

### 无内容、无结果与错误

同一套标记可以处理三种常见情况。初始分区为空时，用标题说明将显示的内容，以主按钮创建第一条记录。搜索无结果时，显示查询内容并提供重置按钮。数据加载失败时，使用错误色图标，说明原因，并提供重试按钮。

:::example {id="components/placeholder/states" label="空分区、无搜索结果和加载错误"}
:::

## 无障碍

- 占位符的标题必须是符合所属分区层级的标题元素（`h2` 至 `h4`），以便在页面结构中找到空状态。
- 插图属于装饰元素。图标使用 `aria-hidden="true"`，图片使用空的 `alt`。
- 如果在搜索、筛选等用户操作后才出现空状态，请在占位符外层元素设置 `role="status"`，使辅助技术能够播报。
- 按钮应说明操作，例如“创建项目”，避免将状态“空”用作按钮名称。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-placeholder` |
| 组成部分 | `sf-placeholder__actions`, `sf-placeholder__content`, `sf-placeholder__description`, `sf-placeholder__header`, `sf-placeholder__title`, `sf-placeholder__visual` |
| 修饰类 | `sf-placeholder--column`, `sf-placeholder--row` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

组件会读取由修饰类赋值的变量。下表说明外观的组成。这些变量供内部使用，名称和实现可能变化。项目应通过共用令牌调整外观；若需深度定制智能组件，请修改其模板（见[组件变量](/zh-hans/guide/components/what-is/#组件变量)）。默认值来自区块的基础规则（`.sf-placeholder`）；无默认值时仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-placeholder--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-placeholder--color` | `var(--sf-on-surface)` | `color` |
| `--sf-placeholder--description-color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-placeholder--description-height` | `var(--sf-text--height)` | `line-height` |
| `--sf-placeholder--description-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-placeholder--gap` | `var(--sf-space-1)` | `gap` |
| `--sf-placeholder--title-height` | `var(--sf-heading-4--height)` | `line-height` |
| `--sf-placeholder--title-size` | `var(--sf-heading-4--size)` | `font-size` |
| `--sf-placeholder-actions--gap` | `var(--sf-gap--actions)` | `gap` |
| `--sf-placeholder-content--gap` | `var(--sf-placeholder-right--gap, var(--sf-space-1))` | `gap` |
| `--sf-placeholder-header--gap` | `var(--sf-placeholder-top--gap, var(--sf-space-1/3))` | `gap` |

## 另请参阅

- [骨架屏](/zh-hans/components/feedback/skeleton/)
- [强调图标](/zh-hans/components/content/featured-icon/)
