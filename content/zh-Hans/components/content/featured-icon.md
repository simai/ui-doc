---
title: "强调图标"
description: "使用带彩色背景的图标突出卡片、状态或空状态的主题。"
profile: reference
---

# 强调图标

:badge[sf-featured-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

强调图标将[图标](/zh-hans/components/content/icons/)放在彩色背景上，突出卡片、章节、状态或空状态的主题。适合放在一个内容区块的开头。正文或按钮中的行内图标无需此类背景。

## 示例

:::example {id="components/featured-icon/overview" label="强调图标"}
:::

## 标记结构

最简标记见上方示例：`<span class="sf-featured-icon">` 内包含图标 `<i class="sf-icon">`。

- 省略修饰类时，背景为灰色圆形 `--sf-surface-container`，图标使用柔和的 `--sf-on-surface-variant` 颜色及 `1` 尺寸。也可以选择主色或其他颜色。各个维度可通过相应的修饰类独立调整。
- 图标与相邻文字相距 12 像素（`gap-1/2`），在手机或紧凑区域中为 8 像素。
- 背景决定图标的尺寸和颜色，`sf-icon` 无需添加尺寸类。

## 变体

### 外观

`sf-featured-icon--soft`、`sf-featured-icon--solid` · [参考](#类名)

有两种外观。`sf-featured-icon--soft` 是默认的柔和色调，适合大部分卡片。`sf-featured-icon--solid` 用角色色完全填充背景，用于单一主强调点。旧名称 `--medium`、`--light`、`--mid`、`--modern` 和 `--elevated` 对应柔和色调，`--dark` 对应纯色填充。这些名称可使用至 2027-01-01，使用情况记录在 `SF.deprecations` 中。图标没有阴影。

:::example {id="components/featured-icon/tones" label="柔和色调与纯色填充"}
:::

### 颜色

颜色由角色决定：`primary` 表示产品主题，`neutral` 表示中性分区，`info`、`success`、`warning` 和 `error` 表示状态。

:::example {id="components/featured-icon/colors" label="强调图标的颜色"}
:::

### 形状

`sf-featured-icon--circle`、`sf-featured-icon--square` · [参考](#类名)

`sf-featured-icon--circle` 为默认的圆形。`sf-featured-icon--square` 使用与尺寸协调的圆角，适合矩形卡片。

:::example {id="components/featured-icon/shapes" label="圆形与方形背景"}
:::

### 尺寸

`1/3`、`1/2`、`1`、`2` 和 `3` 五个尺寸会同步改变背景内边距、图标大小和方形背景的圆角。请选择与相邻标题相同的尺寸级别。

:::example {id="components/featured-icon/sizes" label="强调图标的尺寸"}
:::

## 无障碍

- 如果相邻文字已传达图标含义，请使用 `aria-hidden="true"` 对辅助技术隐藏整个背景容器。
- 独立传达含义的图标应具有 `role="img"`，并通过 `aria-label` 提供简短名称；其内部的 `sf-icon` 仍应隐藏。
- 状态不能只由颜色表示，还需提供可见的文字标签或说明。
- 在高对比度模式下，背景改为系统背景色，并显示与文字同色的边框。

:::example {id="components/featured-icon/accessibility" label="装饰性与语义图标"}
:::

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-featured-icon` |
| 修饰类 | `sf-featured-icon--circle`, `sf-featured-icon--error`, `sf-featured-icon--info`, `sf-featured-icon--neutral`, `sf-featured-icon--primary`, `sf-featured-icon--soft`, `sf-featured-icon--solid`, `sf-featured-icon--square`, `sf-featured-icon--success`, `sf-featured-icon--warning` |
| 尺寸 | `sf-featured-icon--size-1`, `sf-featured-icon--size-1/2`, `sf-featured-icon--size-1/3`, `sf-featured-icon--size-2`, `sf-featured-icon--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

组件会读取由修饰类赋值的变量。下表说明外观的组成。这些变量供内部使用，名称和实现可能变化。项目应通过共用令牌调整外观；若需深度定制智能组件，请修改其模板（见[组件变量](/zh-hans/guide/components/what-is/#组件变量)）。默认值来自区块的基础规则（`.sf-featured-icon`）；无默认值时仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-featured-icon--background-color` | `var(--sf-featured-icon--container)` | `background-color` |
| `--sf-featured-icon--box-shadow` | `none` | `box-shadow` |
| `--sf-featured-icon--container` | `var(--sf-surface-container)` | `--sf-featured-icon--background-color`, `border-color` |
| `--sf-featured-icon--foreground-color` | `var(--sf-featured-icon--on-container)` | `--sf-icon--color` |
| `--sf-featured-icon--icon-size` | `var(--sf-text-height-1)` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `--sf-featured-icon--padding` |
| `--sf-featured-icon--on-container` | `var(--sf-on-surface-variant)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--on-tone` | `var(--sf-on-surface-inverse)` | `--sf-featured-icon--foreground-color` |
| `--sf-featured-icon--padding` | `var(--sf-ui-1--space-y-tightness-default)` | `padding` |
| `--sf-featured-icon--radius` | `var(--sf-radius-circle)` | `border-radius` |
| `--sf-featured-icon--square-radius` | `var(--sf-radius-1)` | `--sf-featured-icon--radius` |
| `--sf-featured-icon--tone` | `var(--sf-on-surface)` | `--sf-featured-icon--background-color` |

## 另请参阅

- [图标](/zh-hans/components/content/icons/)
