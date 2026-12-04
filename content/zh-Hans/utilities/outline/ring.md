---
title: "选中环"
description: "利用阴影为元素绘制高亮环，设置环的宽度和颜色，同时保持元素尺寸不变。"
---

# 选中环

`ring-{n}` 类通过 `box-shadow` 在元素周围绘制实心高亮环，`ring-{color}` 类指定颜色。环不占用布局空间，不会移动相邻元素。可用它标记选中的套餐、卡片或色样。

框架会为所有元素绘制统一的[键盘焦点](/zh-hans/guide/size-and-type/focus/)。这些类用于表示选中状态。

## 示例

### 宽度

每个示例下方标有宽度类，颜色由 `ring-primary` 指定。

:::example {id="utilities/outline/ring" label="ring-0 … ring-4"}
:::

### 颜色

每个示例下方标有颜色类，宽度由 `ring-2` 指定。

:::example {id="utilities/outline/ring-color" label="高亮环颜色"}
:::

### 状态

不带前缀的高亮环用于标记选中项。添加 `hover:` 前缀后，仅在指针悬停时显示高亮环。将指针移到第二张卡片上查看效果。

:::example {id="utilities/outline/ring-states" label="选中状态和 hover:"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `ring-{value}` | `--sf-ring-color: var(--sf-{value})` | `transparent`, `current`, `outline` |
| `ring-outline-variant` | `--sf-ring-color: var(--sf-outline-variant)` | — |
| `ring-surface-{value}` | `--sf-ring-color: var(--sf-surface-{value})` | `page`, `area`, `veil`, `inverse` |
| `ring-{value}-container` | `--sf-ring-color: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-{value}-container-strong` | `--sf-ring-color: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-on-surface` | `--sf-ring-color: var(--sf-on-surface)` | — |
| `ring-on-surface-variant` | `--sf-ring-color: var(--sf-on-surface-variant)` | — |
| `ring-{value}` | `--sf-ring-color: var(--sf-{value}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{value}` | `--sf-ring-offset-color: var(--sf-{value})` | `transparent`, `current`, `outline` |
| `ring-offset-outline-variant` | `--sf-ring-offset-color: var(--sf-outline-variant)` | — |
| `ring-offset-surface-{value}` | `--sf-ring-offset-color: var(--sf-surface-{value})` | `page`, `area`, `veil`, `inverse` |
| `ring-offset-{value}-container` | `--sf-ring-offset-color: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{value}-container-strong` | `--sf-ring-offset-color: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-on-surface` | `--sf-ring-offset-color: var(--sf-on-surface)` | — |
| `ring-offset-on-surface-variant` | `--sf-ring-offset-color: var(--sf-on-surface-variant)` | — |
| `ring-offset-{value}` | `--sf-ring-offset-color: var(--sf-{value}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-1` | `--sf-ring-offset-width: var(--sf-line--border)` | — |
| `ring-offset-2` | `--sf-ring-offset-width: var(--sf-line--indicator)` | — |
| `ring-offset-3` | `--sf-ring-offset-width: var(--sf-a3)` | — |
| `ring-offset-4` | `--sf-ring-offset-width: var(--sf-a4)` | — |
| `ring-offset-0` | `--sf-ring-offset-width: var(--sf-0)` | — |
| `ring-1` | `--sf-ring-width: var(--sf-line--border); --sf-ring-shadow:
        var(--sf-ring-inset, ) 0 0 0
        calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px))
        color-mix(
            in srgb,
            transparent,
            var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus)))
            calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%)
        ),
        0 0 0 var(--sf-ring-offset-width, 0px)
        var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |
| `ring-2` | `--sf-ring-width: var(--sf-line--indicator); --sf-ring-shadow:
        var(--sf-ring-inset, ) 0 0 0
        calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px))
        color-mix(
            in srgb,
            transparent,
            var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus)))
            calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%)
        ),
        0 0 0 var(--sf-ring-offset-width, 0px)
        var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |
| `ring-0` | `--sf-ring-width: var(--sf-0); --sf-ring-shadow:
        var(--sf-ring-inset, ) 0 0 0
        calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px))
        color-mix(
            in srgb,
            transparent,
            var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus)))
            calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%)
        ),
        0 0 0 var(--sf-ring-offset-width, 0px)
        var(--sf-ring-offset-color, transparent); box-shadow: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

[使用条件](/zh-hans/guide/utilities/conditions/)：不支持视口宽度前缀；支持 `focus-visible:`、`focus:` 和 `hover:`。例如 `focus-visible:ring-transparent`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-surface-veil` | `light-dark(var(--sf-black--alfa-8), var(--sf-white--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |
| `--sf-ring-inset` | 由主题设置 |
| `--sf-focus--color` | `var(--sf-focus)` |
| `--sf-focus` | `light-dark(var(--sf-primary-50), var(--sf-primary-90))` |
| `--sf-ring--alpha` | 由主题设置 |
| `--sf-ring--alfa` | 由主题设置 |
| `--sf-place-shadow` | 由主题设置 |

## 用法

### 配置高亮环

| 用途 | 类 |
| :--- | :--- |
| 宽度 | `ring-1` 至 `ring-4` 对应 1 至 4px；`ring-0` 移除高亮环 |
| 颜色 | `ring-primary`、`ring-error`、`ring-outline` 等颜色角色 |
| 在元素内绘制 | [`ring-inset`](/zh-hans/utilities/outline/ring-inset/) |
| 不透明度 | [`ring-opacity-*`](/zh-hans/utilities/outline/ring-opacity/) |

同时指定宽度和颜色。未指定颜色类时不会显示高亮环。

```html
<div class="ring-2 ring-primary radius-surface">选中的套餐</div>
```

### 高亮环何时显示

| 前缀 | 触发条件 |
| :--- | :--- |
| `hover:` | 指针悬停时 |
| `focus-visible:`, `focus:` | 元素获得焦点时。框架会自动绘制焦点指示，请勿再叠加高亮环 |

### 高亮环与阴影

高亮环使用 `box-shadow`。在同一元素上设置高亮环和[元素阴影](/zh-hans/utilities/shadows/element-shadow/)时，两者会相互覆盖，以 CSS 中靠后的声明为准。要同时显示卡片阴影和选中环，可添加包裹元素，也可以用 [`outline-*`](/zh-hans/utilities/outline/outline-color/) 轮廓标记选中状态。

## 限制

- 核心中的环颜色变量初始为空，也不会回退到文本颜色。未指定颜色类时，高亮环不可见。
- 当前版本中，`ring-offset-{n}` 会将偏移量加到环宽上，并不会留出间隙。`ring-offset-{color}` 的颜色被环覆盖，因而不可见。`ring-offset-0` 会完全移除环。要留出间隙，可搭配轮廓与 [`outline-offset-*`](/zh-hans/utilities/outline/outline-offset/)。
- 这组类不支持视口宽度前缀。

## 相关内容

- [内侧高亮环](/zh-hans/utilities/outline/ring-inset/)
- [高亮环不透明度](/zh-hans/utilities/outline/ring-opacity/)
- [轮廓颜色](/zh-hans/utilities/outline/outline-color/)
- [焦点](/zh-hans/guide/size-and-type/focus/)
