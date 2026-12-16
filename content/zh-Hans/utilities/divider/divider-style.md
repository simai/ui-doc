---
title: "分隔线样式"
description: "将容器内相邻元素之间的线条设为实线、虚线、点线或双线。"
---

# 分隔线样式

将 `divider-{style}` 用于容器，为[宽度类](/zh-hans/utilities/divider/divider-width/)绘制的分隔线设置样式，如虚线、点线或双线。要移除线条，请使用 `divider-none`。

## 示例

列表使用 `divider-y-3 divider-outline`，各示例下方标有样式类。

:::example {id="utilities/divider/divider-style" label="分隔线样式"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `divide-solid` (`.divide-solid > :not([hidden]) ~ :not([hidden])`) | `border-style: solid` | — |
| `divide-dashed` (`.divide-dashed > :not([hidden]) ~ :not([hidden])`) | `border-style: dashed` | — |
| `divide-dotted` (`.divide-dotted > :not([hidden]) ~ :not([hidden])`) | `border-style: dotted` | — |
| `divide-double` (`.divide-double > :not([hidden]) ~ :not([hidden])`) | `border-style: double` | — |
| `divide-none` (`.divide-none > :not([hidden]) ~ :not([hidden])`) | `border-style: none` | — |
| `divide-hidden` (`.divide-hidden > :not([hidden]) ~ :not([hidden])`) | `border-style: hidden !important` | — |

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

| 类 | 线型 |
| :--- | :--- |
| `divider-solid` | 实线，默认样式 |
| `divider-dashed` | 虚线 |
| `divider-dotted` | 点线 |
| `divider-double` | 双线，宽度达到 `divider-y-3` 时清晰可见 |
| `divider-none`, `divider-hidden` | 无线条 |

`divider-none` 可移除线条，例如覆盖通用模板为嵌套列表添加的分隔线：

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant divider-none">…</ul>
```

每个类都有以 `divide-` 代替 `divider-` 的别名。编写标记时请使用 `divider-`。

## 限制

- `divider-hidden` 使用 `!important`，会覆盖其他线条样式。
- 这组类不支持视口宽度或状态前缀。

## 相关内容

- [分隔线宽度](/zh-hans/utilities/divider/divider-width/)
- [分隔线颜色](/zh-hans/utilities/divider/divider-color/)
- [边框样式](/zh-hans/utilities/border/border-style/)
