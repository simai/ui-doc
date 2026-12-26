---
title: "框架层级"
description: "了解框架中逐层构建的界面能力。"
---

# 框架层级

框架按层级组织，从设计令牌和工具类到智能组件和布局。本页介绍每个层级的作用，以及如何根据任务选择合适的层级。

## 框架层级

各层级逐层构建。每一层都以之前的层级为基础，这些基础层仍可直接使用。

| 层级 | 提供的能力 | 示例 | 使用时机 |
|:---|:---|:---|:---|
| 设计令牌（Core） | 颜色、尺寸、间距、字体和主题等共享值 | `--sf-primary`、`--sf-space-1` | 始终使用，是其他各层的基础 |
| 工具类 | 用一个类设置元素的一个属性 | `p-4`、`gap-2`、`bg-surface-container` | 布局及局部样式调整 |
| 组件 | 为重复出现的元素提供现成结构和外观 | `.sf-button` | 元素无需自带交互行为 |
| 智能组件 | 包含行为、状态和事件的自定义标签 | `<sf-button>`、`<sf-tabs>` | 需要输入、状态、事件或数据 |
| 复合智能组件 | 协同处理同一逻辑的多个智能组件 | `<sf-input-date>`、带搜索和筛选的数据表格 | 需要复用完整的交互流程 |
| 布局 | 用可校验的数据表示整个页面 | 页面的 JSON 文档 | 需要管理页面结构 |

### 设计令牌与 Core

**Core** 是必需的基础层，包含基础样式、设计令牌、主题、级联层顺序和加载器。

**设计令牌**是以 `--sf-` 开头的命名 CSS 变量，用于保存一项设计决策。令牌分为两级：

- **基础值**是原始数值，包括调色板中的色阶（`--sf-primary-40`、`--sf-neutral-90`）和基础尺寸步长。
- **语义角色**是界面实际使用的值，例如主色（`--sf-primary`）、表面文字颜色（`--sf-on-surface`）、控件边框（`--sf-outline`）和第一级间距（`--sf-space-1`）。

角色引用基础值。例如，Core 中有如下声明：

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
```

这样，浅色和深色主题使用同一角色的不同取值。界面使用角色，不在标记中直接引用基础值。Core 在 `<html>` 上设置 `theme-light` 或 `theme-dark` 来切换主题，默认跟随系统设置。

框架样式按固定顺序分布在级联层中：`sf.reset`、`sf.tokens`、`sf.base`、`sf.paint`、`sf.utilities`、`sf.components`、`sf.overrides`、`sf.states`。规则的优先级由层级顺序决定，避免意外依赖选择器的优先级。相关原理见[设计令牌、颜色与主题](/zh-hans/guide/colour/)，其中包括[设计令牌](/zh-hans/guide/colour/design-tokens/)、[级联层](/zh-hans/guide/colour/cascade-layers/)和[主题](/zh-hans/guide/colour/themes/)。要调整设计，请参见[如何更改设计](/zh-hans/guide/colour/themes/)；尺寸说明见[统一尺寸阶梯](/zh-hans/guide/size-and-type/size-ladder/)。

### 工具类

**工具类**是设置单个属性的简短 CSS 类，例如间距、颜色、圆角、位置或字号。它通过令牌取值：`gap-2` 表示 `gap: var(--sf-space-2)`，而非固定的 16 像素。

```html
<div class="flex flex-col gap-2 p-4 bg-surface-page">
  <h1 class="text-2">标题</h1>
  <p class="color-on-surface-variant">页面正文。</p>
</div>
```

#### 示例

这个面板完全使用工具类控制间距和元素排列。

:::example {id="guide/utility-panel" label="间距与排列"}
:::

工具类没有组件使用的 `sf-` 前缀。它可以有生效条件，例如 `md:gap-2` 从指定视口宽度开始生效。参见[工具类的命名](/zh-hans/guide/utilities/naming/)、[生效条件](/zh-hans/guide/utilities/conditions/)和[布局](/zh-hans/guide/utilities/layout/)。

### 组件

**组件**为按钮、输入框、卡片或标签页等可重复使用的元素提供稳定的 HTML 结构、现成样式和变体。组件类以 `sf-` 开头，变体使用双连字符：

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">保存</span>
</button>
```

项目编写组件的 HTML。框架提供样式，并按需提供展开和关闭等简单行为。组件和工具类共享令牌，因而遵循相同的主题和尺寸阶梯。准确的类名、变体和状态见各组件的参考页。

#### 示例

:::example {id="components/buttons/basic" label="基于 CSS 类的按钮"}
:::

详见[组件结构：根元素、组成部分、修饰类和状态](/zh-hans/guide/components/what-is/)与[配置：组件的通用语言](/zh-hans/guide/components/settings/)。

### 智能组件

**智能组件**是自定义 HTML 元素，能够按需加载、读取自身配置、保存状态、重新渲染，并通过事件向应用报告用户操作。

```html
<sf-button text="保存" scheme="primary" size="1"></sf-button>
```

例如，目录筛选器显示已选条件，在用户修改选择时通知应用。应用收到事件后请求符合条件的商品，再将新数据传回界面。

:::internal_preview {size="tall" title="智能按钮"}
[打开演示](/zh-hans/demos/guide/smart-button/)
:::

