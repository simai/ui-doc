---
title: "填充颜色"
description: "通过主题颜色角色设置 SVG 图形的填充色。"
---

# 填充颜色

`fill-*` 使用主题颜色角色设置 SVG 图形的 `fill` 填充色。角色颜色随主题变化，图标在浅色和深色主题中均清晰可辨。

## 示例

### 强调与状态

:::example {id="utilities/svg/svg-fill-color" label="强调色与状态色角色"}
:::

### 容器

大型图形和插图背景可使用柔和的容器角色颜色。

:::example {id="utilities/svg/svg-fill-color-container" label="fill-*-container"}
:::

### 表面和文字

表面颜色及其配对文字颜色。描边用于标出浅色图形的边界。

:::example {id="utilities/svg/svg-fill-color-surface" label="表面与文字角色"}
:::

### 半透明颜色

在衬底上叠加半透明的选中角色（`-select`）和覆盖层角色（`-overlay`）。

:::example {id="utilities/svg/svg-fill-color-transparent" label="fill-*-state-select, fill-*-container-strong"}
:::

### 特殊取值

`fill-current` 使用文字颜色，`fill-transparent` 移除可见填充。

:::example {id="utilities/svg/svg-fill-color-keywords" label="fill-current 和 fill-transparent"}
:::

### 悬停

将指针移到图形上。`hover:fill-{role}` 使用该角色的悬停色，比基础颜色更深或更浅。

