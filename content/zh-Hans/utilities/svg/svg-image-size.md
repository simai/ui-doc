---
title: "SVG 图像尺寸"
description: "根据字号等级设置图标的宽度和高度。"
---

# SVG 图像尺寸

`svg-*` 按字号等级设置元素的宽度和高度。例如，`svg-3` 与 `text-3` 的字号相同。用于 SVG 图标时，可以让图标和相邻文字尺寸一致。

## 示例

### 等级

等级从 `svg-1/4` 到 `svg-12`。

:::example {id="utilities/svg/svg-image-size" label="尺寸等级"}
:::

### 与文字并排

图标和文字使用相同的等级时，尺寸相同。

:::example {id="utilities/svg/svg-image-size-text" label="svg-* 与 text-* 并排"}
:::

### 视口宽度

宽度前缀从指定视口宽度起生效。调整视口宽度：图标从 `md` 起增大，从 `xl` 起再次增大。

:::example {id="utilities/svg/svg-image-size-responsive" label="根据视口宽度调整尺寸"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `svg-1/4` | `width: var(--sf-text-size-1/4); height: var(--sf-text-size-1/4); line-height: var(--sf-text-height-1/4)` | — |
| `svg-1/3` | `width: var(--sf-text-size-1/3); height: var(--sf-text-size-1/3); line-height: var(--sf-text-height-1/3)` | — |
| `svg-1/2` | `width: var(--sf-text-size-1/2); height: var(--sf-text-size-1/2); line-height: var(--sf-text-height-1/2)` | — |
| `svg-1` | `width: var(--sf-text-size-1); height: var(--sf-text-size-1); line-height: var(--sf-text-height-1)` | — |
| `svg-2` | `width: var(--sf-text-size-2); height: var(--sf-text-size-2); line-height: var(--sf-text-height-2)` | — |
| `svg-3` | `width: var(--sf-text-size-3); height: var(--sf-text-size-3); line-height: var(--sf-text-height-3)` | — |
| `svg-4` | `width: var(--sf-text-size-4); height: var(--sf-text-size-4); line-height: var(--sf-text-height-4)` | — |
| `svg-5` | `width: var(--sf-text-size-5); height: var(--sf-text-size-5); line-height: var(--sf-text-height-5)` | — |
| `svg-6` | `width: var(--sf-text-size-6); height: var(--sf-text-size-6); line-height: var(--sf-text-height-6)` | — |
| `svg-7` | `width: var(--sf-text-size-7); height: var(--sf-text-size-7); line-height: var(--sf-text-height-7)` | — |
| `svg-8` | `width: var(--sf-text-size-8); height: var(--sf-text-size-8); line-height: var(--sf-text-height-8)` | — |
| `svg-9` | `width: var(--sf-text-size-9); height: var(--sf-text-size-9); line-height: var(--sf-text-height-9)` | — |
| `svg-10` | `width: var(--sf-text-size-10); height: var(--sf-text-size-10); line-height: var(--sf-text-height-10)` | — |
| `svg-11` | `width: var(--sf-text-size-11); height: var(--sf-text-size-11); line-height: var(--sf-text-height-11)` | — |
| `svg-12` | `width: var(--sf-text-size-12); height: var(--sf-text-size-12); line-height: var(--sf-text-height-12)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:svg-1/4`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-text-size-1/4` | `var(--sf-text--size-1\/4)` |
| `--sf-text-height-1/4` | `var(--sf-text--height-1\/4)` |
| `--sf-text-size-1/3` | `var(--sf-text--size-1\/3)` |
| `--sf-text-height-1/3` | `var(--sf-text--height-1\/3)` |
| `--sf-text-size-1/2` | `var(--sf-text--size-1\/2)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-text-size-1` | `var(--sf-text--size-1)` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-text-size-2` | `var(--sf-text--size-2)` |
| `--sf-text-height-2` | `var(--sf-text--height-2)` |
| `--sf-text-size-3` | `var(--sf-text--size-3)` |
| `--sf-text-height-3` | `var(--sf-text--height-3)` |
| `--sf-text-size-4` | `var(--sf-text--size-4)` |
| `--sf-text-height-4` | `var(--sf-text--height-4)` |
| `--sf-text-size-5` | `var(--sf-text--size-5)` |
| `--sf-text-height-5` | `var(--sf-text--height-5)` |
| `--sf-text-size-6` | `var(--sf-text--size-6)` |
| `--sf-text-height-6` | `var(--sf-text--height-6)` |
| `--sf-text-size-7` | `var(--sf-text--size-7)` |
| `--sf-text-height-7` | `var(--sf-text--height-7)` |
| `--sf-text-size-8` | `var(--sf-text--size-8)` |
| `--sf-text-height-8` | `var(--sf-text--height-8)` |
| `--sf-text-size-9` | `var(--sf-text--size-9)` |
| `--sf-text-height-9` | `var(--sf-text--height-9)` |
| `--sf-text-size-10` | `var(--sf-text--size-10)` |
| `--sf-text-height-10` | `var(--sf-text--height-10)` |
| `--sf-text-size-11` | `var(--sf-text--size-11)` |
| `--sf-text-height-11` | `var(--sf-text--height-11)` |
| `--sf-text-size-12` | `var(--sf-text--size-12)` |
| `--sf-text-height-12` | `var(--sf-text--height-12)` |

在 CSS 中，名称中的斜杠需要转义：`var(--sf-text-size-1\/4)`。

## 用法

### 尺寸取值

`svg-{step}` 从 `--sf-text-size-{step}` 读取宽度和高度，`text-{step}` 也从这个令牌读取字号。因此，即使字号等级发生变化，使用同一级的图标仍会与文字尺寸一致。

```html
<span class="flex items-center gap-1 text-2">
  <svg class="svg-2 fill-current" viewBox="0 0 24 24" aria-hidden="true">…</svg>
  收藏
</span>
```

此类能设置任意元素的尺寸，也适用于通过 `<img>` 引入的 SVG 文件。

## 限制

- 宽度和高度使用同一数值。非正方形的图标会按其 `viewBox` 适应正方形区域。
- 此类还会设置对应字号等级的 `line-height`，但这不会影响 `<svg>` 元素本身。
- 这组类不支持状态前缀。

## 相关内容

- [填充颜色](/zh-hans/utilities/svg/svg-fill-color/)
- [描边宽度](/zh-hans/utilities/svg/svg-stroke-width/)
