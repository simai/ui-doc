---
title: "指针样式"
description: "设置元素上方的鼠标指针样式，如手形、禁止、等待、拖动或调整大小。"
---

# 指针样式

`cursor-*` 设置 `cursor`，指定鼠标位于元素上方时显示的指针。如果标签本身无法表达元素可点击、拖动、调整尺寸或暂时不可用，可使用指针样式提供提示。

## 示例

### 操作和状态

将指针移到各个方块上，指针会采用该方块指定的样式。

:::example {id="utilities/interactivity/cursor" label="操作和状态指针"}
:::

### 调整尺寸

调整尺寸指针适用于可拖动的边、角，以及行或列之间的分隔条。

:::example {id="utilities/interactivity/cursor-resize" label="调整尺寸的指针"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `cursor-{value}` | `cursor: {value}` | `auto`, `default`, `pointer`, `wait`, `text`, `move`, `help`, `progress`, `crosshair`, `cell`, `alias`, `copy` |
| `cursor-grab` | `cursor: -webkit-grab; cursor: grab` | — |
| `cursor-grabbing` | `cursor: -webkit-grabbing; cursor: grabbing` | — |
| `cursor-not-allowed` | `cursor: not-allowed` | — |
| `cursor-no-drop` | `cursor: no-drop` | — |
| `cursor-context-menu` | `cursor: context-menu` | — |
| `cursor-zoom-in` | `cursor: -webkit-zoom-in; cursor: zoom-in` | — |
| `cursor-zoom-out` | `cursor: -webkit-zoom-out; cursor: zoom-out` | — |
| `cursor-all-scroll` | `cursor: all-scroll` | — |
| `cursor-{value}-resize` | `cursor: {value}-resize` | `w`, `n`, `ew`, `ns`, `ne`, `nw`, `se`, `sw`, `nesw`, `nwse`, `col`, `row` |
| `cursor-e-resize` | `cursor: e-resize` | — |
| `cursor-s-resize` | `cursor: s-resize` | — |
| `cursor-vertical-text` | `cursor: vertical-text` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

| 类 | 用途 |
| :--- | :--- |
| `cursor-pointer` | 可点击，但标签并非链接或按钮的元素 |
| `cursor-not-allowed` | 操作目前不可用 |
| `cursor-wait`, `cursor-progress` | 正在加载；`progress` 表示界面仍可操作 |
| `cursor-grab`, `cursor-grabbing` | 元素可以抓取，第二个类表示正在拖动 |
| `cursor-move` | 可向任意方向移动 |
| `cursor-text` | 可选择或编辑文字 |
| `cursor-help` | 元素提供帮助提示 |
| `cursor-zoom-in`, `cursor-zoom-out` | 点击会放大或缩小图像 |
| `cursor-col-resize`, `cursor-row-resize` | 可调整列或行宽高的分隔条 |
| `cursor-{side}-resize` | 可拖动的边或角：`n`、`e`、`s`、`w`、`ne`、`nw`、`se`、`sw`、`ew`、`ns`、`nesw`、`nwse` |

```html
<div role="button" tabindex="0" class="cursor-pointer">打开卡片</div>
<img src="photo.jpg" alt="商品图片" class="cursor-zoom-in">
```

框架基础层已为具有 `href` 的链接和可用的按钮设置手形指针，无需添加类。按钮显式使用 `cursor-*` 时，采用类指定的样式。

## 限制

- 只有鼠标和手写笔显示指针，触摸屏不会呈现此效果。请勿仅靠指针传达所有人都需要的信息。
- `cursor-not-allowed` 不会阻止点击。要禁用操作，需使用 `disabled` 属性或让事件处理函数忽略操作。
- 使用 [`pointer-event-none`](/zh-hans/utilities/forms/pointer-events/) 的元素不显示自身的指针样式。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [指针事件](/zh-hans/utilities/forms/pointer-events/)
- [文本选择](/zh-hans/utilities/interactivity/user-select/)
- [调整尺寸](/zh-hans/utilities/forms/resize/)
