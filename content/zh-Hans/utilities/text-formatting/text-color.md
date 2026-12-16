---
title: "文字颜色"
description: "通过主题颜色角色为文字着色，使其自动适应浅色和深色主题。"
---

# 文字颜色

`color-*` 使用主题角色设置文字颜色，包括表面上的文字（`color-on-surface`）、强调色和状态色（`color-primary`、`color-error`），以及各种角色填充色上的文字。颜色角色自动适应浅色和深色主题。调色板中的单个色阶没有工具类；如需角色以外的色调，请使用[静态调色板](/zh-hans/guide/colour/palettes/#静态调色板)。

## 示例

### 表面上的文字

示例展示了普通表面上的三种文字层次、反色表面上的文字，以及两种固定颜色。切换网站主题可以看到，角色颜色随主题变化，`-fixed` 则保持原色。

:::example {id="utilities/text-formatting/text-color" label="表面文字颜色角色"}
:::

### 强调与状态

普通表面上的强调色和状态色角色。

:::example {id="utilities/text-formatting/text-color-accent" label="强调色和状态色角色"}
:::

### 填充色上的文字

在 `bg-*` 角色填充上搭配相应的 `color-on-*` 文字角色，可保持文字清晰可读。

:::example {id="utilities/text-formatting/text-color-on-fill" label="填充色上的 color-on-*"}
:::

### 容器上的文字和图标

在柔和的 `bg-*-container` 容器上，文字使用 `color-on-*-container`，图标使用 `color-on-*-container-graphic`。

:::example {id="utilities/text-formatting/text-color-on-container" label="color-on-*-container 和 -graphic"}
:::

### 状态

使用状态前缀后，颜色仅在对应状态下生效。将指针移到第一个示例上，按 Tab 或点击以聚焦第二个，再按住第三个。

:::example {id="utilities/text-formatting/text-color-states" label="hover:, focus: 和 active:"}
:::

### 特殊取值

`color-inherit` 和 `color-current` 可让本身带有颜色的元素（如按钮）使用父元素的文字颜色。`color-transparent` 会隐藏文字。

:::example {id="utilities/text-formatting/text-color-keywords" label="color-inherit, color-current, color-transparent"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `color-{value}` | `color: var(--sf-{value})` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{value}` | `color: var(--sf-on-{value})` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-surface-{value}` | `color: var(--sf-on-surface-{value})` | `fixed`, `variant`, `inverse`, `disabled` |
| `color-on-surface-inverse-fixed` | `color: var(--sf-on-surface-inverse-fixed)` | — |
| `color-on-{value}-container` | `color: var(--sf-on-{value}-container)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{value}-container-graphic` | `color: var(--sf-on-{value}-container-graphic)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

日志条目 `utility-c17-legacy-palette-classes` 中的其他类已弃用，保留至 2027-01-01。请选择色调最接近的角色类，例如 `color-on-surface`（见[项目升级指南](/zh-hans/guide/connection/updating/)）。新标记应使用角色类。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度前缀；状态前缀为 `active:`、`focus:`、`hover:`。例如 `active:color-transparent`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-on-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-on-primary` | `light-dark(var(--sf-white), var(--sf-primary-20))` |
| `--sf-on-primary-container` | `light-dark(var(--sf-primary-10), var(--sf-primary-90))` |
| `--sf-on-primary-container-graphic` | `light-dark(var(--sf-primary-50), var(--sf-primary-70))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-on-secondary` | `light-dark(var(--sf-white), var(--sf-secondary-20))` |
| `--sf-on-secondary-container` | `light-dark(var(--sf-secondary-10), var(--sf-secondary-90))` |
| `--sf-on-secondary-container-graphic` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-70))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-on-tertiary` | `light-dark(var(--sf-white), var(--sf-tertiary-20))` |
| `--sf-on-tertiary-container` | `light-dark(var(--sf-tertiary-10), var(--sf-tertiary-90))` |
| `--sf-on-tertiary-container-graphic` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-70))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-on-error` | `light-dark(var(--sf-white), var(--sf-error-20))` |
| `--sf-on-error-container` | `light-dark(var(--sf-error-10), var(--sf-error-90))` |
| `--sf-on-error-container-graphic` | `light-dark(var(--sf-error-50), var(--sf-error-70))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-on-warning` | `light-dark(var(--sf-white), var(--sf-warning-20))` |
| `--sf-on-warning-container` | `light-dark(var(--sf-warning-10), var(--sf-warning-90))` |
| `--sf-on-warning-container-graphic` | `light-dark(var(--sf-warning-50), var(--sf-warning-70))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-on-success` | `light-dark(var(--sf-white), var(--sf-success-20))` |
| `--sf-on-success-container` | `light-dark(var(--sf-success-10), var(--sf-success-90))` |
| `--sf-on-success-container-graphic` | `light-dark(var(--sf-success-50), var(--sf-success-70))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-info` | `light-dark(var(--sf-white), var(--sf-info-20))` |
| `--sf-on-info-container` | `light-dark(var(--sf-info-10), var(--sf-info-90))` |
| `--sf-on-info-container-graphic` | `light-dark(var(--sf-info-50), var(--sf-info-70))` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-hue` | 由主题设置 |
| `--sf-on-hue` | 由主题设置 |
| `--sf-on-hue-container` | 由主题设置 |
| `--sf-on-hue-container-graphic` | 由主题设置 |

## 用法

### 表面上的文字

表面上的普通文字分为以下三个层次：

| 类 | 用途 |
|:---|:---|
| `color-on-surface` | 主要文字 |
| `color-on-surface-variant` | 辅助文字，如说明、标题注释和元数据 |
| `color-on-surface-inverse` | 反色表面 `bg-surface-inverse` 上的文字 |

```html
<article class="bg-surface-page">
  <h2 class="color-on-surface">标题与正文</h2>
  <p class="color-on-surface-variant">辅助说明或元数据</p>
