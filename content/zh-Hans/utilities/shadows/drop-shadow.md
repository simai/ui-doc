---
title: "投影"
description: "根据层级沿元素可见部分的轮廓投下阴影，适用于图标、透明图片和文字。"
---

# 投影

`drop-shadow-{level}` 类通过 `drop-shadow()` 滤镜沿元素可见部分的形状绘制层级阴影。适用于图标、SVG 和带透明区域的图像。对于矩形区块，请使用[元素阴影](/zh-hans/utilities/shadows/element-shadow/)。

## 示例

### 四种层级

各示例下方标有所用的阴影类。

:::example {id="utilities/shadows/drop-shadow" label="drop-shadow-flat … drop-shadow-modal"}
:::

### 投影与元素阴影

`shadow-overlay` 按矩形绘制阴影，`drop-shadow-overlay` 按可见轮廓绘制阴影。

:::example {id="utilities/shadows/drop-shadow-compare" label="shadow-overlay 和 drop-shadow-overlay"}
:::

### 悬停

使用 `hover:` 前缀可在悬停时改变投影。将指针移到星形上查看效果。

:::example {id="utilities/shadows/drop-shadow-hover" label="hover:drop-shadow-overlay"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `drop-shadow-flat` | `box-shadow: none; filter: none` | — |
| `drop-shadow-raised` | `box-shadow: none; filter: drop-shadow(0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-overlay` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-modal` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color))` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

[使用条件](/zh-hans/guide/utilities/conditions/)：不支持视口宽度前缀；支持 `hover:`。例如 `hover:drop-shadow-flat`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## 用法

层级与[元素阴影](/zh-hans/utilities/shadows/element-shadow/)相同：`drop-shadow-flat` 移除投影，`drop-shadow-raised`、`drop-shadow-overlay` 和 `drop-shadow-modal` 分别绘制抬升、浮层和模态窗口的投影。每一层都是一个独立的 `drop-shadow()`，使用来自主题的 `--sf-shadow-key-color` 或 `--sf-shadow-ambient-color`。

```html
<img class="drop-shadow-raised" src="/images/product.png" alt="耳机">
<svg class="drop-shadow-overlay color-primary" aria-hidden="true">…</svg>
```

## 限制

- 此类会移除元素的 `box-shadow`，因此同一元素无法同时使用投影和元素阴影。
- 投影类会设置完整的 `filter` 属性，覆盖同一元素的其他滤镜。
- 这组类不支持视口宽度前缀。

## 相关内容

- [元素阴影](/zh-hans/utilities/shadows/element-shadow/)
- [悬浮层级](/zh-hans/guide/colour/elevation/)
