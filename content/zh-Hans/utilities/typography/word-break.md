---
title: "单词断行"
description: "允许或禁止在放不下的长单词和链接内部换行。"
---

# 单词断行

这些类决定是否允许在单词内部断行。适用于窄栏中的网址、电子邮件地址、标识符及其他不含空格的长字符串。

## 示例

每个示例在同样宽度的块中显示同一段带有长链接的文本。

:::example {id="utilities/typography/word-break" label="text-break-normal, text-break-word, text-break-all"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `text-break` | `word-wrap: anywhere` | — |
| `text-break-normal` | `word-wrap: normal; word-break: normal` | — |
| `text-hyphens` | `hyphens: auto` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

| 类 | 行为 |
|:---|:---|
| `text-break-word` | 只有当整个单词无法在一行容纳时，才在词内断行 |
| `text-break-all` | 可在任意单词内部断行，以填满行尾 |
| `text-break-normal` | 不在单词内部断行；过长单词会超出块 |

框架基础样式已允许段落、列表、表格和引用在单词过长时断行。`text-break-normal` 可取消此行为，`text-break-word` 可为其他元素启用：

```html
<span class="text-break-word">https://example.com/catalog/products/super-long-identifier</span>
```

## 限制

- `text-break-all` 也会拆开短词，降低正文可读性。它更适合代码和标识符。
- 这些类不会自动添加连字符。需要按音节断词时，应设置 `hyphens` 属性和 `lang` 属性。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [文本换行](/zh-hans/utilities/typography/text-wrap/)
- [空白处理](/zh-hans/utilities/typography/white-space/)
