---
title: "什么是工具类"
description: "使用工具类可以设置元素的外观和排列方式，无须编写专用 CSS。"
---

# 什么是工具类

工具类是设置元素外观和布局的基本方式。本节介绍它的定义，以及在项目中使用它的好处。

## 定义

**工具类**是设置元素某一项属性的 CSS 类，例如内边距、宽度、背景色或弹性容器的排列方向。每个类只负责一项设置。

```html
<div class="p-2 bg-surface-container radius-2">…</div>
```

这里用了三个工具类：`p-2` 设置内边距，`bg-surface-container` 设置背景，`radius-2` 设置圆角。整个元素都无须另写 CSS。

### 示例

组件的各部分也可以这样排列。下面的示例在同一个元素上设置弹性布局、换行、子项间距、内边距、背景和圆角。

:::example {id="guide/utility-panel" label="间距与排列"}
:::

**组件修饰符**是另一种机制。例如，`sf-menu--horizontal` 用于选择菜单的横向变体。详见[组件结构](/zh-hans/guide/components/what-is/#组件结构-根-部件-修饰类与状态)。

## 为什么使用工具类

- **用现有类组合样式。** 直接在标记中组合类，无须起一个新类名、打开样式表或维护一条不断增长的规则。
- **从设计系统取值。** `p-2` 使用 `var(--sf-space-2)`，`bg-primary` 使用 `var(--sf-primary)`。这样可以避免随意填写数值，主题或等级变化时，相关元素也会一起更新。
- **就地定义响应式行为。** 把 `md:flex-row` 写在基础类旁边，便能看出屏幕变宽时布局如何变化。
- **按需加载。** Loader 扫描页面中的类，仅加载用到的模块。详见[工具类如何加载](/zh-hans/guide/utilities/loading/)。

## 工具类没有前缀

框架的组件类以技术前缀 `sf-` 开头，例如 `sf-button`、`sf-menu`。**工具类没有前缀**，例如 `flex`、`p-2`、`hidden`、`container`。一个页面可能用到几十个工具类，因此名称尽量简短。

`hidden`、`container`、`table`、`content` 这类通用名称可能与项目或第三方库的类重名。例如，项目自带的 `.container` 会与同名工具类冲突。将框架接入现有代码时，请检查这些名称。

**另请参阅：** [组件结构](/zh-hans/guide/components/what-is/#组件结构-根-部件-修饰类与状态)介绍组件修饰符；[工具类如何加载](/zh-hans/guide/utilities/loading/)介绍工具类如何进入页面。
