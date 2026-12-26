---
title: "容器查询"
description: "将元素设为查询容器，使内部布局可以响应容器自身的宽度。"
---

# 容器查询

`query-container` 将元素设为查询容器，其后代上的 `cq-sm:` … `cq-xl:` 前缀依据该容器宽度生效。适用于可能放在宽窄不同栏位中的卡片、小部件和面板。

## 示例

### 窄容器和宽容器

两个容器使用相同的 `grid grid-col-1 cq-sm:grid-col-2` 标记。在较窄的容器（`max-w-g4`）中卡片纵向排列，较宽时则分成两列。窄屏时两个容器都会变窄。

:::example {id="utilities/layout/query-container" label="query-container：窄容器与宽容器"}
:::

### 命名容器

外层是较宽的 `query-container/sidebar`，内层是较窄的 `query-container`。`cq-sm:` 查询最近的窄容器，子项仍纵向排列。`cq-sm/sidebar:` 查询名为 `sidebar` 的外层容器，子项因此横向排列。

:::example {id="utilities/layout/query-container-named" label="query-container/sidebar 和 cq-sm/sidebar:"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `query-container` | `container-type: inline-size` | — |
| `query-container/sidebar` | `container-type: inline-size; container-name: sidebar` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度或状态前缀。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 容器与前缀

为外层元素设置 `query-container`，并将带 `cq-*` 前缀的类加在后代上。各前缀支持的类和对应的宽度阈值见[根据容器宽度调整布局](/zh-hans/utilities/layout/query-layout/)。

```html
<section class="query-container">
  <div class="grid grid-col-1 cq-sm:grid-col-2 gap-2">
    <article>…</article>
    <article>…</article>
  </div>
</section>
```

### 命名容器

`query-container/sidebar` 将容器命名为 `sidebar`。`cq-sm/sidebar:` 及其 `md`、`lg`、`xl` 变体查找最近的同名容器，跳过中间的匿名容器。无名称的 `cq-sm:` 则查询任意类型的最近容器，包括 `sidebar`。

```html
<aside class="query-container/sidebar">
  <div class="query-container">
    <div class="flex flex-col cq-sm/sidebar:flex-row gap-2">…</div>
  </div>
</aside>
```

### 选择容器查询或视口断点

`sm:` … `xxl:` 按窗口宽度生效，`cq-*` 按容器宽度生效。整页布局使用视口宽度前缀；可嵌入不同栏位的块适合使用容器查询。

## 限制

- `query-container` 设置 `container-type: inline-size`，容器宽度无法依赖其内容。未指定宽度的行内块、浮动或绝对定位元素可能收缩。请为容器设置宽度，或将类加在能随父元素拉伸的块上。
- 元素无法查询自身宽度。在查询容器本身使用 `cq-*` 类时，实际查询的是外层容器。
- 当前发行版唯一提供的容器名称是 `sidebar`。
- 这些类没有视口宽度或状态前缀。

## 相关内容

- [根据容器宽度调整布局](/zh-hans/utilities/layout/query-layout/)
- [容器](/zh-hans/utilities/layout/container/)
- [条件](/zh-hans/guide/utilities/conditions/)
