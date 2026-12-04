---
title: "加载指示器"
description: "表示在持续时间和百分比未知时，该操作正在执行。"
profile: reference
---

# 加载指示器

:badge[sf-loader]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

旋加载器在完成百分比未知时显示操作正在进行。如果百分比已知，请使用[进度指示器](/zh-hans/components/feedback/progress-bar/)；对于具有可预测几何形状的表单或卡片，建议使用[骨架屏](/zh-hans/components/feedback/skeleton/)。

加载指示器——SIMAI 框架的唯一加载指示器。在每级尺寸上，它等于同级按钮图标，因此直接替代图标位置，无需调整；其显示方式如 [加载中的按钮](/zh-hans/components/actions/buttons/#加载中) 所示。

## 示例

:::example {id="components/spinner/basic" label="带标签的加载指示器"}
:::

## 标记结构

最小标记——一个空块 `sf-loader-container`，带有属性。图像和标签由组件脚本自行构建：包含 SVG 弧线的部分 `sf-loader--loading-indicator` 和标签 `sf-loader--text`。

- `data-infinite="true"` 重复动画，直到页面上的加载指示器停止。没有它，动画只执行一个周期并终止，因此在等待未知时长的情况下，该属性是必需的。
- `data-label`为图像下方的可见标签文字。空的 `data-label` 或其缺失会隐藏屏幕阅读器中的旋转加载指示器。
- `data-label-hidden="true"` 从屏幕上移除标签文字并留待屏幕朗读员使用为参见 [仅供朗读员的标签文字](#仅供播音员标签文字)。
- `data-delay`为显示延迟，单位为毫秒为参见 [显示延迟](#显示延迟)。
- 该区块会将其内容沿宽度居中对齐。
- 尺寸设定阶梯的类 `sf-loader--size-…`；没有它，阶梯选择器 `1`。

Spinner 的外观是——一条固定长度的弧线，约占圆周的三分之一，以均匀速度旋转，每秒转一圈。旧版本 `breathing`、`comet` 和 `dots` 在 `data-variant` 中，部分 `sf-loader--circles` 以及属性 `data-sf-spinner` 页面中的功能在 2027 年 1 月 1 日前有效，且绘制相同的弧线；在新布局中已不再显示。页面加载时 Framework 显示的 SIMAI 标志页眉——不是 spinner。

## 变体

### 尺寸

`sf-loader--size-1/3`、`sf-loader--size-1/2`、`sf-loader--size-1` · [参考](#类名)

五级总楼梯尺寸——`sf-loader--size-1/3`，`sf-loader--size-1/2`，`sf-loader--size-1`，`sf-loader--size-2` 和 `sf-loader--size-3`。每级台阶的转盘直径等于同尺寸图标`sf-button`，线条厚度等于该图标线条的厚度。类会更改标签的大小。

| 级别 | 窄屏上的直径 | 屏幕上的直径大于 60rem |
| :--- | :--- | :--- |
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

取与加载指示器相邻的元素的步骤：按钮、输入框、列表行。对于等待整个区域，可使用 `2` 和 `3`。

:::example {id="components/spinner/sizes" label="旋翼尺寸"}
:::

### 颜色

单独的加载指示器以背景色的淡色调绘制为`on-surface-variant`，其旁边文本颜色更浅；其下方标签也使用相同色调。其父级元素的文本颜色不会改变。在按钮、带图标按钮、徽标或模态框内的加载指示器采用该元素的颜色。另一个颜色由颜色工具在加载指示器本身上设定（`color-primary`）或由变量 `--sf-spinner-color` 定义。在彩色标签上设置其文本颜色，例如 `color-on-primary`：其上的灰色弧线不可见。

:::example {id="components/spinner/color" label="加载指示器颜色"}
:::

## 状态

### 显示延迟

`data-delay`为出现加载动画后，经过多少毫秒才可见，范围为 0 到 60000。在延迟未到达前，加载动画保持原位但不可见：短等待不会出现闪烁。`data-delay` 无数字时为延迟 1 秒后出现，`data-delay="0"` 立即显示。不带属性时，加载动画立即可见。点击示例按钮：两个加载动画同时出现在布局中。

:::example {id="components/spinner/delay" label="显示延迟"}
:::

### 仅供播音员标签文字

`data-label-hidden="true"` 与 `data-label` 一起会从屏幕上移除标签文字，而屏幕阅读器仍会继续朗读它。这样，没有可见文字的加载指示器也就不再无名了。

:::example {id="components/spinner/label-hidden" label="标签文字可见和隐藏"}
:::

## 无障碍

- 等待数据的区域在加载结束前会接收 `aria-busy="true"`。
- 带有标签的加载指示器显示为普通文本。为了使标签在出现时被显示，设置 `data-announce="true"`：脚本将设置 `role="status"` 和 `aria-live="polite"`。
- 无标签的加载指示器对屏幕阅读器不可见；加载状态由相邻文本或`aria-busy`通知。
- 在系统设置减少运动时，没有任何部分旋转，也没有弧线：整个圆环以加载指示器颜色的 32% 进行着色，以确保静止的弧段不被误读为已完成的比例。

## JavaScript

组件脚本在页面加载及后续添加的标记中查找 `.sf-loader-container`。更改属性后，请通过 `SF.Spinner.render(element)` 重新绘制加载指示器。

组件注册类 `Spinner`。当 `window` 上触发 `sf-loader-init` 事件时，`SF.Loader` 已经可用。注册完成后，`SF.Loader.ready('Spinner', callback)` 会传入该类。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Spinner', (Spinner) => {
  const spinner = new Spinner({param: {label: '加载中', infinite: true}});
  document.querySelector('#results').append(spinner.render());
}));
```

参数继承属性：`label`, `infinite`, `announce`, `labelHidden` 和 `delay`。默认情况下，收集到的加载指示器会在一秒后显示（`delay: 1000`）；`delay: 0` 会立即显示。默认标签语言与页面语言一致，俄语为「加载中…」；可自定义。加载指示器的直径和线条由其步骤类 `sf-loader--size-…` 或默认步骤 `1` 决定。组件不会触发事件。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 组成部分 | `sf-loader-comet`, `sf-loader-comet-segment`, `sf-loader-container`, `sf-loader-dot`, `sf-loader-dot--active`, `sf-loader-dots`, `sf-loader-ring-accent`, `sf-loader-ring-filled`, `sf-loader-svg` |
| 修饰类 | `sf-loader--circles`, `sf-loader--infinite`, `sf-loader--label-hidden`, `sf-loader--loading-indicator`, `sf-loader--pixel-geometry`, `sf-loader--text` |
| 尺寸 | `sf-loader--size-1`, `sf-loader--size-1/2`, `sf-loader--size-1/3`, `sf-loader--size-2`, `sf-loader--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-loader-container`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-spinner-color` | 弧形：在单独的加载指示器中——为位置的静默颜色，按钮或其他元素内部——为其颜色，若未指定。 | `var(--sf-on-surface-variant)` |
| `--sf-spinner-track-color` | 环形边框：颜色与透明度的结合：环形边框本身没有透明度。 | `color-mix(in srgb, currentColor 16%, transparent)` |
| `--sf-spinner-size` | 画布边框；默认为相同大小的按钮图标。 | `var(--sf-text-height-1)`；取决于尺寸。 |
| `--sf-spinner-stroke-width` | 环的厚度以图标网格单位计，网格单位为 24。 | `2` |
| `--sf-spinner-gap` | 插图与其文字之间的距离。 | `var(--sf-space-1/2)`；取决于尺寸。 |
| `--sf-spinner-text-color` | 图片下方的文字：指示器本身的颜色（currentColor）——特定指示器的 on-surface-variant，以及按钮或其他控件内部元素的颜色。 | `currentColor` |

```css
.sf-loader-container {
  --sf-spinner-color: var(--sf-on-surface-variant);
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-loader`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-loader--look-accent` | 未指定，由修饰类设置，例如 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`：`inline` | `display` |
| `--sf-loader--look-comet` | 未指定，由修饰类设置，例如 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`：`none` | `display` |
| `--sf-loader--look-dash` | 未指定，由修饰类设置，例如 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`：`30 70` | `stroke-dasharray` |
| `--sf-loader--look-dots` | 未指定，由修饰类设置，例如 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`：`none` | `display` |
| `--sf-loader--look-motion` | 未指定，由修饰类设置，例如 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`：`none` | `animation-name`, `animation-duration`, `animation-timing-function` |
| `--sf-loader--look-motion-duration` | 未指定，由修饰类设置，例如 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`：`var(--sf-loader-cycle-duration)` | `animation-duration` |
| `--sf-loader--look-motion-easing` | 未指定，由修饰类设置，例如 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`：`linear` | `animation-timing-function` |
| `--sf-loader--look-spin` | 未指定，由修饰类设置，例如 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`：`sf-loader-svg-rotate` | `animation-name`, `animation-duration` |
| `--sf-loader--look-spin-duration` | 未指定，由修饰类设置，例如 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`：`var(--sf-loader-arc-duration)` | `animation-duration` |
| `--sf-loader--look-track` | 未指定，由修饰类设置，例如 `:where([data-sf-spinner]:not([data-sf-spinner=""]))`：`inline` | `display` |
| `--sf-loader-arc-duration` | 未指定，由修饰类设置，例如 `.sf-loader-container`：`calc(var(--sf-duration-slow) * 2)` | `--sf-loader--look-spin-duration`, `animation-duration` |
| `--sf-loader-breath-duration` | 未指定，由修饰类设置，例如 `.sf-loader-container`：`calc(var(--sf-duration-slow) * 3)` | — |
| `--sf-loader-comet-duration` | 未指定，由修饰类设置，例如 `.sf-loader-container`：`calc(var(--sf-duration-slow) * 2)` | — |
| `--sf-loader-cycle-duration` | 未指定，由修饰类设置，例如 `.sf-loader-container`：`calc(var(--sf-duration-slow) * 6)` | `--sf-loader--look-motion-duration`, `animation-duration` |
| `--sf-loader-dot-duration` | 未指定，由修饰类设置，例如 `.sf-loader-container`：`calc(var(--sf-duration-slow) * 3)` | `animation`, `animation-delay` |
| `--sf-loader-spin-duration` | 未指定，由修饰类设置，例如 `.sf-loader-container`：`calc(var(--sf-duration-slow) * 4)` | — |
| `--sf-loader-stroke-width` | 未指定，由修饰类设置，例如 `.sf-loader-container`：`var(--sf-spinner-stroke-width, 2)` | `stroke-width` |
| `--sf-loader-svg-height` | 未指定，由修饰类设置，例如 `.sf-loader-container`：`var(--sf-spinner-size, var(--sf-text-height-1))` | `height` |
| `--sf-loader-svg-width` | 未指定，由修饰类设置，例如 `.sf-loader-container`：`var(--sf-spinner-size, var(--sf-text-height-1))` | `width` |
| `--sf-loader-text-gap` | 未指定，由修饰类设置，例如 `.sf-loader-container`：`var(--sf-spinner-gap, var(--sf-space-1/2))` | `gap` |
| `--sf-loader-text-line` | 未指定，由修饰类设置，例如 `.sf-loader-container`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-loader-text-size` | 未指定，由修饰类设置，例如 `.sf-loader-container`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-loader-track-color` | 未指定，由修饰类设置，例如 `.sf-loader-container`：`var(--sf-spinner-track-color, color-mix(in srgb, currentColor 16%, transparent))` | `stroke` |

## 另请参阅

- [进度条](/zh-hans/components/feedback/progress-bar/)
- [骨架屏](/zh-hans/components/feedback/skeleton/)
- [Spinners为智能组件](/zh-hans/smart/feedback/spinner/)
