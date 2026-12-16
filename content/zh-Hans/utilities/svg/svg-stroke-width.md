---
title: "描边宽度"
description: "按 0 至 10px 的等级设置 SVG 图形的描边宽度。"
---

# 描边宽度

`stroke-0` 至 `stroke-10` 通过 `stroke-width` 设置 SVG 图形的描边宽度，可用于线性图标、示意图和图表。

## 示例

### 等级

在 `1rem = 16px` 时，等级数字等于宽度的像素数。本例中，绘图坐标中的一个像素等于一个屏幕像素。

:::example {id="utilities/svg/svg-stroke-width" label="描边宽度等级"}
:::

### 视口宽度

宽度前缀从指定视口宽度起生效。调整视口宽度：从 `md` 起描边变粗，从 `xl` 起进一步变粗。

:::example {id="utilities/svg/svg-stroke-width-responsive" label="根据视口宽度调整描边宽度"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `stroke-1` | `stroke-width: var(--sf-line--border)` | — |
| `stroke-2` | `stroke-width: var(--sf-line--indicator)` | — |
| `stroke-3` | `stroke-width: var(--sf-a3)` | — |
| `stroke-4` | `stroke-width: var(--sf-a4)` | — |
| `stroke-5` | `stroke-width: var(--sf-a5)` | — |
| `stroke-6` | `stroke-width: var(--sf-a6)` | — |
| `stroke-7` | `stroke-width: var(--sf-a7)` | — |
| `stroke-8` | `stroke-width: var(--sf-a8)` | — |
| `stroke-9` | `stroke-width: var(--sf-a9)` | — |
| `stroke-10` | `stroke-width: var(--sf-b0)` | — |
| `stroke-0` | `stroke-width: var(--sf-0)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:stroke-1`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## 用法

### 等级

| 类 | 令牌 | 宽度 |
| :--- | :--- | ---: |
| `stroke-0` | `--sf-0` | 0 |
| `stroke-1` … `stroke-9` | `--sf-a1` … `--sf-a9` | 1px … 9px |
| `stroke-10` | `--sf-b0` | 10px |

### 图形缩放

宽度以 CSS 单位给出，但绘制时使用 SVG 坐标系。如果 `viewBox` 尺寸为元素尺寸的一半，描边看起来就会粗一倍。例如，尺寸为 48px、`viewBox="0 0 24 24"` 的图标使用 `stroke-2` 时，线宽为 4px。

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## 限制

- 这组类不支持状态前缀。

## 相关内容

- [描边颜色](/zh-hans/utilities/svg/svg-stroke-color/)
- [描边端点](/zh-hans/utilities/svg/svg-stroke-line-cap/)
- [描边连接](/zh-hans/utilities/svg/svg-stroke-line-join/)
