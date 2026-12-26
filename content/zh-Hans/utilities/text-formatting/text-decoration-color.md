---
title: "装饰线颜色"
description: "使用主题颜色角色设置下划线和其他文字装饰线的颜色。"
---

# 装饰线颜色

`decoration-*` 可以独立于文字颜色设置装饰线颜色。若要用强调色或状态色突出装饰线，同时让文字保持普通颜色，可以使用这些类。

## 示例

### 颜色角色

带下划线的文字使用强调色和状态色角色。

:::example {id="utilities/text-formatting/text-decoration-color" label="强调色和状态色角色"}
:::

### 特殊取值

`decoration-current` 让装饰线使用文字颜色；`decoration-transparent` 隐藏装饰线，同时保留布局。

:::example {id="utilities/text-formatting/text-decoration-color-keywords" label="decoration-current, decoration-transparent"}
:::

### 状态

使用前缀后，装饰线仅在对应状态下变色。将指针移到第一个链接上，按 Tab 聚焦第二个，再按住第三个。

:::example {id="utilities/text-formatting/text-decoration-color-states" label="hover:, focus: 和 active:"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `decoration-inherit` | `text-decoration-color: var(--sf-inherit)` | — |
| `decoration-current` | `text-decoration-color: var(--sf-current)` | — |
| `decoration-transparent` | `text-decoration-color: var(--sf-transparent)` | — |
| `decoration-primary` | `text-decoration-color: var(--sf-primary)` | — |
| `decoration-secondary` | `text-decoration-color: var(--sf-secondary)` | — |
| `decoration-tertiary` | `text-decoration-color: var(--sf-tertiary)` | — |
| `decoration-error` | `text-decoration-color: var(--sf-error)` | — |
| `decoration-warning` | `text-decoration-color: var(--sf-warning)` | — |
| `decoration-success` | `text-decoration-color: var(--sf-success)` | — |
| `decoration-info` | `text-decoration-color: var(--sf-info)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度前缀；状态前缀为 `active:`、`focus:`、`hover:`。例如 `active:decoration-inherit`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-inherit` | `inherit` |
| `--sf-current` | `currentColor` |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## 用法

颜色类本身不会绘制装饰线。将它应用于已有装饰线的元素，如链接或带 `underline` 的元素。这些角色来自 `outline` 组，用于线条和图形。

```html
<a class="underline decoration-primary hover:decoration-current" href="/ru/">文档</a>
<span class="underline decoration-wavy decoration-error">拼写错误</span>
```

`decoration-transparent` 配合 `hover:decoration-*` 可默认隐藏装饰线，并在悬停时显示。

## 限制

- `decoration-inherit` 不能继承父元素的装饰线颜色。值为 `inherit` 的变量 `--sf-inherit` 未将颜色传入属性，装饰线会使用文字颜色。
- `decoration-current` 读取主题未声明的 `--sf-currentColor` 令牌。由于该属性的默认行为，装饰线仍会使用文字颜色。
- 请勿仅通过装饰线颜色传达含义；用文字或图标同时说明错误。

## 相关内容

- [文字装饰线](/zh-hans/utilities/text-formatting/text-decoration/)
- [文字颜色](/zh-hans/utilities/text-formatting/text-color/)
- [颜色角色](/zh-hans/guide/colour/colour-roles/)
