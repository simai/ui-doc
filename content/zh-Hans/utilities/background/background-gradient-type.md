---
title: "渐变类型"
description: "绘制两个或三个色标的背景渐变，支持按方向或角度绘制的线性渐变、径向渐变和锥形渐变。"
---

# 渐变类型

`bg-gradient-to-*` 和 `gr-*` 使用 `from-*`、`via-*`、`to-*` 或 `gr1-*`、`gr2-*`、`gr3-*` 的颜色绘制背景渐变。向指定方向绘制线性渐变时用 `bg-gradient-to-*`；按角度绘制线性渐变，或绘制径向、锥形渐变时用 `gr-*`。`bg-none` 可移除背景图像。

## 示例

### 方向

从 `from-primary` 到 `to-tertiary`，向八个方向绘制线性渐变。

:::example {id="utilities/background/background-gradient-type" label="bg-gradient-to-*"}
:::

### 类型和色标数量

颜色使用 `gr1-primary gr2-tertiary gr3-warning`。后缀 `-2` 使用前两个色标，`-3` 使用全部三个。

:::example {id="utilities/background/background-gradient-type-kinds" label="gr-line, gr-radial 和 gr-conic"}
:::

### 角度

`gr-line-*` 沿 `--sf-gradient--angle` 指定的角度绘制线性渐变。默认 `90deg`，即从左向右。

:::example {id="utilities/background/background-gradient-type-angle" label="--sf-gradient--angle"}
:::

### 视口宽度

宽度前缀从指定视口宽度起生效。调整视口宽度：默认显示线性渐变，从 `md` 起显示径向渐变，从 `xl` 起显示锥形渐变。

:::example {id="utilities/background/background-gradient-type-responsive" label="根据视口宽度切换渐变类型"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `bg-none` | `background-image: none` | — |
| `bg-gradient-to-t` | `background-image: linear-gradient(to top in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tr` | `background-image: linear-gradient(to top right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-r` | `background-image: linear-gradient(to right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-br` | `background-image: linear-gradient(to bottom right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-b` | `background-image: linear-gradient(to bottom in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-bl` | `background-image: linear-gradient(to bottom left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-l` | `background-image: linear-gradient(to left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tl` | `background-image: linear-gradient(to top left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:gr-line-2`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-gradient--color-1` | 由主题设置 |
| `--sf-gradient--color-2` | 由主题设置 |
| `--sf-gradient--color-3` | 由主题设置 |
| `--sf-gradient--angle` | `90deg` |

## 用法

### 选择取值

| 类 | 绘制效果 |
| :--- | :--- |
| `bg-gradient-to-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | 朝元素的边或角绘制线性渐变 |
| `gr-line-2`, `gr-line-3` | 按 `--sf-gradient--angle` 指定的角度绘制线性渐变 |
| `gr-radial-2`, `gr-radial-3` | 从中心向边缘过渡 |
| `gr-conic-2`, `gr-conic-3` | 环绕中心旋转过渡 |
| `bg-none` | 移除背景图像 |

`bg-gradient-to-*` 会补全缺失的色标，因此可搭配两种或三种颜色。`gr-*` 名称中的数字表示采用的色标数量。

```html
<div class="bg-gradient-to-br from-primary via-tertiary to-warning h-f0"></div>
<div class="gr-radial-2 gr1-primary-container gr2-surface-page h-f0"></div>
```

### 自定义角度

在项目 CSS 中设置变量即可指定 `gr-line-*` 线性渐变的角度：

```css
.hero {
  --sf-gradient--angle: 135deg;
}
```

## 限制

- 没有起始颜色（`from-*` 或 `gr1-*`）时不会绘制渐变。
- `gr-*` 支持视口宽度前缀；`bg-gradient-to-*` 和 `bg-none` 不支持。
- 渐变类设置 `background-image`，会替换同一元素上的背景图像。

## 相关内容

- [渐变色标](/zh-hans/utilities/background/background-gradient-stops/)
- [背景渐变](/zh-hans/utilities/background/background-gradient-background/)
- [背景裁剪](/zh-hans/utilities/background/background-clip/)
