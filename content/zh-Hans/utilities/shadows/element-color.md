---
title: "元素阴影颜色"
description: "SIMAI Framework 将于 2027-01-01 停用彩色阴影。了解如何通过表面色、边框和图标传达状态。"
---

# 元素阴影颜色

SIMAI Framework 将在 **2027-01-01** 后停用 `shadow-{color}`，不提供替代颜色类。阴影系统使用阴影表示层级。彩色光晕容易被理解为焦点或状态提示，因此请使用[高亮环](/zh-hans/utilities/outline/ring/)表示焦点，通过元素本身的颜色表示状态。在该日期前，这些类仍可为[元素阴影](/zh-hans/utilities/shadows/element-shadow/)的两个组成部分着色。请勿在新标记中使用。

## 示例

### 为层级投影着色

各示例下方标有颜色类，阴影由 `shadow-overlay` 设置。

:::example {id="utilities/shadows/element-color" label="阴影颜色"}
:::

### 状态

使用前缀可仅在特定状态下改变阴影颜色。将指针移到按钮上，再按住按钮。

:::example {id="utilities/shadows/element-color-states" label="hover: 和 active:"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `shadow-primary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-secondary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-tertiary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-error` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-shade))` | — |
| `shadow-warning` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-shade))` | — |
| `shadow-success` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-shade))` | — |
| `shadow-info` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-shade))` | — |
| `shadow-on-surface` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-shade))` | — |

[使用条件](/zh-hans/guide/utilities/conditions/)：不支持视口宽度前缀；支持 `active:` 和 `hover:`。例如 `active:shadow-primary`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-shadow--alfa-fill` | `24%` |
| `--sf-shadow--alfa-shade` | `8%` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |

## 用法

按用途选择彩色阴影的替代方案：

| 用途 | 建议做法 |
| :--- | :--- |
| 突出显示选中的卡片 | 使用 `primary-container` 填充，或使用颜色角色设置边框 |
| 显示焦点 | 使用[高亮环](/zh-hans/utilities/outline/ring/) |
| 表示错误、成功等状态 | 设置元素自身的背景、边框或图标颜色 |
| 抬升强调按钮 | 使用中性的层级阴影 `shadow-raised` |

旧阴影类名的替换对照表见[项目升级指南](/zh-hans/guide/connection/updating/#新的阴影名称)。

## 限制

- 此类仅更改本元素上的 `--sf-shadow-key-color` 和 `--sf-shadow-ambient-color`。仅添加颜色类不会产生阴影。
- 此颜色设置不影响[投影](/zh-hans/utilities/shadows/drop-shadow/)。投影使用自己的颜色类，这些类也将在同一日期停用。

## 相关内容

- [元素阴影](/zh-hans/utilities/shadows/element-shadow/)
- [悬浮层级](/zh-hans/guide/colour/elevation/)
