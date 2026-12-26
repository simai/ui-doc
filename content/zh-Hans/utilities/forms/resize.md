---
title: "调整尺寸"
description: "允许或禁止用户拖动边角调整文本区域或区块的大小。"
---

# 调整尺寸

`resize-*` 设置 `resize`，控制是否允许拖动右下角调整元素尺寸及允许的方向。适用于文本区域和滚动区块。

## 示例

### 文本区域

拖动字段右下角。每个字段下方标有所用的类。

:::example {id="utilities/forms/resize" label="resize, resize-x, resize-y, resize-none"}
:::

### 区块

普通区块的 `overflow` 只有取 `visible` 以外的值时才能调整尺寸，否则不会显示拖动手柄。

:::example {id="utilities/forms/resize-block" label="普通区块上使用 resize，有无 overflow-auto 的对照"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `resize-none` | `--sf-resize: none; resize: var(--sf-resize)` | — |
| `resize-y` | `--sf-resize: vertical; resize: var(--sf-resize)` | — |
| `resize-x` | `--sf-resize: horizontal; resize: var(--sf-resize)` | — |
| `resize` | `--sf-resize: both; resize: var(--sf-resize)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

| 类 | 方向 |
| :--- | :--- |
| `resize` | 沿两个轴 |
| `resize-y` | 仅调整高度 |
| `resize-x` | 仅调整宽度 |
| `resize-none` | 禁止调整 |

表单中的文本区域通常只允许调整高度；宽度由表单网格决定。

```html
<textarea class="resize-y w-full" rows="4"></textarea>
```

此类将选定值写入元素自身的 `--sf-resize`，再从该变量读取。

## 限制

- 普通区块还需使用取值为 `auto`、`hidden` 或 `scroll` 的 [`overflow-*`](/zh-hans/utilities/layout/overflow/)。`textarea` 已具备相应的溢出设置。
- 带 `resize-x` 或 `resize` 的元素可能被拉得比父元素更宽。请使用 `max-w-*` 设置上限。
- 并非所有移动浏览器都提供可用鼠标拖动的尺寸手柄。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [溢出](/zh-hans/utilities/layout/overflow/)
- [输入框](/zh-hans/components/forms/inputs/)
