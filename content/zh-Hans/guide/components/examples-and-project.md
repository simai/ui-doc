---
title: "使用示例与编写项目组件"
description: "从组件参考页复制一个完整场景的公开代码，并判断何时需要自己的项目组件。"
---

# 使用示例与编写项目组件

本页介绍如何将参考文档中的示例用于项目，以及何时应将一组工具类整理为项目自己的组件。

## 如何使用示例

组件参考页的每个示例都展示一个实际场景。预览与 HTML、JavaScript 选项卡中的公开代码对应。复制时请保留完整的组件结构。

将示例用于项目：

1. 在组件参考文档（`/zh-hans/components/…`）中打开组件页面。
2. 在“示例”选项卡中查看效果。
3. 从 HTML 或 JavaScript 选项卡复制代码。
4. 将演示文字与数据替换为项目内容。
5. 使用项目锁定的框架版本检查键盘操作、焦点、窄屏布局以及浅色和深色主题。

复制时请注意：

- **只使用组件页面列出的公开类和属性。** 演示外层的辅助标记属于文档网站，后续可能调整。
- **保留组件各部分上的工具类。** 它们参与布局，是结构的一部分，见 [组件结构：根、部件、修饰类与状态](/zh-hans/guide/components/what-is/#组件结构-根-部件-修饰类与状态)。
- **保持结构完整。** 省略某个部分可能破坏外观或无障碍体验。例如，缺少 `sf-input-field` 会丢失字段边框和焦点环；没有 `sf-input-text` 时，包括提示和星号在内的整个外层文本都可能成为字段的无障碍名称。
- **用项目的版本验证。** 示例展示的是文档网站所用版本的行为。

**另请参阅：** [组件结构：根、部件、修饰类与状态](/zh-hans/guide/components/what-is/#组件结构-根-部件-修饰类与状态)、[组件与作者的无障碍职责](/zh-hans/guide/components/surfaces-and-accessibility/#组件与作者的无障碍职责)。

## 使用工具类还是编写项目组件

并非每个重复片段都需要独立的组件。可以根据以下条件选择。

**工具类就够用**的场景包括排列标准部件组成的卡片、调整两个字段之间的间距，或对齐一行元素。也可在组件外层用工具类单独调整外边距、宽度和网格位置。

**适合编写项目组件**的情况：

- 同一种结构在项目中多处出现。
- 它有多种变体或状态，各处需要保持一致。
- 每次使用时都要复制元素上一长串相同的工具类。

**先在框架中查找。** 若已有类似组件，请先尝试其修饰类。如果缺少的是多个项目都需要的变体，应在框架中补充，而不宜在项目内覆盖已有类。

编写项目组件时遵循以下规则：

- **使用项目自己的命名。** `sf-` 用于框架和组件包中的组件。项目组件与项目智能标签一样，使用项目自己的前缀。
- **沿用命名结构。** 根元素之后用一个连字符连接部件名，用两个连字符连接修饰名，状态则用独立的短词表示。
- **使用令牌。** 颜色采用语义角色（如 `--sf-primary`、`--sf-outline`、`--sf-surface-page`），尺寸采用统一等级，方位采用逻辑属性。
- **完整保留嵌套的标准组件。** 项目卡片里的按钮仍是带自身修饰类的 `.sf-button`，无需另写规则重画按钮。
- **按 [组件状态](/zh-hans/guide/components/states/) 处理交互。** 使用原生属性、显示焦点环、禁用时取消交互，并为错误提供文字说明。
- **表面与阴影成对选取**，控件边框使用 `--sf-outline`。
- **测量实际尺寸。** 与同一尺寸等级的字段和按钮并排比较高度，并检查浅色、深色主题以及桌面和移动宽度。

可用修饰类、通用类（`spacing-*`、`radius-*`）和通用令牌调整框架组件的外观。要深入调整智能组件的结构和外观，可提供外部模板，见 [如何调整设计](/zh-hans/guide/colour/themes/#调整设计)。

**另请参阅：** [工具类与组件的分工](/zh-hans/guide/utilities/utilities-and-components/#何时使用工具类或组件)、[组件状态](/zh-hans/guide/components/states/)、[表面、层次与边框](/zh-hans/guide/components/surfaces-and-accessibility/#表面-层次与边框)。

## 相关内容

- 调整设计：[如何调整设计](/zh-hans/guide/colour/themes/#调整设计)。
- 令牌、颜色角色与主题：[设计令牌](/zh-hans/guide/colour/design-tokens/)、[颜色角色](/zh-hans/guide/colour/colour-roles/)、[主题](/zh-hans/guide/colour/themes/#主题)；尺寸、间距与焦点：[统一的尺寸阶梯](/zh-hans/guide/size-and-type/size-ladder/)、[间距](/zh-hans/guide/size-and-type/spacing/)、[焦点](/zh-hans/guide/size-and-type/focus/)。
- 用于排列部件和调整组件的工具类：[布局](/zh-hans/guide/utilities/layout/)、[工具类与组件的分工](/zh-hans/guide/utilities/utilities-and-components/#何时使用工具类或组件)。
- 加载和分发：[Loader 的工作方式](/zh-hans/guide/connection/loader/)；兼容性和更新：[变更生命周期](/zh-hans/guide/connection/change-lifecycle/)。
- 在相同 CSS 类上添加交互行为、状态与事件：[智能组件](/zh-hans/guide/smart-components/)。
- 用组件组成页面和区块：[布局与组合](/zh-hans/guide/layouts/)、[构建布局](/zh-hans/guide/layouts/building/)。
- 控件边框、表面与阴影配对、几何尺寸及焦点的检查：[框架质量原则](/zh-hans/guide/standards/quality-principles/)、[框架如何自检](/zh-hans/guide/standards/framework-checks/)。
