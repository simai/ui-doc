---
title: "限制行数"
description: "最多显示指定行数，并在最后一行末尾添加省略号。"
---

# 限制行数

`line-clamp-*` 类保留一至六行文本，隐藏剩余部分并显示省略号。适用于各项高度一致的卡片和列表说明。

## 示例

示例对同一段文字设置不同的行数。`line-clamp-none` 可取消限制。

:::example {id="utilities/typography/line-clamp" label="line-clamp-1 … line-clamp-none"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `line-clamp-1` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 1` | — |
| `line-clamp-2` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2` | — |
| `line-clamp-3` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 3` | — |
| `line-clamp-4` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 4` | — |
| `line-clamp-5` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 5` | — |
| `line-clamp-6` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 6` | — |
| `line-clamp-none` | `display: block; overflow: visible; -webkit-box-orient: horizontal; -webkit-line-clamp: unset` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

将类加在包含文字的块上。单行文本也可以使用 `truncate`，它保留元素原有的 `display` 值。

```html
<article class="flex flex-col gap-1">
  <h3 class="line-clamp-2">可能在两行内显示不完的商品名称</h3>
  <p class="line-clamp-3 color-on-surface-variant">商品说明…</p>
</article>
```

## 限制

- 此类将 `display` 改为 `-webkit-box`，覆盖元素原来的显示方式。在 flex 或 grid 容器中应另包一层文本。
- `line-clamp-none` 将 `display` 设为 `block`。
- 隐藏的文字仍在文档中，页面搜索和屏幕阅读器可以找到。请提供链接或展开操作，让用户能阅读全文。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [文本溢出](/zh-hans/utilities/typography/text-overflow/)
- [文本换行](/zh-hans/utilities/typography/text-wrap/)
