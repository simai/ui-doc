---
title: "状态点"
description: "用彩色圆点标记对象的可用性、活动状态或操作结果。"
profile: reference
---

# 状态点

:badge[sf-dot]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

状态点通过颜色表示人员或服务是否可用、工作是否进行中，以及最终结果。它适合列表行等空间有限、难以容纳文字[徽标](/zh-hans/components/feedback/badges/)的位置。

## 示例

:::example {id="components/dot/basic" label="文字标签旁的状态点"}
:::

## 标记结构

最简标记见上方示例：在区块 `sf-dot` 中放置一个 `sf-dot-item`。

- `sf-dot` 是与圆点大小相同的行内容器，周围没有内边距。尺寸、状态和形状均在此设置。
- 将状态文字放在 `sf-dot` 内、`sf-dot-item` 之后。文字和圆点之间的间距为 12 像素，在手机和紧凑区域中为 8 像素。此时应在 `sf-dot-item` 上对屏幕阅读器隐藏圆点，读屏器会读出文字。
- `sf-dot-item` 绘制圆点本身。缺少它时，区块为空。
- 未设置状态类时，圆点使用主题主色；未设置尺寸时，默认使用 `1`。

## 变体

### 状态类型

`sf-dot--info`、`sf-dot--success`、`sf-dot--warning`、`sf-dot--error` · [参考](#类名)

状态决定圆点颜色，可选 `sf-dot--info`、`sf-dot--success`、`sf-dot--warning`、`sf-dot--error`，无状态时使用 `sf-dot--neutral`。请根据对象的实际状态选择。无修饰类时使用主题主色 `sf-dot--primary`。默认主题中它与 `info` 同为蓝色，因此表示状态时请显式使用 `info`。

:::example {id="components/dot/tones" label="状态点的状态"}
:::

### 尺寸

`sf-dot--size-1/4`、`sf-dot--size-1/3`、`sf-dot--size-1/2`、`sf-dot--size-1`、`sf-dot--size-2`、`sf-dot--size-3` · [参考](#类名)

六级尺寸分别对应不同的圆点直径。请选择与相邻文字匹配的级别。彩色圆点的直径至少为 6 像素。

| 级别 | `1/4` | `1/3` | `1/2` | `1` | `2` | `3` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 直径（像素） | 6 | 6 | 6 | 8 | 12 | 16 |

:::example {id="components/dot/overview" label="状态点的尺寸"}
:::

### 形状

`sf-dot--ring`、`sf-dot--hollow` · [参考](#类名)

形状和颜色共同传达状态。默认的实心点可表示已就绪、已开启等状态。`sf-dot--ring` 表示当前项，圆点外有一道同色圆环，中间露出背景。`sf-dot--hollow` 表示后续或暂离状态，采用向内描边的空心圆，外部尺寸不变。未指定状态时空心圆为灰色，否则使用状态颜色。

:::example {id="components/dot/forms" label="状态点的三种形状"}
:::

## 无障碍

- 不能只依靠颜色表达含义。应在旁边添加可见的文字标签，并为作为装饰的圆点设置 `aria-hidden="true"`。
- 如果没有可见标签，请为区块设置 `role="img"`，通过 `aria-label` 提供无障碍名称，并使用 `aria-hidden="true"` 隐藏 `sf-dot-item`。
- 在强制颜色模式下，圆点使用系统文字颜色，并配有对比鲜明的轮廓。

:::example {id="components/dot/label" label="带无障碍名称的状态点"}
:::

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-dot` |
| 组成部分 | `sf-dot-item` |
| 修饰类 | `sf-dot--error`, `sf-dot--hollow`, `sf-dot--info`, `sf-dot--neutral`, `sf-dot--primary`, `sf-dot--ring`, `sf-dot--success`, `sf-dot--tertiary`, `sf-dot--warning` |
| 尺寸 | `sf-dot--size-1`, `sf-dot--size-1/2`, `sf-dot--size-1/3`, `sf-dot--size-1/4`, `sf-dot--size-2`, `sf-dot--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

组件会读取由修饰类赋值的变量。下表说明外观的组成。这些变量供内部使用，名称和实现可能变化。项目应通过共用令牌调整外观；若需深度定制智能组件，请修改其模板（见[组件变量](/zh-hans/guide/components/what-is/#组件变量)）。默认值来自区块的基础规则（`.sf-dot`）；无默认值时仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-dot-item--background-color` | `var(--sf-primary)` | `box-shadow`, `background-color` |
| `--sf-dot-item--border-radius` | 未指定，由修饰类设置，例如 `.sf-dot .sf-dot-item`：`var(--sf-radius-circle)` | `border-radius` |
| `--sf-dot-item--ring` | `var(--sf-a2)` | `box-shadow`, `gap`, `outline`, `outline-offset` |
| `--sf-dot-item--size` | `var(--sf-a8)` | `height`, `block-size`, `width`, `inline-size` |

## 另请参阅

- [徽标](/zh-hans/components/feedback/badges/)
