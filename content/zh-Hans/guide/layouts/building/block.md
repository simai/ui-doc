---
title: "区块"
description: "区块围绕一个主题组织可重复使用的布局，由项目保存为 Recipe 模板。"
---

# 区块

**区块**是围绕特定主题组织的布局，例如首屏、优势列表、商品列表或带筛选条件的目录。项目将其保存为可复用的 **Recipe 模板**（参见 [Recipe 术语](/zh-hans/guide/layouts/building/recipe-templates-and-variants/#recipe-术语)），通过参数配置各页面间的差异，并通过插入点提供页面专有内容。

基本规则：

- 区块不是独立的 Framework 类型或布局层级，没有自己的架构或清单。
- 区块由常规节点构成，例如 `layout.section`、`layout.columns`、文本节点、组件和智能组件。
- 区块保存数据引用，数据本身由[数据源绑定](/zh-hans/guide/layouts/content-and-data/data-sources/#数据源绑定)提供。
- 布局构建完成后，Document 中只保留组成区块的节点。

例如，项目可以用一个分区、容纳筛选条件和卡片的分栏，以及一个商品集合引用来构建目录，将该布局保存为 Recipe 模板，再在需要的页面上调用。如果某个可复用部分需要自己的数据和渲染契约，请创建[自定义节点类型](/zh-hans/guide/layouts/reference/custom-type/)。

当分区承担独立的交互流程、拥有自己的数据或在多个页面重复使用时，可将其设计为区块。若仅需边框和间距，使用分区即可。

同样的结构也可直接用项目的 HTML、组件和工具类实现。参见[商品目录](/zh-hans/guide/layouts/examples/catalog/)示例，了解如何用分区和分栏搭建可运行的目录骨架。
