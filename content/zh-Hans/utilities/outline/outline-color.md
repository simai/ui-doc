---
title: "轮廓颜色"
description: "通过主题颜色角色设置元素的外轮廓颜色，也支持悬停、聚焦和按下状态。"
---

# 轮廓颜色

`outline-{color}` 类通过 `outline-color` 设置轮廓颜色。轮廓绘制在边框外，不占用布局空间。配合轮廓宽度和样式类，可以突出元素而不移动相邻元素。

## 示例

### 颜色角色

每个色样下方标有颜色类。`outline outline-2` 显示轮廓，`outline-offset-2` 设置轮廓与边框之间的距离。

:::example {id="utilities/outline/outline-color" label="轮廓颜色角色"}
:::

### 状态

状态前缀让颜色仅在相应状态下生效。将指针移到第一个按钮上，按 Tab 将焦点移到第二个按钮，然后按住第三个按钮。

:::example {id="utilities/outline/outline-color-states" label="hover:, focus-visible: 和 active:"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `outline-transparent` | `outline-color: var(--sf-transparent)` | — |
| `outline-current` | `outline-color: var(--sf-current)` | — |
| `outline-outline` | `outline-color: var(--sf-outline)` | — |
| `outline-outline-variant` | `outline-color: var(--sf-outline-variant)` | — |
| `outline-primary` | `outline-color: var(--sf-primary-outline)` | — |
| `outline-secondary` | `outline-color: var(--sf-secondary-outline)` | — |
| `outline-tertiary` | `outline-color: var(--sf-tertiary-outline)` | — |
| `outline-error` | `outline-color: var(--sf-error-outline)` | — |
| `outline-warning` | `outline-color: var(--sf-warning-outline)` | — |
| `outline-success` | `outline-color: var(--sf-success-outline)` | — |
| `outline-info` | `outline-color: var(--sf-info-outline)` | — |

[使用条件](/zh-hans/guide/utilities/conditions/)：不支持视口宽度前缀；支持 `active:`、`focus-visible:`、`focus:` 和 `hover:`。例如 `active:outline-transparent`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |

## 用法

| 用途 | 类 |
| :--- | :--- |
| 弱化轮廓 | `outline-outline-variant` |
| 醒目的中性轮廓 | `outline-outline` |
| 突出显示或标记选中项 | `outline-primary` |
| 表示状态 | `outline-error`、`outline-warning`、`outline-success` |
| 使用文字颜色 | `outline-current` |
| 保留透明轮廓 | `outline-transparent` |

元素的轮廓样式默认为 `none`，单独设置颜色不会显示轮廓。核心类 `outline` 会绘制 1px 宽、颜色为 `outline-variant` 的实线轮廓。颜色类可以替换其颜色，[宽度类](/zh-hans/utilities/outline/outline-width/)可以调整其宽度。

```html
<div class="outline outline-2 outline-offset-2 outline-primary radius-surface">选中的卡片</div>
```

### 焦点

核心通过 `--sf-focus--*` 令牌绘制键盘焦点轮廓（`:focus-visible`）。对单个元素使用 `focus-visible:outline-*` 即可改变轮廓颜色。要调整整个项目的颜色，请修改令牌。

## 限制

- 鼠标点击也会触发 `focus:`；仅针对键盘焦点时，使用 `focus-visible:`。
- 这组类不支持视口宽度前缀。
- 在现代浏览器中，轮廓会沿元素的圆角绘制。较旧的浏览器会绘制矩形。

## 相关内容

- [轮廓宽度](/zh-hans/utilities/outline/outline-width/)
- [轮廓样式](/zh-hans/utilities/outline/outline-style/)
- [轮廓偏移](/zh-hans/utilities/outline/outline-offset/)
- [焦点](/zh-hans/guide/size-and-type/focus/)
