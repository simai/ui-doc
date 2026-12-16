---
title: "文本溢出"
description: "用省略号或沿块边缘裁切的方式显示放不下的单行文本。"
---

# 文本溢出

这些类控制文字超出块宽度时的行尾效果：显示省略号或在边缘裁切。单行的名称、地址和文件名可使用 `truncate`。

## 示例

`truncate` 同时设置全部所需属性。`t-ellipsis` 和 `t-clip` 则需配合 `overflow-hidden` 及禁止换行的 `wrap-none` 使用。

:::example {id="utilities/typography/text-overflow" label="truncate, t-ellipsis, t-clip"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `truncate` | `overflow: hidden; white-space: nowrap; text-overflow: ellipsis` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

`truncate` 在一个类中组合禁止换行、隐藏溢出和显示省略号三项设置：

```html
<p class="truncate">所有业务部门本季度汇总报告与明细数据完整版.xlsx</p>
```

`t-ellipsis` 和 `t-clip` 仅设置 `text-overflow`。组件样式或其他类已处理溢出和换行时可使用它们。

flex 项默认不会收缩到小于其内容的最小尺寸，因此可能不会触发裁切。可为其设置 `min-w-0`：

```html
<div class="flex gap-2">
  <span class="sf-icon" aria-hidden="true">description</span>
  <span class="truncate min-w-0">所有业务部门本季度汇总报告与明细数据完整版.xlsx</span>
</div>
```

## 限制

- 省略号只出现在单行末尾。要限制多行内容，请使用 `line-clamp-*`。
- 隐藏的文本仍保留在标记中。如果读者需要完整值，请通过提示框或单独页面提供。
- 此系列没有视口宽度或状态前缀。

## 相关内容

- [限制行数](/zh-hans/utilities/typography/line-clamp/)
- [空白处理](/zh-hans/utilities/typography/white-space/)
- [溢出](/zh-hans/utilities/layout/overflow/)
