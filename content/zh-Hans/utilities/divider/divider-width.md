---
title: "分隔线宽度"
description: "在纵向或横向排列的相邻元素之间绘制线条并设置宽度。"
---

# 分隔线宽度

将 `divider-y-{n}` 和 `divider-x-{n}` 应用于容器，可在相邻子元素之间绘制分隔线。`divider-y-*` 用于纵向列表，`divider-x-*` 用于横向排列的元素。适合列表、菜单和按钮组，无需分别为每一项设置边框。

## 示例

### 纵向元素之间

各列表示例下方标有容器的宽度类，颜色由 `divider-outline` 指定。

:::example {id="utilities/divider/divider-width" label="divider-y-1 … divider-y-4"}
:::

### 横向元素之间

:::example {id="utilities/divider/divider-width-x" label="divider-x-1 … divider-x-4"}
:::

### 倒序排列

容器使用倒序排列（`flex-col-reverse`）时，线条会出现在错误的一侧，最上方一项的顶部会多出一条线。`divider-y-reverse` 可以将线条移到各项的另一侧。

:::example {id="utilities/divider/divider-width-reverse" label="divider-y-reverse"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `divide-x-1` (`.divide-x-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--border) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-1` (`.divide-y-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--border) * var(--sf-divide-y-reverse))` | — |
| `divide-x-2` (`.divide-x-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--indicator) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-2` (`.divide-y-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--indicator) * var(--sf-divide-y-reverse))` | — |
| `divide-x-3` (`.divide-x-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a4) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a4) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-3` (`.divide-y-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a4) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a4) * var(--sf-divide-y-reverse))` | — |
| `divide-x-4` (`.divide-x-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a8) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a8) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-4` (`.divide-y-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a8) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a8) * var(--sf-divide-y-reverse))` | — |
| `divide-x-0` (`.divide-x-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-0) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-0) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-0` (`.divide-y-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-0) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-0) * var(--sf-divide-y-reverse))` | — |
| `divide-y-reverse` (`.divide-y-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse: 1` | — |
| `divide-x-reverse` (`.divide-x-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse: 1` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a4` | `0.25rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-0` | `0` |

## 用法

### 宽度等级

| 类 | `1rem = 16px` 时的宽度 |
| :--- | :--- |
| `divider-y-1`, `divider-x-1` | 1px |
| `divider-y-2`, `divider-x-2` | 2px |
| `divider-y-3`, `divider-x-3` | 4px |
| `divider-y-4`, `divider-x-4` | 8px |

### 线条的位置

除第一个可见子元素外，每个可见子元素都通过边框形成分隔线。`divider-y-*` 在顶部绘制，`divider-x-*` 在行首侧绘制。具有 `hidden` 属性的子元素会被跳过。`divider-y-reverse` 和 `divider-x-reverse` 分别将线条移至底部和行末侧。

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">个人资料</li>
  <li class="p-y-2">通知</li>
  <li class="p-y-2">安全</li>
</ul>
```

### 颜色和样式

未设置颜色类时，线条使用文字颜色。可分别通过[分隔线颜色](/zh-hans/utilities/divider/divider-color/)和[分隔线样式](/zh-hans/utilities/divider/divider-style/)类调整。

每个类都有一个用 `divide-` 代替 `divider-` 的别名，例如 `divide-y-1` 等同于 `divider-y-1`。编写标记时请使用 `divider-`。

### 核心类 divider 和 divider-none

这两个类可以直接开启或移除分隔线，无需单独设置宽度和颜色。与宽度等级类一样，它们应用于容器，作用于除第一个可见子元素之外的其余可见子元素。

| 类 | 第一个可见项之后各项使用的 CSS |
| :--- | :--- |
| `divider` | `border: var(--sf-px) var(--sf-outline-variant) solid` |
| `divider-none` | `border-width: var(--sf-0)` |

`divider` 绘制一像素宽的区域边缘色线条。`divider-none` 将各项的边框宽度清零，移除分隔线。这两个类不支持视口宽度或状态前缀。

```html
<ul class="flex flex-col divider">
  <li class="p-y-2">个人资料</li>
  <li class="p-y-2">通知</li>
</ul>
```

## 限制

- 当前发行版中的 `divider-y-0` 和 `divider-x-0` 会绘制浏览器的中等宽度线条（约 3px），因为无单位值未设置有效的边框宽度。要移除线条，请使用 `divider-none`。
- 核心类 `divider` 在第一个可见项之后各项的四周绘制 1px 边框。如果只需要相邻项目间的线条，请使用 `divider-y-1` 或 `divider-x-1` 并添加颜色类。
- 线条占据项目空间，计入项目尺寸。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [分隔线颜色](/zh-hans/utilities/divider/divider-color/)
- [分隔线样式](/zh-hans/utilities/divider/divider-style/)
- [分隔线不透明度](/zh-hans/utilities/divider/divider-opacity/)
- [边框宽度](/zh-hans/utilities/border/border-width/)