:::code {src="../../../../examples/guide/smart-button/index.zh-Hans.html" lang="html" title="index.html"}
:::

普通组件定义元素的外观，智能组件在此基础上增加交互行为。智能组件生成相同的标记和组件类，因此智能按钮与基于 CSS 类的按钮外观一致。

各层使用相同的配置名称：`appearance`（外观）、`status`（传达的状态）、`kind`（类别）、`size`（尺寸级别）和 `scheme`（语义配色）。每个智能组件都有一份**清单**，以机器可读格式声明配置、事件、状态和成熟度。详见[智能组件](/zh-hans/guide/smart-components/)、[组件模型](/zh-hans/guide/smart-components/model/)以及[组件目录与清单](/zh-hans/guide/smart-components/folder/)。

### 复合智能组件

**复合智能组件**由多个智能组件构成，将它们组织起来完成同一项用户任务。包含搜索、筛选、排序和分页的数据表格是一个完整组件，不需要项目逐一连接各个部分。日期选择器（`<sf-input-date>`）也是复合组件，输入框、按钮和日历在其中协同工作。

复合商品选择器可以将商品规格、价格、库存状态与购买按钮联系起来。改变规格就会更新其余部分，外观和交互共同构成一个整体。

:::internal_preview {size="tall" title="复合组件"}
[打开演示](/zh-hans/demos/guide/smart-composition/)
:::

:::code {src="../../../../examples/guide/smart-composition/index.zh-Hans.html" lang="html" title="index.html"}
:::

:::code {src="../../../../examples/guide/smart-composition/index.zh-Hans.js" lang="javascript" title="index.js"}
:::

复合组件负责协调各部分，而数据、权限和决策仍由项目管理。组件报告意图，例如“用户希望删除这些记录”，应用决定如何处理并返回结果。详见[组件组合](/zh-hans/guide/smart-components/assemblies/)和[服务端数据](/zh-hans/guide/smart-components/data/)。

复合智能组件由各自的维护者负责。框架提供通用复合组件。只有某个产品需要的组件（例如其后台的记录视图）由该产品维护并随产品包交付，见[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)。此类组件通过框架的[公共端口](/zh-hans/guide/smart-components/data/)访问应用数据。

### 布局与内容块

**布局**使用可校验的 JSON 文档描述页面，其模式为 `simai.composition.document`。它保存页面包含哪些区段、列和组件，以及它们的顺序。Core 通过浏览器接口 `SF.Composition` 将这棵树转换为 HTML。布局保存数据引用，不保存数据本身、权限或操作。

普通页面可以直接用 HTML 编写。只有需要保存页面结构、在系统之间交换、通过工具编辑或按站点设置生成页面时，才需要布局。见[布局与组合](/zh-hans/guide/layouts/)。

例如，商品目录布局中的根节点描述页面，区段包含标题，不同的列分别放置筛选器和商品卡片。数据引用告诉项目应获取哪些商品，商品本身、权限和操作都不写入文档。

:::internal_preview {size="tall" title="根据 JSON 布局生成的商品目录"}
[打开演示](/zh-hans/demos/guide/layout-inspector/)
:::

:::code {src="../../../../examples/guide/layout-inspector/assets/catalog.zh-Hans.json" lang="json" title="商品目录布局的 JSON"}
:::

**内容块**是围绕特定用途的组合示例，例如首屏、优势列表或商品列表。项目可以将它保存为 Recipe 模板反复使用，见[模板、插入项与变体](/zh-hans/guide/layouts/building/recipe-templates-and-variants/)。内容块没有独立的框架类型、层级或模式，它与其他布局一样由区段、列、组件和智能组件构成。

下面的示例是用 HTML 编写的项目商品块，由标题、描述、价格和按钮组成，无需声明新的框架类型。

:::internal_preview {size="tall" title="商品内容块"}
[打开演示](/zh-hans/demos/guide/product-block/)
:::

:::code {src="../../../../examples/guide/product-block/index.zh-Hans.html" lang="html" title="index.html"}
:::

### 各层级如何协作

以同一个按钮为例，可以从下到上观察各层的作用：

1. 令牌 `--sf-primary` 保存主色，在深色主题中使用不同的值。
2. 工具类和组件样式通过令牌获取颜色与间距，无需硬编码数值。
3. `sf-button` 类利用这些值构成按钮。
4. `<sf-button>` 标签生成使用 `sf-button` 类的同一份标记，同时提供加载、禁用和事件等行为。
5. 复合组件将这样的按钮放入操作栏，与表格的行选择联动。
6. 布局指定表格在页面中的位置。

因此，**底层的更改会自动传递到上层**。调整某个角色的值会同时影响工具类、组件和智能组件，无需重写项目。

## 如何选择层级

**选择能完整解决任务且不重复实现功能的最简单层级。**

- 只需设置间距、颜色或对齐等单一属性，使用工具类。
- 元素会重复出现且需要保持一致的外观，使用组件。
- 元素需要输入、状态、事件或数据，使用智能组件。
- 多个交互部分组成的完整流程会重复出现，使用复合智能组件。
- 需要以数据形式保存和生成页面结构，使用布局。

避免为简单任务选择过于复杂的层级。静态标签无需封装为智能组件，调整一处间距也无需新建组件。组件内部的局部调整可用工具类完成。