:::example {id="utilities/svg/svg-fill-color-hover" label="hover:fill-*"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `fill-{value}` | `fill: var(--sf-{value})` | `transparent`, `current`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-surface-{value}` | `fill: var(--sf-surface-{value})` | `page`, `area`, `2`, `3`, `4`, `inverse`, `disabled` |
| `fill-surface-inverse-fixed` | `fill: var(--sf-surface-inverse-fixed)` | — |
| `fill-{value}-container` | `fill: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-on-surface` | `fill: var(--sf-on-surface)` | — |
| `fill-on-surface-variant` | `fill: var(--sf-on-surface-variant)` | — |
| `fill-{value}-state-select` | `fill: var(--sf-{value}-state-select)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-{value}-container-strong` | `fill: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `fill-hue-container-graphic` | `fill: var(--sf-on-hue-container-graphic)` | — |
| `hover:fill-{value}-container` (`.hover:fill-{value}-container:hover`) | `fill: var(--sf-{value}-container-hover)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `hover:fill-on-surface` (`.hover:fill-on-surface:hover`) | `fill: var(--sf-on-surface-hover)` | — |
| `hover:fill-{value}-state` (`.hover:fill-{value}-state:hover`) | `fill: var(--sf-{value}-state-hover)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `hover:fill-{value}` (`.hover:fill-{value}:hover`) | `fill: var(--sf-{value}-hover)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度前缀；状态前缀为 `hover:`。例如 `hover:fill-surface-container`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-surface-3` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-20))` |
| `--sf-surface-4` | `light-dark(var(--sf-neutral-85), var(--sf-neutral-25))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-surface-inverse-fixed` | `var(--sf-neutral-20)` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-surface-state-select` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-state-select` | `light-dark(var(--sf-primary-50--alfa-8), var(--sf-primary-90--alfa-8))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-state-select` | `light-dark(var(--sf-secondary-50--alfa-8), var(--sf-secondary-90--alfa-8))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-state-select` | `light-dark(var(--sf-tertiary-50--alfa-8), var(--sf-tertiary-90--alfa-8))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-state-select` | `light-dark(var(--sf-error-50--alfa-8), var(--sf-error-90--alfa-8))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-state-select` | `light-dark(var(--sf-warning-50--alfa-8), var(--sf-warning-90--alfa-8))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-state-select` | `light-dark(var(--sf-success-50--alfa-8), var(--sf-success-90--alfa-8))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-state-select` | `light-dark(var(--sf-info-50--alfa-8), var(--sf-info-90--alfa-8))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-on-hue-container-graphic` | 由主题设置 |
| `--sf-surface-container-hover` | `light-dark(var(--sf-neutral-50--alfa-16), var(--sf-neutral-90--alfa-16))` |
| `--sf-on-surface-hover` | `light-dark(var(--sf-neutral-15), var(--sf-neutral-85))` |
| `--sf-surface-state-hover` | `light-dark(var(--sf-neutral-50--alfa-4), var(--sf-neutral-90--alfa-4))` |
| `--sf-primary-hover` | `light-dark(var(--sf-primary-35), var(--sf-primary-85))` |
| `--sf-primary-container-hover` | `light-dark(var(--sf-primary-50--alfa-16), var(--sf-primary-50--alfa-28))` |
| `--sf-primary-state-hover` | `light-dark(var(--sf-primary-50--alfa-4), var(--sf-primary-90--alfa-4))` |
| `--sf-secondary-hover` | `light-dark(var(--sf-secondary-35), var(--sf-secondary-85))` |
| `--sf-secondary-container-hover` | `light-dark(var(--sf-secondary-50--alfa-16), var(--sf-secondary-50--alfa-28))` |
| `--sf-secondary-state-hover` | `light-dark(var(--sf-secondary-50--alfa-4), var(--sf-secondary-90--alfa-4))` |
| `--sf-tertiary-hover` | `light-dark(var(--sf-tertiary-35), var(--sf-tertiary-85))` |
| `--sf-tertiary-container-hover` | `light-dark(var(--sf-tertiary-50--alfa-16), var(--sf-tertiary-50--alfa-28))` |
| `--sf-tertiary-state-hover` | `light-dark(var(--sf-tertiary-50--alfa-4), var(--sf-tertiary-90--alfa-4))` |
| `--sf-error-hover` | `light-dark(var(--sf-error-35), var(--sf-error-85))` |
| `--sf-error-container-hover` | `light-dark(var(--sf-error-50--alfa-16), var(--sf-error-50--alfa-28))` |
| `--sf-error-state-hover` | `light-dark(var(--sf-error-50--alfa-4), var(--sf-error-90--alfa-4))` |
| `--sf-warning-hover` | `light-dark(var(--sf-warning-35), var(--sf-warning-85))` |
| `--sf-warning-container-hover` | `light-dark(var(--sf-warning-50--alfa-16), var(--sf-warning-50--alfa-28))` |
| `--sf-warning-state-hover` | `light-dark(var(--sf-warning-50--alfa-4), var(--sf-warning-90--alfa-4))` |
| `--sf-success-hover` | `light-dark(var(--sf-success-35), var(--sf-success-85))` |
| `--sf-success-container-hover` | `light-dark(var(--sf-success-50--alfa-16), var(--sf-success-50--alfa-28))` |
| `--sf-success-state-hover` | `light-dark(var(--sf-success-50--alfa-4), var(--sf-success-90--alfa-4))` |
| `--sf-info-hover` | `light-dark(var(--sf-info-35), var(--sf-info-85))` |
| `--sf-info-container-hover` | `light-dark(var(--sf-info-50--alfa-16), var(--sf-info-50--alfa-28))` |
| `--sf-info-state-hover` | `light-dark(var(--sf-info-50--alfa-4), var(--sf-info-90--alfa-4))` |

## 用法

### 选择角色

| 用途 | 类 |
| :--- | :--- |
| 与旁边文字同色的图标 | `fill-current` |
| 强调或状态图标 | `fill-primary`、`fill-secondary`、`fill-tertiary`、`fill-error`、`fill-warning`、`fill-success` |
| 大型图形或插图背景 | `fill-*-container` |
| 中性图形 | `fill-on-surface`、`fill-on-surface-variant`、`fill-surface-*` |
| 在其他图形上叠加高亮 | `fill-*-state-select`、`fill-*-container-strong` |

### 与文字同色的图标

`fill-current` 使用元素的文字颜色，使图标随文字一同变色，链接悬停时也会生效。

```html
<a class="flex items-center gap-1 color-primary" href="#">
  <svg class="svg-1 fill-current" viewBox="0 0 24 24" aria-hidden="true">…</svg>
  下载
</a>
```

### 悬停

`surface-container`、`on-surface`、`primary`、`secondary`、`tertiary`、`error`、`warning`、`success`，以及相应的容器角色（如 `hover:fill-primary-container`）和半透明角色（如 `hover:fill-primary-state`）均提供 `hover:fill-*` 类。它们使用角色的悬停色（如 `--sf-primary-hover`），因此 `fill-primary hover:fill-primary` 在悬停时会改变色调。完整列表见工具类表。

## 限制

- 表下方的条件说明未列出 `hover:`，因为这组类的悬停规则位于其主 CSS 文件中。表中列出的 `hover:fill-*` 类均可使用。
- `hover:fill-surface-state` 和其他 `hover:fill-*-state` 没有同名的无前缀类；默认的半透明角色使用 `fill-*-state-select` 或 `fill-*-container-strong`。
- 图形通过 `style` 属性直接设置的填充色优先于颜色类。颜色类可以覆盖 `fill` 属性。

## 相关内容

- [描边颜色](/zh-hans/utilities/svg/svg-stroke-color/)
- [SVG 品牌填充色](/zh-hans/utilities/svg/svg-fill-brand/)
- [文字颜色](/zh-hans/utilities/text-formatting/text-color/)
