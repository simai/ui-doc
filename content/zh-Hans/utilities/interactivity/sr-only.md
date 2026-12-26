---
title: "仅供屏幕阅读器使用的内容"
description: "在视觉上隐藏文字，同时让屏幕阅读器仍能读取，也可恢复普通显示。"
---

# 仅供屏幕阅读器使用的内容

`sr-only` 将元素从屏幕上隐藏，但保留在无障碍树中，因此屏幕阅读器仍能读取。`not-sr-only` 可恢复普通显示。适用于图标按钮的名称、视觉设计已体现的区段标题和朗读说明。

## 示例

第一个按钮在屏幕上仅显示“×”，“关闭窗口”文字通过 `sr-only` 隐藏。第二个按钮通过 `not-sr-only` 恢复同一文字。

:::example {id="utilities/interactivity/sr-only" label="sr-only 和 not-sr-only"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `sr-only` | `position: absolute !important; width: var(--sf-px) !important; height: var(--sf-px) !important; padding: 0 !important; margin: calc(-1 * var(--sf-px)) !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; border-width: 0 !important` | — |
| `not-sr-only` | `position: static !important; width: auto !important; height: auto !important; padding: 0 !important; margin: 0 !important; overflow: visible !important; clip-path: none !important; white-space: normal !important` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响所有引用它的类、组件和主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-px` | `1px` |

## 用法

`sr-only` 将元素缩小到一个像素，裁剪其内容并移出文档流，因此不占用布局空间。元素仍保留在 DOM 和阅读顺序中。

```html
<button type="button">
  <span aria-hidden="true">×</span>
  <span class="sr-only">关闭窗口</span>
</button>
```

`not-sr-only` 可取消同一元素上的 `sr-only`，包括通用模板为元素添加的 `sr-only`。

| 用途 | 方法 |
| :--- | :--- |
| 视觉隐藏，让屏幕阅读器仍能读取 | `sr-only` |
| 对所有人隐藏 | [`hidden`](/zh-hans/utilities/layout/display/) 类或 `hidden` 属性 |
| 在屏幕上显示，但对屏幕阅读器隐藏 | `aria-hidden="true"` 属性 |

## 限制

- 这组类不支持视口宽度或状态前缀，也没有 `focus:not-sr-only`。要制作仅在聚焦时显示的“跳到内容”链接，请使用自定义 `:focus` 规则。
- 请勿用此类隐藏可通过 Tab 聚焦的元素，否则键盘焦点会移到不可见的位置。
- 在 `sf-button` 内，`sr-only` 仍会在视觉上隐藏文字标签。它的 `position: absolute !important` 优先于 `.sf-button > *` 规则中的普通声明 `position: relative`。屏幕阅读器仍可将标签读作按钮名称。如果按钮没有文字标签，请使用 `aria-label` 提供无障碍名称。

## 相关内容

- [显示方式](/zh-hans/utilities/layout/display/)
- [元素可见性](/zh-hans/utilities/layout/visibility/)
- [焦点](/zh-hans/guide/size-and-type/focus/)
