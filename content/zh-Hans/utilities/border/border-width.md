---
title: "边框宽度"
description: "为整个元素、某一轴或某一边设置 0 到 10 像素的边框宽度等级。"
---

# 边框宽度

`border-{n}` 为所有边、一个轴或单边设置 `border-width`。`border-0`、`border-1` 和 `border-2` 适用于界面的常规边框和线条；`3` 至 `10` 为扩展等级，适合装饰边框等特殊情况。

## 示例

### 宽度等级

示例下方标出设置宽度的类。

:::example {id="utilities/border/border-width" label="border-0 … border-10"}
:::

### 单边和单轴

单边类仅设置该边的宽度。

:::example {id="utilities/border/border-width-sides" label="单边和单轴的宽度"}
:::

### 视口宽度

宽度前缀从指定视口宽度起生效。调整窗口：横条最初没有边框，从 `md` 起出现细边框，从 `xl` 起加粗。卡片在窄屏上只有上、下边框，从 `sm` 起显示完整边框。

:::example {id="utilities/border/border-width-responsive" label="按视口宽度切换边框宽度"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `border-1` | `border-width: var(--sf-line--border)` | — |
| `border-2` | `border-width: var(--sf-line--indicator)` | — |
| `border-{value}` | `border-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-10` | `border-width: var(--sf-b0)` | — |
| `border-0` | `border-width: var(--sf-0)` | — |
| `border-top-1` | `border-top-width: var(--sf-line--border)` | — |
| `border-top-2` | `border-top-width: var(--sf-line--indicator)` | — |
| `border-top-{value}` | `border-top-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-top-10` | `border-top-width: var(--sf-b0)` | — |
| `border-top-0` | `border-top-width: var(--sf-0)` | — |
| `border-inline-end-1` | `border-inline-end-width: var(--sf-line--border)` | — |
| `border-inline-end-2` | `border-inline-end-width: var(--sf-line--indicator)` | — |
| `border-inline-end-{value}` | `border-inline-end-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-end-10` | `border-inline-end-width: var(--sf-b0)` | — |
| `border-inline-end-0` | `border-inline-end-width: var(--sf-0)` | — |
| `border-bottom-1` | `border-bottom-width: var(--sf-line--border)` | — |
| `border-bottom-2` | `border-bottom-width: var(--sf-line--indicator)` | — |
| `border-bottom-{value}` | `border-bottom-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-bottom-10` | `border-bottom-width: var(--sf-b0)` | — |
| `border-bottom-0` | `border-bottom-width: var(--sf-0)` | — |
| `border-inline-start-1` | `border-inline-start-width: var(--sf-line--border)` | — |
| `border-inline-start-2` | `border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-inline-start-{value}` | `border-inline-start-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-start-10` | `border-inline-start-width: var(--sf-b0)` | — |
| `border-inline-start-0` | `border-inline-start-width: var(--sf-0)` | — |
| `border-x-1` | `border-inline-end-width: var(--sf-line--border); border-inline-start-width: var(--sf-line--border)` | — |
| `border-x-2` | `border-inline-end-width: var(--sf-line--indicator); border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-x-{value}` | `border-inline-end-width: var(--sf-a{value}); border-inline-start-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-x-10` | `border-inline-end-width: var(--sf-b0); border-inline-start-width: var(--sf-b0)` | — |
| `border-x-0` | `border-inline-end-width: var(--sf-0); border-inline-start-width: var(--sf-0)` | — |
| `border-y-1` | `border-top-width: var(--sf-line--border); border-bottom-width: var(--sf-line--border)` | — |
| `border-y-2` | `border-top-width: var(--sf-line--indicator); border-bottom-width: var(--sf-line--indicator)` | — |
| `border-y-{value}` | `border-top-width: var(--sf-a{value}); border-bottom-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-y-10` | `border-top-width: var(--sf-b0); border-bottom-width: var(--sf-b0)` | — |
| `border-y-0` | `border-top-width: var(--sf-0); border-bottom-width: var(--sf-0)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:border-1`。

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

### 宽度等级

| 类 | `1rem = 16px` 时的宽度 |
| :--- | :--- |
| `border-0` | 0 |
| `border-1` … `border-9` | 1 至 9 px，步长为 1 px |
| `border-10` | 10px |

该等级以 `rem` 定义，会随根字号增大。

### 各边

| 模式 | 设置范围 |
| :--- | :--- |
| `border-top-{n}`, `border-bottom-{n}` | 上边或下边 |
| `border-inline-start-{n}`, `border-inline-end-{n}` | 行首边或行尾边 |
| `border-x-{n}` | 水平方向的两边 |
| `border-y-{n}` | 上、下两边 |

### 颜色与样式

核心将边框样式默认设为实线，因此只设置宽度就能显示边框。在添加[边框颜色](/zh-hans/utilities/border/border-color/)类之前，边框沿用文字颜色。

```html
<div class="border-1 border-outline-variant radius-surface p-3">卡片</div>
<h2 class="border-bottom-2 border-primary">区段</h2>
<blockquote class="border-inline-start-4 border-tertiary p-x-3">引文</blockquote>
```

### 核心类 border

`border` 一次设置完整边框：`border: var(--sf-px) var(--sf-outline-variant) solid`。所得边框为一个像素宽的实线，采用区域边缘颜色，适合卡片和面板。宽度使用 `--sf-px`，不会像 `rem` 等级那样随字号变化。该类支持视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:` 和状态前缀 `hover:`。

[边框样式](/zh-hans/utilities/border/border-style/)中的 `border-none` 通过 `border-style: none` 移除边框。它没有前缀，因此按视口控制边框显示时需在 `border` 一侧设置前缀。

```html
<div class="border radius-surface p-3">带边框的卡片</div>
<div class="md:border p-3">从 md 宽度起显示边框</div>
```

## 限制

- 水平边使用逻辑方向，从右到左书写时 `inline-start` 与 `inline-end` 会交换位置。对于不支持逻辑属性的浏览器，发行版会根据祖先的 `dir="rtl"` 设置物理边。
- 边框计入元素尺寸。核心设置了 `box-sizing: border-box`，因此较宽的边框会减少可用于内容的空间。
- 此系列没有状态前缀。

## 相关内容

- [边框颜色](/zh-hans/utilities/border/border-color/)
- [边框样式](/zh-hans/utilities/border/border-style/)
- [圆角](/zh-hans/utilities/border/border-radius/)
- [边框、圆角与层级](/zh-hans/guide/size-and-type/borders-and-radii/#边框)
