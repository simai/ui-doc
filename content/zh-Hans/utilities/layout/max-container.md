---
title: "容器最大宽度"
description: "覆盖嵌套容器在宽屏下默认采用的断点宽度限制。"
---

# 容器最大宽度

在祖先元素上设置 `max-container-{1–8}`，即可改变内部 [`container`](/zh-hans/utilities/layout/container/) 元素的最大宽度。适用于页面或栏目在宽屏下需要比容器默认宽度更窄或更宽的情况。

## 示例

虚线表示带 `max-container-*` 的元素，填充区域是其内部的 `container m-inline-auto`。将视口拉宽至 `lg` 即可看到差异；更窄时三个容器相同。

:::example {id="utilities/layout/max-container" label="max-container-1 和 max-container-8 内的 container"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `max-container-1` (`.max-container-1 .container`) | `width: 100%; 从视口宽度 lg: max-width: var(--sf-container-1--size-max)` | — |
| `max-container-2` (`.max-container-2 .container`) | `width: 100%; 从视口宽度 lg: max-width: var(--sf-container-2--size-max)` | — |
| `max-container-3` (`.max-container-3 .container`) | `width: 100%; 从视口宽度 lg: max-width: var(--sf-container-3--size-max)` | — |
| `max-container-4` (`.max-container-4 .container`) | `width: 100%; 从视口宽度 lg: max-width: var(--sf-container-4--size-max)` | — |
| `max-container-5` (`.max-container-5 .container`) | `width: 100%; 从视口宽度 lg: max-width: var(--sf-container-5--size-max)` | — |
| `max-container-6` (`.max-container-6 .container`) | `width: 100%; 从视口宽度 lg: max-width: var(--sf-container-6--size-max)` | — |
| `max-container-7` (`.max-container-7 .container`) | `width: 100%; 从视口宽度 lg: max-width: var(--sf-container-7--size-max)` | — |
| `max-container-8` (`.max-container-8 .container`) | `width: 100%; 从视口宽度 lg: max-width: var(--sf-container-8--size-max)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响引用它的类、组件及主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-container-1--size-max` | `从视口宽度 lg: var(--sf-h5)` |
| `--sf-container-2--size-max` | `从视口宽度 lg: var(--sf-h6)` |
| `--sf-container-3--size-max` | `从视口宽度 lg: var(--sf-h8)` |
| `--sf-container-4--size-max` | `从视口宽度 lg: var(--sf-i0)` |
| `--sf-container-5--size-max` | `从视口宽度 lg: var(--sf-i1)` |
| `--sf-container-6--size-max` | `从视口宽度 lg: var(--sf-i2)` |
| `--sf-container-7--size-max` | `从视口宽度 lg: var(--sf-i3)` |
| `--sf-container-8--size-max` | `从视口宽度 lg: var(--sf-i4)` |

## 用法

### 类的作用范围

`max-container-{N}` 不改变自身，只作用于所有带 `container` 的后代：

- 在任何视口宽度下设置 `width: 100%`；
- 从 `lg` 起，以 `max-width: var(--sf-container-{N}--size-max)` 替代容器断点的最大宽度。

内边距保持不变。小于 `lg` 时，容器仍使用自身的断点设置。

```html
<body class="max-container-4">
  <header class="container m-inline-auto">…</header>
  <main class="container m-inline-auto">…</main>
</body>
```

### 选择等级

数字越大，容器能扩展得越宽。选择比默认断点宽度更小或更大的值即可缩窄或放宽容器。`max-container-1` 对应 `lg` 的宽度，`max-container-3` 对应 `xl`，`max-container-4` 对应 `xxl`。默认值分别为：`1` 60rem、`2` 64rem、`3` 72rem、`4` 80rem、`5` 88rem、`6` 96rem、`7` 104rem、`8` 112rem。若需全项目调整，请在主题中设置上表的 `--sf-container-{N}--size-max`。

## 限制

- 该类只匹配带 `container` 的元素，对 `md:container` 等带宽度前缀的类无效。
- 此类没有视口宽度或状态前缀，不提供 `md:max-container-4`。
- 此处的 `lg` 指窗口宽度。

## 相关内容

- [容器](/zh-hans/utilities/layout/container/)
- [最大宽度](/zh-hans/utilities/sizes/max-width/)
