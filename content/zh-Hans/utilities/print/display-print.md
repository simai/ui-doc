---
title: "打印时的显示方式"
description: "在屏幕上隐藏元素，仅在打印时显示。"
---

# 打印时的显示方式

`print-{value}` 在屏幕上通过 `display: none` 隐藏元素，打印时再将 `display` 设置为指定值。可用于仅需印在纸上的页面地址、机构信息或签名栏。

## 示例

### 仅在纸上显示

在屏幕上，方框内仅显示说明。按 `Ctrl`+`P` 或 `Cmd`+`P` 打开打印预览：带 `print-hidden` 的说明消失，带 `print-block`、`print-inline`、`print-flex` 和 `print-table` 的元素出现。

:::example {id="utilities/print/display-print" label="print-block, print-inline, print-flex, print-table"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `print-visible` | `打印时：visibility: visible` | — |
| `print-hidden` | `打印时：display: none` | — |
| `print-invisible` | `打印时：visibility: hidden` | — |
| `print-only` | `屏幕上：display: none` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 选择取值

`print-` 之后的值就是打印时的 `display`。区块使用 `print-block`，行内内容使用 `print-inline` 或 `print-inline-block`，一行弹性元素使用 `print-flex` 或 `print-inline-flex`，表格布局使用 `print-table`。

```html
<footer class="print-block">本文档打印自 example.com</footer>

<p>页面地址<span class="print-inline">: https://example.com/order/42</span></p>
```

### 打印时隐藏

同组的 `print-visible`、`print-invisible` 和 `print-visible-none` 仅在打印时更改 `visibility`，不影响屏幕显示。详见[打印时的可见性](/zh-hans/utilities/print/display-visibility/)。

```html
<nav class="print-hidden">网站菜单</nav>
```

## 限制

- 此类始终在屏幕上隐藏元素，无法让元素在屏幕和纸上同时可见并分别使用不同的 `display`。
- 打印时，要将元素移出布局，请使用 `print-hidden`；要保留空位，请使用 `print-invisible`。
- 屏幕上被隐藏的内容也无法被屏幕阅读器访问。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [打印时的可见性](/zh-hans/utilities/print/display-visibility/)
- [显示方式](/zh-hans/utilities/layout/display/)
- [元素之前的分隔](/zh-hans/utilities/layout-break/break-before/)
