---
title: "文本换行"
description: "控制文本换行、平衡多行标题的长度，并改善段落末行的排版。"
---

# 文本换行

这些类控制浏览器如何将文本折成多行。标题可使用 `text-balance` 让各行长度接近；段落可使用 `text-pretty`，减少末行仅有一个单词的情况；`text-nowrap` 则让文字保持单行。

## 示例

示例上方标出所用的类。类不会插入换行符，也不会改变复制出的文字。

:::example {id="utilities/typography/text-wrap" label="text-wrap, text-balance, text-pretty, text-nowrap"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `text-wrap` | `text-wrap: wrap` | — |
| `text-nowrap` | `text-wrap: nowrap` | — |
| `text-balance` | `text-wrap: balance` | — |
| `text-pretty` | `text-wrap: pretty` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

| 类 | 适用场景 |
|:---|:---|
| `text-wrap` | 按块宽度正常换行 |
| `text-balance` | 跨数行的短标题与导语 |
| `text-pretty` | 段落 |
| `text-nowrap` | 按钮、标签、命令和单行代码 |

```html
<h2 class="text-balance">跨行显示的长标题</h2>
<p class="text-pretty">末行更均衡的段落…</p>
<code class="text-nowrap overflow-auto">npm run build -- --configuration production</code>
```

使用 `text-nowrap` 时也需要处理溢出，可用 `overflow-auto` 滚动或用 `truncate` 截断。

## 限制

- 浏览器只对较短的多行内容执行 `text-balance`，长文本不会进行平衡。
- `text-balance` 和 `text-pretty` 的效果取决于浏览器支持情况。其他浏览器会正常换行。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [空白处理](/zh-hans/utilities/typography/white-space/)
- [单词断行](/zh-hans/utilities/typography/word-break/)
- [文本溢出](/zh-hans/utilities/typography/text-overflow/)
