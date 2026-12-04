---
title: "控件强调色"
description: "通过主题角色为已选复选框、单选按钮和滑块的已填充部分着色。"
---

# 控件强调色

`accent-*` 设置 `accent-color`，即浏览器用于绘制选中的复选框和单选按钮、滑块的已填充部分和进度条的颜色。若原生表单控件需要与界面颜色一致，可使用这些类。

## 示例

### 角色

每组下方标有复选框和单选按钮所用的类。`accent-current` 使用控件自身的文字颜色，因此还需搭配文字颜色类。

:::example {id="utilities/forms/accent-color" label="各角色的强调色"}
:::

### 悬停

使用 `hover:` 前缀可以在指针悬停时改变颜色。将指针移到复选框和滑块上查看效果。

:::example {id="utilities/forms/accent-color-states" label="hover:accent-*"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `accent-transparent` | `accent-color: var(--sf-transparent)` | — |
| `accent-current` | `accent-color: var(--sf-current)` | — |
| `accent-on-surface` | `accent-color: var(--sf-on-surface)` | — |
| `accent-primary` | `accent-color: var(--sf-primary)` | — |
| `accent-secondary` | `accent-color: var(--sf-secondary)` | — |
| `accent-tertiary` | `accent-color: var(--sf-tertiary)` | — |
| `accent-error` | `accent-color: var(--sf-error)` | — |
| `accent-warning` | `accent-color: var(--sf-warning)` | — |
| `accent-success` | `accent-color: var(--sf-success)` | — |
| `accent-info` | `accent-color: var(--sf-info)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度前缀；状态前缀为 `hover:`。例如 `hover:accent-transparent`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## 用法

此属性可以继承。应用于表单元素时只影响该元素，应用于包裹元素时则影响其中的所有复选框和单选按钮。浏览器会选择与强调色对比清晰的勾选标记颜色。

```html
<label class="flex gap-2 items-center">
  <input type="checkbox" class="accent-primary" checked>
  接收通知
</label>
```

同意条款可以使用 `accent-success`，危险操作可以使用 `accent-error`。常规选择使用 `accent-primary`。角色随主题变化，同一个类在浅色和深色主题中都清晰可辨。

## 限制

- `accent-color` 仅影响由浏览器绘制的控件：`checkbox`、`radio`、`range` 和 `progress`。设置 `appearance-none` 的元素以及使用自定义标记的框架组件需要自行设置颜色。
- 此类不会改变标记形状、边框宽度或控件尺寸，这些均由浏览器决定。
- `accent-transparent` 会使标记透明，导致用户无法看出复选框是否选中。仅在具备其他选中提示时使用。

## 相关内容

- [重置原生外观](/zh-hans/utilities/forms/appearance/)
- [插入光标颜色](/zh-hans/utilities/forms/caret-color/)
- [文字颜色](/zh-hans/utilities/text-formatting/text-color/)
- [复选框](/zh-hans/components/forms/checkbox/)
