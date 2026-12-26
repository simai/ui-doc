---
title: "背景渐变"
description: "通过 gr1-、gr2- 和 gr3- 类从主题颜色角色中指定渐变色标。"
---

# 背景渐变

`gr1-*`、`gr2-*` 和 `gr3-*` 分别设置背景渐变的第一、第二和第三个色标。使用 `gr-line-*`、`gr-radial-*`、`gr-conic-*` 或 `bg-gradient-to-*` 类型类绘制渐变。需要使用主题角色颜色时，可搭配这些色标类。

## 示例

### 两个色标

线性渐变 `gr-line-2` 搭配不同的颜色对。每个示例下方标有颜色类。

:::example {id="utilities/background/background-gradient-background" label="gr1- 和 gr2- 配合 gr-line-2"}
:::

### 三个色标

在线性、径向和锥形渐变中使用相同的三个颜色。

:::example {id="utilities/background/background-gradient-background-three" label="gr1-、gr2- 和 gr3- 配合三色标渐变"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## 用法

### 工作原理

颜色类将值写入变量，渐变类型类读取这些变量：

| 颜色类 | 变量 | 色标 |
| :--- | :--- | :--- |
| `gr1-*` | `--sf-gradient--color-1` | 第一个 |
| `gr2-*` | `--sf-gradient--color-2` | 第二个 |
| `gr3-*` | `--sf-gradient--color-3` | 第三个 |

`from-*`、`via-*` 和 `to-*` 会写入相同的变量。在同一页面上请选择一种一致的写法。

```html
<div class="gr-line-2 gr1-primary gr2-tertiary h-e0"></div>
<div class="gr-radial-3 gr1-primary gr2-warning gr3-success h-e0"></div>
```

### 可用颜色

可用值包括 `transparent`、`current`、`inherit`，表面 `surface-0` 至 `surface-2`，`on-surface`，强调色 `primary`、`secondary`、`tertiary` 及其容器色，以及状态色 `success` 和 `warning`。

## 限制

- 单独使用颜色类不会绘制渐变，还需要渐变类型类。
- 渐变变量可以继承。嵌套元素只设置类型而没有自己的颜色时，会使用父元素的颜色。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [渐变类型](/zh-hans/utilities/background/background-gradient-type/)
- [渐变色标](/zh-hans/utilities/background/background-gradient-stops/)
- [背景裁剪](/zh-hans/utilities/background/background-clip/)
