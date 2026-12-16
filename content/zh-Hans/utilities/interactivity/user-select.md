---
title: "文本选择"
description: "禁止选择文字、单击全选区块，或恢复普通选择。"
---

# 文本选择

`select-*` 设置 `user-select`，决定元素中的文字能否以及如何被选中。可避免意外选中按钮或可拖动元素的文字，也可让代码和编号易于单击复制。

## 示例

尝试用鼠标选择各区块内的文字。单击 `select-all` 区块会选中全部内容。第三个区块禁止选择，但标有 `select-text` 的订单号仍可选。

:::example {id="utilities/interactivity/user-select" label="select-none, select-all, select-text, select-auto"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `select-none` | `user-select: none` | — |
| `select-auto` | `user-select: auto` | — |
| `select-text` | `user-select: text` | — |
| `select-contain` | `user-select: contain` | — |
| `select-all` | `user-select: all` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

| 类 | 选择行为 |
| :--- | :--- |
| `select-none` | 禁止选择 |
| `select-text` | 允许选择，即使位于 `select-none` 区块中 |
| `select-all` | 单击选中元素的全部内容 |
| `select-contain` | 在元素内开始的选择不能延伸到元素以外 |
| `select-auto` | 遵循浏览器和父元素的设置 |

便于复制的命令：

```html
<code class="select-all">npm install simai-framework</code>
```

可点击的卡片，同时允许复制其中的编号：

```html
<div class="select-none cursor-pointer">
  订单 <span class="select-text">4815-1623</span>
</div>
```

## 限制

- `select-none` 不具备防复制功能，文本仍存在于页面代码中。请为普通可读文本保留选择功能。
- 部分浏览器不支持 `select-contain`。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [指针样式](/zh-hans/utilities/interactivity/cursor/)
