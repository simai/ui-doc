---
title: "列表标记位置"
description: "将列表标记放在文本区域外侧或内侧。"
---

# 列表标记位置

`list-outside` 将标记放在文本区域外，`list-inside` 将它放在区域内。列表位于左侧没有留白的窄栏时，可使用 `list-inside`。

## 示例

背景标出列表区域。使用 `list-inside` 时，标记计入第一行，折行后的文字从标记下方开始。

:::example {id="utilities/typography/list-style-position" label="list-outside 和 list-inside"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `list-inside` | `list-style-position: inside` | — |
| `list-outside` | `list-style-position: outside` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

默认标记位于外侧，`ul` 会为它留出内边距。使用 `list-inside` 时可移除内边距：

```html
<ul class="list-inside p-0">
  <li>窄栏中的列表项</li>
</ul>
```

## 限制

- 使用 `list-inside` 后，折行文字会与标记对齐。如果列表项很长，保留 `list-outside` 可让各行正文对齐。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [列表标记类型](/zh-hans/utilities/typography/list-style-type/)
