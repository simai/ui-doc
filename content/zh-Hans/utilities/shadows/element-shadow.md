---
title: "元素阴影"
description: "根据元素所处的页面、抬升、浮层或模态层级设置阴影。"
---

# 元素阴影

`shadow-{level}` 根据元素所处的四种层级绘制阴影：页面、抬升、浮层和模态窗口。只需要阴影时可直接使用。元素浮在页面之上时，同时添加对应的表面背景，如 `bg-surface-popup shadow-overlay`（见[背景表面](/zh-hans/guide/colour/surfaces/)）。

## 示例

### 四种层级

各示例下方标有阴影类。切换网站主题可以看到，深色主题的阴影更短，层级主要由表面颜色体现。

:::example {id="utilities/shadows/element-shadow" label="shadow-flat … shadow-modal"}
:::

### 悬停

带 `hover:` 的类会在悬停时改变阴影。将指针移到卡片上，可以看到卡片浮起。

:::example {id="utilities/shadows/element-shadow-hover" label="hover:shadow-raised"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `shadow-flat` | `--sf-place-shadow: 0 0 transparent; box-shadow: var(--sf-ring-shadow, var(--sf-shadow-flat))` | — |
| `shadow-raised` | `--sf-place-shadow: 0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-overlay` | `--sf-place-shadow: 0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-modal` | `--sf-place-shadow: 0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

[使用条件](/zh-hans/guide/utilities/conditions/)：不支持视口宽度前缀；支持 `hover:`。例如 `hover:shadow-flat`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-ring-shadow` | 由主题设置 |
| `--sf-shadow-flat` | `none` |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## 用法

| 类 | 层级 | 用途 |
| :--- | :--- | :--- |
| `shadow-flat` | 页面 | 移除阴影，使用 `--sf-outline-variant` 线条标识边缘 |
| `shadow-raised` | 抬升 | 悬停时的链接卡片、滚动时的页眉、拖动手柄或标签 |
| `shadow-overlay` | 浮层 | 菜单、下拉列表、弹出框、工具提示或通知 |
| `shadow-modal` | 模态窗口 | 遮罩上方的对话框或抽屉 |

每个类都使用两种主题颜色绘制阴影：较短的主阴影 `--sf-shadow-key-color` 和较宽的环境阴影 `--sf-shadow-ambient-color`。偏移和模糊半径取自尺寸等级。具体数值及各组件适用的层级见[表面与阴影](/zh-hans/guide/colour/elevation/)。

```html
<a class="block bg-surface-card radius-surface p-3 border border-outline-variant hover:shadow-raised transition" href="/catalog/">…</a>
```

## 限制

- 深色主题中仅保留较短的主阴影，不绘制环境阴影。抬升面板应同时使用 `bg-surface-popup shadow-overlay`；深色主题通过变亮的表面体现层级。
- 阴影与[高亮环](/zh-hans/utilities/outline/ring/)都使用 `box-shadow`。两者用于同一元素时，CSS 中靠后的规则生效。
- 这组类不支持视口宽度前缀。

## 相关内容

- [背景颜色](/zh-hans/utilities/background/background-color/)
- [投影](/zh-hans/utilities/shadows/drop-shadow/)
- [悬浮层级](/zh-hans/guide/colour/elevation/)
