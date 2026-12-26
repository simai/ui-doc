---
title: "工作面板"
description: "将工作面板设计为由区段、列、组件和智能组件构成的树。"
---

# 工作面板

指标面板、个人中心和操作员工作台都可以设计为由区段、列、组件和智能组件构成的树。先明确可见区域和数据流，再接入契约已经确认的类型。

将面板划分为摘要区和表格区。摘要由项目自己的指标卡片组成。表格是带[声明式契约](/zh-hans/guide/layouts/building/smart-component/#声明式契约)的智能组件，两张表格之间“在第一张表中选择，作为第二张表的上下文”的关系由 `layout.scope` 提供（见[布局中的复合组件](/zh-hans/guide/layouts/building/composite-smart-component/)）。页头、导航和主内容等固定工作区可用[页面区域](/zh-hans/guide/layouts/building/slots/#页面区域)描述。

这样可以避免由一个庞大的组件同时负责界面渲染、获取数据及权限管理。

## 在浏览器中试用

选择“复合界面”。示例包含两个使用静态值的区段：概览和最近操作。实际表格或卡片通过单独注册的类型接入。在类型注册之前，文档保存可校验的结构；项目将数据连接到契约已确认的节点。

:::internal_preview {size="tall" title="交互示例"}
[打开演示](/zh-hans/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.zh-Hans.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.zh-Hans.js" lang="javascript" title="index.js"}
:::
