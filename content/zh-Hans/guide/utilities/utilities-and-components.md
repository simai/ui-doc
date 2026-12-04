---
title: "工具类与组件"
description: "根据要实现的外观和布局，在工具类、组件设置和项目 CSS 之间做出选择。"
---

# 工具类与组件

本节说明工具类如何与组件样式配合，并列出审查标记时可逐项核对的规则。

## 何时使用工具类或组件

工具类与组件可以配合使用。选择取决于需要修改的属性、同一模式的复用频率，以及是否需要交互行为。

### 层叠中的组件几何属性与颜色

框架按以下顺序声明层叠层：`sf.reset, sf.tokens, sf.base, sf.paint, sf.utilities, sf.components, sf.overrides, sf.states`。组件的几何属性位于 `sf.components`，顺序在 `sf.utilities` 之后，因此无论选择器优先级如何，组件规则都会胜出。组件填充、边缘和颜色位于工具类之前的 `sf.paint`。详见[层叠层](/zh-hans/guide/colour/cascade-layers/)。

**工具类可以更改组件颜色；几何属性以组件规则为准。** 例如，`sf-card bg-success-container` 会让卡片背景变绿。如果 `sf-button` 已定义自己的内边距，添加 `p-4` 就不会改变它。要调整组件外观，请使用组件设置（`size`、`appearance`、`scheme`）或共享令牌。提高选择器优先级无法改变层叠层的顺序。详见[更改设计](/zh-hans/guide/colour/themes/#调整设计)。

在 `sf-button` 内，`sr-only` 仍会在视觉上隐藏文字标签。它的 `position: absolute !important` 优先于 `.sf-button > *` 规则中的普通声明 `position: relative`。屏幕阅读器仍可将标签读作按钮名称。如果按钮没有文字标签，请使用 `aria-label` 提供无障碍名称。

对于由布局决定的属性，可以使用工具类，例如外边距、宽度、网格位置，以及不同视口宽度下的可见性。

```html
<button type="submit" class="sf-button sf-button--default sf-button--primary sf-button--size-1 m-top-2 w-full md:w-fit">
  <span class="sf-button-text-container">提交</span>
</button>
```

### 选择工具类还是组件

以下情况适合使用工具类：

- 需要排列元素、调整间距或对齐子项。
- 某种样式只出现一两次，没有重复的标记结构。
- 需要让现有区块适应特定位置。

以下情况适合使用组件：

- 项目里多处重复相同的标记和类名，更改设计时需要逐处修改。
- 元素具有 `size`、`appearance`、`status` 等需要协同调整的变体。
- 需要工具类无法表达的状态或过渡，例如仅在宽屏上响应悬停、根据父元素的状态设置子元素样式，或为面板展开添加动画。
- 需要交互行为。这时应使用[智能组件](/zh-hans/guide/smart-components/)。

如果同样的十个工具类已经在三个地方重复出现，可以考虑将其提取为组件。

### 项目 CSS

如果工具类无法表达所需的值，请用相同的令牌编写项目规则。首先寻找用途匹配的语义令牌，其次选择 `--sf-c2` 等基础等级值，最后考虑引用系统令牌的项目令牌。避免随意设置像素值，详见[选择顺序](/zh-hans/guide/size-and-type/scales/#选择顺序)。

将规则放在项目自己的层叠层中，详见[覆盖框架值](/zh-hans/guide/colour/cascade-layers/#如何覆盖默认值)。定制框架组件时，通过共享令牌调整，避免在组件类上叠加规则。详见[更改设计](/zh-hans/guide/colour/themes/#调整设计)。

**另请参阅：** [层叠层](/zh-hans/guide/colour/cascade-layers/)、[组件设置](/zh-hans/guide/components/settings/)、[项目组件与工具类](/zh-hans/guide/components/examples-and-project/)和[智能组件](/zh-hans/guide/smart-components/)。

## 标记检查清单

审查标记时，可依次核对以下规则：

1. 一个工具类设置一项属性。组合多个类即可设置元素的样式。
2. 工具类没有前缀，组件类使用 `sf-`。
3. 从左到右读类名：条件、限制、属性、参数、值。负号位于整个类名前。
4. 内外边距和间隔使用等级 `0`、`1/4`、`1/3`、`1/2` 及 `1` 至 `8`。固定尺寸才使用 `a0` 至 `i9` 的绝对值。
5. 界面元素使用颜色角色，装饰元素可使用色板。
6. 使用逻辑边和逻辑对齐方式：`inline-start`、`inline-end`、`start`、`end`。
7. 先编写无条件的基础样式，再为宽屏添加变化。用断点改变结构，用尺寸等级自动调整大小。
8. 焦点指示器使用 `focus-visible:`；`focus:` 也会在指针操作使元素获得焦点时生效。
9. 同一区块在不同宽度的区域中使用时，通过 `cq-*` 让它适应容器。
10. 在标记中安排组件各部分的位置，按需设置弹性布局、纵向排列和对齐。
11. 颜色工具类可以为组件换色。修改组件的几何属性时使用组件设置和主题令牌。
12. 使用类名前，先到参考手册核对。

## 另请参阅

- 工具类可在标记中直接使用[令牌、颜色与主题](/zh-hans/guide/colour/)和[尺寸、间距、文字与形状](/zh-hans/guide/size-and-type/)中的令牌与等级。基础值的来源见[设计令牌](/zh-hans/guide/colour/design-tokens/)、[相对等级](/zh-hans/guide/size-and-type/scales/#相对等级)和[间距等级](/zh-hans/guide/size-and-type/spacing/#间距等级)。
- Loader、发行包和固定资源清单见[Loader 的工作原理](/zh-hans/guide/connection/loader/)。
- 组件类、修饰符和设置见[组件结构](/zh-hans/guide/components/what-is/#组件结构-根-部件-修饰类与状态)和[组件设置](/zh-hans/guide/components/settings/)。
- 布局工具类是[布局与组合](/zh-hans/guide/layouts/)的基础。
- 布局检查和质量规则见[框架质量原则](/zh-hans/guide/standards/quality-principles/)和[框架如何自检](/zh-hans/guide/standards/framework-checks/)。
