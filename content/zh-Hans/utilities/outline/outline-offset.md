---
title: "轮廓偏移"
description: "在元素边框与外轮廓之间留出 1 至 4 像素的间距。"
---

# 轮廓偏移

`outline-offset-{n}` 类通过 `outline-offset` 设置元素边框与外轮廓之间的距离。例如，给获得焦点的按钮设置偏移，可以让轮廓与按钮的填充或边框清楚地区分开来。

## 示例

比较 `outline-2 outline-primary` 轮廓在没有偏移和使用 `1` 至 `4` 级偏移时的效果。

:::example {id="utilities/outline/outline-offset" label="outline-offset-1 … outline-offset-4"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `outline-offset-1` | `outline-offset: var(--sf-a1)` | — |
| `outline-offset-2` | `outline-offset: var(--sf-a2)` | — |
| `outline-offset-3` | `outline-offset: var(--sf-a3)` | — |
| `outline-offset-4` | `outline-offset: var(--sf-a4)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## 用法

| 类 | `1rem = 16px` 时的偏移量 |
| :--- | :--- |
| `outline-offset-1` | 1px |
| `outline-offset-2` | 2px |
| `outline-offset-3` | 3px |
| `outline-offset-4` | 4px |

不添加偏移类时，偏移量为 0，轮廓紧贴边框。

```html
<a class="outline outline-2 outline-offset-2 outline-primary radius-ui" href="…">链接</a>
```

## 限制

- 没有用于零偏移或负偏移的类。
- 这组类不支持视口宽度或状态前缀。直接设置偏移量，再按状态调整轮廓宽度或颜色。

## 相关内容

- [轮廓宽度](/zh-hans/utilities/outline/outline-width/)
- [轮廓颜色](/zh-hans/utilities/outline/outline-color/)
- [选中环](/zh-hans/utilities/outline/ring/)
