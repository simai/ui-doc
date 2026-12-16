---
title: "布局层级"
description: "了解页面、区段和组件的分层，以及框架提供的节点类型。"
---

# 布局层级

本页介绍布局中的职责层级、节点类型以及框架内置类型。

## 三个职责层级

从上到下阅读布局。

| 层级 | 职责 | 限制 |
|:---|:---|:---|
| **页面** | 单一文档的边界及公共容器 | 不可嵌入另一个页面 |
| **区段** | 页面中具有语义的部分，例如介绍、优势、结果或联系方式 | 不加载数据或执行操作 |
| **组件** | 区段内的具体元素，如按钮、卡片或字段 | 不管理相邻元素 |

如何选择层级：

- 只需排列相邻元素或应用统一主题时，使用**区段**。
- 同一主题的页面部分在多个页面重复出现时，将其保存为**内容块**，即 Recipe 模板（见[内容块](/zh-hans/guide/layouts/building/block/)）。
- 需要复用界面元素时，使用目录中的**组件**。
- 需要行为和状态时，使用**智能组件**（见[布局中的智能组件与复合组件](/zh-hans/guide/layouts/building/smart-component/#声明式契约)）。

避免为每个段落都添加区段。多余的嵌套会增加文档复杂度，却不提供额外能力。

例如，目录页面中的区段包含标题和分栏，一列放筛选器，另一列放商品卡片。重置筛选按钮仍是组件。以下文档描述此结构：

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.zh-Hans.json" lang="json" title="商品目录的页面、区段和分栏"}
:::

## 节点类型

每个节点都有**类型**。类型是一份契约，声明节点可接收的数据和配置、可用插槽、渲染方式及所需资源。契约记录在[类型清单](/zh-hans/guide/layouts/reference/type-manifest/)中，所有清单共同组成**类型注册表**。框架拒绝未知类型。

类型名由命名空间和名称组成，例如 `layout.section`、`content.paragraph`、`smart.button` 和 `project.product-card`。

## 内置类型

利用框架内置类型即可搭建页面，无需定义自己的类型：

| 类型 | 用途 | 渲染结果 |
|:---|:---|:---|
| `layout.page` | 文档根节点，`default` 插槽 | `<main>` |
| `layout.section` | 语义区段，`default` 插槽 | `<section>` |
| `layout.columns` | 分栏，`columns` 插槽，`columns` 可设为 1–12 | 列网格 |
| `layout.container` | 区段内具有独立宽度的容器，`default` 插槽 | 带容器样式的 `<div>` |
| `layout.grid` | 块网格（目录中的名称）：等宽单元格，`default` 插槽；默认所有屏幕均为三列，间距为 5；不渲染任何内容的块不占用单元格 | 带网格样式的 `<div>` |
| `layout.spacer` | 垂直留白，`size` 为 1–8 | 空 `<div>` |
| `layout.area` | 布局中供作者写入内容的位置 | `<div>` |
| `content.heading` | 包含结构化文本的 1–6 级标题 | `<h1>`–`<h6>` |
| `content.paragraph` | 包含结构化文本的段落 | `<p>` |
| `layout.regions`、`layout.region` | 命名的[页面区域](/zh-hans/guide/layouts/building/slots/#页面区域) | `header`、`main`、`aside` 等地标 |
| `layout.scope` | 通过路由连接组件的公共父节点（见[布局中的复合组件](/zh-hans/guide/layouts/building/composite-smart-component/)） | `<sf-composition-scope>` |
| `element.button`、`element.button-icon`、`element.badge`、`element.icon` | 按钮（带 `href` 时为按钮外观的链接）、图标按钮、徽标、图标 | `<sf-button>`、`<sf-button-icon>`、`<sf-badge>`、`<sf-icon>` |
| `form.form`、`form.input`、`form.textarea`、`form.checkbox`、`form.switch`、`form.select`、`form.button-submit` | 包含内容块的表单（`method` 为 `post` 或 `get`）及其字段。无标签字段按名称（`name`、`phone`、`email`、`message`）取标签，否则使用文档语言的“字段” | `<form>`、`<sf-input>`、`<sf-input-textarea>`、`<sf-checkbox>`、`<sf-switch>`、`<sf-dropdown>`、用于提交表单的 `<sf-button>` |

编辑器目录中两个块不会同名，按名称搜索会插入的正是那个块：`layout.grid` 为“块网格”，`form.select` 为“下拉列表”，`form.textarea` 为“多行字段”。

区段（`layout.section`）的 `accent` 变体设置 `accent` 背景，即 `bg-primary color-on-primary`，内部文字使用 `on-primary` 角色。

完整清单和允许值见 `ui` 发行包中的类型注册表 `distr/core/contracts/composition-types.v1.json`。

每个内置类型的节点渲染时都带有 `data-sf-composition-id` 属性，值为节点 ID。编辑器据此在画布上查找节点（见[画布与覆盖层](/zh-hans/guide/layouts/editor/overview/#画布与覆盖层)）。智能组件节点直接渲染为组件标签，不附带该属性。若需在编辑器中选择自定义类型节点，其渲染器应自行添加此属性。

内置类型的数据与配置：

| 类型 | 节点字段 | `presentation` 选项 |
|:---|:---|:---|
| `layout.page` | `default` 插槽 | — |
| `layout.section` | `default` 插槽 | `surface`、`contrast` 预设；`contained`、`spacious` 修饰项 |
| `layout.columns` | `props.columns` 为 1–12 的整数；`columns` 插槽可容纳 1–12 个子节点 | `equal`、`responsive` 修饰项 |
| `content.heading` | `data.level` 为 1–6；`data.content` 为结构化文本；`props.align`、`props.hidden` 可针对各视口设置 | — |
| `content.paragraph` | `data.content` 为结构化文本；`props.align`、`props.hidden` 可针对各视口设置 | `lead`、`muted` 修饰项 |

`default` 和 `columns` 插槽接受 `layout`、`content` 和 `smart` 类别的节点。

内置渲染器的输出如下：

- `layout.columns`（1.1.0）使用 SIMAI Framework 工具类生成网格：`<div class="sf-composition-columns grid gap-4 grid-col-N" data-composition-columns="N">`。`columns` 插槽中的每个子节点由 `<div class="sf-composition-column">` 包裹，一项对应一列。`columns` 和 `gap` 可按视口设置，例如 `"columns": {"xs": 1, "md": 2}` 生成 `grid-col-1 md:grid-col-2`。数字 `"columns": 2` 对所有视口生效，包括手机。若一列需要包含多个节点，可用 `layout.section` 将它们分组：区段作为 `columns` 的子节点，其 `default` 插槽包含该列内容。这是有意义的分组，无需为每个段落额外添加区段。不会检查子节点数量是否与 `columns` 的设置相符；若设定 `columns: 2` 但添加第三个子节点，它会作为第三列，不会报告诊断。
- `presentation` 根据类型清单校验。区段与分栏的预设和修饰项不写入 HTML。段落的 `lead` 生成 `text-large color-on-surface-variant`，`muted` 生成 `color-on-surface-variant`。
- `content.heading` 和 `content.paragraph` 分别输出 `<h1>`–`<h6>` 和 `<p>`。没有配置时不添加类，使用默认排版。`align` 输出 `text-start`、`text-center` 或 `text-end`；`hidden` 输出 `hidden` 或 `block`。两者均可按视口指定，例如 `"align": {"xs": "center", "md": "start"}` 生成 `text-center md:text-start`。标记和链接的输出见[结构化文本](/zh-hans/guide/layouts/content-and-data/structured-text/)。
- `layout.section`（1.2.0）的默认输出带有内边距和页面容器：`<section class="p-y-8">` 中包含 `frame` 和 `content` 两部分，见[区段](/zh-hans/guide/layouts/building/section/)。
- `layout.page` 总是输出 `<main>`。如果项目页面已有自己的 `<main>`，可将 `layout.section` 或其他类型作为文档根节点，无需强制使用页面节点。
- 对于分栏，`render()` 会在 `assets` 中列出 `composition/layout` 资源。发行包中没有该名称的文件，此处使用页面 CSS。

### 窄屏分栏

从 `layout.columns` 1.1.0 起，列网格使用 SIMAI Framework 工具类，无需自定义 CSS。`columns` 的数字值适用于所有屏幕。要让手机上的列上下堆叠，请按视口分别设置列数：

```text
"props": {"columns": {"xs": 1, "md": 3}, "gap": 4}
```

断点与[工具类断点](/zh-hans/guide/utilities/conditions/)一致，`gap` 使用[间距刻度](/zh-hans/guide/size-and-type/spacing-scale/)。`equal` 和 `responsive` 修饰项不写入 HTML。
