---
title: "背景模糊"
description: "模糊透过元素看到的内容，形成磨砂玻璃效果。"
---

# 背景模糊

`backdrop-blur-*` 会模糊元素后方的所有内容，同时让元素本身及其内容保持清晰。适用于叠在图片或滚动内容上的面板和页眉。

## 示例

### 模糊等级

各示例中央的方框使用了相应的类，底图仅在框内发生变化。`backdrop-blur` 与 `backdrop-blur-medium` 效果相同。

:::example {id="utilities/backdrop-filter/backdrop-blur" label="背景模糊等级"}
:::

### 悬停

将指针移到图片上，方框后方的背景会变得模糊。

:::example {id="utilities/backdrop-filter/backdrop-blur-hover" label="hover:backdrop-blur-large"}
:::

### 磨砂面板

同一面板使用半透明的背景颜色角色，并调整背后内容的模糊程度和饱和度。

:::example {id="utilities/backdrop-filter/backdrop-blur-combined" label="组合背景滤镜类"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `backdrop-blur-small` | `--sf-backdrop-blur: blur(var(--sf-blur-small)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-medium` | `--sf-backdrop-blur: blur(var(--sf-blur-medium)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-large` | `--sf-backdrop-blur: blur(var(--sf-blur-large)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-none` | `--sf-backdrop-blur: blur(var(--sf-blur-none)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

[使用条件](/zh-hans/guide/utilities/conditions/)：不支持视口宽度前缀；支持 `hover:`。例如 `hover:backdrop-blur-small`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-backdrop-brightness` | 由主题设置 |
| `--sf-backdrop-contrast` | 由主题设置 |
| `--sf-backdrop-grayscale` | 由主题设置 |
| `--sf-backdrop-hue-rotate` | 由主题设置 |
| `--sf-backdrop-invert` | 由主题设置 |
| `--sf-backdrop-opacity` | 由主题设置 |
| `--sf-backdrop-saturate` | 由主题设置 |
| `--sf-backdrop-sepia` | 由主题设置 |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## 用法

### 选择等级

| 类 | 令牌 | 半径 |
| :--- | :--- | ---: |
| `backdrop-blur-none` | `--sf-blur-none` | 0 |
| `backdrop-blur-small` | `--sf-blur-small` | 2px |
| `backdrop-blur`, `backdrop-blur-medium` | `--sf-blur-medium` | 4px |
| `backdrop-blur-large` | `--sf-blur-large` | 8px |

以下数值以 `1rem = 16px` 为准。[元素模糊](/zh-hans/utilities/filters/filter-blur/)类也使用这些令牌。

### 磨砂面板

使用半透明背景有助于保持文字对比度，模糊效果则能淡化文字下方的细节。

```html
<header class="sticky top-0 bg-surface-container-strong backdrop-blur-large backdrop-saturate-3">…</header>
```

同一元素可以叠加不同系列的背景滤镜。带 `hover:` 前缀的类也会与其他滤镜叠加。

## 限制

- 只有透过透明或半透明的元素背景才能看到效果。不透明的背景会遮住后方的内容。
- 背景滤镜类的效果可以继承。带 `backdrop-*` 类的元素嵌套在同类元素内时，也会获得祖先的滤镜函数。例如，将 `backdrop-sepia` 嵌套在 `backdrop-blur` 内，会同时产生棕褐色调和模糊效果。
- 任何取值都会为元素创建新的层叠上下文，并使其成为 `position: fixed` 后代元素的包含块。

## 相关内容

- [元素模糊](/zh-hans/utilities/filters/filter-blur/)
- [背景亮度](/zh-hans/utilities/backdrop-filter/backdrop-brightness/)
- [背景饱和度](/zh-hans/utilities/backdrop-filter/backdrop-saturate/)
