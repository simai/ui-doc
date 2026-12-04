---
title: "条纹"
description: "用垂直线、水平线、网格或对角细线填充元素背景。"
---

# 条纹

`stripe-1` 至 `stripe-4` 在背景上绘制 1px 宽的垂直线、水平线、网格或对角线。分别使用[条纹颜色](/zh-hans/utilities/stripes/stripes-color/)和[条纹尺寸](/zh-hans/utilities/stripes/stripes-size/)类设置颜色与间距。适用于占位衬底、拖放区域或方格纸图案。

## 示例

### 图案

各示例下方标有图案类。间距设为 `stripe-size-4`，使用默认颜色。

:::example {id="utilities/stripes/stripes" label="stripe-1 … stripe-4"}
:::

### 视口宽度

宽度前缀从指定视口宽度起生效。调整视口宽度：默认显示垂直条纹，从 `md` 起显示网格，从 `xl` 起显示对角线。

:::example {id="utilities/stripes/stripes-responsive" label="根据视口宽度切换条纹"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `stripe-1` | `background-image: repeating-linear-gradient(90deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |
| `stripe-2` | `background-image: repeating-linear-gradient(0deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:stripe-1`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-stripe--color` | `var(--sf-surface-state-select)` |
| `--sf-px` | `1px` |
| `--sf-stripe--size` | `var(--sf-space-1\/2)` |

## 用法

| 类 | 线条 |
| :--- | :--- |
| `stripe-1` | 垂直线 |
| `stripe-2` | 水平线 |
| `stripe-3` | 由垂直线和水平线组成的网格 |
| `stripe-4` | 135° 对角线 |

同时添加图案类和间距类；否则线条会连成纯色填充。

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0 radius-surface">
  图表占位区
</div>
```

未设置颜色类时，线条采用 `surface-inverse`：在浅色主题上显示深色，在深色主题上显示浅色。

## 限制

- 默认间距等于线宽（1px），不使用 `stripe-size-*` 时，元素会被条纹颜色完全填满。
- 此类设置 `background-image`，会替换同一元素上的背景图像或渐变；线条之间仍能看到背景色。
- 此系列没有状态前缀。

## 相关内容

- [条纹颜色](/zh-hans/utilities/stripes/stripes-color/)
- [条纹尺寸](/zh-hans/utilities/stripes/stripes-size/)
- [背景图案](/zh-hans/utilities/background/background-pattern/)
