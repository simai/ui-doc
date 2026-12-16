---
title: "指南"
description: "开始使用 SIMAI Framework：通过一个示例了解各个层级，根据任务选择阅读路径，并查看指南目录和后续步骤。"
---

# 指南

本指南介绍 SIMAI Framework 的设计原理、各个层级、引入方式，以及这些层级如何协同工作。完整的类、设计令牌和配置项列表见参考文档。

## 示例

下面的订单卡片用到了本指南将介绍的各个层级。

:::example {id="guide/order-card" label="订单卡片"}
:::

观察卡片中各部分的实现：

1. **设计令牌与主题。** 卡片的背景、边框、文字颜色和圆角分别使用 `--sf-surface-card`、`--sf-outline-variant`、`--sf-on-surface-variant` 和 `--sf-radius--surface` 等角色。切换到深色主题时，角色的取值随之改变，HTML 结构保持一致。参见[设计令牌、颜色与主题](/zh-hans/guide/colour/)。
2. **工具类。** `flex`、`flex-wrap`、`gap-1` 和 `gap-2` 控制布局和间距，每个类设置一个属性。参见[工具类与布局](/zh-hans/guide/utilities/)。
3. **基于 CSS 类的组件。** 卡片是在原生 `<article>` 上添加 `sf-card`，“发送”按钮是在原生 `<button>` 上添加 `sf-button`。两者都没有额外的交互行为。参见[组件](/zh-hans/guide/components/)。
4. **智能组件。** “已付款”标签、备注输入框和“修改订单”按钮分别使用 `<sf-tag>`、`<sf-input>` 和 `<sf-button>` 自定义标签，各有自己的状态和事件。参见[智能组件](/zh-hans/guide/smart-components/)。

页面只需引入核心。加载器会查找页面上的类和标签，并自动加载所需模块。要从零搭建这样的页面，请参阅[快速入门](/zh-hans/guide/introduction/quick-start/)。

## 从哪里开始

| 任务 | 建议从这里开始 |
|:---|:---|
| 创建第一个页面：从 CDN 引入框架并查看效果 | [快速入门](/zh-hans/guide/introduction/quick-start/) |
| 使用类编排布局，设置间距、颜色和文字，无需自定义 CSS | [工具类与布局](/zh-hans/guide/utilities/) |
| 用按钮、输入框、列表和弹窗搭建界面 | [组件](/zh-hans/guide/components/) |
| 开发自己的智能组件：属性、模板、事件和清单 | [智能组件](/zh-hans/guide/smart-components/) |
| 将页面表示为数据，供 CMS 和编辑器使用 | [布局与组合](/zh-hans/guide/layouts/) |
| 更新现有项目并迁移到规范名称 | [如何更新项目](/zh-hans/guide/connection/updating/) |

## 指南目录

各部分由浅入深，后面的内容以前面介绍的概念为基础。

| 章节 | 内容 |
|:---|:---|
| [入门介绍](/zh-hans/guide/introduction/) | 框架概览、层级、框架与项目的职责划分，以及快速入门 |
| [引入与更新](/zh-hans/guide/connection/) | 加载器、包、CDN 和本地文件、发布与版本锁定，以及变更的生命周期 |
| [设计令牌、颜色与主题](/zh-hans/guide/colour/) | 基础值与语义角色、调色板、透明度、对比度、主题和级联层 |
| [尺寸、间距、文字与形状](/zh-hans/guide/size-and-type/) | 尺寸阶梯、间距、排版、边框、圆角、焦点和书写方向 |
| [工具类与布局](/zh-hans/guide/utilities/) | 工具类的语法、取值、生效条件和布局 |
| [组件](/zh-hans/guide/components/) | 组件结构、配置、尺寸、状态和表单字段 |
| [智能组件](/zh-hans/guide/smart-components/) | 自定义标签的属性、模板、事件、状态和清单 |
| [组件集](/zh-hans/sets/) | 面向特定任务的现成智能组件：单行引入方式、版本和许可 |
| [布局与组合](/zh-hans/guide/layouts/) | 将页面表示为数据：文档、内容块、数据源和编辑器 |
| [无障碍](/zh-hans/guide/accessibility/) | 框架内置的无障碍支持、WCAG 标准与法律、作者检查清单、显示设置和声明示例 |
| [标准、质量与 AI](/zh-hans/guide/standards/) | 必须满足的条件、框架与项目的检查，以及配合 AI 使用的方法 |
| [术语表](/zh-hans/guide/glossary/) | 本指南使用的术语 |

## 如何阅读各页

- 指南讲解原理。完整的类、令牌、配置项和事件列表见[工具类](/zh-hans/utilities/)、[组件](/zh-hans/components/)和[智能组件](/zh-hans/smart/)参考文档。正文省略了随版本变化的数量。
- 每个示例之前会说明它展示什么，之后会指出值得观察的细节。示例代码完整且可运行。
- 术语会在首次出现时定义，也可在[术语表](/zh-hans/guide/glossary/)中查找。规则使用“必须”“禁止”和“建议”表述。正文使用规范名称，弃用名称见[变更生命周期](/zh-hans/guide/connection/change-lifecycle/)。

## 下一步

- [快速入门](/zh-hans/guide/introduction/quick-start/)：不使用打包工具，创建第一个页面。
- [框架层级](/zh-hans/guide/introduction/levels/)：为任务选择合适的层级。
- [组件参考](/zh-hans/components/)：查找可直接使用的组件。
- [术语表](/zh-hans/guide/glossary/)：查阅指南使用的术语。
