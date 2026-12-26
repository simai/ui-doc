---
title: "工作原理与画布"
description: "编辑器通过意图修改 Document。框架提供编辑界面，由应用执行、校验并保存变更。"
---

# 工作原理与画布

本页介绍页面编辑器的工作原理、画布与覆盖层。

## 工作原理：通过意图修改文档

可视化页面编辑器**不另存页面副本，也不直接修改页面 HTML**。页面由 Document 描述。编辑器显示可以选择、移动、插入或修改的位置，并将用户操作转换为**意图**，即携带明确数据的事件。

每次操作遵循同一流程：

1. 用户在画布上操作。
2. 编辑器发出表达意图的事件。
3. 应用将这项操作应用于自己的 Document 副本。
4. 应用通过 `SF.Composition.validate()` 校验结果，并按预期的修订版本保存。
5. 应用重新渲染页面。

如果 Document 无效或服务器拒绝保存，页面保持原样，并向用户显示原因。

编辑器由多个智能组件组成：画布覆盖层 `<sf-editor-overlay>`（[参考](/zh-hans/smart/editor/composition-overlay/)）、拖放组件 `<sf-sortable>`（[参考](/zh-hans/smart/editor/sortable/)）、文本编辑器 `<sf-editor-inline>`（[参考](/zh-hans/smart/editor/inline-editor/)）和停靠面板 `<sf-drawer docked>`（[参考](/zh-hans/smart/overlays/drawer/)）。其代码仅在编辑器页面加载，普通页面无需加载多余的 JavaScript。无论编辑器是否打开，发布的 HTML 都相同。

用户需要在 CMS 中重排区段、从库中添加内容块或修改标题和段落时，可以使用编辑器。如果页面完全根据 Recipe 和配置生成且无需手动修改，就不需要编辑器。

## 画布与覆盖层

`<sf-editor-overlay for="canvas">` 在渲染结果上绘制悬停和选中边框，在选中块上方显示操作栏，并在指针所在的两块交界处显示一个插入点。用户可使用操作栏手柄或键盘移动内容块。Document 变化后，内容块平滑移至新位置。覆盖层通过 `data-sf-composition-id` 查找节点，画布本身保持不变。

应用提供 Document、节点标签和操作列表。覆盖层通过 `sf-editor-overlay-select`、`-apply`、`-insert` 和 `-move` 事件报告选择、操作、插入和移动。

覆盖层内置供键盘操作的结构树。使用方向键在节点间移动，Enter 转到操作，Escape 清除选择。将覆盖层放在画布之前、同一滚动区域内，使结构树排在 Tab 顺序前面，边框和操作栏随内容滚动。

## 示例

示例使用复制模式的 `sf-sortable` 作为内容块库，画布上方有 `sf-editor-overlay`，双击文字可启动行内编辑器。每次修改先经过 `SF.Composition.validate()` 校验。如果修改会产生无效 Document，页面维持原样。

:::internal_preview {size="tall" title="交互示例"}
[打开演示](/zh-hans/demos/guide/page-editor/)
:::

:::code {src="../../../../../examples/guide/page-editor/index.zh-Hans.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/page-editor/index.zh-Hans.js" lang="javascript" title="index.js"}
:::
