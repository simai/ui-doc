---
title: "分隔线颜色"
description: "使用主题颜色角色为容器内相邻元素之间的线条着色。"
---

# 分隔线颜色

将 `divider-{color}` 应用于容器，为[分隔线宽度](/zh-hans/utilities/divider/divider-width/)类绘制的线条着色。列表中较弱的分隔线用 `divider-outline-variant`，较醒目的用 `divider-outline`。线条承载特定含义时，请选用强调色或状态色。

## 示例

### 角色

列表使用 `divider-y-2`，各示例下方标有颜色类。

:::example {id="utilities/divider/divider-color" label="分隔线颜色角色"}
:::

### 悬停

使用 `hover:` 前缀可在指针悬停于容器时变色。将指针移到列表上查看效果。

:::example {id="utilities/divider/divider-color-hover" label="hover:divider-primary"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `divide-transparent` (`.divide-transparent > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-transparent) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-current` (`.divide-current > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-current) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline` (`.divide-outline > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-outline-variant` (`.divide-outline-variant > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-outline-variant) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-primary` (`.divide-primary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-primary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-secondary` (`.divide-secondary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-secondary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-tertiary` (`.divide-tertiary > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-tertiary-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-error` (`.divide-error > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-error-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-warning` (`.divide-warning > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-warning-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-success` (`.divide-success > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-success-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |
| `divide-info` (`.divide-info > :not([hidden]) ~ :not([hidden])`) | `border-color: color-mix(in srgb, transparent, var(--sf-info-outline) calc(var(--sf-divider--alfa, 1) * 100%))` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度前缀；状态前缀为 `hover:`。例如 `hover:divider-transparent`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-divider--alfa` | `1` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |

## 用法

| 用途 | 类 |
| :--- | :--- |
| 柔和的列表或菜单分隔线 | `divider-outline-variant` |
| 醒目线条 | `divider-outline` |
| 强调 | `divider-primary`、`divider-secondary`、`divider-tertiary` |
| 状态 | `divider-error`、`divider-warning`、`divider-success` |
| 使用容器文字颜色 | `divider-current` |
| 保留透明分隔线 | `divider-transparent` |

颜色类本身不会绘制线条，还需添加宽度类。

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">收件箱</li>
  <li class="p-y-2">已发送</li>
</ul>
```

每个类都有一个以 `divide-` 代替 `divider-` 的别名，例如 `divide-primary` 等同于 `divider-primary`。编写标记时请使用 `divider-`。

## 限制

- `hover:` 根据指针是否位于容器上触发，作用于整个容器。
- 这组类不支持视口宽度前缀。

## 相关内容

- [分隔线宽度](/zh-hans/utilities/divider/divider-width/)
- [分隔线不透明度](/zh-hans/utilities/divider/divider-opacity/)
- [边框颜色](/zh-hans/utilities/border/border-color/)
