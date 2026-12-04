---
title: "目录"
description: "旧版目录类可继续使用至 2027-01-01。页内目录请使用 sf-contents。"
profile: reference
---

# 目录

:badge[sf-outline]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

`sf-outline` 的名称与颜色角色 `--sf-outline` 相同，将从 SIMAI Framework 中移除。现有类在 2027-01-01 前保持原有外观，页面首次使用时会在 `SF.deprecations` 中记录。页内目录请使用[目录](/zh-hans/smart/navigation/contents/) `<sf-contents>`，它会在滚动时自动标记当前章节。

| 旧写法 | 新写法 |
| :--- | :--- |
| `nav.sf-outline` 和 `sf-outline__list` 列表 | `<sf-contents>` |

以下说明供仍在使用旧版标记的页面参考。

## 示例

:::example {id="components/outline/overview" label="页内目录"}
:::

## 标记结构

最简标记见上方示例。嵌套关系为：`nav.sf-outline` → 列表 `ul.sf-outline__list` → `li` → 链接 `sf-outline__link`。在 `li` 内嵌套 `ul.sf-outline__list` 可创建缩进的下一级。

- 根元素是具有无障碍名称的 `<nav>`，以便与站点主导航区分。
- 列表层级应与标题层级一致：`h2` 表示第一级，`h3` 表示下一级。请勿仅为增加缩进而跳过层级。
- 链接指向标题的 `id`（`href="#install"`）。
- 组件无需 JavaScript；应用负责标记当前章节。

## 状态

### 当前分区

带 `aria-current="location"` 的链接使用 `--sf-primary-container-active` 填充色和 `--sf-on-primary-container` 文字颜色，行首不显示竖线。只为当前屏幕所显示章节的链接设置此属性。`data-sf-outline-active` 也能产生相同的外观，但屏幕阅读器不会播报它。

:::example {id="components/outline/state-current" label="普通链接与当前章节链接"}
:::

### 焦点

使用 Tab 键移至链接时，`:focus-visible` 会显示焦点环。示例使用 `focus-visible` 类模拟焦点，组件的 CSS 将其与 `:focus-visible` 同等处理。

:::example {id="components/outline/state-focus" label="获得焦点的链接"}
:::

## 无障碍

- 为 `nav` 设置 `aria-label`（“页面目录”），可与其他导航区域区分。
- 使用 `aria-current="location"` 标记当前章节，屏幕阅读器也能播报它，而无需依靠颜色辨认。
- 链接顺序应与页面中标题的顺序一致。
- 嵌套层级在行的逻辑起始端缩进，书写方向从右向左时缩进会自动镜像。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 组成部分 | `sf-outline__link`, `sf-outline__list` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

组件会读取由修饰类赋值的变量。下表说明外观的组成。这些变量供内部使用，名称和实现可能变化。项目应通过共用令牌调整外观；若需深度定制智能组件，请修改其模板（见[组件变量](/zh-hans/guide/components/what-is/#组件变量)）。默认值来自区块的基础规则（`.sf-outline`）；无默认值时仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-outline--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-outline--current-background` | `var(--sf-primary-container-active)` | `background-color` |
| `--sf-outline--current-color` | `var(--sf-on-primary-container)` | `color` |
| `--sf-outline--current-indicator` | `var(--sf-transparent)` | `border-inline-start-color` |
| `--sf-outline--gap` | `var(--sf-space-1/3)` | `gap`, `padding-top`, `padding-block-start` |
| `--sf-outline--hover-background` | `var(--sf-surface-container-hover)` | `background-color` |
| `--sf-outline--hover-color` | `var(--sf-on-surface)` | `color` |
| `--sf-outline--indent` | `var(--sf-space-2)` | `padding-inline-start` |
| `--sf-outline--indicator-width` | `var(--sf-a2)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-outline--link-padding-block` | `var(--sf-space-1/4)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-outline--link-padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-start` |

## 另请参阅

- [滚动条](/zh-hans/components/tools/scrollbar/)
- [目录 `<sf-contents>`](/zh-hans/smart/navigation/contents/)
