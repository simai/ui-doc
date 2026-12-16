---
title: "描边颜色"
description: "通过主题边框颜色角色设置 SVG 图形的描边颜色。"
---

# 描边颜色

`stroke-*` 通过主题边框角色设置 SVG 图形的 `stroke` 描边颜色，可用于线性图标、示意图和图表。

## 示例

### 颜色角色

:::example {id="utilities/svg/svg-stroke-color" label="描边颜色"}
:::

### 悬停

将指针移到圆形上，描边会变为 `primary` 色。

:::example {id="utilities/svg/svg-stroke-color-hover" label="hover:stroke-primary"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `stroke-transparent` | `stroke: var(--sf-transparent)` | — |
| `stroke-current` | `stroke: var(--sf-current)` | — |
| `stroke` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-outline` | `stroke: var(--sf-outline)` | — |
| `stroke-outline-variant` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-primary` | `stroke: var(--sf-primary)` | — |
| `stroke-secondary` | `stroke: var(--sf-secondary)` | — |
| `stroke-tertiary` | `stroke: var(--sf-tertiary)` | — |
| `stroke-error` | `stroke: var(--sf-error)` | — |
| `stroke-warning` | `stroke: var(--sf-warning)` | — |
| `stroke-success` | `stroke: var(--sf-success)` | — |
| `stroke-info` | `stroke: var(--sf-info)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度前缀；状态前缀为 `hover:`。例如 `hover:stroke-transparent`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## 用法

### 选择角色

| 类 | 角色 |
| :--- | :--- |
| `stroke`, `stroke-outline-variant` | 柔和边框：`--sf-outline-variant` |
| `stroke-outline` | 醒目边框：`--sf-outline` |
| `stroke-primary`, `stroke-secondary`, `stroke-tertiary` | 强调色角色的边框，如 `--sf-primary-outline` |
| `stroke-error`, `stroke-warning`, `stroke-success` | 状态色角色的边框 |
| `stroke-current` | 文字颜色 |
| `stroke-transparent` | 隐藏可见描边 |

描边颜色取自边框角色（`--sf-outline-*`）。`stroke-primary` 与强调色输入框的边框颜色一致，有别于 `fill-primary` 的填充色。

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## 限制

- 这组类不支持视口宽度前缀。

## 相关内容

- [描边宽度](/zh-hans/utilities/svg/svg-stroke-width/)
- [填充颜色](/zh-hans/utilities/svg/svg-fill-color/)
- [边框颜色](/zh-hans/utilities/border/border-color/)
