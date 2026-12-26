---
title: "内侧高亮环"
description: "将高亮环移到元素内部，避免被隐藏溢出内容的容器裁剪。"
---

# 内侧高亮环

`ring-inset` 将[高亮环](/zh-hans/utilities/outline/ring/)绘制在元素内部。对于 `overflow-hidden` 容器中的列表项、单元格和标签页，可使用此类避免外侧高亮环被裁剪。

## 示例

示例在隐藏溢出内容的容器中突出显示第 2 项。外侧高亮环会被容器边缘裁剪，内侧高亮环则完整可见。

:::example {id="utilities/outline/ring-inset" label="ring-2 和 ring-2 ring-inset"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `ring-inset` | `--sf-ring-inset: inset` | — |

[使用条件](/zh-hans/guide/utilities/conditions/)：不支持视口宽度前缀；支持 `focus-visible:`、`focus:` 和 `hover:`。例如 `focus-visible:ring-inset`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

`ring-inset` 仅更改高亮环的位置。使用 `ring-{n}` 和 `ring-{color}` 设置宽度和颜色。添加状态前缀后，仅在该状态下将环移到内侧。

```html
<ul class="overflow-hidden radius-surface border border-outline-variant">
  <li tabindex="0" class="p-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset">列表项</li>
</ul>
```

## 限制

- 内侧高亮环绘制在内边距上。没有内边距时，它可能遮挡内容边缘。
- 这组类不支持视口宽度前缀，支持 `hover:`、`focus:` 和 `focus-visible:`。

## 相关内容

- [选中环](/zh-hans/utilities/outline/ring/)
- [溢出](/zh-hans/utilities/layout/overflow/)
