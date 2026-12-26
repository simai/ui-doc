---
title: "插入光标颜色"
description: "使用主题角色设置输入框和文本区域内闪烁的插入光标颜色。"
---

# 插入光标颜色

`caret-*` 设置 `caret-color`，即标识文字输入位置的闪烁光标颜色。可用它让光标与输入框的强调色一致，或突出显示存在错误的字段。

## 示例

点击输入框，光标会以相应类的颜色闪烁。`caret-transparent` 会隐藏光标。

:::example {id="utilities/forms/caret-color" label="插入光标颜色"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `caret-transparent` | `caret-color: var(--sf-transparent)` | — |
| `caret-current` | `caret-color: var(--sf-current)` | — |
| `caret-on-surface` | `caret-color: var(--sf-on-surface)` | — |
| `caret-primary` | `caret-color: var(--sf-primary)` | — |
| `caret-secondary` | `caret-color: var(--sf-secondary)` | — |
| `caret-tertiary` | `caret-color: var(--sf-tertiary)` | — |
| `caret-error` | `caret-color: var(--sf-error)` | — |
| `caret-warning` | `caret-color: var(--sf-warning)` | — |
| `caret-success` | `caret-color: var(--sf-success)` | — |
| `caret-info` | `caret-color: var(--sf-info)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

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

插入光标通常与焦点边框或字段状态使用相同的颜色：

```html
<input class="border border-error caret-error" aria-invalid="true">
```

默认情况下，光标与字段文字颜色相同。`caret-current` 显式指定此行为，例如在已更改光标颜色的区块内恢复文字颜色。

## 限制

- 这组类不支持视口宽度或状态前缀。插入光标仅在字段获得焦点时可见，因此无需 `focus:`。
- `caret-transparent` 隐藏输入位置，仅在有其他方式指示该位置（例如自定义光标）时使用。

## 相关内容

- [控件强调色](/zh-hans/utilities/forms/accent-color/)
- [占位文字颜色](/zh-hans/utilities/forms/placeholder-color/)
- [输入框](/zh-hans/components/forms/inputs/)
