---
title: "打印时的可见性"
description: "仅在打印时隐藏或显示元素，不改变屏幕显示效果。"
---

# 打印时的可见性

`print-invisible` 和 `print-visible` 仅在打印时设置 `visibility`。如需从纸面隐藏菜单、按钮或说明，同时保持其他元素的位置，可使用这两个类。

## 示例

### 隐藏并保留空间

屏幕上会显示全部内容。按 `Ctrl`+`P` 或 `Cmd`+`P` 打开打印预览：使用 `print-invisible` 的第 2 个元素消失，原位置留空。在第二个示例中，带 `print-invisible` 的整个方框消失，只有带 `print-visible` 的后代仍可见。

:::example {id="utilities/print/display-visibility" label="print-invisible 和 print-visible"}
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

### 打印时隐藏

打印时，`print-hidden` 会将元素及其后代移出布局。若要隐藏元素并保留空间，请使用 `print-invisible` 或其别名 `print-visible-none`。

```html
<header>
  <nav class="print-hidden">网站菜单</nav>
</header>
```

### 显示隐藏区块内的后代

`print-visible` 恢复带 `print-invisible` 的区块内指定后代的可见性，使纸面仅显示该后代。

```html
<aside class="print-invisible">
  <p>屏幕说明</p>
  <p class="print-visible">打印信息</p>
</aside>
```

## 限制

- 不可见的元素仍保留其在页面中的位置。更改 `display` 的打印类（如 `print-block`）会在屏幕上隐藏元素，详见[打印时的显示方式](/zh-hans/utilities/print/display-print/)。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [打印时的显示方式](/zh-hans/utilities/print/display-print/)
- [元素可见性](/zh-hans/utilities/layout/visibility/)
