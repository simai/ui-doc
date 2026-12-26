---
title: "条纹尺寸"
description: "将背景线条之间的重复间距设置为 2 至 5 像素。"
---

# 条纹尺寸

`stripe-size-{n}` 为[条纹](/zh-hans/utilities/stripes/stripes/)类设置相邻线条之间的距离。线宽保持 1px。较大的间距适合清晰可辨的网格，较小的间距适合致密纹理。

## 示例

### 间距等级

各示例下方标有间距类。`stripe-1 stripe-primary` 指定图案和颜色。

:::example {id="utilities/stripes/stripes-size" label="stripe-size-1 … stripe-size-4"}
:::

### 视口宽度

宽度前缀从指定视口宽度起生效。调整视口宽度，可以看到网格间距从 `md` 起增大。

:::example {id="utilities/stripes/stripes-size-responsive" label="根据视口宽度调整间距"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `stripe-size-1` | `--sf-stripe--size: var(--sf-space-1/4)` | — |
| `stripe-size-2` | `--sf-stripe--size: var(--sf-space-1/3)` | — |
| `stripe-size-3` | `--sf-stripe--size: var(--sf-space-1/2)` | — |
| `stripe-size-4` | `--sf-stripe--size: var(--sf-space-1)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:stripe-size-1`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-space-1/4` | `0.25rem; 从视口宽度 lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; 从视口宽度 lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; 从视口宽度 lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); 从视口宽度 lg: var(--sf-b6)` |

在 CSS 中，名称中的斜杠需要转义：`var(--sf-space-1\/4)`。

## 用法

| 类 | `1rem = 16px` 时的间距 |
| :--- | :--- |
| `stripe-size-1` | 2px |
| `stripe-size-2` | 3px |
| `stripe-size-3` | 4px |
| `stripe-size-4` | 5px |

间距以 `rem` 定义，会随根字号增大。此类设置 `--sf-stripe--size`。

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0"></div>
```

## 限制

- 省略间距类时，间距等于线宽（1px），各条纹连成纯色填充。
- 此系列没有状态前缀。

## 相关内容

- [条纹](/zh-hans/utilities/stripes/stripes/)
- [条纹颜色](/zh-hans/utilities/stripes/stripes-color/)
