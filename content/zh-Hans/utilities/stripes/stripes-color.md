---
title: "条纹颜色"
description: "用主题颜色角色为条纹背景中的线条着色。"
---

# 条纹颜色

`stripe-{color}` 为[条纹](/zh-hans/utilities/stripes/stripes/)类绘制的线条设置颜色。占位背景适合柔和色，需突出显示的区域适合强调色。

## 示例

各示例下方标有颜色类。`stripe-3 stripe-size-4` 设置图案和间距。

:::example {id="utilities/stripes/stripes-color" label="条纹颜色"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `stripe-transparent` | `--sf-stripe--color: var(--sf-transparent)` | — |
| `stripe-current` | `--sf-stripe--color: var(--sf-current)` | — |
| `stripe-inherit` | `--sf-stripe--color: var(--sf-inherit)` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |

## 用法

| 用途 | 类 |
| :--- | :--- |
| 醒目线条 | `stripe-on-surface`、`stripe-primary`、`stripe-secondary`、`stripe-tertiary` |
| 柔和线条 | `stripe-surface-container-strong`、`stripe-primary-container`、`stripe-secondary-container`、`stripe-tertiary-container` |
| 使用文字颜色 | `stripe-current` |
| 保留图案类但隐藏线条 | `stripe-transparent` |

颜色类设置 `--sf-stripe--color`，未设置时线条采用 `surface-inverse`。

```html
<div class="stripe-4 stripe-size-4 stripe-primary-container h-e0"></div>
```

## 限制

- `stripe-inherit` 从父元素继承变量值，与未添加颜色类时的继承行为相同。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [条纹](/zh-hans/utilities/stripes/stripes/)
- [条纹尺寸](/zh-hans/utilities/stripes/stripes-size/)
