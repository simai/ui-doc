---
title: "轮廓宽度"
description: "将外轮廓的宽度设置为 0 至 4 像素。"
---

# 轮廓宽度

`outline-{n}` 类通过 `outline-width` 设置外轮廓宽度。将它与 `outline` 或样式类配合使用。常用宽度包括 `outline-0`、`outline-1` 和 `outline-2`，另外还有 `3` 和 `4` 两档。框架会自动绘制[键盘焦点](/zh-hans/guide/size-and-type/focus/)。仅当元素具有自定义轮廓时，才需要带 `focus-visible:` 前缀的类。

## 示例

### 宽度等级

每个示例下方标有宽度类。`outline-primary outline-offset-2` 指定颜色和偏移量。

:::example {id="utilities/outline/outline-width" label="outline-0 … outline-4"}
:::

### 焦点

轮廓仅在得到焦点时变粗。点击第一个按钮，再按 Tab 将焦点移到第二个按钮。两种操作都会触发 `focus:`，只有键盘操作会触发 `focus-visible:`。

:::example {id="utilities/outline/outline-width-states" label="focus: 和 focus-visible:"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `outline-1` | `outline-width: var(--sf-line--border); :where(.outline-1) { outline-style: solid }` | — |
| `outline-2` | `outline-width: var(--sf-line--indicator); :where(.outline-2) { outline-style: solid }` | — |
| `outline-3` | `outline-width: var(--sf-a3); :where(.outline-3) { outline-style: solid }` | — |
| `outline-4` | `outline-width: var(--sf-a4); :where(.outline-4) { outline-style: solid }` | — |
| `outline-0` | `outline-width: var(--sf-0); :where(.outline-0) { outline-style: solid }` | — |

[使用条件](/zh-hans/guide/utilities/conditions/)：不支持视口宽度前缀；支持 `focus-visible:` 和 `focus:`。例如 `focus-visible:outline-1`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |

## 用法

| 类 | `1rem = 16px` 时的宽度 |
| :--- | :--- |
| `outline-0` | 0 |
| `outline-1` | 1px |
| `outline-2` | 2px |
| `outline-3` | 3px |
| `outline-4` | 4px |

元素的轮廓样式默认为 `none`。设置宽度时，同时添加核心类 `outline` 或[样式类](/zh-hans/utilities/outline/outline-style/)以显示轮廓。

### 核心类 outline 和 outline-none

| 类 | CSS |
| :--- | :--- |
| `outline` | `outline: var(--sf-px) var(--sf-outline-variant) solid` |
| `outline-none` | `outline-width: var(--sf-0)` |

`outline` 同时设置宽度、颜色和样式，绘制 1 像素宽、使用区域边缘颜色的实线轮廓。宽度类和颜色类可以分别覆盖对应属性。`outline-none` 将宽度设为零。这两个核心类均不支持视口宽度或状态前缀。

核心根据焦点变量，通过 `:focus-visible` 绘制[键盘焦点](/zh-hans/guide/size-and-type/focus/)。对可聚焦元素使用 `outline-none` 会同时移除焦点环。`outline` 也会以细轮廓替换焦点环。为使焦点清晰可见，可以添加 `focus-visible:outline-2 focus-visible:outline-primary` 等状态类。

```html
<button class="outline outline-1 outline-primary outline-offset-2 focus-visible:outline-4">发送</button>
```

## 限制

- `outline-0` 将宽度设为零。对获得焦点的元素使用此类会隐藏可见的焦点指示。
- 这组类不支持视口宽度前缀，支持 `focus:` 和 `focus-visible:`。

## 相关内容

- [轮廓样式](/zh-hans/utilities/outline/outline-style/)
- [轮廓颜色](/zh-hans/utilities/outline/outline-color/)
- [轮廓偏移](/zh-hans/utilities/outline/outline-offset/)
- [焦点](/zh-hans/guide/size-and-type/focus/)
