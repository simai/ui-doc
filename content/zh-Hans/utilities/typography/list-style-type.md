---
title: "列表标记类型"
description: "将列表标记设置为圆点、编号，或移除标记。"
---

# 列表标记类型

这些类控制列表项的标记：`list-disc` 为圆点，`list-decimal` 为编号，`list-none` 隐藏标记。菜单项、标签或卡片虽然采用列表标记结构，通常可用 `list-none` 隐去标记。

## 示例

标记外观可以独立于标签选择。示例中的 `ol` 使用圆点，`ul` 使用编号。

:::example {id="utilities/typography/list-style-type" label="list-disc, list-decimal, list-none"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `list-none` | `list-style-type: none` | — |
| `list-disc` | `list-style-type: disc` | — |
| `list-decimal` | `list-style-type: decimal` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

按语义选择 HTML 标签：顺序重要时用 `ol`，否则用 `ul`。工具类只改变标记外观。

```html
<ul class="list-none p-0 flex gap-2">
  <li>首页</li>
  <li>目录</li>
</ul>
```

`list-none` 不会移除原先为标记保留的内边距。需要时可添加 `p-0`。

## 限制

- 在 Safari 中，VoiceOver 可能不会将使用 `list-style-type: none` 的列表读作列表。如需保留列表语义，可在 `ul` 或 `ol` 上设置 `role="list"`。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [列表标记位置](/zh-hans/utilities/typography/list-style-position/)
