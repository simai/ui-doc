---
title: "选择图标"
description: "使用 SF.icons.choices 为记录分区、菜单项和仪表盘磁贴提供图标选项。"
---

# 选择图标

为记录分区、菜单项或仪表盘磁贴选择图标时，浏览精选列表比浏览整个图标字体更方便。`SF.icons.choices` 提供各组件集共用的列表，按含义覆盖类型、归属、时间、费用、内容等常见用途，可在下拉网格中展示。

## 用法

```js
SF.icons.choices;          // ['folder', 'folder_open', 'topic', 'home', 'dashboard', …]
SF.icons.choices.length;   // 列表中的图标数量
```

| 成员 | 作用 |
|:---|:---|
| `choices` | 不可变的 Material Symbols 图标名称数组。 |

## 可用时机

核心脚本 `core.js` 执行后即可调用。

## 示例

下拉网格以 `SF.icons.choices` 为数据源，每项使用 `icon` 外观，日志显示所选图标。

:::example {id="guide/functions/icons" label="选择图标" preview=sandbox log_console=true}
:::

## 特殊情况

- 该数组已冻结。若要定制，请先复制，例如 `[...SF.icons.choices, 'rocket']`。
- 列表只提供名称。页面需要为屏幕阅读器提供无障碍标签。

## 另请参阅

- [下拉菜单](/zh-hans/smart/navigation/dropdown/)展示网格布局和图标选项。
- [图标](/zh-hans/components/content/icons/)介绍图标字体及 Loader 如何加载它。