</article>
```

`color-on-surface-fixed` 和 `color-on-surface-inverse-fixed` 不会随主题变化，适用于照片等同样不随主题变化的背景。

### 强调色与状态色

`color-primary`、`color-secondary`、`color-tertiary` 使用强调色角色，`color-success`、`color-warning`、`color-error` 使用状态色角色。`color-on-surface-disabled` 表示禁用元素的文字色。提示信息的文字可使用 `color-info`。

在彩色背景上请搭配相应的文字角色：`bg-primary` 配 `color-on-primary`，`bg-primary-container` 配 `color-on-primary-container`。对子元素应用 `color-on-primary` 也有效，在强色背景 `bg-<role>` 上会使用与背景配对的文字色。彩色标签中的行内 `code` 自动使用标签文字色并据此设置衬底，无需单独的颜色类。`-graphic` 用于容器上的图标和图形，文字使用不带此后缀的版本。

```html
<div class="bg-error-container p-2">
  <i class="sf-icon color-on-error-container-graphic" aria-hidden="true">error</i>
  <span class="color-on-error-container">保存失败</span>
</div>
```

### 状态

`hover:`、`focus:` 和 `active:` 分别在悬停、聚焦和按下时改变颜色。任何方式取得焦点都会触发 `focus:`，包括鼠标点击。

```html
<a class="color-on-surface hover:color-primary" href="/ru/">文档</a>
```

## 限制

- `color-secondary` 表示强调色角色。辅助说明文字请使用 `color-on-surface-variant`。
- 禁用元素的填充色 `--sf-surface-disabled` 接近透明，用于文字可能难以辨认。禁用文字使用 `color-on-surface-disabled`。
- `--sf-on-surface-muted` 比 `--sf-on-surface-variant` 更弱，没有内置工具类。项目需要这一级时，请自定义类并在两种主题下检查对比度：

  ```css
  .color-on-surface-muted {
    color: var(--sf-on-surface-muted);
  }
  ```

- 这组类不支持视口宽度前缀，文字颜色不会随视口宽度变化。
- 请勿仅通过颜色传达含义；用文字或图标同时说明错误或成功状态。

## 相关内容

- [颜色角色](/zh-hans/guide/colour/colour-roles/)
- [颜色与主题](/zh-hans/guide/colour/palettes/)
- [背景颜色](/zh-hans/utilities/background/background-color/)
