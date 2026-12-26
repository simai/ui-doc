---
title: "边框颜色"
description: "使用主题颜色角色设置边框颜色，让边框随浅色和深色主题调整。"
---

# 边框颜色

`border-{color}` 通过主题颜色角色设置 `border-color`。常规分隔边框可用 `border-outline-variant`，字段边框可用 `border-outline`；表示选中、错误或成功时使用强调色或状态色角色。

## 示例

### 颜色角色

下面展示主要的边框颜色角色。示例下方标出颜色类，宽度由 `border-4` 设置。

:::example {id="utilities/border/border-color" label="边框颜色角色"}
:::

### 柔和色与表面色

`-container` 和 `-transparent-overlay` 可生成对应角色的浅色边框。表面色与页面背景一致，放在实色背景上时，边框会形成镂空效果。

:::example {id="utilities/border/border-color-soft" label="-container、-transparent-overlay 与表面色"}
:::

### 状态

状态前缀仅在对应状态下应用颜色。将指针移到输入框上，再单击输入框。按住按钮可查看按下状态。

:::example {id="utilities/border/border-color-states" label="hover:, focus: 和 active:"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `border-{value}` | `border-color: var(--sf-{value})` | `transparent`, `current`, `outline` |
| `border-outline-variant` | `border-color: var(--sf-outline-variant)` | — |
| `border-surface-{value}` | `border-color: var(--sf-surface-{value})` | `page`, `area`, `veil`, `inverse` |
| `border-{value}-container` | `border-color: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-{value}-container-strong` | `border-color: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-on-surface` | `border-color: var(--sf-on-surface)` | — |
| `border-on-surface-variant` | `border-color: var(--sf-on-surface-variant)` | — |
| `border-{value}` | `border-color: var(--sf-{value}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

变更日志的 `utility-c17-legacy-palette-classes` 条目中还有其他已弃用的类，它们可用至 2027-01-01。请改用色调最接近的颜色角色类，例如 `border-on-surface`（见[项目升级指南](/zh-hans/guide/connection/updating/)）。新标记请直接采用角色类。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度前缀；状态前缀有 `active:`、`focus:`、`hover:`。例如 `active:border-transparent`。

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
| `--sf-hue-outline` | 由主题设置 |

## 用法

### 选择取值

| 用途 | 类 |
| :--- | :--- |
| 卡片的弱边框、分隔线 | `border-outline-variant` |
| 输入框边框、醒目的轮廓 | `border-outline` |
| 选中项目、焦点 | `border-primary` |
| 错误、警告、成功、信息 | `border-error`、`border-warning`、`border-success`、`border-info` |
| 与文字同色的边框 | `border-current` |
| 实色背景上头像周围的镂空 | `border-surface-area`、`border-surface-page` |
| 占据空间的透明边框 | `border-transparent` |

颜色类不会自行生成边框。请搭配[边框宽度](/zh-hans/utilities/border/border-width/)类。核心的 `border` 类会生成 1 px 的 `outline-variant` 边框，颜色类可以覆盖其颜色。

```html
<div class="border border-primary radius-surface p-3">选中的套餐</div>
<input class="border-1 border-outline hover:border-on-surface-variant focus:border-primary">
```

### 在不移动邻项的情况下显示边框

如果只在某个状态下显示边框，请预先设置透明边框，使状态变化时元素尺寸保持稳定。

```html
<button class="border-2 border-transparent hover:border-primary">套餐</button>
```

## 限制

- 此系列没有视口宽度前缀，支持 `hover:`、`focus:` 和 `active:` 状态。
- 屏幕阅读器无法通过边框颜色识别状态。应将字段错误与对应的文字消息关联。

## 相关内容

- [边框宽度](/zh-hans/utilities/border/border-width/)
- [边框样式](/zh-hans/utilities/border/border-style/)
- [圆角](/zh-hans/utilities/border/border-radius/)
- [边框、圆角与层级](/zh-hans/guide/size-and-type/borders-and-radii/#边框)
