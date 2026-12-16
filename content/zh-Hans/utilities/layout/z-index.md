---
title: "层叠顺序"
description: "指定相互重叠的定位元素中哪一个显示在上方。"
---

# 层叠顺序

`z-*` 类控制重叠顺序。在相同上下文中重叠的定位元素，等级越大越靠上。可用于块内的叠加内容，例如卡片上的图标或内容上方的固定工具栏。

## 示例

三个图层位于同一定位块内。`z-2` 在最上方，`z-1` 次之，`z-0` 虽位于标记末尾，仍显示在最下方。

:::example {id="utilities/layout/z-index" label="图层顺序"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `z-auto` | `z-index: auto` | — |
| `z--1` | `z-index: var(--sf-z-index--1)` | — |
| `z-1` | `z-index: var(--sf-z-index-1)` | — |
| `z-2` | `z-index: var(--sf-z-index-2)` | — |
| `z-3` | `z-index: var(--sf-z-index-3)` | — |
| `z-4` | `z-index: var(--sf-z-index-4)` | — |
| `z-5` | `z-index: var(--sf-z-index-5)` | — |
| `z-6` | `z-index: var(--sf-z-index-6)` | — |
| `z-7` | `z-index: var(--sf-z-index-7)` | — |
| `z-8` | `z-index: var(--sf-z-index-8)` | — |
| `z-9` | `z-index: var(--sf-z-index-9)` | — |
| `z-0` | `z-index: var(--sf-z-index-0)` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:z-auto`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 变量

工具类读取以下主题令牌。修改令牌会影响引用它的类、组件及主题，请在项目主题中设置。完整清单见[所有令牌](/zh-hans/guide/colour/all-tokens/)。

| 变量 | 默认值 |
|:---|:---|
| `--sf-z-index--1` | `-1` |
| `--sf-z-index-1` | `10` |
| `--sf-z-index-2` | `20` |
| `--sf-z-index-3` | `30` |
| `--sf-z-index-4` | `40` |
| `--sf-z-index-5` | `50` |
| `--sf-z-index-6` | `60` |
| `--sf-z-index-7` | `70` |
| `--sf-z-index-8` | `80` |
| `--sf-z-index-9` | `90` |
| `--sf-z-index-0` | `0` |

## 用法

### 将元素置于邻项上方

将类加在定位元素（`relative`、`absolute`、`fixed`、`sticky`）或 flex、grid 布局的子项上。

```html
<div class="relative">
  <img src="product.jpg" alt="“舒适”扶手椅">
  <span class="absolute top-0 inline-end-0 z-1">八折优惠</span>
</div>
```

### 移至内容下方

`z--1` 将元素放到同一层叠上下文中的邻项下方，例如位于文字背后的装饰层。

### 将图层限制在块内

等级只在同一层叠上下文中比较。为块添加 [`isolate`](/zh-hans/utilities/layout/isolation/)，可防止内部图层与页面图层竞争。

## 限制

- `z-index` 对 flex 或 grid 布局之外的静态元素无效。
- 子元素的等级无法突破父层叠上下文。`z-1` 块的后代不会覆盖该块的 `z-2` 邻项。
