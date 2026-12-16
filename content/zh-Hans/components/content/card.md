---
title: "卡片"
description: "将多个内容区块组合在具有背景、细边框和圆角的独立区域中。"
profile: reference
---

# 卡片

:badge[sf-card]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

卡片通过细边框和圆角将标题、段落、列表及操作按钮等内容组合在一起。使用卡片可使一组相关区块与页面其余部分分离，例如商品目录中的商品、套餐或信息流中的文章。组件本身无需 JavaScript。

## 示例

:::example {id="components/card/overview" label="带标题的卡片"}
:::

## 标记结构

最简标记见上方示例：将内容区块放在 `<div class="sf-card">` 内。

- 各区块在一列中排列，使用统一的正文垂直间距（`--sf-content--space-text`）。
- 卡片会移除内部区块的外边距，因此标题和段落不会额外带入页面级间距。
- 卡片本身不提供特定的语义。如果内容是一篇文章或一个链接，请将对应的语义元素放在卡片内。

内容区块 `content.card` 通过此组件渲染（`props.variant`：`default` 或 `plain`）。由卡片组成的 `content.grid` 将它们排列为多列。参见[内容区块](/zh-hans/guide/layouts/content-and-data/content-types/)。

## 变体

### 无边框

`sf-card--plain` · [参考](#类名)

`sf-card--plain` 保留单列布局并移除背景、边框和内边距。适合无需边框的卡片网格。

:::example {id="components/card/plain" label="带边框和无边框卡片"}
:::

### 组成

卡片内可放置常规的标题、段落、列表和按钮。它们按单列布局排列，使用正文间距。卡片没有专属的子元素。使用 `sf-button--full-width` 可使按钮铺满卡片宽度。

:::example {id="components/card/composition" label="套餐卡片"}
:::

### 卡片网格

用网格布局排列卡片，在手机上显示为一列，较宽时可显示为两列或三列。同类卡片集合请使用 `ul` 列表标记，并在标题上设置链接。这样屏幕阅读器只会读出链接标题，无需朗读整张卡片。

:::example {id="components/card/grid" label="由三张卡片组成的文章列表"}
:::

## 无障碍

在强制颜色模式下，边框使用 `CanvasText` 颜色。
## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-card` |
| 组成部分 | `sf-card-header` |
| 修饰类 | `sf-card--plain` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-card`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-card-background-color` | 卡片背景填充色。 | `var(--sf-surface-card)` |
| `--sf-card-color` | 卡片文字颜色。 | `var(--sf-on-surface)` |
| `--sf-card-border-color` | 卡片边框颜色。 | `var(--sf-outline-variant)` |
| `--sf-card-border-width` | 卡片边框宽度。 | `var(--sf-px)` |
| `--sf-card-radius` | 卡片角的圆角。 | `var(--sf-radius--surface)` |
| `--sf-card-padding-block` | 内容上方和下方的内边距。 | `var(--sf-space-2)` |
| `--sf-card-padding-inline` | 内容左右两侧的内边距。 | `min(var(--sf-space-2), 8%)` |
| `--sf-card-gap` | 卡片内各区块之间的间距。 | `var(--sf-content--space-text)` |
| `--sf-card-title-size` | 卡片内标题的字号。 | `var(--sf-heading-6--size)` |
| `--sf-card-title-weight` | 卡片内标题的字重。 | `var(--sf-text--font-weight-6)` |

```css
.sf-card {
  --sf-card-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-card`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-card--radius` | `var(--sf-card-radius, var(--sf-radius--surface))` | `border-radius`, `border-start-start-radius`, `border-start-end-radius` |

## 另请参阅

- 示例方案：[文章卡片](/zh-hans/recipes/edit/record-card/)、[平铺概览](/zh-hans/recipes/notify/dashboard/)、[设置表单](/zh-hans/recipes/edit/settings-form/)
