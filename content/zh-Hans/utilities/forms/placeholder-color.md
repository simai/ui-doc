---
title: "占位文字颜色"
description: "使用主题角色设置空字段中的占位提示颜色，支持悬停和聚焦状态。"
---

# 占位文字颜色

`placeholder-*` 设置字段为空时显示的占位文字（`::placeholder`）的颜色。可让提示在特殊背景上易于辨认，也可按字段状态调整颜色。

## 示例

### 角色

每个字段下方标有对应类。在 `bg-primary` 填充上，占位提示使用配对的 `placeholder-on-primary` 角色。

:::example {id="utilities/forms/placeholder-color" label="各角色的占位文字颜色"}
:::

### 悬停

使用前缀后，颜色仅在对应状态下生效。将指针移到第一个字段上，再点击第二个字段，其提示会消失。

:::example {id="utilities/forms/placeholder-color-states" label="hover:placeholder-* 和 focus:placeholder-*"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `placeholder-{value}` | `.placeholder-{value}::-webkit-input-placeholder { color: var(--sf-{value}) }; .placeholder-{value}::-moz-placeholder { color: var(--sf-{value}) }; .placeholder-{value}:-ms-input-placeholder { color: var(--sf-{value}) }; .placeholder-{value}::-ms-input-placeholder { color: var(--sf-{value}) }; .placeholder-{value}::placeholder { color: var(--sf-{value}) }` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{value}` | `.placeholder-on-{value}::-webkit-input-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}::-moz-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}:-ms-input-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}::-ms-input-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}::placeholder { color: var(--sf-on-{value}) }` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-surface-{value}` | `.placeholder-on-surface-{value}::-webkit-input-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}::-moz-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}:-ms-input-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}::-ms-input-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}::placeholder { color: var(--sf-on-surface-{value}) }` | `fixed`, `variant`, `inverse`, `disabled` |
| `placeholder-on-surface-inverse-fixed` | `.placeholder-on-surface-inverse-fixed::-webkit-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-moz-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed:-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::placeholder { color: var(--sf-on-surface-inverse-fixed) }` | — |
| `placeholder-on-{value}-container` | `.placeholder-on-{value}-container::-webkit-input-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container::-moz-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container:-ms-input-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container::-ms-input-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container::placeholder { color: var(--sf-on-{value}-container) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{value}-container-graphic` | `.placeholder-on-{value}-container-graphic::-webkit-input-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic::-moz-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic:-ms-input-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic::-ms-input-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic::placeholder { color: var(--sf-on-{value}-container-graphic) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度前缀；状态前缀为 `focus:`、`hover:`。例如 `focus:placeholder-transparent`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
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

## 用法

占位提示属于次要文字，在普通表面上使用 `placeholder-on-surface-variant`。带角色填充或容器色的字段请使用配对的 `placeholder-on-*`：例如 `bg-primary` 配 `placeholder-on-primary`，`bg-error-container` 配 `placeholder-on-error-container`。

```html
<input class="bg-surface-area color-on-surface placeholder-on-surface-variant focus:placeholder-transparent"
       placeholder="姓名">
```

`focus:placeholder-transparent` 会在字段获得焦点时隐藏提示。可使用 [`placeholder-opacity-*`](/zh-hans/utilities/forms/placeholder-opacity/) 独立调整提示的不透明度。

## 限制

- 占位提示不能替代字段标签：输入时它会消失，屏幕阅读器也不一定读取。请通过 `label` 或 `aria-label` 提供名称。
- 浅色字段上的浅色提示可能达不到 4.5:1 的对比度。请在两种主题中检查。
- 这组类不支持视口宽度前缀。

## 相关内容

- [占位文字不透明度](/zh-hans/utilities/forms/placeholder-opacity/)
- [文字颜色](/zh-hans/utilities/text-formatting/text-color/)
- [输入框](/zh-hans/components/forms/inputs/)
