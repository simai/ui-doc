---
title: "过渡属性"
description: "对颜色、阴影、变换或尺寸等指定属性应用平滑过渡，使用主题中的时长和曲线。"
---

# 过渡属性

`transition-*` 选择平滑变化的属性，并设置主题过渡时长和缓动曲线。适用于在悬停、聚焦或更换类时改变颜色、阴影、变换或尺寸的元素。

## 示例

### 属性组

将指针移到示例上：所有示例都会改变文字颜色、边框、阴影和缩放比例。标题标有所用的类，只有该类包含的属性会平滑变化，其余属性立即切换。

:::example {id="utilities/animation/animation-transition-property" label="平滑变化的属性"}
:::

### 尺寸

悬停在横条上或按 Tab 聚焦，横条的宽度和高度都会增大。仅类名指定的尺寸平滑变化。

:::example {id="utilities/animation/animation-transition-property-size" label="宽度和高度过渡"}
:::

### 视口宽度

宽度前缀从指定视口宽度起生效。调整视口宽度：窄屏上颜色直接切换，从 `md` 起平滑过渡。

:::example {id="utilities/animation/animation-transition-property-responsive" label="根据视口宽度启用过渡"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `transition-none` | `transition-property: none` | — |
| `transition-all` | `transition-property: all; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition` | `transition-property: color, background-color, border-color, fill, stroke, opacity, box-shadow, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-colors` | `transition-property: color, background-color, border-color, fill, stroke, -webkit-text-decoration-color; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, -webkit-text-decoration-color; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-opacity` | `transition-property: opacity; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-shadow` | `transition-property: box-shadow; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-transform` | `transition-property: -webkit-transform; transition-property: transform; transition-property: transform, -webkit-transform; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-width` | `transition-property: width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-height` | `transition-property: height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-size` | `transition-property: width, height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-width` | `transition-property: max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-height` | `transition-property: max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-size` | `transition-property: max-width, max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex` | `transition-property: flex, flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex-basis` | `transition-property: flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-layout` | `transition-property: flex-grow, flex-shrink, flex-basis, width, min-width, max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:transition-none`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |
| `--sf-duration-normal` | `0.3S` |

## 用法

### 选择属性组

除 `transition-none` 外，每个类都使用 `--sf-duration-normal`（0.3 秒）和 `--sf-ease-move` 曲线。

| 类 | 平滑变化的属性 |
| :--- | :--- |
| `transition` | 颜色、不透明度、阴影、变换和滤镜 |
| `transition-colors` | 文字、背景、边框、下划线、填充和描边颜色 |
| `transition-opacity` | 不透明度 |
| `transition-shadow` | 阴影 |
| `transition-transform` | 变换 |
| `transition-all` | 所有属性 |
| `transition-none` | 关闭过渡 |

指定较小的属性组比 `transition-all` 更容易预测，浏览器的处理开销也更低，因为只有预期的属性会平滑变化。

```html
<button type="button" class="transition-colors hover:color-primary">按钮</button>
<div class="transition hover:shadow-overlay hover:scale-105">卡片</div>
```

### 尺寸与弹性布局

| 类 | 平滑变化的属性 |
| :--- | :--- |
| `transition-width`, `transition-height`, `transition-size` | 宽度、高度或二者 |
| `transition-max-width`, `transition-max-height`, `transition-max-size` | `max-*` 尺寸限制 |
| `transition-flex`, `transition-flex-basis` | `flex` 和 `flex-basis` |
| `transition-layout` | `flex-grow`, `flex-shrink`, `flex-basis`, `width`, `min-width`, `max-width` |

`transition-layout` 适用于在固定宽度和 `flex-1` 之间切换的面板。

### 更改时长

过渡时长和曲线来自令牌。要为单个区块调整它们，请在该区块上覆盖令牌：

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## 限制

- `duration-*` 和 `ease-*` 与 `transition-*` 以相同的优先级设置相同属性，结果取决于样式表顺序。在使用 `transition-*` 的元素上通过令牌调整时长和曲线。
- 平滑过渡需要两端都为数值。切换到 `auto`、`fit-content`、`max-content` 或从这些值切换回来时会立即跳变。
- 这些类不会响应系统的减少动态效果设置（`prefers-reduced-motion`）。
- 这组类不支持状态前缀。

## 相关内容

- [过渡时长](/zh-hans/utilities/animation/animation-transition-duration/)
- [过渡缓动函数](/zh-hans/utilities/animation/animation-transition-timing-function/)
- [过渡延迟](/zh-hans/utilities/animation/animation-transition-delay/)
- [缩放](/zh-hans/utilities/transform/transform-scale/)
